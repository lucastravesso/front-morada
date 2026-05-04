import React, { useState, useEffect } from 'react';
import { Header, Footer } from '../components/layout';
import './ContactPage.css';

const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
    interest: 'geral'
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState({});

  const contactInfo = [
    {
      icon: '📧',
      title: 'E-mail',
      value: 'contato@moradalunar.com.br',
      description: 'Respondemos em até 24h'
    },
    {
      icon: '📱',
      title: 'WhatsApp',
      value: '+55 11 93247-8989',
      description: 'Segunda a Sábado, 9h-18h'
    },
    {
      icon: '📍',
      title: 'Endereço',
      value: 'Guararema, SP - Brasil',
      description: 'Atendimento online em todo país'
    },
    {
      icon: '🕐',
      title: 'Horário',
      value: 'Seg-Sex: 9h-18h',
      description: 'Sáb: 9h-13h'
    }
  ];

  const faqs = [
    {
      question: 'Como faço para encomendar um produto personalizado?',
      answer: 'Entre em contato conosco através do formulário ou WhatsApp. Nossa equipe vai entrar em contato para entender suas necessidades e criar um orçamento personalizado.'
    },
    {
      question: 'Vocês fazem entregas para todo o Brasil?',
      answer: 'Sim! Enviamos para todo o Brasil com frete calculado de acordo com sua região. Entregas expressas também estão disponíveis.'
    },
    {
      question: 'Qual o prazo de produção dos produtos?',
      answer: 'Produtos em estoque são enviados em 24h. Produtos personalizados levam de 7 a 15 dias úteis, dependendo da complexidade.'
    },
    {
      question: 'Posso visitar a oficina pessoalmente?',
      answer: 'Nossa oficina é aberta para visitas agendadas. Entre em contato para marcar um dia e horário para conhecer nosso espaço.'
    },
    {
      question: 'Vocês oferecem garantia para os produtos?',
      answer: 'Sim! Todos nossos produtos têm garantia de 30 dias contra defeitos de fabricação. A satisfação do cliente é nossa prioridade.'
    }
  ];

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.name.trim()) {
      newErrors.name = 'Nome é obrigatório';
    }
    
    if (!formData.email.trim()) {
      newErrors.email = 'E-mail é obrigatório';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'E-mail inválido';
    }
    
    if (!formData.message.trim()) {
      newErrors.message = 'Mensagem é obrigatória';
    } else if (formData.message.length < 10) {
      newErrors.message = 'Mensagem deve ter pelo menos 10 caracteres';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }
    
    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
      
      // Reset form after 3 seconds
      setTimeout(() => {
        setSubmitted(false);
        setFormData({
          name: '',
          email: '',
          phone: '',
          subject: '',
          message: '',
          interest: 'geral'
        });
      }, 3000);
    }, 2000);
  };

  return (
    <div className="contact-page">
      <Header />
      
      <main className="contact-main">
        {/* Hero Section */}
        <section className="contact-hero">
          <div className="contact-hero__content">
            <h1 className="contact-hero__title">
              <span className="contact-hero__title-line">Conecte-se</span>
              <span className="contact-hero__title-line">Conosco</span>
            </h1>
            <p className="contact-hero__subtitle">
              Estamos aqui para transformar seus sonhos em realidade artesanal
            </p>
            <div className="contact-hero__floating-hearts">
              <div className="floating-heart floating-heart--1">💜</div>
              <div className="floating-heart floating-heart--2">💫</div>
              <div className="floating-heart floating-heart--3">✨</div>
              <div className="floating-heart floating-heart--4">🌙</div>
              <div className="floating-heart floating-heart--5">💖</div>
            </div>
          </div>
          <div className="contact-hero__visual">
            <div className="contact-orbs">
              <div className="contact-orb contact-orb--1"></div>
              <div className="contact-orb contact-orb--2"></div>
              <div className="contact-orb contact-orb--3"></div>
            </div>
          </div>
        </section>

        {/* Contact Info Section */}
        <section className="contact-info">
          <div className="contact-info__container">
            <h2 className="section-title">Informações de Contato</h2>
            <div className="info-grid">
              {contactInfo.map((info, index) => (
                <div key={index} className="info-card">
                  <div className="info-icon">{info.icon}</div>
                  <h3 className="info-title">{info.title}</h3>
                  <p className="info-value">{info.value}</p>
                  <p className="info-description">{info.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact Form Section */}
        <section className="contact-form-section">
          <div className="contact-form-section__container">
            <h2 className="section-title">Envie sua Mensagem</h2>
            <div className="form-container">
              <div className="form-visual">
                <div className="form-decorations">
                  <div className="form-decoration form-decoration--1"></div>
                  <div className="form-decoration form-decoration--2"></div>
                  <div className="form-decoration form-decoration--3"></div>
                </div>
              </div>
              
              <form className="contact-form" onSubmit={handleSubmit}>
                {submitted ? (
                  <div className="success-message">
                    <div className="success-icon">✨</div>
                    <h3>Mensagem Enviada com Sucesso!</h3>
                    <p>Obrigado pelo contato. Responderemos em breve!</p>
                  </div>
                ) : (
                  <>
                    <div className="form-row">
                      <div className="form-group">
                        <label htmlFor="name" className="form-label">Nome *</label>
                        <input
                          type="text"
                          id="name"
                          name="name"
                          value={formData.name}
                          onChange={handleInputChange}
                          className={`form-input ${errors.name ? 'form-input--error' : ''}`}
                          placeholder="Seu nome completo"
                        />
                        {errors.name && <span className="form-error">{errors.name}</span>}
                      </div>
                      
                      <div className="form-group">
                        <label htmlFor="email" className="form-label">E-mail *</label>
                        <input
                          type="email"
                          id="email"
                          name="email"
                          value={formData.email}
                          onChange={handleInputChange}
                          className={`form-input ${errors.email ? 'form-input--error' : ''}`}
                          placeholder="seu@email.com"
                        />
                        {errors.email && <span className="form-error">{errors.email}</span>}
                      </div>
                    </div>
                    
                    <div className="form-row">
                      <div className="form-group">
                        <label htmlFor="phone" className="form-label">Telefone</label>
                        <input
                          type="tel"
                          id="phone"
                          name="phone"
                          value={formData.phone}
                          onChange={handleInputChange}
                          className="form-input"
                          placeholder="(11) 99999-9999"
                        />
                      </div>
                      
                      <div className="form-group">
                        <label htmlFor="interest" className="form-label">Área de Interesse</label>
                        <select
                          id="interest"
                          name="interest"
                          value={formData.interest}
                          onChange={handleInputChange}
                          className="form-select"
                        >
                          <option value="geral">Geral</option>
                          <option value="produtos">Produtos</option>
                          <option value="encomendas">Encomendas</option>
                          <option value="parcerias">Parcerias</option>
                          <option value="suporte">Suporte</option>
                        </select>
                      </div>
                    </div>
                    
                    <div className="form-group">
                      <label htmlFor="subject" className="form-label">Assunto</label>
                      <input
                        type="text"
                        id="subject"
                        name="subject"
                        value={formData.subject}
                        onChange={handleInputChange}
                        className="form-input"
                        placeholder="Sobre o que você gostaria de falar?"
                      />
                    </div>
                    
                    <div className="form-group">
                      <label htmlFor="message" className="form-label">Mensagem *</label>
                      <textarea
                        id="message"
                        name="message"
                        value={formData.message}
                        onChange={handleInputChange}
                        className={`form-textarea ${errors.message ? 'form-textarea--error' : ''}`}
                        placeholder="Digite sua mensagem aqui..."
                        rows="5"
                      />
                      {errors.message && <span className="form-error">{errors.message}</span>}
                    </div>
                    
                    <button
                      type="submit"
                      className="form-submit"
                      disabled={isSubmitting}
                    >
                      {isSubmitting ? (
                        <>
                          <div className="loading-spinner"></div>
                          Enviando...
                        </>
                      ) : (
                        <>
                          Enviar Mensagem
                          <span className="submit-icon">🚀</span>
                        </>
                      )}
                    </button>
                  </>
                )}
              </form>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="contact-faq">
          <div className="contact-faq__container">
            <h2 className="section-title">Dúvidas Frequentes</h2>
            <div className="faq-list">
              {faqs.map((faq, index) => (
                <div key={index} className="faq-item">
                  <div className="faq-question">
                    <h3>{faq.question}</h3>
                    <div className="faq-icon">?</div>
                  </div>
                  <div className="faq-answer">
                    <p>{faq.answer}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="contact-cta">
          <div className="contact-cta__content">
            <h2 className="contact-cta__title">Vamos Criar Juntos?</h2>
            <p className="contact-cta__subtitle">
              Cada projeto é uma jornada que começamos juntos
            </p>
            <div className="contact-cta__buttons">
              <button 
                className="contact-cta__button contact-cta__button--primary"
                onClick={() => {
                  if (window.navigateTo) {
                    window.navigateTo('colecoes');
                  } else {
                    window.location.href = '/colecoes';
                  }
                }}
              >
                Ver Coleções
              </button>
              <button 
                className="contact-cta__button contact-cta__button--secondary"
                onClick={() => {
                  if (window.navigateTo) {
                    window.navigateTo('sobre');
                  } else {
                    window.location.href = '/sobre';
                  }
                }}
              >
                Conhecer a Morada
              </button>
            </div>
          </div>
          <div className="contact-cta__visual">
            <div className="cta-hearts">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="cta-heart" style={{ '--heart-index': i }}></div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default ContactPage;
