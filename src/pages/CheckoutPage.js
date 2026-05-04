import React, { useState } from 'react';
import { Header, Footer } from '../components/layout';
import { Typography } from '../components/ui';
import './CheckoutPage.css';

const CheckoutPage = () => {
  // Fallback function for copying text to clipboard
  const copyToClipboard = (text) => {
    const textArea = document.createElement('textarea');
    textArea.value = text;
    textArea.style.position = 'fixed';
    textArea.style.left = '-999999px';
    textArea.style.top = '-999999px';
    document.body.appendChild(textArea);
    textArea.focus();
    textArea.select();
    
    try {
      document.execCommand('copy');
    } catch (err) {
      console.error('Failed to copy text: ', err);
    }
    
    document.body.removeChild(textArea);
  };

  const [customerData, setCustomerData] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    cep: '',
    paymentMethod: 'instagram'
  });

  const [orderSummary] = useState({
    items: 3,
    subtotal: 'R$ 236,60',
    shipping: 'R$ 15,00',
    total: 'R$ 251,60'
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setCustomerData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleCheckout = () => {
    const orderMessage = `
🌙 *NOVO PEDIDO - MORADA LUNAR* 🌙

*Dados do Cliente:*
Nome: ${customerData.name}
Email: ${customerData.email}
Telefone: ${customerData.phone}

*Endereço de Entrega:*
${customerData.address}
${customerData.city} - ${customerData.state}
CEP: ${customerData.cep}

*Resumo do Pedido:*
${orderSummary.items} itens
Subtotal: ${orderSummary.subtotal}
Frete: ${orderSummary.shipping}
*Total: ${orderSummary.total}*

*Forma de Pagamento:* ${customerData.paymentMethod === 'instagram' ? 'Instagram' : 'WhatsApp'}

---
Por favor, confirme o pedido e prossiga com o pagamento. 
Obrigado pela preferência! ✨
    `.trim();

    if (customerData.paymentMethod === 'instagram') {
      // Abrir Instagram
      const instagramUrl = `https://instagram.com/moradalunar.atelie`;
      window.open(instagramUrl, '_blank');
      
      // Copiar mensagem para área de transferência com fallback
      try {
        navigator.clipboard.writeText(orderMessage).then(() => {
          alert('Mensagem do pedido copiada! Cole no Instagram e envie para @moradalunar.atelie');
        }).catch(() => {
          // Fallback para browsers antigos
          copyToClipboard(orderMessage);
          alert('Mensagem do pedido copiada! Cole no Instagram e envie para @moradalunar.atelie');
        });
      } catch (error) {
        // Outro fallback
        copyToClipboard(orderMessage);
        alert('Mensagem do pedido copiada! Cole no Instagram e envie para @moradalunar.atelie');
      }
    } else {
      // Abrir WhatsApp
      const whatsappUrl = `https://wa.me/5511932478989?text=${encodeURIComponent(orderMessage)}`;
      window.open(whatsappUrl, '_blank');
    }
  };

  const isFormValid = () => {
    return customerData.name && 
           customerData.email && 
           customerData.phone && 
           customerData.address && 
           customerData.city && 
           customerData.state && 
           customerData.cep;
  };

  return (
    <div className="checkout-page">
      <Header />
      <main className="checkout-page__main">
        <div className="container">
          <div className="checkout-page__header">
            <Typography variant="h1" className="checkout-page__title">
              Finalizar Compra
            </Typography>
            <Typography variant="body2" className="checkout-page__subtitle">
              Preencha seus dados para concluir o pedido
            </Typography>
          </div>

          <div className="checkout-page__content">
            <div className="checkout-page__form">
              <div className="checkout-section">
                <Typography variant="h3" className="checkout-section__title">
                  Dados Pessoais
                </Typography>
                
                <div className="form-group">
                  <label htmlFor="name">Nome Completo *</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={customerData.name}
                    onChange={handleInputChange}
                    placeholder="Seu nome completo"
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="email">E-mail *</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={customerData.email}
                    onChange={handleInputChange}
                    placeholder="seu@email.com"
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="phone">Telefone *</label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={customerData.phone}
                    onChange={handleInputChange}
                    placeholder="(11) 98765-4321"
                    required
                  />
                </div>
              </div>

              <div className="checkout-section">
                <Typography variant="h3" className="checkout-section__title">
                  Endereço de Entrega
                </Typography>
                
                <div className="form-group">
                  <label htmlFor="address">Endereço *</label>
                  <input
                    type="text"
                    id="address"
                    name="address"
                    value={customerData.address}
                    onChange={handleInputChange}
                    placeholder="Rua, número, complemento"
                    required
                  />
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="city">Cidade *</label>
                    <input
                      type="text"
                      id="city"
                      name="city"
                      value={customerData.city}
                      onChange={handleInputChange}
                      placeholder="São Paulo"
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="state">Estado *</label>
                    <input
                      type="text"
                      id="state"
                      name="state"
                      value={customerData.state}
                      onChange={handleInputChange}
                      placeholder="SP"
                      required
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="cep">CEP *</label>
                  <input
                    type="text"
                    id="cep"
                    name="cep"
                    value={customerData.cep}
                    onChange={handleInputChange}
                    placeholder="00000-000"
                    required
                  />
                </div>
              </div>

              <div className="checkout-section">
                <Typography variant="h3" className="checkout-section__title">
                  Forma de Pagamento
                </Typography>
                
                <div className="payment-methods">
                  <label className="payment-method">
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="instagram"
                      checked={customerData.paymentMethod === 'instagram'}
                      onChange={handleInputChange}
                    />
                    <div className="payment-method__content">
                      <div className="payment-method__icon">📷</div>
                      <div className="payment-method__info">
                        <Typography variant="h5">Instagram</Typography>
                        <Typography variant="body2">Envie mensagem direto no @moradalunar.atelie</Typography>
                      </div>
                    </div>
                  </label>

                  <label className="payment-method">
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="whatsapp"
                      checked={customerData.paymentMethod === 'whatsapp'}
                      onChange={handleInputChange}
                    />
                    <div className="payment-method__content">
                      <div className="payment-method__icon">💬</div>
                      <div className="payment-method__info">
                        <Typography variant="h5">WhatsApp</Typography>
                        <Typography variant="body2">Converse diretamente pelo WhatsApp</Typography>
                      </div>
                    </div>
                  </label>
                </div>
              </div>
            </div>

            <div className="checkout-page__summary">
              <div className="checkout-summary">
                <Typography variant="h3" className="checkout-summary__title">
                  Resumo do Pedido
                </Typography>
                
                <div className="checkout-summary__item">
                  <Typography variant="body2">Itens</Typography>
                  <Typography variant="body2">{orderSummary.items} produtos</Typography>
                </div>
                
                <div className="checkout-summary__item">
                  <Typography variant="body2">Subtotal</Typography>
                  <Typography variant="body2">{orderSummary.subtotal}</Typography>
                </div>
                
                <div className="checkout-summary__item">
                  <Typography variant="body2">Frete</Typography>
                  <Typography variant="body2">{orderSummary.shipping}</Typography>
                </div>
                
                <div className="checkout-summary__divider"></div>
                
                <div className="checkout-summary__item checkout-summary__item--total">
                  <Typography variant="h4">Total</Typography>
                  <Typography variant="h4">{orderSummary.total}</Typography>
                </div>

                <button 
                  className="btn btn--primary checkout-summary__button"
                  onClick={handleCheckout}
                  disabled={!isFormValid()}
                >
                  {customerData.paymentMethod === 'instagram' ? 'Abrir Instagram' : 'Abrir WhatsApp'}
                </button>
                
                <Typography variant="body2" className="checkout-summary__help">
                  Ao clicar, você será redirecionado para {customerData.paymentMethod === 'instagram' ? 'Instagram' : 'WhatsApp'} 
                  para finalizar sua compra.
                </Typography>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default CheckoutPage;
