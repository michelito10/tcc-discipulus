import express from "express";
import upload from "../config/multer.js";
import {
  listarCursos,
  criarCurso,
  atualizarCurso,
  deletarCurso
} from "../controllers/cursos.controller.js";

const router = express.Router();

router.get("/", listarCursos);

router.post(
  "/",
  upload.fields([{ name: "video", maxCount: 1 }]),
  criarCurso
);

router.put(
  "/:id",
  upload.fields([{ name: "video", maxCount: 1 }]),
  atualizarCurso
);

router.delete("/:id", deletarCurso);

export default router;
