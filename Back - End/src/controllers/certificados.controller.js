import gerarCertificadoPDF from "../utils/certificadoTemplate.js";

export const gerarCertificado = async (req, res) => {
  const { nome, curso } = req.body;

  if (!nome || !curso) {
    return res.status(400).json({ error: "Nome e curso são obrigatórios!" });
  }

  try {
    const caminho = await gerarCertificadoPDF(nome, curso);
    return res.json({ caminho });

  } catch (error) {
    console.error("Erro ao gerar certificado:", error);
    return res.status(500).json({ error: "Erro ao gerar certificado!" });
  }
};