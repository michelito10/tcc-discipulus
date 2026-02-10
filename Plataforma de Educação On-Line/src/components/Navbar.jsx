import React, { useEffect, useState } from 'react';
import logo from '../assets/logo ícone.svg';
import '../styles/Navbar.css';
import { Link, useNavigate } from 'react-router-dom';

const Navbar = () => {
  const [usuario, setUsuario] = useState(null);
  const [busca, setBusca] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const nomeSalvo = localStorage.getItem('usuarioNome');
    if (nomeSalvo) setUsuario(nomeSalvo);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('usuarioNome');
    localStorage.removeItem('usuarioTipo');
    navigate('/login');
    window.location.reload();
  };

  // Função ao apertar ENTER
  const handleSearchEnter = (e) => {
    if (e.key === "Enter") executarBusca();
  };

  // Função principal de busca
  const executarBusca = () => {
    if (!busca.trim()) return;

    if (!usuario) {
      navigate("/login");
      return;
    }

    fetch(`http://localhost:5000/cursos?titulo=${busca}`)
      .then(res => res.json())
      .then(data => {
        localStorage.setItem("buscaCursos", JSON.stringify(data));

        const tipo = localStorage.getItem("usuarioTipo");

        if (tipo === "admin") {
          navigate("/dashboard-admin");
        } else {
          navigate("/dashboard-user");
        }
      });
  };

  return (
    <nav className="navbar">
      <Link to="/" className="logo">
        <img src={logo} alt="Logo Discipulus" className="logo-img" />
      </Link>

      <input
        type="text"
        placeholder="O que gostaria de aprender hoje?"
        className="search-bar"
        value={busca}
        onChange={(e) => setBusca(e.target.value)}
      />

      <div className="nav-links">
        {usuario ? (
          <>
            <span className="bem-vindo">
              Olá, <strong>{usuario}!</strong>
            </span>
            <button className="btn-sair" onClick={handleLogout}>Sair</button>
          </>
        ) : (
          <>
            <Link to="/login">Entrar</Link>
            <Link to="/cadastro">Cadastrar-se</Link>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;