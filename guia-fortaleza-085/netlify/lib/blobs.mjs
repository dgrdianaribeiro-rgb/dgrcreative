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
  let doc = null, etag = null, loading = null, ops = [], chain = Promise.resolve(), pending = null;

  async function load() {
    const { get } = await import("@vercel/blob");
    const r = await get(path, { access: "private", useCache: false });
    if (!r || r.statusCode !== 200) {
      // Primeira vez na Vercel: começa com os dados trazidos da Netlify, se vierem junto na publicação.
      doc = {}; etag = null;
      try { doc = (await import("./dados-importados.json", { with: { type: "json" } })).default; } catch {}
      return;
    }
    doc = JSON.parse((await new Response(r.stream).text()) || "{}");
    etag = r.blob.etag || null;
  }
  const ready = () => (loading ??= load());
  const apply = (op, d) => (op[0] === "set" ? (d[op[1]] = op[2]) : delete d[op[1]]);

  async function flushOnce() {
    const { put } = await import("@vercel/blob");
    for (let i = 0; ; i++) {
      const n = ops.length;
      try {
        const r = await put(path, JSON.stringify(doc), {
          access: "private", contentType: "application/json", addRandomSuffix: false,
          ...(etag ? { ifMatch: etag } : { allowOverwrite: false }),
        });
        etag = r.etag || null;
        ops = ops.slice(n);
        return;
      } catch (e) {
        // Outra visita gravou antes: recarrega e reaplica as mudanças desta.
        if (i >= 4 || !/precondition|exist|etag|412|409/i.test(String(e?.name) + " " + String(e?.message))) throw e;
        const mine = ops;
        await load();
        for (const op of mine) apply(op, doc);
      }
    }
  }
  function flush() {
    if (!pending) {
      pending = chain.then(() => { pending = null; return flushOnce(); });
      chain = pending.catch(() => {});
    }
    return pending;
  }
  async function write(op) { await ready(); apply(op, doc); ops.push(op); await flush(); }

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
