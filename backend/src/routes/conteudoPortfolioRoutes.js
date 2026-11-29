
import { Router } from "express";

import {
  criarConteudo,
  obterConteudos,
  obterConteudoPorId,
  editarConteudo,
  removerConteudo
} from "../controllers/ConteudoPortfolioController.js";

import {
  criarImagem,
  obterImagens,
  removerImagem
} from "../controllers/ImagemPortfolioController.js";

import { autenticarUsuario } from "../middlewares/autenticarUsuario.js";
import uploadImagem from "../middlewares/uploadImagem.js";

const router = Router();

// Listagem pública de todos os conteúdos
router.get("/", obterConteudos);

// Consulta pública de um conteúdo específico
router.get("/:id", obterConteudoPorId);

// Consulta pública das imagens de um conteúdo
router.get("/:id/imagens", obterImagens);

// Exclusão protegida de uma imagem
router.delete(
  "/:id/imagens/:idImagem",
  autenticarUsuario,
  removerImagem
);

// Cadastro protegido de conteúdo
router.post("/", autenticarUsuario, criarConteudo);

// Envio protegido de imagem
router.post(
  "/:id/imagens",
  autenticarUsuario,
  uploadImagem.single("imagem"),
  criarImagem
);

// Edição protegida
router.put("/:id", autenticarUsuario, editarConteudo);

// Exclusão protegida
router.delete("/:id", autenticarUsuario, removerConteudo);

export default router;
