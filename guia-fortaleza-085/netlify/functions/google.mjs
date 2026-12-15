import { getStore } from "../lib/blobs.mjs";
import { usuarioDe } from "../lib/auth.mjs";

// Busca o lugar no Google (Places API New) e devolve fotos, nota e comentários.
// Só o place_id fica guardado no banco; fotos e comentários vêm sempre do Google na hora.
const FORTALEZA = { latitude: -3.7319, longitude: -38.5267 };
const PREFIX = "locais/";
const DETAIL_FIELDS = [
  "id", "displayName", "formattedAddress", "rating", "userRatingCount",
  "googleMapsUri", "websiteUri", "nationalPhoneNumber", "photos", "reviews",
].join(",");

const json = (body, status = 200, cache = "no-store") =>
  new Response(JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json; charset=utf-8", "cache-control": cache },
  });

async function findPlaceId(rec, key) {
  const textQuery = `${rec.buscaGoogle || `${rec.nome}, ${rec.bairro}`}, Fortaleza - CE`;
  const r = await fetch("https://places.googleapis.com/v1/places:searchText", {
    method: "POST",
    headers: { "content-type": "application/json", "X-Goog-Api-Key": key, "X-Goog-FieldMask": "places.id" },
    body: JSON.stringify({
      textQuery,
      languageCode: "pt-BR",
      regionCode: "BR",
      pageSize: 1,
      locationBias: { circle: { center: FORTALEZA, radius: 30000 } },
    }),
  });
  if (!r.ok) throw new Error(`searchText ${r.status}: ${await r.text()}`);
  const j = await r.json();
  return j.places?.[0]?.id || "none";
}

export default async (req) => {
  if (!(await usuarioDe(req))) return json({ erro: "Entre com seu nome e senha." }, 401);
  const key = Netlify.env.get("GOOGLE_PLACES_KEY");
  if (!key) return json({ configurado: false });

  const id = new URL(req.url).searchParams.get("id");
  if (!id || !/^[0-9a-f-]{36}$/.test(id)) return json({ erro: "Lugar não informado." }, 400);

  const s = getStore({ name: "durnenes", consistency: "strong" });
  const rec = await s.get(PREFIX + id, { type: "json" });
  if (!rec) return json({ erro: "Esse lugar não existe mais." }, 404);

  try {
    let pid = rec.googlePlaceId;
    if (!pid) {
      pid = await findPlaceId(rec, key);
      const atual = await s.get(PREFIX + id, { type: "json" });
      if (atual) await s.setJSON(PREFIX + id, { ...atual, googlePlaceId: pid });
    }
    if (pid === "none") return json({ configurado: true, encontrado: false });

    const d = await fetch(`https://places.googleapis.com/v1/places/${encodeURIComponent(pid)}?languageCode=pt-BR&regionCode=BR`, {
      headers: { "X-Goog-Api-Key": key, "X-Goog-FieldMask": DETAIL_FIELDS },
    });
    if (d.status === 404) {
      const atual = await s.get(PREFIX + id, { type: "json" });
      if (atual) await s.setJSON(PREFIX + id, { ...atual, googlePlaceId: null });
      return json({ configurado: true, encontrado: false });
    }
    if (!d.ok) throw new Error(`details ${d.status}: ${await d.text()}`);
    const p = await d.json();

    return json(
      {
        configurado: true,
        encontrado: true,
        nome: p.displayName?.text || rec.nome,
        endereco: p.formattedAddress || "",
        nota: p.rating ?? null,
        avaliacoes: p.userRatingCount ?? 0,
        mapa: p.googleMapsUri || null,
        site: p.websiteUri || null,
        telefone: p.nationalPhoneNumber || null,
        fotos: (p.photos || []).slice(0, 8).map((f) => ({
          src: `/api/foto?n=${encodeURIComponent(f.name)}`,
          credito: (f.authorAttributions || []).map((a) => ({ nome: a.displayName, link: a.uri })),
        })),
        comentarios: (p.reviews || []).map((r) => ({
          autor: r.authorAttribution?.displayName || "Usuário do Google",
          foto: r.authorAttribution?.photoUri || null,
          link: r.authorAttribution?.uri || null,
          nota: r.rating ?? null,
          quando: r.relativePublishTimeDescription || "",
          texto: r.text?.text || r.originalText?.text || "",
        })),
      },
      200,
      "private, max-age=900"
    );
  } catch (e) {
    console.error(e);
    return json({ configurado: true, erro: "O Google não respondeu agora. Tente de novo em instantes." }, 502);
  }
};

export const config = {
  path: "/api/google",
  rateLimit: { action: "rate_limit", aggregateBy: ["ip", "domain"], windowSize: 60, windowLimit: 60 },
};
