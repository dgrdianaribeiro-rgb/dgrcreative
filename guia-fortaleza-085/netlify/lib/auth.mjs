import { getStore } from "@netlify/blobs";
import { scryptSync, randomBytes, timingSafeEqual, createHash } from "node:crypto";

// Acessos do guia. O login é o nome; cada uma cria a própria senha no primeiro acesso.
export const USUARIOS = { diana: "Diana", ester: "Ester" };
// Visitante: sem senha, só olha a lista de lugares (nada pessoal, não edita).
export const VISITANTE = "visitante";
const DIAS = 180;

export const store = () => getStore({ name: "durnenes", consistency: "strong" });
const hashToken = (t) => createHash("sha256").update(t).digest("hex");
const hashSenha = (senha, sal) => scryptSync(senha, sal, 64).toString("hex");

export function normUsuario(u) {
  const k = String(u || "").normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().trim();
  return USUARIOS[k] ? k : null;
}

export async function conta(s, u) {
  return s.get("usuarios/" + u, { type: "json" });
}

export function senhaConfere(rec, senha) {
  if (!rec?.hash || typeof senha !== "string") return false;
  const a = Buffer.from(hashSenha(senha, rec.sal), "hex"), b = Buffer.from(rec.hash, "hex");
  return a.length === b.length && timingSafeEqual(a, b);
}

export function validaSenha(senha) {
  if (typeof senha !== "string" || senha.length < 4) throw new Error("A senha precisa ter pelo menos 4 caracteres.");
  if (senha.length > 100) throw new Error("A senha pode ter no máximo 100 caracteres.");
}

export async function gravaSenha(s, u, senha, versaoAnterior = 0) {
  const sal = randomBytes(16).toString("hex");
  const rec = { sal, hash: hashSenha(senha, sal), versao: versaoAnterior + 1, alterada: new Date().toISOString() };
  await s.setJSON("usuarios/" + u, rec);
  return rec;
}

export async function novaSessao(s, u, versao) {
  const token = randomBytes(32).toString("hex");
  await s.setJSON("sessoes/" + hashToken(token), { usuario: u, versao, criada: Date.now() });
  return token;
}

export async function apagaSessao(s, token) {
  if (token) await s.delete("sessoes/" + hashToken(token));
}

export const tokenDe = (req) => (req.headers.get("authorization") || "").replace(/^Bearer\s+/i, "").trim();

// Devolve "diana", "ester", "visitante" ou null. Sessões caem quando a senha é trocada (versão muda) ou após 180 dias.
export async function usuarioDe(req, s = store()) {
  const token = tokenDe(req);
  if (!/^[0-9a-f]{64}$/.test(token)) return null;
  const ses = await s.get("sessoes/" + hashToken(token), { type: "json" });
  if (!ses || Date.now() - ses.criada > DIAS * 864e5) return null;
  if (ses.usuario === VISITANTE) return VISITANTE;
  if (!USUARIOS[ses.usuario]) return null;
  const rec = await conta(s, ses.usuario);
  if (!rec || rec.versao !== ses.versao) return null;
  return ses.usuario;
}
