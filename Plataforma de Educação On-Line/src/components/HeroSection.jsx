import React from 'react';
import '../styles/HeroSection.css';
import logo from '../assets/somente ícone.svg';
import { Link } from 'react-router-dom';

const HeroSection = () => {
  return (
    <section className="hero">
      <div className="hero-content">
        <img src={logo} alt="Logo Discipulus" className="hero-logo" />
        <h1>
          Comece já os seus <br />
          estudos afundo na <span>programação!</span>
        </h1>
        <p>
          Aprenda as tecnologias mais demandadas pelo mercado e conquiste o seu próximo nível com a maior comunidade tech do país.
        </p>
        <Link to="/sobre">
          <button>SAIBA MAIS</button>
        </Link>
      </div>
    </section>
  );
};

export default HeroSection;