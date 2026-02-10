import supabase from "../config/db.js"; // AGORA É SUPABASE, NÃO POOL!

// =============================
// 📌 Cadastrar Usuário
// =============================
export const cadastrarUsuario = async (req, res) => {
  const { nome, email, senha, telefone } = req.body;

  try {
    const { data, error } = await supabase
      .from("usuarios")
      .insert([
        { nome, email, senha, telefone } // sem criptografia, como pediu
      ])
      .select()
      .single();

    if (error) throw error;

    res.status(201).json({ mensagem: "Usuário cadastrado com sucesso!", data });

  } catch (error) {
    console.error("🔥 Erro ao cadastrar:", error);
    res.status(500).json({ mensagem: "Erro ao cadastrar usuário." });
  }
};

// =============================
// 📌 Listar Usuários
// =============================
export const listarUsuario = async (req, res) => {
  try {
    const { data, error } = await supabase
      .from("usuarios")
      .select("*");

    if (error) throw error;

    res.status(200).json(data);

  } catch (error) {
    console.error("Erro ao listar usuários:", error);
    res.status(500).json({ mensagem: "Erro ao listar usuários." });
  }
};

// =============================
// 📌 Atualizar Usuário
// =============================
export const atualizarUsuario = async (req, res) => {
  const { id } = req.params;
  const { nome, email, senha } = req.body;

  try {
    const { data, error } = await supabase
      .from("usuarios")
      .update({ nome, email, senha })
      .eq("id", id)
      .select()
      .single();

    if (error) {
      if (error.code === "PGRST116") {
        return res.status(404).json({ mensagem: "Usuário não encontrado." });
      }
      throw error;
    }

    res.json({ mensagem: "Usuário atualizado com sucesso!", data });

  } catch (error) {
    console.error("Erro ao atualizar usuário:", error);
    res.status(500).json({ mensagem: "Erro ao atualizar usuário." });
  }
};

// =============================
// 📌 Deletar Usuário
// =============================
export const deletarUsuario = async (req, res) => {
  const { id } = req.params;

  try {
    const { error } = await supabase
      .from("usuarios")
      .delete()
      .eq("id", id);

    if (error) throw error;

    res.json({ mensagem: "Usuário deletado com sucesso!" });

  } catch (error) {
    console.error("Erro ao deletar:", error);
    res.status(500).json({ mensagem: "Erro ao deletar usuário." });
  }
};

// =============================
// 📌 Login
// =============================
export const loginUsuario = async (req, res) => {
  const { email, senha } = req.body;

  try {
    const { data, error } = await supabase
      .from("usuarios")
      .select("*")
      .eq("email", email)
      .eq("senha", senha) // bcrypt só depois
      .single();

    if (error || !data) {
      return res.status(401).json({ mensagem: "Email ou senha inválidos!" });
    }

    return res.status(200).json({
      mensagem: "Login bem-sucedido!",
      nome: data.nome,
      tipo_usuario: data.tipo_usuario
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({ mensagem: "Erro no servidor." });
  }
};