import React, { useState, useEffect } from 'react';
import { Header, Footer } from '../components/layout';
import { Typography, ProductCard } from '../components/ui';
import productsData from '../data/products.json';
import './ArtesanatosPage.css';

const ArtesanatosPage = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const artesanatosProducts = productsData.products.filter(product => product.category === 'artesanatos');
    setProducts(artesanatosProducts);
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

  const categoryInfo = productsData.categories.artesanatos;

  return (
    <div className="artesanatos-page" style={{ background: categoryInfo.background }}>
      <Header />
      <main className="artesanatos-page__main">
        <section className="artesanatos-page__hero">
          <div className="container">
            <Typography variant="h1" className="artesanatos-page__title">
              {categoryInfo.icon} {categoryInfo.title}
            </Typography>
            <Typography variant="h2" className="artesanatos-page__subtitle">
              {categoryInfo.subtitle}
            </Typography>
            <Typography variant="body1" className="artesanatos-page__description">
              {categoryInfo.description}
            </Typography>
          </div>
        </section>

        <section className="artesanatos-page__products">
          <div className="container">
            <Typography variant="h2" className="artesanatos-page__section-title">
              Nossos Artesanatos
            </Typography>
            
            <div className="artesanatos-page__grid">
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
      </main>
      <Footer />
    </div>
  );
};

export default ArtesanatosPage;
