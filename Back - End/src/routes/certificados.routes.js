import express from "express";
import { gerarCertificado } from "../controllers/certificados.controller.js";

const router = express.Router();

router.post("/gerar", gerarCertificado);

export default router;