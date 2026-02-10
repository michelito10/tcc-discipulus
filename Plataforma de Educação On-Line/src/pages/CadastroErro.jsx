import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/CadastroErro.css';

const CadastroErro = () => {
  return (
    <div className="cadastro-erro-wrapper">
      <div className="cadastro-erro-container">
        <h2>Ocorreu um erro ao criar sua conta.</h2>
        <p>Tente novamente mais tarde ou entre em contato com o suporte.</p>
        <Link to="/cadastro">
          <button>Tentar Novamente</button>
        </Link>
      </div>
    </div>
  );
};

export default CadastroErro;