// Armazenamento do guia. Na Netlify usa o Netlify Blobs; na Vercel guarda tudo
// num único arquivo JSON privado do Vercel Blob (poucas operações por visita,
// o que cabe no plano gratuito). A interface é a mesma do @netlify/blobs.
import { getStore as netlifyStore } from "@netlify/blobs";

const NA_VERCEL = !!process.env.VERCEL;
if (!globalThis.Netlify) globalThis.Netlify = { env: { get: (k) => process.env[k] } };

export function getStore(opts) {
  return NA_VERCEL ? docStore(opts.name) : netlifyStore(opts);
}

function docStore(name) {
  const path = name + ".json";
  let doc = null, etag = null, loading = null, ops = [], allOps = [], chain = Promise.resolve(), pending = null;

  async function load() {
    const { get } = await import("@vercel/blob");
    const r = await get(path, { access: "private", useCache: false });
    if (!r || r.statusCode !== 200) {
      // Primeira vez na Vercel: começa com os dados trazidos da Netlify, se vierem junto na publicação.
      doc = {}; etag = null;
      try { doc = (await import("./dados-importados.json", { with: { type: "json" } })).default; doc["meta/importado-netlify"] = new Date().toISOString(); } catch {}
      return;
    }
    doc = JSON.parse((await new Response(r.stream).text()) || "{}");
    etag = r.blob.etag || null;
    await importaSeFaltar();
  }
  // Se o guia na Vercel começou sem os dados da Netlify, troca o conteúdo pelos dados
  // importados uma única vez, mantendo senhas e sessões criadas aqui.
  async function importaSeFaltar() {
    const MARCA = "meta/importado-netlify";
    if (doc[MARCA]) return;
    let dados;
    try { dados = (await import("./dados-importados.json", { with: { type: "json" } })).default; } catch { return; }
    const novo = { ...dados };
    for (const [k, v] of Object.entries(doc)) if (k.startsWith("usuarios/") || k.startsWith("sessoes/")) novo[k] = v;
    novo[MARCA] = new Date().toISOString();
    const { put } = await import("@vercel/blob");
    try {
      await put(path, JSON.stringify(novo), { access: "private", contentType: "application/json", addRandomSuffix: false, allowOverwrite: true });
      doc = novo;
    } catch (e) { console.error("importação", e); }
  }
  const ready = () => (loading ??= load());
  const apply = (op, d) => (op[0] === "set" ? (d[op[1]] = op[2]) : delete d[op[1]]);

  async function flushOnce() {
    // Relê o arquivo logo antes de gravar e reaplica as mudanças desta visita,
    // para não apagar o que outra pessoa gravou nesse meio-tempo.
    const { get, put } = await import("@vercel/blob");
    const n = ops.length;
    const r = await get(path, { access: "private", useCache: false });
    if (r && r.statusCode === 200) {
      const fresh = JSON.parse((await new Response(r.stream).text()) || "{}");
      for (const op of allOps) apply(op, fresh);
      doc = fresh;
    }
    await put(path, JSON.stringify(doc), { access: "private", contentType: "application/json", addRandomSuffix: false, allowOverwrite: true });
    ops = ops.slice(n);
  }
  function flush() {
    if (!pending) {
      pending = chain.then(() => { pending = null; return flushOnce(); });
      chain = pending.catch(() => {});
    }
    return pending;
  }
  async function write(op) { await ready(); apply(op, doc); ops.push(op); allOps.push(op); await flush(); }

  return {
    async get(key, o = {}) {
      await ready();
      const v = doc[key];
      if (v === undefined) return null;
      return o.type === "json" ? JSON.parse(v) : v;
    },
    async set(key, value, o = {}) {
      await ready();
      if (o.onlyIfNew && key in doc) return { modified: false };
      await write(["set", key, String(value)]);
      return { modified: true };
    },
    async setJSON(key, value, o = {}) { return this.set(key, JSON.stringify(value), o); },
    async delete(key) { await ready(); if (key in doc) await write(["del", key]); },
    async list(o = {}) {
      await ready();
      const p = o.prefix || "";
      return { blobs: Object.keys(doc).filter((k) => k.startsWith(p)).map((key) => ({ key, etag: "" })), directories: [] };
    },
  };
}
