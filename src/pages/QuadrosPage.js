import React, { useState, useEffect } from 'react';
import { Header, Footer } from '../components/layout';
import { Typography, ProductCard } from '../components/ui';
import productsData from '../data/products.json';
import './QuadrosPage.css';

const QuadrosPage = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const quadrosProducts = productsData.products.filter(product => product.category === 'quadros');
    setProducts(quadrosProducts);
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

  const categoryInfo = productsData.categories.quadros;

  return (
    <div className="quadros-page" style={{ background: categoryInfo.background }}>
      <Header />
      <main className="quadros-page__main">
        {/* Hero Section */}
        <section className="quadros-page__hero">
          <div className="container">
            <div className="quadros-page__hero-content">
              <div className="quadros-page__hero-text">
                <Typography variant="h1" className="quadros-page__title">
                  {categoryInfo.icon} {categoryInfo.title}
                </Typography>
                <Typography variant="h2" className="quadros-page__subtitle">
                  {categoryInfo.subtitle}
                </Typography>
                <Typography variant="body1" className="quadros-page__description">
                  {categoryInfo.description}
                </Typography>
                
                <div className="quadros-page__mediums">
                  <div className="quadros-page__medium">
                    <span className="quadros-page__medium-icon">🎨</span>
                    <Typography variant="h4">Acrílico</Typography>
                    <Typography variant="body2">Cores vibrantes e duradouras</Typography>
                  </div>
                  <div className="quadros-page__medium">
                    <span className="quadros-page__medium-icon">🖌️</span>
                    <Typography variant="h4">Óleo</Typography>
                    <Typography variant="body2">Textura rica e profunda</Typography>
                  </div>
                  <div className="quadros-page__medium">
                    <span className="quadros-page__medium-icon">🌈</span>
                    <Typography variant="h4">Mista</Typography>
                    <Typography variant="body2">Técnicas combinadas</Typography>
                  </div>
                </div>
              </div>
              
              <div className="quadros-page__hero-image">
                <div className="quadros-page__hero-placeholder">
                  <span className="quadros-page__hero-icon">🖼️</span>
                  <Typography variant="h3">Arte Visual</Typography>
                  <Typography variant="body2">Emoções em tela</Typography>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Gallery Section */}
        <section className="quadros-page__gallery">
          <div className="container">
            <Typography variant="h2" className="quadros-page__section-title">
              Nossa Galeria de Arte
            </Typography>
            <div className="quadros-page__gallery-grid">
              <div className="quadros-page__gallery-item">
                <div className="quadros-page__gallery-placeholder">
                  <span>🎨</span>
                </div>
                <Typography variant="h4">Abstrato</Typography>
                <Typography variant="body2">Formas e cores sem limites</Typography>
              </div>
              <div className="quadros-page__gallery-item">
                <div className="quadros-page__gallery-placeholder">
                  <span>🌸</span>
                </div>
                <Typography variant="h4">Botânico</Typography>
                <Typography variant="body2">Natureza em detalhes</Typography>
              </div>
              <div className="quadros-page__gallery-item">
                <div className="quadros-page__gallery-placeholder">
                  <span>🔮</span>
                </div>
                <Typography variant="h4">Místico</Typography>
                <Typography variant="body2">Símbolos e significados</Typography>
              </div>
              <div className="quadros-page__gallery-item">
                <div className="quadros-page__gallery-placeholder">
                  <span>🌊</span>
                </div>
                <Typography variant="h4">Paisagem</Typography>
                <Typography variant="body2">Cenas que inspiram</Typography>
              </div>
            </div>
          </div>
        </section>

        {/* Products Section */}
        <section className="quadros-page__products">
          <div className="container">
            <Typography variant="h2" className="quadros-page__section-title">
              Obras Disponíveis
            </Typography>
            <Typography variant="body1" className="quadros-page__section-subtitle">
              Peças únicas para sua coleção
            </Typography>
            
            <div className="quadros-page__grid">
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

        {/* Commission Section */}
        <section className="quadros-page__commission">
          <div className="container">
            <div className="quadros-page__commission-content">
              <Typography variant="h2" className="quadros-page__commission-title">
                Comissão Sua Obra Única
              </Typography>
              <Typography variant="body1" className="quadros-page__commission-description">
                Transforme sua visão em uma obra de arte personalizada
              </Typography>
              <div className="quadros-page__commission-steps">
                <div className="quadros-page__step">
                  <div className="quadros-page__step-number">1</div>
                  <Typography variant="h4">Consulta</Typography>
                  <Typography variant="body2">Discutimos sua visão</Typography>
                </div>
                <div className="quadros-page__step">
                  <div className="quadros-page__step-number">2</div>
                  <Typography variant="h4">Esboço</Typography>
                  <Typography variant="body2">Apresentamos o conceito</Typography>
                </div>
                <div className="quadros-page__step">
                  <div className="quadros-page__step-number">3</div>
                  <Typography variant="h4">Criação</Typography>
                  <Typography variant="body2">Pintamos sua obra</Typography>
                </div>
                <div className="quadros-page__step">
                  <div className="quadros-page__step-number">4</div>
                  <Typography variant="h4">Entrega</Typography>
                  <Typography variant="body2">Obra finalizada</Typography>
                </div>
              </div>
              <button className="btn btn--primary">
                Solicitar Comissão
              </button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default QuadrosPage;
