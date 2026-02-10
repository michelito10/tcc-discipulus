import { Routes, Route } from 'react-router-dom';
import { useState } from 'react';
import Sobre from './pages/Sobre';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import Cadastro from './pages/Cadastro';
import Login from './pages/Login';
import CadastroSucesso from './pages/CadastroSucesso';
import CadastroErro from './pages/CadastroErro';
import DashboardUser from './pages/DashboardUser';
import DashboardAdmin from './pages/DashboardAdmin';

function App() {
  const [busca, setBusca] = useState("");

  return (
    <>
      <Navbar busca={busca} setBusca={setBusca} />
      <Routes>
        <Route path="/" element={<HeroSection />} />
        <Route path="/sobre" element={<Sobre />} />
        <Route path="/cadastro" element={<Cadastro />} />
        <Route path="/login" element={<Login />} />
        <Route path="/cadastro-sucesso" element={<CadastroSucesso />} />
        <Route path="/cadastro-erro" element={<CadastroErro />} />
        <Route path="/dashboard-user" element={<DashboardUser busca={busca} />} />
        <Route path="/dashboard-admin" element={<DashboardAdmin />} />
      </Routes>
    </>
  );
}

export default App;
