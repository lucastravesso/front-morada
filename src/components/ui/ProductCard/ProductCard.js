import React from 'react';
import Typography from '../Typography/Typography';
import './ProductCard.css';

const ProductCard = ({ 
  title, 
  description, 
  image, 
  price, 
  category,
  badge,
  onAddToCart 
}) => {
  const addToCart = () => {
    if (onAddToCart) {
      onAddToCart();
    } else {
      // Comportamento padrão se não passar a função
      const cartItem = {
        id: Date.now(),
        title,
        description,
        image,
        price,
        category,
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
    }
  };

  return (
    <div className="product-card">
      {badge && (
        <div className="product-card__badge">
          {badge}
        </div>
      )}
      
      <div className="product-card__image-container">
        <img 
          src={image} 
          alt={title}
          className="product-card__image"
        />
        <div className="product-card__overlay">
          <button 
            className="product-card__quick-view"
            onClick={() => {
              alert(`Detalhes de: ${title}\n\n${description}\n\nPreço: ${price}\nCategoria: ${category}`);
            }}
          >
            Ver Detalhes
          </button>
        </div>
      </div>
      
      <div className="product-card__content">
        <div className="product-card__category">
          {category}
        </div>
        
        <Typography variant="h4" className="product-card__title">
          {title}
        </Typography>
        
        <Typography variant="body2" className="product-card__description">
          {description}
        </Typography>
        
        <div className="product-card__footer">
          <div className="product-card__price">
            {price}
          </div>
          <button 
            className="product-card__add-to-cart"
            onClick={addToCart}
            aria-label="Adicionar ao carrinho"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M9 2 3 9v13a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V9l-6-7Z"></path>
              <path d="M3 9h18"></path>
              <path d="M9 22V12h6v10"></path>
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
