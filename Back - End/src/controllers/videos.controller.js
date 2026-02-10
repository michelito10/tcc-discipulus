export const uploadVideo = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ msg: "Nenhum vídeo enviado." });
    }

    const videoPath = `/uploads/videos/${req.file.filename}`;

    res.json({
      msg: "Vídeo enviado com sucesso!",
      path: videoPath,
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Erro no upload do vídeo." });
  }
};