import React, { useState, useEffect } from 'react';
import './styles/globals.css';
import { MoradaLunarPage, CartPage, CheckoutPage } from './pages';
import CeramicaPage from './pages/CeramicaPage';
import MicangasPage from './pages/MicangasPage';
import QuadrosPage from './pages/QuadrosPage';
import VelasPage from './pages/VelasPage';
import ArtesanatosPage from './pages/ArtesanatosPage';
import MandalasPage from './pages/MandalasPage';
import ProductDetailPage from './pages/ProductDetailPage';
import CollectionsPage from './pages/CollectionsPage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';

// Componente simples de roteamento
const App = () => {
  const [currentPage, setCurrentPage] = useState('home');

  useEffect(() => {
    // Função para navegar entre páginas
    const navigate = (page) => {
      setCurrentPage(page);
      window.scrollTo(0, 0);
      
      // Atualizar URL sem reload
      window.history.pushState(null, '', `/${page === 'home' ? '' : page}`);
    };

    // Adicionar função de navegação global
    window.navigateTo = navigate;

    // Interceptar cliques em links
    const handleLinkClick = (e) => {
      const target = e.target.closest('a');
      if (target) {
        const href = target.getAttribute('href');
        if (href && href.startsWith('/')) {
          e.preventDefault();
          let page = href.substring(1); // Remove o '/'
          
          // Converter URLs de produtos para o formato interno
          if (page.startsWith('produtos/')) {
            const category = page.split('/')[1];
            page = `produtos-${category}`;
          }
          
          // Converter URLs de produto individual
          if (page.startsWith('produto/')) {
            page = 'produto';
            // Guardar ID do produto para a página de detalhes usar
            window.currentProductId = page.split('/')[1];
          }
          
          navigate(page);
        }
      }
    };

    // Adicionar event listeners
    document.addEventListener('click', handleLinkClick);

    // Verificar URL inicial
    const path = window.location.pathname;
    if (path === '/cart') {
      navigate('cart');
    } else if (path === '/checkout') {
      navigate('checkout');
    } else if (path === '/colecoes' || path === '/collections') {
      navigate('colecoes');
    } else if (path === '/sobre' || path === '/about') {
      navigate('sobre');
    } else if (path === '/contato' || path === '/contact') {
      navigate('contato');
    } else if (path.startsWith('/produtos/')) {
      const category = path.split('/')[2];
      navigate(`produtos-${category}`);
    } else if (path.startsWith('/produto/')) {
      const productId = path.split('/')[2];
      window.currentProductId = productId;
      navigate('produto');
    }

    return () => {
      document.removeEventListener('click', handleLinkClick);
    };
  }, []);

  // Renderizar página atual
  const renderPage = () => {
    switch (currentPage) {
      case 'cart':
        return <CartPage />;
      case 'checkout':
        return <CheckoutPage />;
      case 'colecoes':
        return <CollectionsPage />;
      case 'sobre':
        return <AboutPage />;
      case 'contato':
        return <ContactPage />;
      case 'produto':
        return <ProductDetailPage />;
      case 'produtos-ceramica':
        return <CeramicaPage />;
      case 'produtos-micangas':
        return <MicangasPage />;
      case 'produtos-quadros':
        return <QuadrosPage />;
      case 'produtos-velas':
        return <VelasPage />;
      case 'produtos-artesanatos':
        return <ArtesanatosPage />;
      case 'produtos-mandalas':
        return <MandalasPage />;
      default:
        return <MoradaLunarPage />;
    }
  };

  return (
    <div className="app">
      {renderPage()}
    </div>
  );
};

export default App;
