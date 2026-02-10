import express from "express";
import multer from "multer";
import path from "path";
import { fileURLToPath } from "url";

const router = express.Router();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// pasta onde vai salvar os vídeos
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, path.join(__dirname, "../uploads/videos"));
  },
  filename: (req, file, cb) => {
    const unique = Date.now() + "-" + Math.round(Math.random() * 1e9);
    cb(null, unique + path.extname(file.originalname));
  },
});

const upload = multer({ storage });

// rota para upload
router.post("/upload", upload.single("video"), (req, res) => {
  if (!req.file) {
    return res.status(400).json({ erro: "Nenhum vídeo enviado!" });
  }

  return res.json({
    mensagem: "Upload concluído!",
    arquivo: req.file.filename,
  });
});

// rota para listar vídeos
router.get("/", (req, res) => {
  res.json({ rota: "Lista de vídeos será implementada depois" });
});

export default router;