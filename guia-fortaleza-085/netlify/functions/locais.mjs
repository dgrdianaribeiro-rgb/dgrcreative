import { getStore } from "../lib/blobs.mjs";
import SEED from "../lib/seed.mjs";
import EXTRAS from "../lib/extras.mjs";
import { usuarioDe, USUARIOS, VISITANTE } from "../lib/auth.mjs";

// O que é pessoal de cada uma (Diana e Ester): fica em "marcas/<usuária>/<id>".
// Nome, descrição, vibes, observação etc. são do lugar e valem para as duas.
const PESSOAIS = ["paraConhecer", "favorito", "nota", "anotacao", "indicacao"];
const MARCA = (u, id) => `marcas/${u}/${id}`;
// Sem marca gravada: a Diana herda o que já estava no lugar; a Ester começa do zero.
function padrao(u, item) {
  if (u === "diana") return { paraConhecer: !!item.paraConhecer, favorito: !!item.favorito, nota: item.nota ?? null, anotacao: item.anotacao || "", indicacao: !!item.indicacao };
  return { paraConhecer: true, favorito: false, nota: null, anotacao: "", indicacao: !!item.indicacao };
}
const separa = (obj) => {
  const pessoal = {}, comum = {};
  for (const [k, v] of Object.entries(obj)) (PESSOAIS.includes(k) ? pessoal : comum)[k] = v;
  return { pessoal, comum };
};
async function marcasDe(s, u) {
  const { blobs } = await s.list({ prefix: `marcas/${u}/` });
  const m = new Map();
  await Promise.all(blobs.map(async (b) => { const v = await s.get(b.key, { type: "json" }); if (v) m.set(b.key.slice(b.key.lastIndexOf("/") + 1), v); }));
  return m;
}
const junta = (u, item, marca) => ({ ...item, ...padrao(u, item), ...(marca || {}) });

// Cada local fica numa chave própria ("locais/<id>"), assim duas pessoas
// editando lugares diferentes ao mesmo tempo não apagam o trabalho uma da outra.
const PREFIX = "locais/";
const CATS = ["trad", "esp", "date", "cafe", "bar", "festa", "praia", "cultura", "excl"];
// O que o lugar serve (sushi, churrasco...). Campo comum a todas as contas.
const COMIDAS = ["sushi", "carnes", "burger", "pizza", "massas", "regional", "mar", "asia", "mexicana", "contemp", "petisco", "espetinho", "cafe", "drinks", "cerveja", "vinho"];

const store = () => getStore({ name: "durnenes", consistency: "strong" });
const json = (body, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" },
  });

function text(v, max, required, label) {
  if (v === undefined || v === null) v = "";
  if (typeof v !== "string") throw new Error(`${label} precisa ser texto.`);
  v = v.trim();
  if (required && !v) throw new Error(`Preencha ${label}.`);
  if (v.length > max) throw new Error(`${label} pode ter no máximo ${max} caracteres.`);
  return v;
}

