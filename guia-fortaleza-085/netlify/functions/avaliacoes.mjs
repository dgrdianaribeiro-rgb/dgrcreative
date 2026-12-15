import { store, usuarioDe, USUARIOS } from "../lib/auth.mjs";

// Base de avaliações (NPS) dos lugares — /api/avaliacoes
// POST  → qualquer pessoa logada (inclusive visitante) avalia um lugar:
//         { localId, nota: 0..10, achou, gostou, quem }
// GET   → só as proprietárias leem a base inteira (para calcular o NPS).
// DELETE ?id= → só as proprietárias apagam uma avaliação (spam, teste).
const PREFIX = "avaliacoes/";
const json = (body, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" },
  });
const txt = (v, max) => (typeof v === "string" ? v.trim().slice(0, max) : "");
const dona = (u) => Object.prototype.hasOwnProperty.call(USUARIOS, u);

export default async (req) => {
  const s = store();
  const u = await usuarioDe(req, s);
  if (!u) return json({ erro: "Entre no guia para avaliar." }, 401);
  try {
    if (req.method === "POST") {
      let b;
      try { b = await req.json(); } catch { return json({ erro: "Dados inválidos." }, 400); }
      const localId = txt(b.localId, 60);
      const lugar = localId && (await s.get("locais/" + localId, { type: "json" }));
      if (!lugar) return json({ erro: "Lugar não encontrado." }, 404);
      const nota = Number(b.nota);
      if (!Number.isInteger(nota) || nota < 0 || nota > 10) return json({ erro: "Escolha uma nota de 0 a 10." }, 400);
      const { blobs } = await s.list({ prefix: PREFIX });
      if (blobs.length >= 3000) return json({ erro: "A base de avaliações está cheia. Tente mais tarde." }, 429);
      const id = Date.now().toString(36) + "-" + crypto.randomUUID().slice(0, 8);
      await s.setJSON(PREFIX + id, {
        id, localId, lugar: lugar.nome, nota,
        achou: txt(b.achou, 600), gostou: txt(b.gostou, 600),
        quem: txt(b.quem, 40) || (dona(u) ? USUARIOS[u] : "Anônimo"),
        enviadoPor: u, data: new Date().toISOString(),
      });
      return json({ ok: true }, 201);
    }
    if (!dona(u)) return json({ erro: "Só as proprietárias veem as avaliações." }, 403);
    if (req.method === "GET") {
      const { blobs } = await s.list({ prefix: PREFIX });
      const itens = (await Promise.all(blobs.map((b) => s.get(b.key, { type: "json" })))).filter(Boolean);
      return json(itens.sort((a, b) => b.data.localeCompare(a.data)));
    }
    if (req.method === "DELETE") {
      const id = new URL(req.url).searchParams.get("id") || "";
      if (!/^[a-z0-9]+-[0-9a-f]{8}$/.test(id)) return json({ erro: "Avaliação não informada." }, 400);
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
  path: "/api/avaliacoes",
  rateLimit: { action: "rate_limit", aggregateBy: ["ip", "domain"], windowSize: 60, windowLimit: 30 },
};
