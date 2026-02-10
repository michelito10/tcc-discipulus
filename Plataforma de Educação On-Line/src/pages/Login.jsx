import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/Login.css';

const Login = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: '',
    senha: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const resposta = await fetch('http://localhost:5000/usuarios/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const data = await resposta.json();

      if (resposta.ok) {
        localStorage.setItem('usuarioNome', data.nome);

        if (data.tipo_usuario === 'admin') {
          localStorage.setItem('usuarioNome', data.nome);
          navigate('/dashboard-admin');
          window.location.reload(); 
        } else {
          localStorage.setItem('usuarioNome', data.nome);
          navigate('/dashboard-user');
          window.location.reload(); 
        }
      } else {
        alert(data.mensagem);
      }
    } catch (err) {
      console.error('Erro no login:', err);
      alert('Erro na conexão com o servidor.');
    }
  };


  return (
    <div className="login-container">
      <h2><span>Bem-vindo</span> de volta!</h2>
      <form onSubmit={handleLogin}>
        <input
          type="email"
          name="email"
          placeholder="Seu email"
          value={formData.email}
          onChange={handleChange}
          required
        />
        <input
          type="password"
          name="senha"
          placeholder="Sua senha"
          value={formData.senha}
          onChange={handleChange}
          required
        />
        <button type="submit">Entrar</button>
      </form>
    </div>
  );
};

export default Login;