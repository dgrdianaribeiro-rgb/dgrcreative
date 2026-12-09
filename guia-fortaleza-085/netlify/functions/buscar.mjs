import { usuarioDe } from "../lib/auth.mjs";
// Busca um lugar no Google pelo que foi dito ou escrito em "Adicionar"
// e devolve até 3 opções já no formato do guia (nome, bairro, horário, dias, preço, categorias).
const FORTALEZA = { latitude: -3.7319, longitude: -38.5267 };
const FIELDS = [
  "id", "displayName", "formattedAddress", "addressComponents", "regularOpeningHours",
  "priceLevel", "priceRange", "types", "primaryType", "editorialSummary",
].map((f) => "places." + f).join(",");

const json = (body, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" },
  });

const DIA = ["Seg", "Ter", "Qua", "Qui", "Sex", "Sáb", "Dom"];
const hora = (t) =>
  t.replace(/ | /g, " ").replace(/(\d{1,2}):(\d{2})/g, (_, h, m) => `${+h}h${m === "00" ? "" : m}`).replace(/\s*[–-]\s*/g, "–").trim();

function horarios(oh) {
  const linhas = oh?.weekdayDescriptions;
  if (!Array.isArray(linhas) || linhas.length !== 7) return { horario: "", dias: null };
  const vals = linhas.map((l) => {
    const v = l.slice(l.indexOf(":") + 1).trim();
    return /fechado/i.test(v) ? null : /24 horas/i.test(v) ? "24h" : hora(v);
  });
  const grupos = [];
  vals.forEach((v, i) => {
    const g = grupos[grupos.length - 1];
    if (g && g.v === v) g.fim = i;
    else grupos.push({ v, ini: i, fim: i });
  });
  const horario = grupos
    .filter((g) => g.v)
    .map((g) => `${g.ini === g.fim ? DIA[g.ini] : `${DIA[g.ini]}–${DIA[g.fim]}`} ${g.v}`)
    .join(" · ");
  // weekdayDescriptions começa na segunda; no guia 0 = domingo.
  const dias = vals.map((v, i) => (v ? (i + 1) % 7 : null)).filter((d) => d !== null).sort();
  return { horario, dias: dias.length ? dias : null };
}

const NIVEL = {
  PRICE_LEVEL_INEXPENSIVE: [25, 50],
  PRICE_LEVEL_MODERATE: [50, 100],
  PRICE_LEVEL_EXPENSIVE: [100, 180],
  PRICE_LEVEL_VERY_EXPENSIVE: [180, 300],
};
function preco(p) {
  const a = Number(p.priceRange?.startPrice?.units), b = Number(p.priceRange?.endPrice?.units);
  if (Number.isFinite(a) && a > 0) return [Math.round(a), Math.round(Number.isFinite(b) && b >= a ? b : a)];
  return NIVEL[p.priceLevel] || [null, null];
}

function categorias(types = []) {
  const t = new Set(types);
  const has = (...k) => k.some((x) => t.has(x));
  const c = [];
  if (has("bar", "pub", "wine_bar", "cocktail_bar", "night_club", "bar_and_grill", "brewery", "beer_garden", "karaoke")) c.push("bar");
  if (has("cafe", "coffee_shop", "bakery", "cafeteria", "tea_house", "dessert_shop", "confectionery", "breakfast_restaurant", "brunch_restaurant", "ice_cream_shop"))
    c.push("cafe");
  if (has("fine_dining_restaurant")) c.push("esp");
  if (has("museum", "art_gallery", "tourist_attraction", "park", "movie_theater", "performing_arts_theater", "cultural_center", "beach", "planetarium", "historical_landmark", "concert_hall", "event_venue"))
    c.push("cultura");
  if (!c.length && [...t].some((x) => /restaurant|food|pizza|steak|sushi|hamburger|meal/.test(x))) c.push("trad");
  return c;
}

function bairro(comps = []) {
  const pick = (k) => comps.find((c) => c.types?.includes(k))?.longText;
  return pick("sublocality_level_1") || pick("sublocality") || pick("neighborhood") || "";
}

export default async (req) => {
  const u = await usuarioDe(req);
  if (!u) return json({ erro: "Entre com seu nome e senha." }, 401);
  if (u === "visitante") return json({ erro: "Visitante só pode olhar a lista." }, 403);
  const key = Netlify.env.get("GOOGLE_PLACES_KEY");
  if (!key) return json({ configurado: false, opcoes: [] });

  const q = (new URL(req.url).searchParams.get("q") || "").trim().slice(0, 160);
  if (q.length < 2) return json({ erro: "Diga ou escreva o nome do lugar." }, 400);

  try {
    const r = await fetch("https://places.googleapis.com/v1/places:searchText", {
      method: "POST",
      headers: { "content-type": "application/json", "X-Goog-Api-Key": key, "X-Goog-FieldMask": FIELDS },
      body: JSON.stringify({
        textQuery: `${q}, Fortaleza - CE`,
        languageCode: "pt-BR",
        regionCode: "BR",
        pageSize: 3,
        locationBias: { circle: { center: FORTALEZA, radius: 30000 } },
      }),
    });
    if (!r.ok) throw new Error(`searchText ${r.status}: ${await r.text()}`);
    const j = await r.json();
    const opcoes = (j.places || []).map((p) => {
      const [precoMin, precoMax] = preco(p);
      return {
        googlePlaceId: p.id,
        nome: p.displayName?.text || "",
        endereco: p.formattedAddress || "",
        bairro: bairro(p.addressComponents),
        ...horarios(p.regularOpeningHours),
        precoMin,
        precoMax,
        categorias: categorias(p.types),
        descricao: p.editorialSummary?.text || "",
      };
    });
    return json({ configurado: true, opcoes });
  } catch (e) {
    console.error(e);
    return json({ erro: "O Google não respondeu agora. Preencha à mão ou tente de novo." }, 502);
  }
};

export const config = {
  path: "/api/buscar",
  rateLimit: { action: "rate_limit", aggregateBy: ["ip", "domain"], windowSize: 60, windowLimit: 30 },
};
