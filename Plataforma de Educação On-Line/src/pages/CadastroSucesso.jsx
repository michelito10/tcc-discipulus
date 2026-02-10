import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/CadastroSucesso.css';

const CadastroSucesso = () => {
  return (
    <div className="cadastro-sucesso-wrapper">
      <div className="cadastro-sucesso-container">
        <h2>Conta criada com sucesso!</h2>
        <p>Agora é só fazer login e começar sua jornada!</p>
        <Link to="/login">
          <button>Ir para o Login</button>
        </Link>
      </div>
    </div>
  );
};

export default CadastroSucesso;