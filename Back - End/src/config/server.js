import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

import userRoutes from '../routes/user.routes.js';
import cursosRoutes from "../routes/cursos.routes.js";
import videosRoutes from "../routes/videos.routes.js";
import certificadosRoutes from "../routes/certificados.routes.js";
import authRoutes from "../routes/auth.routes.js";

dotenv.config();

const app = express();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use("/uploads", express.static(path.resolve("src/uploads")));
app.use("/uploads", express.static(path.join(__dirname, "src/uploads")));

app.use(cors());
app.use(express.json());

app.use('/usuarios', userRoutes);
app.use('/cursos', cursosRoutes);
app.use('/videos', videosRoutes);
app.use("/certificados", certificadosRoutes);
app.use("/auth", authRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});