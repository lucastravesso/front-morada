import React, { useState, useEffect } from 'react';
import { Header, Footer } from '../components/layout';
import { Typography, ProductCard } from '../components/ui';
import productsData from '../data/products.json';
import './VelasPage.css';

const VelasPage = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const velasProducts = productsData.products.filter(product => product.category === 'velas');
    setProducts(velasProducts);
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

  const categoryInfo = productsData.categories.velas;

  return (
    <div className="velas-page" style={{ background: categoryInfo.background }}>
      <Header />
      <main className="velas-page__main">
        <section className="velas-page__hero">
          <div className="container">
            <Typography variant="h1" className="velas-page__title">
              {categoryInfo.icon} {categoryInfo.title}
            </Typography>
            <Typography variant="h2" className="velas-page__subtitle">
              {categoryInfo.subtitle}
            </Typography>
            <Typography variant="body1" className="velas-page__description">
              {categoryInfo.description}
            </Typography>
            
            <div className="velas-page__aromas">
              <div className="velas-page__aroma">
                <span>🌸</span>
                <Typography variant="h4">Lavanda</Typography>
                <Typography variant="body2">Relaxamento e paz</Typography>
              </div>
              <div className="velas-page__aroma">
                <span>🌿</span>
                <Typography variant="h4">Sândalo</Typography>
                <Typography variant="body2">Meditação</Typography>
              </div>
              <div className="velas-page__aroma">
                <span>🍋</span>
                <Typography variant="h4">Citronela</Typography>
                <Typography variant="body2">Repelente natural</Typography>
              </div>
            </div>
          </div>
        </section>

        <section className="velas-page__products">
          <div className="container">
            <Typography variant="h2" className="velas-page__section-title">
              Nossas Velas Artesanais
            </Typography>
            
            <div className="velas-page__grid">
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

        <section className="velas-page__benefits">
          <div className="container">
            <Typography variant="h2" className="velas-page__section-title">
              Benefícios das Velas Artesanais
            </Typography>
            <div className="velas-page__benefits-grid">
              <div className="velas-page__benefit">
                <span>🧘‍♀️</span>
                <Typography variant="h4">Bem-Estar</Typography>
                <Typography variant="body2">Reduz estresse e ansiedade</Typography>
              </div>
              <div className="velas-page__benefit">
                <span>🌙</span>
                <Typography variant="h4">Sono Melhor</Typography>
                <Typography variant="body2">Aromas relaxantes</Typography>
              </div>
              <div className="velas-page__benefit">
                <span>🏠</span>
                <Typography variant="h4">Ambiente</Typography>
                <Typography variant="body2">Torna o espaço aconchegante</Typography>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default VelasPage;
