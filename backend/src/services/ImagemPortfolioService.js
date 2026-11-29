
import { randomUUID } from "node:crypto";

export async function cadastrarImagem(idConteudo, arquivo, idUsuario, supabase) {
  const { data: conteudo, error: erroConteudo } = await supabase
    .from("conteudos_portfolio")
    .select("id, secao")
    .eq("id", idConteudo)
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

  if (conteudo.secao !== "Projetos e Trabalhos Desenvolvidos") {
    const erro = new Error(
      "As imagens só podem ser adicionadas à seção Projetos e Trabalhos Desenvolvidos."
    );
    erro.status = 400;
    throw erro;
  }

  const extensoes = {
    "image/jpeg": "jpg",
    "image/png": "png",
    "image/webp": "webp"
  };

  const nomeArquivo = `${randomUUID()}.${extensoes[arquivo.mimetype]}`;
  const caminhoArquivo = `${idConteudo}/${nomeArquivo}`;

  const { error: erroUpload } = await supabase
    .storage
    .from("portfolio-imagens")
    .upload(caminhoArquivo, arquivo.buffer, {
      contentType: arquivo.mimetype,
      upsert: false
    });

  if (erroUpload) {
    const erro = new Error("Não foi possível enviar a imagem ao Storage.");
    erro.status = 500;
    throw erro;
  }

  const { data: dadosUrl } = supabase
    .storage
    .from("portfolio-imagens")
    .getPublicUrl(caminhoArquivo);

  const urlPublica = dadosUrl.publicUrl;

  const { data: imagem, error: erroRegistro } = await supabase
    .from("imagens")
    .insert({
      id_conteudo: idConteudo,
      url: urlPublica
    })
    .select()
    .single();

  if (erroRegistro) {
    const { error: erroRemocao } = await supabase
      .storage
      .from("portfolio-imagens")
      .remove([caminhoArquivo]);

    if (erroRemocao) {
      console.error(
        "Não foi possível remover o arquivo após falha no registro:",
        erroRemocao.message
      );
    }

    const erro = new Error("Não foi possível registrar a imagem no banco de dados.");
    erro.status = 500;
    throw erro;
  }

  return imagem;
}

// Lista as imagens associadas a um conteúdo
export async function listarImagens(idConteudo, supabase) {
  const { data, error } = await supabase
    .from("imagens")
    .select("*")
    .eq("id_conteudo", idConteudo)
    .order("created_at", { ascending: true });

  if (error) {
    const erro = new Error("Não foi possível consultar as imagens.");
    erro.status = 500;
    throw erro;
  }

  return data;
}


// Exclui uma imagem do Storage e do banco de dados


export async function excluirImagem(
  idConteudo,
  idImagem,
  idUsuario,
  supabase
) {
  // 1. Busca a imagem e verifica se pertence ao conteúdo e ao usuário
  const { data: imagem, error: erroConsulta } = await supabase
    .from("imagens")
    .select(`
      id,
      id_conteudo,
      url,
      conteudos_portfolio!inner(id_usuario)
    `)
    .eq("id", idImagem)
    .eq("id_conteudo", idConteudo)
    .eq("conteudos_portfolio.id_usuario", idUsuario)
    .maybeSingle();

  if (erroConsulta) {
    const erro = new Error("Não foi possível consultar a imagem.");
    erro.status = 500;
    throw erro;
  }

  if (!imagem) {
    const erro = new Error("Imagem não encontrada.");
    erro.status = 404;
    throw erro;
  }

  // 2. Identifica e valida a URL pública da imagem
  const prefixo = "/storage/v1/object/public/portfolio-imagens/";

  const urlSupabase = process.env.SUPABASE_URL;

  if (!urlSupabase) {
    const erro = new Error("A URL do Supabase não está configurada.");
    erro.status = 500;
    throw erro;
  }

  const urlBase = new URL(urlSupabase);
  const urlImagem = new URL(imagem.url);

  if (
    urlImagem.origin !== urlBase.origin ||
    !urlImagem.pathname.startsWith(prefixo)
  ) {
    const erro = new Error("A URL da imagem não pertence ao Storage esperado.");
    erro.status = 500;
    throw erro;
  }

  // 3. Extrai o caminho e verifica se pertence ao conteúdo correto
  let caminhoArquivo;

  try {
    caminhoArquivo = decodeURIComponent(
      urlImagem.pathname.substring(prefixo.length)
    );
  } catch {
    const erro = new Error("O caminho da imagem possui uma codificação inválida.");
    erro.status = 500;
    throw erro;
  }

  const partesCaminho = caminhoArquivo.split("/");

  if (
    partesCaminho.length !== 2 ||
    partesCaminho[0] !== idConteudo ||
    !partesCaminho[1] ||
    partesCaminho[1] === "." ||
    partesCaminho[1] === ".." ||
    caminhoArquivo.includes("\\")
  ) {
    const erro = new Error("O caminho da imagem não corresponde ao conteúdo informado.");
    erro.status = 500;
    throw erro;
  }

  // 4. Remove o arquivo do Supabase Storage
  const { error: erroRemocao } = await supabase
    .storage
    .from("portfolio-imagens")
    .remove([caminhoArquivo]);

  if (erroRemocao) {
    const erro = new Error("Não foi possível remover a imagem do Storage.");
    erro.status = 500;
    throw erro;
  }

  // 5. Remove o registro da tabela imagens
  const { error: erroExclusao } = await supabase
    .from("imagens")
    .delete()
    .eq("id", idImagem)
    .eq("id_conteudo", idConteudo);

  if (erroExclusao) {
    const erro = new Error(
      "O arquivo foi removido, mas não foi possível excluir seu registro."
    );
    erro.status = 500;
    throw erro;
  }

  return imagem;
}
