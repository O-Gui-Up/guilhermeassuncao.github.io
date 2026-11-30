
import ConteudoPortfolio from "../models/ConteudoPortfolio.js";

export async function cadastrarConteudo(dados, idUsuario, supabase) {
  const conteudo = new ConteudoPortfolio(dados);

  const { data, error } = await supabase
    .from("conteudos_portfolio")
    .insert({
      secao: conteudo.secao,
      bimestre: conteudo.bimestre,
      area_conhecimento: conteudo.area_conhecimento,
      materia: conteudo.materia,
      descricao: conteudo.descricao,
      id_usuario: idUsuario
    })
    .select()
    .single();

  if (error) {
    const erroBanco = new Error(error.message);
    erroBanco.status = 500;

    throw erroBanco;
  }

  return data;
}

export async function listarConteudos(supabase) {
  const { data, error } = await supabase
    .from("conteudos_portfolio")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    const erroBanco = new Error(error.message);
    erroBanco.status = 500;

    throw erroBanco;
  }

  return data;
}

export async function buscarConteudoPorId(id, supabase) {
  const { data, error } = await supabase
    .from("conteudos_portfolio")
    .select("*")
    .eq("id", id)
    .maybeSingle();

  if (error) {
    const erroBanco = new Error(error.message);
    erroBanco.status = 500;

    throw erroBanco;
  }

  if (!data) {
    const erro = new Error("Conteúdo não encontrado.");
    erro.status = 404;

    throw erro;
  }

  return data;
}

export async function atualizarConteudo(id, dados, idUsuario, supabase) {
  const conteudo = new ConteudoPortfolio(dados);

  const { data, error } = await supabase
    .from("conteudos_portfolio")
    .update({
      secao: conteudo.secao,
      bimestre: conteudo.bimestre,
      area_conhecimento: conteudo.area_conhecimento,
      materia: conteudo.materia,
      descricao: conteudo.descricao
    })
    .eq("id", id)
    .eq("id_usuario", idUsuario)
    .select()
    .maybeSingle();

  if (error) {
    const erroBanco = new Error(error.message);
    erroBanco.status = 500;

    throw erroBanco;
  }

  if (!data) {
    const erro = new Error("Conteúdo não encontrado.");
    erro.status = 404;

    throw erro;
  }

  return data;
}

export async function excluirConteudo(id, idUsuario, supabase) {
  // 1. Verifica se o conteúdo existe e pertence ao usuário
  const { data: conteudo, error: erroConteudo } = await supabase
    .from("conteudos_portfolio")
    .select("id")
    .eq("id", id)
    .eq("id_usuario", idUsuario)
    .maybeSingle();

  if (erroConteudo) {
    const erro = new Error("Não foi possível consultar o conteúdo.");
    erro.status = 500;

    throw erro;
  }

  if (!conteudo) {
    const erro = new Error("Conteúdo não encontrado.");
    erro.status = 404;

    throw erro;
  }

  // 2. Busca as imagens associadas ao conteúdo
  const { data: imagens, error: erroImagens } = await supabase
    .from("imagens")
    .select("id, url")
    .eq("id_conteudo", id);

  if (erroImagens) {
    const erro = new Error("Não foi possível consultar as imagens do conteúdo.");
    erro.status = 500;

    throw erro;
  }

  // 3. Identifica e valida os caminhos dos arquivos no Storage
  const prefixo = "/storage/v1/object/public/portfolio-imagens/";
  const urlSupabase = process.env.SUPABASE_URL;

  if (!urlSupabase) {
    const erro = new Error("A URL do Supabase não está configurada.");
    erro.status = 500;
    throw erro;
  }

  let urlBase;

  try {
    urlBase = new URL(urlSupabase);
  } catch {
    const erro = new Error("A URL do Supabase configurada é inválida.");
    erro.status = 500;
    throw erro;
  }

  const caminhosArquivos = imagens.map((imagem) => {
    try {
      const urlImagem = new URL(imagem.url);

      if (
        urlImagem.origin !== urlBase.origin ||
        !urlImagem.pathname.startsWith(prefixo)
      ) {
        throw new Error("URL fora do Storage esperado.");
      }

      const caminhoArquivo = decodeURIComponent(
        urlImagem.pathname.substring(prefixo.length)
      );

      const partesCaminho = caminhoArquivo.split("/");

      if (
        partesCaminho.length !== 2 ||
        partesCaminho[0] !== id ||
        !partesCaminho[1] ||
        partesCaminho[1] === "." ||
        partesCaminho[1] === ".." ||
        caminhoArquivo.includes("\\")
      ) {
        throw new Error("Caminho não pertence ao conteúdo.");
      }

      return caminhoArquivo;
    } catch {
      const erro = new Error(
        "Não foi possível identificar um caminho de imagem válido para este conteúdo."
      );
      erro.status = 500;
      throw erro;
    }
  });

  // 4. Remove os arquivos do Supabase Storage
  if (caminhosArquivos.length > 0) {
    const {
      data: arquivosRemovidos,
      error: erroRemocao
    } = await supabase
      .storage
      .from("portfolio-imagens")
      .remove(caminhosArquivos);

    if (erroRemocao) {
      const erro = new Error(
        "Não foi possível remover as imagens do Storage. O conteúdo não foi excluído."
      );
      erro.status = 500;

      throw erro;
    }

    const caminhosRemovidos = new Set(
      (arquivosRemovidos || []).map((arquivo) => arquivo.name)
    );

    const todosArquivosRemovidos = caminhosArquivos.every(
      (caminho) => caminhosRemovidos.has(caminho)
    );

    if (!todosArquivosRemovidos) {
      const erro = new Error(
        "O Supabase não confirmou a remoção de todas as imagens. O conteúdo não foi excluído."
      );
      erro.status = 500;

      throw erro;
    }
  }

  // 5. Exclui o conteúdo do banco de dados
  const { data, error } = await supabase
    .from("conteudos_portfolio")
    .delete()
    .eq("id", id)
    .eq("id_usuario", idUsuario)
    .select()
    .maybeSingle();

  if (error) {
    const erro = new Error(
      "As imagens foram removidas, mas não foi possível excluir o conteúdo do banco de dados."
    );
    erro.status = 500;

    throw erro;
  }

  if (!data) {
    const erro = new Error("Conteúdo não encontrado.");
    erro.status = 404;

    throw erro;
  }

  return data;
}
