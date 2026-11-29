
import multer from "multer";

const armazenamento = multer.memoryStorage();

function validarImagem(req, file, callback) {
  const formatosPermitidos = [
    "image/jpeg",
    "image/png",
    "image/webp"
  ];

  if (!formatosPermitidos.includes(file.mimetype)) {
    return callback(
      new Error("Formato inválido. Envie uma imagem JPEG, PNG ou WebP.")
    );
  }

  callback(null, true);
}

const uploadImagem = multer({
  storage: armazenamento,
  limits: {
    fileSize: 10 * 1024 * 1024
  },
  fileFilter: validarImagem
});

export default uploadImagem;
