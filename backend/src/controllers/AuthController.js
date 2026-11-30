
import { createClient } from "@supabase/supabase-js";

const supabaseAuth = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_ANON_KEY,
  {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
      detectSessionInUrl: false
    }
  }
);

export async function realizarLogin(req, res) {
  try {
    const { email, senha } = req.body;

    if (!email || !senha) {
      return res.status(400).json({
        erro: "Email e senha são obrigatórios."
      });
    }

    const { data, error } = await supabaseAuth.auth.signInWithPassword({
      email,
      password: senha
    });

    if (error || !data.user || !data.session) {
      return res.status(401).json({
        erro: "Email ou senha incorretos."
      });
    }

const usuarioAutorizado = process.env.SUPABASE_AUTHORIZED_USER_ID;

if (!usuarioAutorizado) {
  return res.status(500).json({
    erro: "Identificador da conta autorizada não configurado."
  });
}

if (data.user.id !== usuarioAutorizado) {
  return res.status(403).json({
    erro: "Esta conta não está autorizada a acessar o portfólio."
  });
}

    return res.status(200).json({
      mensagem: "Login realizado com sucesso.",
      dados: {
        usuario: {
          id: data.user.id,
          email: data.user.email
        },
        sessao: {
          access_token: data.session.access_token,
          refresh_token: data.session.refresh_token,
          expires_at: data.session.expires_at
        }
      }
    });

  } catch (error) {
    console.error("Erro ao realizar login:", error.message);

    return res.status(500).json({
      erro: "Ocorreu um erro interno ao realizar o login."
    });
  }
}

export async function realizarLogout(req, res) {
  try {
    const cabecalhoAutorizacao = req.headers.authorization;

    if (!cabecalhoAutorizacao?.startsWith("Bearer ")) {
      return res.status(401).json({
        erro: "Token de autenticação não informado."
      });
    }

    const accessToken = cabecalhoAutorizacao.slice(7);

    const resposta = await fetch(
      `${process.env.SUPABASE_URL}/auth/v1/logout?scope=local`,
      {
        method: "POST",
        headers: {
          apikey: process.env.SUPABASE_ANON_KEY,
          Authorization: `Bearer ${accessToken}`
        }
      }
    );

    if (!resposta.ok) {
      return res.status(401).json({
        erro: "Não foi possível encerrar a sessão."
      });
    }

    return res.status(200).json({
      mensagem: "Sessão encerrada com sucesso."
    });

  } catch (error) {
    console.error("Erro ao realizar logout:", error.message);

    return res.status(500).json({
      erro: "Ocorreu um erro interno ao encerrar a sessão."
    });
  }
}