function clean(b) {
  if (!b || typeof b !== "object") throw new Error("Dados inválidos.");
  const categorias = Array.isArray(b.categorias) ? [...new Set(b.categorias)].filter((c) => CATS.includes(c)) : [];
  if (!categorias.length) throw new Error("Escolha pelo menos uma categoria.");
  // Preço é opcional (lugar que só vimos passando); quando vier, precisa vir completo.
  const vazio = (v) => v === null || v === undefined || v === "";
  let precoMin = null, precoMax = null;
  if (!vazio(b.precoMin) || !vazio(b.precoMax)) {
    precoMin = Number(vazio(b.precoMin) ? b.precoMax : b.precoMin);
    precoMax = Number(vazio(b.precoMax) ? b.precoMin : b.precoMax);
    if (!Number.isInteger(precoMin) || !Number.isInteger(precoMax) || precoMin < 0 || precoMax > 5000)
      throw new Error("Informe o preço em reais, sem centavos.");
    if (precoMin > precoMax) throw new Error("O preço mínimo não pode ser maior que o máximo.");
  }
  let dias = null;
  if (Array.isArray(b.dias)) {
    dias = [...new Set(b.dias.map(Number))].filter((d) => Number.isInteger(d) && d >= 0 && d <= 6).sort();
    if (!dias.length) dias = null;
  }
  const hh = text(b.happyHour, 200, false, "o happy hour");
  let nota = b.nota === null || b.nota === undefined || b.nota === "" ? null : Number(b.nota);
  if (nota !== null && !(Number.isInteger(nota) && nota >= 1 && nota <= 5)) throw new Error("Informe uma nota de 1 a 5.");
  return {
    nome: text(b.nome, 80, true, "o nome"),
    categorias,
    comidas: Array.isArray(b.comidas) ? [...new Set(b.comidas)].filter((c) => COMIDAS.includes(c)) : [],
    descricao: text(b.descricao, 600, false, "a descrição"),
    bairro: text(b.bairro, 60, true, "o bairro"),
    horario: text(b.horario, 200, false, "o horário"),
    happyHour: hh || null,
    precoMin,
    precoMax,
    dias,
    paraConhecer: !!b.paraConhecer,
    indicacao: !!b.indicacao,
    cafeDaManha: !!b.cafeDaManha,
    favorito: !!b.favorito,
    nota,
    anotacao: text(b.anotacao, 400, false, "a anotação"),
    observacao: text(b.observacao, 400, false, "a observação"),
    buscaGoogle: text(b.buscaGoogle, 120, false, "o nome de busca no Google"),
  };
}

