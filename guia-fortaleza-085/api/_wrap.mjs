// Adapta as funções da Netlify ao formato da Vercel (Request -> Response),
// com um limite simples de pedidos por minuto e por IP, como na Netlify.
import "../netlify/lib/blobs.mjs";
const hits = new Map();
export function wrap(handler, limite) {
  const h = async (req) => {
    if (req.method === "GET") return handler(req); // só envios (login, avaliação, edição) contam no limite
    const ip = (req.headers.get("x-forwarded-for") || "").split(",")[0].trim() || "?";
    const agora = Math.floor(Date.now() / 60000);
    const k = ip + ":" + agora;
    const n = (hits.get(k) || 0) + 1;
    hits.set(k, n);
    if (hits.size > 5000) for (const key of hits.keys()) if (!key.endsWith(":" + agora)) hits.delete(key);
    if (n > limite) return new Response(JSON.stringify({ error: "Muitas tentativas. Espere um minuto." }), { status: 429, headers: { "content-type": "application/json" } });
    return handler(req);
  };
  return { GET: h, POST: h, PUT: h, DELETE: h };
}
