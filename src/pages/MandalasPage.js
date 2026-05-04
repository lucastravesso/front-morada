import React, { useState, useEffect } from 'react';
import { Header, Footer } from '../components/layout';
import { Typography, ProductCard } from '../components/ui';
import productsData from '../data/products.json';
import './MandalasPage.css';

const MandalasPage = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const mandalasProducts = productsData.products.filter(product => product.category === 'mandalas');
    setProducts(mandalasProducts);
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

  const categoryInfo = productsData.categories.mandalas;

  return (
    <div className="mandalas-page" style={{ background: categoryInfo.background }}>
      <Header />
      <main className="mandalas-page__main">
        <section className="mandalas-page__hero">
          <div className="container">
            <Typography variant="h1" className="mandalas-page__title">
              {categoryInfo.icon} {categoryInfo.title}
            </Typography>
            <Typography variant="h2" className="mandalas-page__subtitle">
              {categoryInfo.subtitle}
            </Typography>
            <Typography variant="body1" className="mandalas-page__description">
              {categoryInfo.description}
            </Typography>
          </div>
        </section>

        <section className="mandalas-page__products">
          <div className="container">
            <Typography variant="h2" className="mandalas-page__section-title">
              Nossas Mandalas Sagradas
            </Typography>
            
            <div className="mandalas-page__grid">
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

export default MandalasPage;
