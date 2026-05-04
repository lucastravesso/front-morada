import React from 'react';
import Typography from '../Typography/Typography';
import logo from '../../../assets/logo.png';
import './Hero.css';

const Hero = () => {
  return (
    <section className="hero">
      <div className="hero__container">
        <div className="hero__content">
          <div className="hero__left">
            <div className="hero__text">
              <div className="hero__logo">
                <img 
                  src={logo} 
                  alt="Morada Lunar Logo"
                  className="hero__logo-img"
                />
              </div>
              <Typography variant="h1" className="hero__title">
                <span className="hero__title-line">Morada</span>
                <span className="hero__title-line">Lunar</span>
              </Typography>
              <Typography variant="h2" className="hero__subtitle">
                Artesanato com Alma
              </Typography>
              <Typography variant="body1" className="hero__description">
                Peças únicas de cerâmica, miçangas, quadros e artesanatos 
                que transformam sua casa em um verdadeiro lar.
              </Typography>
              <div className="hero__actions">
                <button 
                  className="btn btn--primary"
                  onClick={() => {
                    const productsSection = document.getElementById('produtos');
                    if (productsSection) {
                      productsSection.scrollIntoView({ behavior: 'smooth' });
                    }
                  }}
                >
                  Explorar Produtos
                </button>
                <button 
                  className="btn btn--secondary"
                  onClick={() => {
                    if (window.navigateTo) {
                      window.navigateTo('sobre');
                    } else {
                      window.location.href = '/sobre';
                    }
                  }}
                >
                  Conhecer a Loja
                </button>
              </div>
            </div>
          </div>
          <div className="hero__right">
            <div className="hero__floating-elements">
              <div className="floating-element floating-element--1">🌙</div>
              <div className="floating-element floating-element--2">✨</div>
              <div className="floating-element floating-element--3">🌟</div>
              <div className="floating-element floating-element--4">💫</div>
              <div className="floating-element floating-element--5">🔮</div>
            </div>
            <div className="hero__messy-cards">
              <div className="hero__feature-card hero__feature-card--1">
                <div className="hero__feature-icon">🌙</div>
                <Typography variant="h4" className="hero__feature-title">
                  Feito com Amor
                </Typography>
                <Typography variant="body2" className="hero__feature-description">
                  Cada peça é criada com intenção e cuidado
                </Typography>
              </div>
              <div className="hero__feature-card hero__feature-card--2">
                <div className="hero__feature-icon">✨</div>
                <Typography variant="h4" className="hero__feature-title">
                  Artesanal Único
                </Typography>
                <Typography variant="body2" className="hero__feature-description">
                  Peças exclusivas que não se repetem
                </Typography>
              </div>
              <div className="hero__feature-card hero__feature-card--3">
                <div className="hero__feature-icon">🌿</div>
                <Typography variant="h4" className="hero__feature-title">
                  Natural e Sustentável
                </Typography>
                <Typography variant="body2" className="hero__feature-description">
                  Materiais selecionados com respeito à natureza
                </Typography>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
