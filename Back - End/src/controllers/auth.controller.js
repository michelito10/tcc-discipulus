import nodemailer from "nodemailer";
import { v4 as uuidv4 } from "uuid";
import fs from "fs";
import path from "path";
import supabase from "../config/db.js";

// salva tokens temporários
const tokensPath = path.join("src", "auth_tokens.json");
if (!fs.existsSync(tokensPath)) fs.writeFileSync(tokensPath, "{}");

function salvarToken(email, token) {
  const data = JSON.parse(fs.readFileSync(tokensPath));
  data[token] = email;
  fs.writeFileSync(tokensPath, JSON.stringify(data, null, 2));
}

export async function cadastrar(req, res) {
  try {
    const { nome, email, senha, telefone, tipo_usuario } = req.body;

    // SALVANDO NO BANCO
    const { data, error } = await supabase
      .from("usuarios")
      .insert([
        {
          nome,
          email,
          senha,
          telefone,
          tipo_usuario
        }
      ]);

    if (error) {
      console.log("ERRO AO INSERIR:", error);
      return res.status(400).json({ erro: "Erro ao cadastrar usuário" });
    }

    return res.status(200).json({ mensagem: "Cadastrado com sucesso!" });

  } catch (err) {
    console.log(err);
    return res.status(500).json({ erro: "Erro interno" });
  }
}
