import React, { useEffect, useState } from "react";
import "../styles/DashboardAdmin.css";

function DashboardAdmin() {
  const [cursos, setCursos] = useState([]);
  const [cursoEditando, setCursoEditando] = useState(null);
  const [novoCurso, setNovoCurso] = useState({
    titulo: "",
    descricao: "",
    nivel: "",
    video: null,
  });
  const [mostrarForm, setMostrarForm] = useState(false);

  useEffect(() => {
    fetch("http://localhost:5000/cursos")
      .then((res) => res.json())
      .then((data) => {
        console.log("Cursos recebidos do back:", data);
        setCursos(data);
      })
      .catch((err) => console.error("Erro ao buscar cursos:", err));
  }, []);

  const salvarCurso = (e) => {
    e.preventDefault();

    const metodo = cursoEditando ? "PUT" : "POST";
    const url = cursoEditando
      ? `http://localhost:5000/cursos/${cursoEditando.id}`
      : "http://localhost:5000/cursos";

    const formData = new FormData();
    formData.append("titulo", novoCurso.titulo);
    formData.append("descricao", novoCurso.descricao);
    formData.append("nivel", novoCurso.nivel);

    if (novoCurso.videoArquivo) {
      formData.append("video", novoCurso.videoArquivo);
    }

    fetch(url, {
      method: metodo,
      body: formData,
    })
      .then((res) => res.json())
      .then((curso) => {
        if (cursoEditando) {
          setCursos(cursos.map((c) => (c.id === cursoEditando.id ? curso : c)));
          setCursoEditando(null);
        } else {
          setCursos([...cursos, curso]);
        }

        setNovoCurso({
          titulo: "",
          descricao: "",
          nivel: "",
          videoArquivo: null
        });

        setMostrarForm(false);
      })
      .catch((err) => console.error("Erro ao salvar curso:", err));
  };

  const deletarCurso = (id) => {
    fetch(`http://localhost:5000/cursos/${id}`, { method: "DELETE" })
      .then((res) => {
        if (res.ok) {
          setCursos(cursos.filter((c) => c.id !== id));
        }
      })
      .catch((err) => console.error("Erro ao deletar curso:", err));
  };

  const editarCurso = (curso) => {
    setCursoEditando(curso);
    setNovoCurso({
      titulo: curso.titulo,
      descricao: curso.descricao,
      nivel: curso.nivel,
      videoArquivo: null
    });
    setMostrarForm(true);
  };

  return (
    <div className="dashboard-admin">
      <h1 className="dashboard-title">Lista de Cursos</h1>

      {cursos.length > 0 ? (
        <div className="cursos-grid">
          {cursos.map((curso) => (
            <div key={curso.id} className="curso-card">
              <h3 className="curso-titulo">{curso.titulo}</h3>
              <p className="curso-descricao">{curso.descricao}</p>
              <p className="curso-nivel">
                <strong>Nível:</strong> {curso.nivel}
              </p>

              {curso.video_url && (
                <video width="100%" controls>
                  <source src={`http://localhost:5000/uploads/videos/${curso.video_url}`} />
                </video>
              )}

              <div className="botoes-acao">
                <button onClick={() => editarCurso(curso)} className="edit-btn">Editar</button>
                <button onClick={() => deletarCurso(curso.id)} className="delete-btn">Excluir</button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <p className="empty-message">Nenhum curso cadastrado...</p>
      )}

      <div className="add-button-container">
        <button
          onClick={() => {
            setMostrarForm(!mostrarForm);
            setCursoEditando(null);
            setNovoCurso({
              titulo: "",
              descricao: "",
              nivel: "",
              video: null,
            });
          }}
          className="add-course-btn"
        >
          {mostrarForm ? "Cancelar" : "Adicionar Novo Curso"}
        </button>
      </div>

      {mostrarForm && (
        <form onSubmit={salvarCurso} className="curso-form">
          <input
            type="text"
            placeholder="Título"
            value={novoCurso.titulo}
            onChange={(e) =>
              setNovoCurso({ ...novoCurso, titulo: e.target.value })
            }
            className="form-input"
            required
          />

          <textarea
            placeholder="Descrição"
            value={novoCurso.descricao}
            onChange={(e) =>
              setNovoCurso({ ...novoCurso, descricao: e.target.value })
            }
            className="form-textarea"
            required
          />

          <select
            value={novoCurso.nivel}
            onChange={(e) =>
              setNovoCurso({ ...novoCurso, nivel: e.target.value })
            }
            className="form-input"
            required
          >
            <option value="">Selecione o nível</option>
            <option value="Iniciante">Iniciante</option>
            <option value="Intermediário">Intermediário</option>
            <option value="Avançado">Avançado</option>
          </select>

          <input
            type="file"
            accept="video/*"
            onChange={(e) =>
              setNovoCurso({ ...novoCurso, videoArquivo: e.target.files[0] })
            }
            className="form-input"
          />

          <button type="submit" className="form-submit-btn">
            {cursoEditando ? "Salvar Alterações" : "Salvar Curso"}
          </button>
        </form>
      )}
    </div>
  );
}

export default DashboardAdmin;