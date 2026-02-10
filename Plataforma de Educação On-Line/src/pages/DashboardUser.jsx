import React, { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import "../styles/DashboardUser.css";

function DashboardUser() {
  const [cursos, setCursos] = useState([]);
  const [busca, setBusca] = useState("");
  const [cursoSelecionado, setCursoSelecionado] = useState(null);
  const [podeGerarCertificado, setPodeGerarCertificado] = useState(false);

  const location = useLocation();

  // 👉 Carrega todos os cursos do banco
  useEffect(() => {
    fetch("http://localhost:5000/cursos")
      .then((res) => res.json())
      .then((data) => setCursos(data))
      .catch((err) => console.error("Erro ao buscar cursos:", err));
  }, []);

  // 👉 Lê o termo da busca vindo da URL (?search=xxxx)
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const termo = params.get("search") || "";
    setBusca(termo.toLowerCase());
  }, [location]);

  // 👉 Filtra cursos pelo título
  const cursosFiltrados = cursos.filter((curso) =>
    curso.titulo.toLowerCase().includes(busca)
  );

  const getVideoUrl = (nomeDoArquivo) => {
    if (!nomeDoArquivo) return null;
    return `http://localhost:5000/uploads/videos/${nomeDoArquivo}`;
  };

  const handleVideoEnded = () => {
    setPodeGerarCertificado(true);
  };

  const gerarCertificado = async () => {
    const usuarioNome = localStorage.getItem("usuarioNome");
    const cursoTitulo = cursoSelecionado.titulo;

    try {
      const res = await fetch("http://localhost:5000/certificados/gerar", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ nome: usuarioNome, curso: cursoTitulo }),
      });

      const data = await res.json();

      if (data.caminho) {
        window.open(`http://localhost:5000/${data.caminho}`, "_blank");
      } else {
        alert("Erro ao gerar certificado!");
      }

    } catch (error) {
      console.error("Erro ao gerar certificado:", error);
    }
  };

  return (
    <div className="dashboard-user">
      <h1 className="titulo">Cursos Disponíveis</h1>

      {/* LISTA DE CURSOS */}
      {cursosFiltrados.length > 0 ? (
        <div className="cursos-grid">
          {cursosFiltrados.map((curso) => (
            <div
              key={curso.id}
              className="curso-card"
              onClick={() => {
                setCursoSelecionado(curso);
                setPodeGerarCertificado(false);
              }}
            >
              <h3>{curso.titulo}</h3>
              <p>{curso.descricao.slice(0, 80)}...</p>
              <span className="nivel">{curso.nivel}</span>
            </div>
          ))}
        </div>
      ) : (
        <p className="sem-cursos">Nenhum curso encontrado</p>
      )}

      {/* MODAL DO CURSO */}
      {cursoSelecionado && (
        <div className="modal-overlay" onClick={() => setCursoSelecionado(null)}>
          <div className="modal-conteudo" onClick={(e) => e.stopPropagation()}>
            <h2>{cursoSelecionado.titulo}</h2>
            <p className="descricao">{cursoSelecionado.descricao}</p>

            <p className="nivel-info">
              <strong>Nível:</strong> {cursoSelecionado.nivel}
            </p>

            <div className="video-container">
              {cursoSelecionado.video_url ? (
                <video width="100%" controls onEnded={handleVideoEnded}>
                  <source
                    src={getVideoUrl(cursoSelecionado.video_url)}
                    type="video/mp4"
                  />
                </video>
              ) : (
                <p>Nenhum vídeo enviado</p>
              )}
            </div>

            {podeGerarCertificado && (
              <button className="btn-certificado" onClick={gerarCertificado}>
                Gerar Certificado
              </button>
            )}

            <button
              className="btn-fechar"
              onClick={() => setCursoSelecionado(null)}
            >
              Fechar
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default DashboardUser;