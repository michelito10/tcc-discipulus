import express from 'express';
import { cadastrarUsuario, listarUsuario, atualizarUsuario, deletarUsuario, loginUsuario } from '../controllers/user.controller.js';

const router = express.Router();

router.post('/cadastro', cadastrarUsuario);
router.get('/', listarUsuario);
router.put('/:id', atualizarUsuario);
router.delete('/:id', deletarUsuario);
router.post('/login', loginUsuario);

export default router;