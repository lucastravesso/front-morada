import React, { useState, useEffect } from 'react';
import { Header, Footer } from '../components/layout';
import { Typography, ProductCard } from '../components/ui';
import productsData from '../data/products.json';
import './MicangasPage.css';

const MicangasPage = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const micangasProducts = productsData.products.filter(product => product.category === 'micangas');
    setProducts(micangasProducts);
    setLoading(false);
  }, []);

  const addToCart = (product) => {
    const cartItem = {
      id: Date.now(),
      title: product.title,
      description: product.description,
      image: product.image,
      price: product.price,
      category: product.category,
      quantity: 1
    };
    
    const currentCart = JSON.parse(localStorage.getItem('moradaLunarCart') || '[]');
    const updatedCart = [...currentCart, cartItem];
    localStorage.setItem('moradaLunarCart', JSON.stringify(updatedCart));
    
    alert('Produto adicionado ao carrinho!');
    
    const cartCount = document.querySelector('.header__cart-count');
    if (cartCount) {
      cartCount.textContent = updatedCart.length;
    }
    
    window.dispatchEvent(new CustomEvent('cartUpdated'));
  };

  if (loading) {
    return <div>Carregando...</div>;
  }

  const categoryInfo = productsData.categories.micangas;

  return (
    <div className="micangas-page" style={{ background: categoryInfo.background }}>
      <Header />
      <main className="micangas-page__main">
        {/* Hero Section */}
        <section className="micangas-page__hero">
          <div className="container">
            <div className="micangas-page__hero-content">
              <div className="micangas-page__hero-text">
                <Typography variant="h1" className="micangas-page__title">
                  {categoryInfo.icon} {categoryInfo.title}
                </Typography>
                <Typography variant="h2" className="micangas-page__subtitle">
                  {categoryInfo.subtitle}
                </Typography>
                <Typography variant="body1" className="micangas-page__description">
                  {categoryInfo.description}
                </Typography>
                
                <div className="micangas-page__techniques">
                  <div className="micangas-page__technique">
                    <span className="micangas-page__technique-icon">🎨</span>
                    <Typography variant="h4">Técnica Loom</Typography>
                    <Typography variant="body2">Tradição indígena milenar</Typography>
                  </div>
                  <div className="micangas-page__technique">
                    <span className="micangas-page__technique-icon">🌈</span>
                    <Typography variant="h4">Cores Vibrantes</Typography>
                    <Typography variant="body2">Cada cor tem seu significado</Typography>
                  </div>
                  <div className="micangas-page__technique">
                    <span className="micangas-page__technique-icon">💫</span>
                    <Typography variant="h4">Energia Positiva</Typography>
                    <Typography variant="body2">Cada ponto com intenção</Typography>
                  </div>
                </div>
              </div>
              
              <div className="micangas-page__hero-image">
                <div className="micangas-page__hero-placeholder">
                  <span className="micangas-page__hero-icon">📿</span>
                  <Typography variant="h3">Artesanato Tribal</Typography>
                  <Typography variant="body2">Tradição em cada ponto</Typography>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Patterns Section */}
        <section className="micangas-page__patterns">
          <div className="container">
            <Typography variant="h2" className="micangas-page__section-title">
              Padrões e Seus Significados
            </Typography>
            <div className="micangas-page__patterns-grid">
              <div className="micangas-page__pattern">
                <div className="micangas-page__pattern-visual">
                  <div className="micangas-page__pattern-dots">
                    <span></span><span></span><span></span>
                    <span></span><span></span><span></span>
                    <span></span><span></span><span></span>
                  </div>
                </div>
                <Typography variant="h4">Mandala</Typography>
                <Typography variant="body2">Harmonia e equilíbrio espiritual</Typography>
              </div>
              <div className="micangas-page__pattern">
                <div className="micangas-page__pattern-visual">
                  <div className="micangas-page__pattern-waves">
                    <span></span><span></span><span></span>
                  </div>
                </div>
                <Typography variant="h4">Ondas</Typography>
                <Typography variant="body2">Fluxo da vida e emoções</Typography>
              </div>
              <div className="micangas-page__pattern">
                <div className="micangas-page__pattern-visual">
                  <div className="micangas-page__pattern-spiral">
                    <span></span>
                  </div>
                </div>
                <Typography variant="h4">Espiral</Typography>
                <Typography variant="body2">Crescimento e evolução</Typography>
              </div>
              <div className="micangas-page__pattern">
                <div className="micangas-page__pattern-visual">
                  <div className="micangas-page__pattern-triangle">
                    <span></span>
                  </div>
                </div>
                <Typography variant="h4">Triângulo</Typography>
                <Typography variant="body2">Força e proteção</Typography>
              </div>
            </div>
          </div>
        </section>

        {/* Products Section */}
        <section className="micangas-page__products">
          <div className="container">
            <Typography variant="h2" className="micangas-page__section-title">
              Nossas Criações em Miçangas
            </Typography>
            <Typography variant="body1" className="micangas-page__section-subtitle">
              Cada peça carrega a energia de seu criador
            </Typography>
            
            <div className="micangas-page__grid">
              {products.map(product => (
                <ProductCard
                  key={product.id}
                  title={product.title}
                  description={product.description}
                  image={product.image}
                  price={product.price}
                  category={product.category}
                  badge={product.badge}
                  onAddToCart={() => addToCart(product)}
                />
              ))}
            </div>
          </div>
        </section>

        {/* Workshop Section */}
        <section className="micangas-page__workshop">
          <div className="container">
            <div className="micangas-page__workshop-content">
              <Typography variant="h2" className="micangas-page__workshop-title">
                Aprenda a Arte das Miçangas
              </Typography>
              <Typography variant="body1" className="micangas-page__workshop-description">
                Participe dos nossos workshops e aprenda técnicas tradicionais passadas por gerações
              </Typography>
              <div className="micangas-page__workshop-features">
                <div className="micangas-page__workshop-feature">
                  <span className="micangas-page__workshop-icon">👥</span>
                  <Typography variant="h4">Grupos Pequenos</Typography>
                  <Typography variant="body2">Aprendizado personalizado</Typography>
                </div>
                <div className="micangas-page__workshop-feature">
                  <span className="micangas-page__workshop-icon">🎯</span>
                  <Typography variant="h4">Material Incluído</Typography>
                  <Typography variant="body2">Leve sua criação para casa</Typography>
                </div>
                <div className="micangas-page__workshop-feature">
                  <span className="micangas-page__workshop-icon">🏆</span>
                  <Typography variant="h4">Certificado</Typography>
                  <Typography variant="body2">Reconhecimento da técnica</Typography>
                </div>
              </div>
              <button className="btn btn--primary">
                Agendar Workshop
              </button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default MicangasPage;
