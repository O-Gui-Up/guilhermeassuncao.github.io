
import {
  cadastrarImagem,
  listarImagens,
  excluirImagem
} from "../services/ImagemPortfolioService.js";

import supabase from "../config/supabase.js";

export async function criarImagem(req, res) {
  try {
    if (!req.file) {
      return res.status(400).json({
        erro: "Nenhuma imagem foi enviada."
      });
    }

    const imagem = await cadastrarImagem(
      req.params.id,
      req.file,
      req.usuario.id,
      req.supabase
    );

    return res.status(201).json({
      mensagem: "Imagem cadastrada com sucesso.",
      dados: imagem
    });

  } catch (error) {
    console.error("Erro ao cadastrar imagem:", error.message);

    return res.status(error.status || 500).json({
      erro: error.message
    });
  }
}

export async function obterImagens(req, res) {
  try {
    const imagens = await listarImagens(
      req.params.id,
      supabase
    );

    return res.status(200).json({
      dados: imagens
    });

  } catch (error) {
    console.error("Erro ao consultar imagens:", error.message);

    return res.status(error.status || 500).json({
      erro: error.message
    });
  }
}

export async function removerImagem(req, res) {
  try {
const imagem = await excluirImagem(
  req.params.id,
  req.params.idImagem,
  req.usuario.id,
  req.supabase
);

    return res.status(200).json({
      mensagem: "Imagem excluída com sucesso.",
      dados: imagem
    });

  } catch (error) {
    console.error("Erro ao excluir imagem:", error.message);

    return res.status(error.status || 500).json({
      erro: error.message
    });
  }
}
