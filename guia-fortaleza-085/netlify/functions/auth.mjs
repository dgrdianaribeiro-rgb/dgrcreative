import { USUARIOS, VISITANTE, store, normUsuario, conta, senhaConfere, validaSenha, gravaSenha, novaSessao, apagaSessao, tokenDe, usuarioDe } from "../lib/auth.mjs";

// /api/auth
// GET  → quem está logado e quais contas já têm senha.
// POST { acao: "entrar", usuario, senha }        → entra (no 1º acesso, a senha digitada vira a senha da conta)
// POST { acao: "trocar", senhaAtual, novaSenha }  → troca a senha (derruba os outros aparelhos)
// POST { acao: "foto", foto: "data:image/jpeg;base64,..." | null } → troca a própria foto
// POST { acao: "sair" }
const json = (body, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" },
  });

export default async (req) => {
  const s = store();
  try {
    if (req.method === "GET") {
      const u = await usuarioDe(req, s);
      const temSenha = {};
      for (const k of Object.keys(USUARIOS)) temSenha[k] = !!(await conta(s, k))?.hash;
      const fotos = {};
      for (const k of Object.keys(USUARIOS)) fotos[k] = (await s.get("fotos/" + k)) || null;
      return json({ usuario: u, nome: u === VISITANTE ? "Visitante" : u ? USUARIOS[u] : null, temSenha, fotos });
    }
    if (req.method !== "POST") return json({ erro: "Método não suportado." }, 405);

    let b;
    try { b = await req.json(); } catch { return json({ erro: "Dados inválidos." }, 400); }

    if (b.acao === "entrar") {
      const u = normUsuario(b.usuario);
      if (!u) return json({ erro: "Login não encontrado. Use Diana ou Ester." }, 400);
      let rec = await conta(s, u);
      let primeira = false;
      if (!rec?.hash) {
        validaSenha(b.senha);
        rec = await gravaSenha(s, u, b.senha);
        primeira = true;
      } else if (!senhaConfere(rec, b.senha)) {
        return json({ erro: "Senha incorreta." }, 401);
      }
      const token = await novaSessao(s, u, rec.versao);
      return json({ token, usuario: u, nome: USUARIOS[u], primeira });
    }

    if (b.acao === "visitante") {
      const token = await novaSessao(s, VISITANTE, 0);
      return json({ token, usuario: VISITANTE, nome: "Visitante" });
    }

    if (b.acao === "trocar") {
      const u = await usuarioDe(req, s);
      if (!u || u === VISITANTE) return json({ erro: "Entre de novo para trocar a senha." }, 401);
      const rec = await conta(s, u);
      if (!senhaConfere(rec, b.senhaAtual)) return json({ erro: "A senha atual não confere." }, 400);
      validaSenha(b.novaSenha);
      const novo = await gravaSenha(s, u, b.novaSenha, rec.versao);
      const token = await novaSessao(s, u, novo.versao);
      return json({ token, usuario: u, nome: USUARIOS[u] });
    }

    if (b.acao === "foto") {
      // Cada dona troca só a própria foto (imagem pequena, já recortada no aparelho).
      const u = await usuarioDe(req, s);
      if (!u || u === VISITANTE) return json({ erro: "Entre com sua conta para trocar a foto." }, 401);
      if (b.foto === null) { await s.delete("fotos/" + u); return json({ ok: true, foto: null }); }
      const f = String(b.foto || "");
      if (!/^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(f) || f.length > 200000)
        return json({ erro: "Foto inválida ou grande demais." }, 400);
      await s.set("fotos/" + u, f);
      return json({ ok: true, foto: f });
    }

    if (b.acao === "sair") {
      await apagaSessao(s, tokenDe(req));
      return json({ ok: true });
    }
    return json({ erro: "Ação desconhecida." }, 400);
  } catch (e) {
    const msg = e instanceof Error ? e.message : "";
    if (/senha/i.test(msg)) return json({ erro: msg }, 400);
    console.error(e);
    return json({ erro: "Algo deu errado no servidor. Tente de novo." }, 500);
  }
};

export const config = {
  path: "/api/auth",
  rateLimit: { action: "rate_limit", aggregateBy: ["ip", "domain"], windowSize: 60, windowLimit: 20 },
};
