import supabase from "../config/db.js";

export const listarCursos = async (req, res) => {
  const { data, error } = await supabase
    .from("cursos")
    .select("*");

  if (error) return res.status(500).json({ error });

  return res.json(data);
};

export const criarCurso = async (req, res) => {
  const { titulo, descricao, nivel } = req.body;
  const videoNome = req.files?.video ? req.files.video[0].filename : null;

  if (!titulo || !descricao || !nivel) {
    return res.status(400).json({ msg: "Campos obrigatórios faltando!" });
  }

  const { data, error } = await supabase
    .from("cursos")
    .insert([
      {
        titulo,
        descricao,
        nivel,
        video_url: videoNome
      }
    ])
    .select()
    .single();

  if (error) return res.status(500).json({ error });

  return res.json(data);
};

export const atualizarCurso = async (req, res) => {
  const { id } = req.params;
  const { titulo, descricao, nivel } = req.body;

  const videoNome = req.files?.video ? req.files.video[0].filename : null;

  const updateData = { titulo, descricao, nivel };

  if (videoNome) updateData.video_url = videoNome;

  const { data, error } = await supabase
    .from("cursos")
    .update(updateData)
    .eq("id", id)
    .select()
    .single();

  if (error) return res.status(500).json({ error });

  return res.json(data);
};

export const deletarCurso = async (req, res) => {
  const { id } = req.params;

  const { error } = await supabase
    .from("cursos")
    .delete()
    .eq("id", id);

  if (error) return res.status(500).json({ error });

  return res.json({ msg: "Curso deletado!" });
};
