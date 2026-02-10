import React from 'react';
import '../styles/Sobre.css';
import imagemSobre from '../assets/criadores.jpg';

const Sobre = () => {
    return (
        <section className="sobre">
            <div className="sobre-content">
                <h1>
                    Sobre a <span>Discipulus!</span>
                </h1>
                <p>
                    A Discipulus nasceu da vontade de tornar o aprendizado acessível, leve e real.
                    Tudo começou com a ideia de criar um espaço onde qualquer pessoa pudesse aprender programação de um jeito simples, direto e, principalmente, feito por quem entende as dificuldades de quem tá começando.
                </p>

                <p>
                    Durante o desenvolvimento, o foco sempre foi um só: ensinar com propósito.
                    A plataforma foi pensada pra conectar jovens e iniciantes à tecnologia, ajudando cada um a construir seu caminho no mundo digital, passo a passo, curso a curso, conquista a conquista.
                </p>

                <p>
                    O nome <strong>Discipulus</strong>, que vem do latim e significa “aprendiz”, reflete exatamente isso: somos todos aprendizes em constante evolução.
                    Cada linha de código, cada vídeo e cada curso disponível aqui foi feito com o objetivo de inspirar, ensinar e transformar o conhecimento em oportunidade.
                </p>
            </div>

            <div className="sobre-imagem">
                <img src={imagemSobre} alt="Equipe Discipulus" />
                <p className="legenda">
                    Criadores: <strong>Michel Feres</strong>, <strong>Samuel Bortolin</strong> e <strong>Vitória Eduarda</strong>
                </p>
            </div>
        </section>
    );
};

export default Sobre;