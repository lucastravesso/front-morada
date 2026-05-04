import React, { useState, useEffect } from 'react';
import Typography from '../../ui/Typography/Typography';
import SearchDropdown from '../../ui/SearchDropdown/SearchDropdown';
import './Header.css';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [cartCount, setCartCount] = useState(0);

  useEffect(() => {
    // Atualizar contador do carrinho ao carregar
    const updateCartCount = () => {
      const cart = JSON.parse(localStorage.getItem('moradaLunarCart') || '[]');
      setCartCount(cart.length);
    };

    updateCartCount();
    
    // Escutar mudanças no localStorage
    const handleStorageChange = () => {
      updateCartCount();
    };

    window.addEventListener('storage', handleStorageChange);
    window.addEventListener('cartUpdated', handleStorageChange);

    return () => {
      window.removeEventListener('storage', handleStorageChange);
      window.removeEventListener('cartUpdated', handleStorageChange);
    };
  }, []);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <header className="header">
      <div className="header__container">
        <div className="header__top">
          <div className="header__logo">
            <Typography variant="h1" className="header__logo-text">
              Morada Lunar
            </Typography>
            <Typography variant="body2" className="header__logo-subtitle">
              Artesanato & Decoração
            </Typography>
          </div>
          
          <div className="header__actions">
            <SearchDropdown />
            
            <a href="/cart" className="header__cart-btn" aria-label="Carrinho">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M9 2 3 9v13a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V9l-6-7Z"></path>
                <path d="M3 9h18"></path>
                <path d="M9 22V12h6v10"></path>
              </svg>
              <span className="header__cart-count">{cartCount}</span>
            </a>
            
            <button 
              className="header__menu-toggle" 
              onClick={toggleMenu}
              aria-label="Menu"
            >
              <span></span>
              <span></span>
              <span></span>
            </button>
          </div>
        </div>
        
        <nav className={`header__nav ${isMenuOpen ? 'header__nav--open' : ''}`}>
          <ul className="header__nav-list">
            <li className="header__nav-item">
              <a 
                href="/" 
                className="header__nav-link"
                onClick={(e) => {
                  e.preventDefault();
                  if (window.navigateTo) {
                    window.navigateTo('home');
                  } else {
                    window.location.href = '/';
                  }
                }}
              >
                Início
              </a>
            </li>
            <li className="header__nav-item header__nav-item--dropdown">
              <button className="header__nav-link">
                Produtos
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polyline points="6,9 12,15 18,9"></polyline>
                </svg>
              </button>
              <ul className="header__dropdown">
                <li>
                  <a 
                    href="/produtos/ceramica" 
                    onClick={(e) => {
                      e.preventDefault();
                      if (window.navigateTo) {
                        window.navigateTo('produtos-ceramica');
                      } else {
                        window.location.href = '/produtos/ceramica';
                      }
                    }}
                  >
                    Cerâmica
                  </a>
                </li>
                <li>
                  <a 
                    href="/produtos/micangas" 
                    onClick={(e) => {
                      e.preventDefault();
                      if (window.navigateTo) {
                        window.navigateTo('produtos-micangas');
                      } else {
                        window.location.href = '/produtos/micangas';
                      }
                    }}
                  >
                    Miçangas
                  </a>
                </li>
                <li>
                  <a 
                    href="/produtos/quadros" 
                    onClick={(e) => {
                      e.preventDefault();
                      if (window.navigateTo) {
                        window.navigateTo('produtos-quadros');
                      } else {
                        window.location.href = '/produtos/quadros';
                      }
                    }}
                  >
                    Quadros
                  </a>
                </li>
                <li>
                  <a 
                    href="/produtos/velas" 
                    onClick={(e) => {
                      e.preventDefault();
                      if (window.navigateTo) {
                        window.navigateTo('produtos-velas');
                      } else {
                        window.location.href = '/produtos/velas';
                      }
                    }}
                  >
                    Velas
                  </a>
                </li>
                <li>
                  <a 
                    href="/produtos/artesanatos" 
                    onClick={(e) => {
                      e.preventDefault();
                      if (window.navigateTo) {
                        window.navigateTo('produtos-artesanatos');
                      } else {
                        window.location.href = '/produtos/artesanatos';
                      }
                    }}
                  >
                    Artesanatos
                  </a>
                </li>
                <li>
                  <a 
                    href="/produtos/mandalas" 
                    onClick={(e) => {
                      e.preventDefault();
                      if (window.navigateTo) {
                        window.navigateTo('produtos-mandalas');
                      } else {
                        window.location.href = '/produtos/mandalas';
                      }
                    }}
                  >
                    Mandalas
                  </a>
                </li>
              </ul>
            </li>
            <li className="header__nav-item">
              <a 
                href="/colecoes" 
                className="header__nav-link"
                onClick={(e) => {
                  e.preventDefault();
                  if (window.navigateTo) {
                    window.navigateTo('colecoes');
                  } else {
                    window.location.href = '/colecoes';
                  }
                }}
              >
                Coleções
              </a>
            </li>
            <li className="header__nav-item">
              <a 
                href="/sobre" 
                className="header__nav-link"
                onClick={(e) => {
                  e.preventDefault();
                  if (window.navigateTo) {
                    window.navigateTo('sobre');
                  } else {
                    window.location.href = '/sobre';
                  }
                }}
              >
                Sobre
              </a>
            </li>
            <li className="header__nav-item">
              <a 
                href="/contato" 
                className="header__nav-link"
                onClick={(e) => {
                  e.preventDefault();
                  if (window.navigateTo) {
                    window.navigateTo('contato');
                  } else {
                    window.location.href = '/contato';
                  }
                }}
              >
                Contato
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Header;
