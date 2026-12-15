import { store, usuarioDe } from "../lib/auth.mjs";

// Caixa de indicações (/api/sugestoes)
// POST  → qualquer pessoa logada (inclusive visitante) manda uma indicação de lugar
//         ou, com tipo "melhoria", uma sugestão de melhoria para o app.
// GET   → só a Diana lê a caixa.
// DELETE ?id= → só a Diana apaga (depois de aproveitar ou descartar).
const PREFIX = "sugestoes/";
const DONA = "diana";
const json = (body, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" },
  });
const txt = (v, max) => (typeof v === "string" ? v.trim().slice(0, max) : "");

export default async (req) => {
  const s = store();
  const u = await usuarioDe(req, s);
  if (!u) return json({ erro: "Entre para mandar uma indicação." }, 401);
  try {
    if (req.method === "POST") {
      let b;
      try { b = await req.json(); } catch { return json({ erro: "Dados inválidos." }, 400); }
      const tipo = b.tipo === "melhoria" ? "melhoria" : "lugar";
      const item = {
        tipo,
        nome: tipo === "melhoria" ? "Melhoria no app" : txt(b.nome, 80),
        bairro: txt(b.bairro, 60),
        porque: txt(b.porque, 500),
        quem: txt(b.quem, 40) || (u === "visitante" ? "Visitante" : u === "ester" ? "Ester" : "Diana"),
        enviadoPor: u,
        data: new Date().toISOString(),
      };
      if (!item.nome) return json({ erro: "Diga o nome do lugar." }, 400);
      if (tipo === "melhoria" && !item.porque) return json({ erro: "Escreva sua sugestão." }, 400);
      const { blobs } = await s.list({ prefix: PREFIX });
      if (blobs.length >= 300) return json({ erro: "A caixa de indicações está cheia. Tente mais tarde." }, 429);
      const id = Date.now().toString(36) + "-" + crypto.randomUUID().slice(0, 8);
      await s.setJSON(PREFIX + id, { ...item, id });
      return json({ ok: true }, 201);
    }
    if (u !== DONA) return json({ erro: "Só a Diana vê a caixa de indicações." }, 403);
    if (req.method === "GET") {
      const { blobs } = await s.list({ prefix: PREFIX });
      const itens = (await Promise.all(blobs.map((b) => s.get(b.key, { type: "json" })))).filter(Boolean);
      return json(itens.sort((a, b) => b.data.localeCompare(a.data)));
    }
    if (req.method === "DELETE") {
      const id = new URL(req.url).searchParams.get("id") || "";
      if (!/^[a-z0-9]+-[0-9a-f]{8}$/.test(id)) return json({ erro: "Indicação não informada." }, 400);
      await s.delete(PREFIX + id);
      return json({ ok: true });
    }
    return json({ erro: "Método não suportado." }, 405);
  } catch (e) {
    console.error(e);
    return json({ erro: "Algo deu errado no servidor. Tente de novo." }, 500);
  }
};

export const config = {
  path: "/api/sugestoes",
  rateLimit: { action: "rate_limit", aggregateBy: ["ip", "domain"], windowSize: 60, windowLimit: 30 },
};
