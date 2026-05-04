import React, { useState, useEffect } from 'react';
import { Header, Footer } from '../components/layout';
import { Typography } from '../components/ui';
import './CartPage.css';

const CartPage = () => {
  const [cartItems, setCartItems] = useState([]);

  useEffect(() => {
    // Carregar itens do localStorage
    const loadCart = () => {
      const cart = JSON.parse(localStorage.getItem('moradaLunarCart') || '[]');
      setCartItems(cart);
    };

    loadCart();

    // Escutar mudanças no carrinho
    const handleCartUpdate = () => {
      loadCart();
    };

    window.addEventListener('cartUpdated', handleCartUpdate);
    window.addEventListener('storage', handleCartUpdate);

    return () => {
      window.removeEventListener('cartUpdated', handleCartUpdate);
      window.removeEventListener('storage', handleCartUpdate);
    };
  }, []);

  const updateQuantity = (id, newQuantity) => {
    if (newQuantity === 0) {
      const updatedCart = cartItems.filter(item => item.id !== id);
      setCartItems(updatedCart);
      localStorage.setItem('moradaLunarCart', JSON.stringify(updatedCart));
      window.dispatchEvent(new CustomEvent('cartUpdated'));
    } else {
      const updatedCart = cartItems.map(item => 
        item.id === id ? { ...item, quantity: newQuantity } : item
      );
      setCartItems(updatedCart);
      localStorage.setItem('moradaLunarCart', JSON.stringify(updatedCart));
      window.dispatchEvent(new CustomEvent('cartUpdated'));
    }
  };

  const removeItem = (id) => {
    const updatedCart = cartItems.filter(item => item.id !== id);
    setCartItems(updatedCart);
    localStorage.setItem('moradaLunarCart', JSON.stringify(updatedCart));
    window.dispatchEvent(new CustomEvent('cartUpdated'));
  };

  const calculateSubtotal = () => {
    return cartItems.reduce((total, item) => {
      const price = parseFloat(item.price.replace('R$ ', '').replace(',', '.'));
      return total + (price * item.quantity);
    }, 0);
  };

  const calculateShipping = () => {
    return cartItems.length > 0 ? 15.00 : 0; // Frete fixo de R$ 15,00
  };

  const calculateTotal = () => {
    return calculateSubtotal() + calculateShipping();
  };

  const formatPrice = (price) => {
    return `R$ ${price.toFixed(2).replace('.', ',')}`;
  };

  const proceedToCheckout = () => {
    if (window.navigateTo) {
      window.navigateTo('checkout');
    }
  };

  return (
    <div className="cart-page">
      <Header />
      <main className="cart-page__main">
          <div className="cart-page__header">
            <Typography variant="h1" className="cart-page__title">
              Meu Carrinho
            </Typography>
            <Typography variant="body2" className="cart-page__count">
              {cartItems.length} {cartItems.length === 1 ? 'item' : 'itens'}
            </Typography>
          </div>

          {cartItems.length === 0 ? (
            <div className="cart-page__empty">
              <div className="cart-page__empty-icon">🛒</div>
              <Typography variant="h3" className="cart-page__empty-title">
                Seu carrinho está vazio
              </Typography>
              <Typography variant="body1" className="cart-page__empty-text">
                Adicione produtos incríveis da Morada Lunar para continuar!
              </Typography>
              <button 
                className="btn btn--primary"
                onClick={() => window.navigateTo ? window.navigateTo('home') : window.location.href = '/'}
              >
                Continuar Comprando
              </button>
            </div>
          ) : (
            <div className="cart-page__content">
              <div className="cart-page__items">
                <div className="cart-page__items-header">
                  <Typography variant="h4">Produtos</Typography>
                </div>
                
                {cartItems.map(item => (
                  <div key={item.id} className="cart-item">
                    <div className="cart-item__image">
                      <img src={item.image} alt={item.title} />
                    </div>
                    
                    <div className="cart-item__details">
                      <Typography variant="h5" className="cart-item__title">
                        {item.title}
                      </Typography>
                      <Typography variant="body2" className="cart-item__category">
                        {item.category}
                      </Typography>
                      <Typography variant="body1" className="cart-item__price">
                        {item.price}
                      </Typography>
                    </div>
                    
                    <div className="cart-item__actions">
                      <div className="cart-item__quantity">
                        <Typography variant="body2" className="cart-item__quantity-label">
                          Quantidade
                        </Typography>
                        <div className="cart-item__quantity-controls">
                          <button 
                            className="cart-item__quantity-btn"
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            aria-label="Diminuir quantidade"
                          >
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                              <line x1="5" y1="12" x2="19" y2="12"></line>
                            </svg>
                          </button>
                          <span className="cart-item__quantity-value">
                            {item.quantity}
                          </span>
                          <button 
                            className="cart-item__quantity-btn"
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            aria-label="Aumentar quantidade"
                          >
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                              <line x1="12" y1="5" x2="12" y2="19"></line>
                              <line x1="5" y1="12" x2="19" y2="12"></line>
                            </svg>
                          </button>
                        </div>
                      </div>
                      
                      <div className="cart-item__total">
                        <Typography variant="body2" className="cart-item__total-label">
                          Total
                        </Typography>
                        <Typography variant="h6" className="cart-item__total-value">
                          {formatPrice(parseFloat(item.price.replace('R$ ', '').replace(',', '.')) * item.quantity)}
                        </Typography>
                      </div>
                      
                      <button 
                        className="cart-item__remove"
                        onClick={() => removeItem(item.id)}
                      >
                        Remover
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <div className="cart-page__summary">
                <div className="cart-summary">
                  <Typography variant="h4" className="cart-summary__title">
                    Resumo do Pedido
                  </Typography>
                  
                  <div className="cart-summary__row">
                    <Typography variant="body2">Subtotal</Typography>
                    <Typography variant="body2">{formatPrice(calculateSubtotal())}</Typography>
                  </div>
                  
                  <div className="cart-summary__row">
                    <Typography variant="body2">Frete</Typography>
                    <Typography variant="body2">{formatPrice(calculateShipping())}</Typography>
                  </div>
                  
                  <div className="cart-summary__divider"></div>
                  
                  <div className="cart-summary__row cart-summary__row--total">
                    <Typography variant="h5">Total</Typography>
                    <Typography variant="h5">{formatPrice(calculateTotal())}</Typography>
                  </div>
                  
                  <button 
                    className="btn btn--primary cart-summary__checkout"
                    onClick={proceedToCheckout}
                  >
                    Finalizar Compra
                  </button>
                </div>
              </div>
            </div>
          )}
      </main>
      <Footer />
    </div>
  );
};

export default CartPage;
