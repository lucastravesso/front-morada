import React, { useState, useEffect } from 'react';
import { Header, Footer } from '../components/layout';
import { Typography, ProductCard } from '../components/ui';
import productsData from '../data/products.json';
import './CeramicaPage.css';

const CeramicaPage = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Filtrar produtos da categoria ceramica
    const ceramicaProducts = productsData.products.filter(product => product.category === 'ceramica');
    setProducts(ceramicaProducts);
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

  const categoryInfo = productsData.categories.ceramica;

  return (
    <div className="ceramica-page" style={{ background: categoryInfo.background }}>
      <Header />
      <main className="ceramica-page__main">
        {/* Hero Section */}
        <section className="ceramica-page__hero">
          <div className="container">
            <div className="ceramica-page__hero-content">
              <div className="ceramica-page__hero-text">
                <Typography variant="h1" className="ceramica-page__title">
                  {categoryInfo.icon} {categoryInfo.title}
                </Typography>
                <Typography variant="h2" className="ceramica-page__subtitle">
                  {categoryInfo.subtitle}
                </Typography>
                <Typography variant="body1" className="ceramica-page__description">
                  {categoryInfo.description}
                </Typography>
                
                <div className="ceramica-page__features">
                  <div className="ceramica-page__feature">
                    <span className="ceramica-page__feature-icon">🏺</span>
                    <Typography variant="h4">Feito à Mão</Typography>
                    <Typography variant="body2">Cada peça é única e moldada com cuidado</Typography>
                  </div>
                  <div className="ceramica-page__feature">
                    <span className="ceramica-page__feature-icon">🔥</span>
                    <Typography variant="h4">Alta Temperatura</Typography>
                    <Typography variant="body2">Queima a 1200°C para maior durabilidade</Typography>
                  </div>
                  <div className="ceramica-page__feature">
                    <span className="ceramica-page__feature-icon">🌿</span>
                    <Typography variant="h4">Materiais Naturais</Typography>
                    <Typography variant="body2">Argila e esmaltes livres de toxinas</Typography>
                  </div>
                </div>
              </div>
              
              <div className="ceramica-page__hero-image">
                <div className="ceramica-page__hero-placeholder">
                  <span className="ceramica-page__hero-icon">🏺</span>
                  <Typography variant="h3">Cerâmica Artesanal</Typography>
                  <Typography variant="body2">Peças que contam histórias</Typography>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Process Section */}
        <section className="ceramica-page__process">
          <div className="container">
            <Typography variant="h2" className="ceramica-page__section-title">
              Nosso Processo Artesanal
            </Typography>
            <div className="ceramica-page__process-steps">
              <div className="ceramica-page__step">
                <div className="ceramica-page__step-number">1</div>
                <Typography variant="h4">Preparação da Argila</Typography>
                <Typography variant="body2">Seleção e preparação cuidadosa da argila</Typography>
              </div>
              <div className="ceramica-page__step">
                <div className="ceramica-page__step-number">2</div>
                <Typography variant="h4">Moldagem</Typography>
                <Typography variant="body2">Modelagem manual ou no torno</Typography>
              </div>
              <div className="ceramica-page__step">
                <div className="ceramica-page__step-number">3</div>
                <Typography variant="h4">Secagem</Typography>
                <Typography variant="body2">Secagem natural por 7-10 dias</Typography>
              </div>
              <div className="ceramica-page__step">
                <div className="ceramica-page__step-number">4</div>
                <Typography variant="h4">Primeira Queima</Typography>
                <Typography variant="body2">Queima a 1000°C para criar o bisque</Typography>
              </div>
              <div className="ceramica-page__step">
                <div className="ceramica-page__step-number">5</div>
                <Typography variant="h4">Esmaltação</Typography>
                <Typography variant="body2">Aplicação dos esmaltes artesanais</Typography>
              </div>
              <div className="ceramica-page__step">
                <div className="ceramica-page__step-number">6</div>
                <Typography variant="h4">Queima Final</Typography>
                <Typography variant="body2">Queima a 1200°C para vitrificação</Typography>
              </div>
            </div>
          </div>
        </section>

        {/* Products Section */}
        <section className="ceramica-page__products">
          <div className="container">
            <Typography variant="h2" className="ceramica-page__section-title">
              Nossas Peças em Cerâmica
            </Typography>
            <Typography variant="body1" className="ceramica-page__section-subtitle">
              Cada uma criada com dedicação exclusiva para você
            </Typography>
            
            <div className="ceramica-page__grid">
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

        {/* CTA Section */}
        <section className="ceramica-page__cta">
          <div className="container">
            <div className="ceramica-page__cta-content">
              <Typography variant="h2" className="ceramica-page__cta-title">
                Encomende Sua Peça Única
              </Typography>
              <Typography variant="body1" className="ceramica-page__cta-description">
                Tem uma ideia especial? Criamos peças personalizadas according to sua visão
              </Typography>
              <button className="btn btn--primary">
                Fazer Encomenda
              </button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default CeramicaPage;
