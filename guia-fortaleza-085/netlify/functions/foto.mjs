// Entrega uma foto do Google sem expor a chave: pede o endereço da imagem
// à Places API (New) e redireciona o navegador para ele.
export default async (req) => {
  const key = Netlify.env.get("GOOGLE_PLACES_KEY");
  if (!key) return new Response("Google não configurado", { status: 503 });

  const url = new URL(req.url);
  const name = url.searchParams.get("n") || "";
  if (!/^places\/[A-Za-z0-9_-]+\/photos\/[A-Za-z0-9_-]+$/.test(name)) return new Response("Foto inválida", { status: 400 });
  const w = Math.min(1600, Math.max(200, parseInt(url.searchParams.get("w") || "1200", 10) || 1200));

  const r = await fetch(`https://places.googleapis.com/v1/${name}/media?maxWidthPx=${w}&skipHttpRedirect=true`, {
    headers: { "X-Goog-Api-Key": key },
  });
  if (!r.ok) return new Response("Foto indisponível", { status: 404 });
  const { photoUri } = await r.json();
  if (!photoUri) return new Response("Foto indisponível", { status: 404 });

  return new Response(null, { status: 302, headers: { location: photoUri, "cache-control": "public, max-age=3600" } });
};

export const config = {
  path: "/api/foto",
  rateLimit: { action: "rate_limit", aggregateBy: ["ip", "domain"], windowSize: 60, windowLimit: 200 },
};
