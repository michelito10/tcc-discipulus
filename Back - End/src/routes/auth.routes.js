import express from "express";
import { cadastrar } from "../controllers/auth.controller.js";

const router = express.Router();

router.post("/cadastrar", cadastrar);

export default router;
