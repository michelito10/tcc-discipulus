import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/Cadastro.css';

const Cadastro = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    nome: '',
    email: '',
    senha: '',
    telefone: '',
    tipo_usuario: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    // Máscara de telefone
    if (name === "telefone") {
      let tel = value.replace(/\D/g, "");
      tel = tel.replace(/^(\d{2})(\d)/, "($1) $2");
      tel = tel.replace(/(\d{5})(\d)/, "$1-$2");
      formData.telefone = tel;
      return setFormData({ ...formData });
    }

    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch('http://localhost:5000/auth/cadastrar', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      if (response.ok) {
        navigate('/cadastro-sucesso');
      } else {
        navigate('/cadastro-erro');
      }
    } catch (error) {
      console.error('Erro na requisição:', error);
      navigate('/cadastro-erro');
    }
  };

  return (
    <div className="cadastro-container">
      <h2>Muito bom te ver por aqui, <span>crie sua conta!</span></h2>

      <form onSubmit={handleSubmit}>

        <div className="form-group">
          <label htmlFor="nome">Nome Completo</label>
          <input
            type="text"
            id="nome"
            name="nome"
            placeholder="Seu nome completo"
            value={formData.nome}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="email">Email</label>
          <input
            type="email"
            id="email"
            name="email"
            placeholder="email@email.com"
            value={formData.email}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="senha">Senha</label>
          <input
            type="password"
            id="senha"
            name="senha"
            placeholder="Sua senha"
            value={formData.senha}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="telefone">Telefone</label>
          <input
            type="text"
            id="telefone"
            name="telefone"
            placeholder="(XX) XXXXX-XXXX"
            maxLength="15"
            value={formData.telefone}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="tipo">Tipo de Usuário</label>
          <select
            id="tipo_usuario"
            name="tipo_usuario"
            value={formData.tipo_usuario}
            onChange={handleChange}
            required
          >
            <option value="">Selecione...</option>
            <option value="user">Aluno</option>
            <option value="admin">Professor</option>
          </select>
        </div>

        <button type="submit">Cadastrar</button>
      </form>
    </div>
  );
};

export default Cadastro;