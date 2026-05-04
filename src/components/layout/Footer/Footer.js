import React from 'react';
import Typography from '../../ui/Typography/Typography';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer__container">
        <div className="footer__content">
          <div className="footer__section">
            <Typography variant="h4" className="footer__title">
              Morada Lunar
            </Typography>
            <Typography variant="body2" className="footer__description">
              Artesanato com alma, criado sob a luz da lua.
              Peças únicas que transformam espaços e corações.
            </Typography>
            <div className="footer__social">
              <a href="https://instagram.com/moradalunar.atelie" 
                 target="_blank" 
                 rel="noopener noreferrer"
                 className="footer__social-link"
                 aria-label="Instagram">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.07 4.849.003 3.204.012 3.584.07 4.85.149 3.225 1.694 4.771 4.919 4.919 1.266.058 1.645.069 4.849.003 3.204 0 3.584-.012 4.849-.07 3.228-.149 4.771-1.699 4.919-4.919.058-1.265.07-1.645.07-4.849 0-3.204-.012-3.584-.07-4.849-.149-3.225-1.694-4.771-4.919-4.919-1.266-.058-1.645-.069-4.849-.07-3.204 0-3.584.012-4.849.07-3.229.149-4.771 1.699-4.919 4.919-.058 1.265-.069 1.645-.07 4.849 0 3.204.012 3.584.07 4.849.149 3.227 1.694 4.771 4.919 4.919 1.266.058 1.645.069 4.849.07 3.204 0 3.584-.012 4.849-.07 3.236-.149 4.771-1.699 4.919-4.919.058-1.265.069-1.645.07-4.849zm-2.617 16.823c-2.398 0-2.688-.018-3.637-.07-1.063-.058-1.791-.225-2.165-.395a3.842 3.842 0 01-1.42-1.42c-.17-.374-.337-1.102-.395-2.165-.052-.949-.07-1.239-.07-3.637s.018-2.688.07-3.637c.058-1.063.225-1.791.395-2.165a3.842 3.842 0 011.42-1.42c.374-.17 1.102-.337 2.165-.395.949-.052 1.239-.07 3.637-.07s2.688.018 3.637.07c1.063.058 1.791.225 2.165.395a3.842 3.842 0 011.42 1.42c.17.374.337 1.102.395 2.165.052.949.07 1.239.07 3.637s-.018 2.688-.07 3.637c-.058 1.063-.225 1.791-.395 2.165a3.842 3.842 0 01-1.42 1.42c-.374.17-1.102.337-2.165.395-.949.052-1.239.07-3.637.07s-2.688-.018-3.637-.07c-1.063-.058-1.791-.225-2.165-.395a3.842 3.842 0 01-1.42-1.42c-.17-.374-.337-1.102-.395-2.165-.052-.949-.07-1.239-.07-3.637s.018-2.688.07-3.637c.058-1.063.225-1.791.395-2.165a3.842 3.842 0 011.42-1.42c.374-.17 1.102-.337 2.165-.395.949-.052 1.239-.07 3.637-.07zm6.826-8.271a1.667 1.667 0 111.667 1.667 1.667 1.667 0 01-1.667-1.667zm-11.209 8.271a5.833 5.833 0 1111.666 0 5.833 5.833 0 01-11.666 0z"/>
                </svg>
              </a>
            </div>
          </div>
          
          <div className="footer__section">
            <Typography variant="h5" className="footer__subtitle">
              Produtos
            </Typography>
            <ul className="footer__links">
              <li><a href="#ceramica">Cerâmica</a></li>
              <li><a href="#miçangas">Miçangas</a></li>
              <li><a href="#quadros">Quadros</a></li>
              <li><a href="#velas">Velas</a></li>
              <li><a href="#artesanatos">Artesanatos</a></li>
            </ul>
          </div>
          
          <div className="footer__section">
            <Typography variant="h5" className="footer__subtitle">
              Institucional
            </Typography>
            <ul className="footer__links">
              <li><a href="#sobre">Sobre Nós</a></li>
              <li><a href="#como-comprar">Como Comprar</a></li>
              <li><a href="#envios">Envios</a></li>
              <li><a href="#trocas">Trocas e Devoluções</a></li>
              <li><a href="#contato">Contato</a></li>
            </ul>
          </div>
          
          <div className="footer__section">
            <Typography variant="h5" className="footer__subtitle">
              Contato
            </Typography>
            <div className="footer__contact">
              <Typography variant="body2">
                contato@moradalunar.com.br
              </Typography>
              <Typography variant="body2">
                (11) 98765-4321
              </Typography>
              <Typography variant="body2">
                São Paulo, SP
              </Typography>
            </div>
          </div>
        </div>
        
        <div className="footer__bottom">
          <Typography variant="body2">
            © 2026 Morada Lunar Ateliê • Feito com amor 🌙✨
          </Typography>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