async function listAll(s) {
  let { blobs } = await s.list({ prefix: PREFIX });
  if (!blobs.length) {
    // Primeira visita: grava a lista inicial uma única vez.
    const { modified } = await s.set("meta/seeded", new Date().toISOString(), { onlyIfNew: true });
    if (modified) {
      await Promise.all(
        SEED.map((x, i) => {
          const id = crypto.randomUUID();
          return s.setJSON(PREFIX + id, { favorito: false, nota: null, anotacao: "", ...x, id, ordem: i + 1 });
        })
      );
      ({ blobs } = await s.list({ prefix: PREFIX }));
    }
  }
  // Lugares acrescentados depois da lista inicial: gravados uma única vez por lote.
  for (const lote of EXTRAS) {
    const { modified } = await s.set("meta/" + lote.marca, new Date().toISOString(), { onlyIfNew: true });
    if (!modified) continue;
    if (lote.atualizar) {
      // Atualiza lugares já existentes pelo nome, mexendo só nos campos indicados.
      const norm = (t) => String(t || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
      const atuais = (await Promise.all(blobs.map((b) => s.get(b.key, { type: "json" }).then((v) => v && [b.key, v])))).filter(Boolean);
      await Promise.all(
        atuais.map(([key, v]) => {
          const p = lote.atualizar[norm(v.nome)];
          if (!p) return null;
          if (p.remover) return s.delete(key);
          const { addCategorias, removeCategorias, obsDe, obsMais, ...campos } = p;
          const novo = { ...v, ...campos };
          // Texto que eu (Claude) escrevi em "anotação" vira "observação"; se ela já mudou, fica como está.
          if (obsDe && v.anotacao === obsDe && !v.observacao) { novo.observacao = obsDe; novo.anotacao = ""; }
          // Acrescenta uma frase à observação sem apagar o que já está lá.
          if (obsMais && !String(novo.observacao || "").includes(obsMais)) novo.observacao = [novo.observacao, obsMais].filter(Boolean).join(" ");
          if (addCategorias) novo.categorias = [...new Set([...(v.categorias || []), ...addCategorias])];
          if (removeCategorias) novo.categorias = novo.categorias.filter((c) => !removeCategorias.includes(c));
          return s.setJSON(key, novo);
        })
      );
      ({ blobs } = await s.list({ prefix: PREFIX }));
      continue;
    }
    let lugares = lote.lugares || [];
    if (lote.soSeFaltar) {
      // Só acrescenta o lugar se ainda não houver um com o mesmo nome.
      const norm = (t) => String(t || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
      const nomes = new Set((await Promise.all(blobs.map((b) => s.get(b.key, { type: "json" })))).filter(Boolean).map((v) => norm(v.nome)));
      lugares = lugares.filter((x) => !nomes.has(norm(x.nome)));
    }
    await Promise.all(
      lugares.map((x, i) => {
        const id = crypto.randomUUID();
        return s.setJSON(PREFIX + id, { favorito: false, nota: null, anotacao: "", indicacao: false, ...x, id, ordem: lote.ordem + i });
      })
    );
    ({ blobs } = await s.list({ prefix: PREFIX }));
  }
  const items = (await Promise.all(blobs.map((b) => s.get(b.key, { type: "json" })))).filter(Boolean);
  return items.sort((a, b) => a.ordem - b.ordem);
}

async function readBody(req) {
  try {
    return await req.json();
  } catch {
    throw new Error("Não consegui ler os dados enviados.");
  }
}

export default async (req) => {
  const s = store();
  const id = new URL(req.url).searchParams.get("id");

  try {
    const u = await usuarioDe(req, s);
    if (!u) return json({ erro: "Entre com seu nome e senha." }, 401);

    if (u === VISITANTE) {
      if (req.method !== "GET") return json({ erro: "Visitante só pode olhar a lista." }, 403);
      // Só os lugares do guia, sem nada pessoal (já conheci, favoritos, notas, anotações).
      const itens = await listAll(s);
      return json(itens.filter((x) => !x.indicacao && !(x.categorias || []).includes("excl")).map((x) => ({ ...x, paraConhecer: false, favorito: false, nota: null, anotacao: "", indicacao: false })));
    }

    if (req.method === "GET") {
      const [itens, marcas] = await Promise.all([listAll(s), marcasDe(s, u)]);
      return json(itens.map((x) => junta(u, x, marcas.get(x.id))));
    }

    if (req.method === "POST") {
      const body = await readBody(req);
      const novo = clean(body);
      // Quando o lugar veio da busca no Google, já guarda o place_id encontrado.
      const pid = typeof body.googlePlaceId === "string" && /^[A-Za-z0-9_-]{10,300}$/.test(body.googlePlaceId) ? body.googlePlaceId : null;
      const { pessoal, comum } = separa(novo);
      const item = { ...comum, paraConhecer: true, favorito: false, nota: null, anotacao: "", indicacao: pessoal.indicacao, id: crypto.randomUUID(), ordem: Date.now(), googlePlaceId: pid };
      await s.setJSON(PREFIX + item.id, item);
      await s.setJSON(MARCA(u, item.id), pessoal);
      return json(junta(u, item, pessoal), 201);
    }

    if (!id || !/^[0-9a-f-]{36}$/.test(id)) return json({ erro: "Local não informado." }, 400);
    const atual = await s.get(PREFIX + id, { type: "json" });
    if (!atual) return json({ erro: "Esse local não existe mais. Recarregue a lista." }, 404);

    if (req.method === "PUT") {
      const { pessoal, comum: novo } = separa(clean(await readBody(req)));
      // Mantém o lugar já encontrado no Google, a menos que nome, bairro ou busca tenham mudado.
      const mesmoLugar = novo.nome === atual.nome && novo.bairro === atual.bairro && novo.buscaGoogle === (atual.buscaGoogle || "");
      const legado = Object.fromEntries(PESSOAIS.map((k) => [k, atual[k]]));
      const item = { ...legado, ...novo, id, ordem: atual.ordem, googlePlaceId: mesmoLugar ? atual.googlePlaceId || null : null };
      await s.setJSON(PREFIX + id, item);
      await s.setJSON(MARCA(u, id), pessoal);
      return json(junta(u, item, pessoal));
    }

    if (req.method === "DELETE") {
      await Promise.all([s.delete(PREFIX + id), ...Object.keys(USUARIOS).map((k) => s.delete(MARCA(k, id)))]);
      return json({ ok: true });
    }

    return json({ erro: "Método não suportado." }, 405);
  } catch (e) {
    const msg = e instanceof Error ? e.message : "Erro inesperado.";
    const isValidation = /Preencha|precisa|pode ter|Escolha|Informe|preço|nota|Dados|Não consegui/.test(msg);
    if (!isValidation) console.error(e);
    return json({ erro: isValidation ? msg : "Algo deu errado no servidor. Tente de novo." }, isValidation ? 400 : 500);
  }
};

export const config = { path: "/api/locais" };
