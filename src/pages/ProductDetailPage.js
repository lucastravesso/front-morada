import React, { useState, useEffect } from 'react';
import { Header, Footer } from '../components/layout';
import './ProductDetailPage.css';

// Dados dos produtos (mesmos do SearchDropdown)
const products = [
  {
    id: 1,
    title: 'Incensário de Baleia',
    description: 'Lindo incensário de baleia resinado, perfeito para seus momentos de meditação. Este peça única combina design elegante com funcionalidade espiritual.',
    price: 'R$ 59,90',
    category: 'Incensários',
    badge: 'Novo',
    image: '/images/baleia-insenso.webp',
    images: [
      '/images/baleia-insenso.webp',
      '/images/baleia-insenso.webp',
      '/images/baleia-insenso.webp'
    ],
    details: {
      material: 'Resina de alta qualidade',
      dimensao: '15cm x 10cm x 8cm',
      peso: '250g',
      cor: 'Azul marinho com detalhes prateados',
      uso: 'Ideal para incensos cone ou vareta'
    },
    features: [
      'Design exclusivo Morada Lunar',
      'Acabamento resistente e durável',
      'Fácil limpeza e manutenção',
      'Base antiderrapante',
      'Perfeito para meditação e relaxamento'
    ]
  },
  {
    id: 2,
    title: 'Conjunto Porta-Jóias',
    description: 'Conjunto com porta-jóias que podem ser usados como enfeites ou para sua imaginação. Peças versáteis que complementam qualquer decoração.',
    price: 'R$ 69,90',
    category: 'Porta-Jóias',
    badge: 'Popular',
    image: '/images/conjunto-portas.webp',
    images: [
      '/images/conjunto-portas.webp',
      '/images/conjunto-portas.webp',
      '/images/conjunto-portas.webp'
    ],
    details: {
      material: 'Madeira certificada e metal',
      dimensao: 'Conjunto com 3 peças (20cm, 15cm, 10cm)',
      peso: '400g total',
      cor: 'Natural com detalhes dourados',
      uso: 'Para jóias, chaves ou objetos decorativos'
    },
    features: [
      'Conjunto versátil com 3 tamanhos',
      'Acabamento artesanal',
      'Base estável e antiderrapante',
      'Design multifuncional',
      'Perfeito para presente'
    ]
  },
  {
    id: 3,
    title: 'Conjunto Incensos',
    description: 'Conjunto completo de incensos aromáticos para ambientes relaxantes. Perfeito para criar uma atmosfera de paz e tranquilidade.',
    price: 'R$ 39,90',
    category: 'Incensos',
    badge: 'Oferta',
    image: '/images/conjunto-insenso.webp',
    images: [
      '/images/conjunto-insenso.webp',
      '/images/conjunto-insenso.webp',
      '/images/conjunto-insenso.webp'
    ],
    details: {
      material: 'Incensos naturais e aromáticos',
      dimensao: 'Kit com 20 unidades variadas',
      peso: '150g total',
      cor: 'Cores e aromas variados',
      uso: 'Aromatização e meditação'
    },
    features: [
      'Aromas naturais selecionados',
      'Queima lenta e uniforme',
      'Embalagem protetora',
      'Variedade de fragrâncias',
      'Ideal para relaxamento'
    ]
  },
  {
    id: 4,
    title: 'Vaso Cerâmica Folha',
    description: 'Vaso de cerâmica com detalhes de folha, perfeito para plantas decorativas. Cada peça é única e feita com amor.',
    price: 'R$ 49,90',
    category: 'Vasos',
    badge: 'Artesanal',
    image: '/images/folha-ceramica.webp',
    images: [
      '/images/folha-ceramica.webp',
      '/images/folha-ceramica.webp',
      '/images/folha-ceramica.webp'
    ],
    details: {
      material: 'Cerâmica artesanal',
      dimensao: '12cm altura x 10cm diâmetro',
      peso: '350g',
      cor: 'Terracota natural com detalhes verdes',
      uso: 'Para plantas pequenas ou decorativo'
    },
    features: [
      '100% artesanal',
      'Drenagem adequada',
      'Base antiderrapante',
      'Esmalte atóxico',
      'Detalhes de folha únicos'
    ]
  },
  {
    id: 5,
    title: 'Mandala Decorativa',
    description: 'Mandala artesanal perfeita para meditação e decoração espiritual. Uma peça que traz harmonia e equilíbrio para seu ambiente.',
    price: 'R$ 89,90',
    category: 'Mandalas',
    badge: 'Premium',
    image: '/images/mandala.webp',
    images: [
      '/images/mandala.webp',
      '/images/mandala.webp',
      '/images/mandala.webp'
    ],
    details: {
      material: 'Madeira e pigmentos naturais',
      dimensao: '30cm diâmetro',
      peso: '400g',
      cor: 'Cores vibrantes com detalhes dourados',
      uso: 'Meditação e decoração espiritual'
    },
    features: [
      'Design simbólico e sagrado',
      'Cores energizantes',
      'Acabamento protetor',
      'Pronta para pendurar',
      'Energia positiva'
    ]
  },
  {
    id: 6,
    title: 'Quadro Cogumelos Lunares',
    description: 'Obra de arte mística com cogumelos que iluminam a noite. Uma peça única que traz magia e mistério para sua parede.',
    price: 'R$ 39,90',
    category: 'Quadros',
    badge: 'Kit',
    image: '/images/quadro-cogumelo.webp',
    images: [
      '/images/quadro-cogumelo.webp',
      '/images/quadro-cogumelo.webp',
      '/images/quadro-cogumelo.webp'
    ],
    details: {
      material: 'Tinta acrílica sobre tela',
      dimensao: '30cm x 40cm',
      peso: '200g',
      cor: 'Cores vibrantes com efeito fluorescente',
      uso: 'Decorativo de parede'
    },
    features: [
      'Pintura original e exclusiva',
      'Efeito brilha no escuro',
      'Pronto para pendurar',
      'Assinatura do artista',
      'Embalagem protetora incluída'
    ]
  },
  {
    id: 7,
    title: 'Cinzeiro Decorativo',
    description: 'Cinzeiro elegante com design moderno para ambientes sofisticados. Funcionalidade e estilo em uma só peça.',
    price: 'R$ 45,90',
    category: 'Acessórios',
    badge: 'Moderno',
    image: '/images/et-cinzeiro.webp',
    images: [
      '/images/et-cinzeiro.webp',
      '/images/et-cinzeiro.webp',
      '/images/et-cinzeiro.webp'
    ],
    details: {
      material: 'Vidro temperado e metal',
      dimensao: '12cm diâmetro x 5cm altura',
      peso: '300g',
      cor: 'Transparente com base metálica',
      uso: 'Para cinzas e bitucas'
    },
    features: [
      'Design moderno e elegante',
      'Fácil limpeza',
      'Base estável',
      'Tampa protetora',
      'Material resistente'
    ]
  },
  {
    id: 8,
    title: 'Kit Aromas',
    description: 'Kit completo com aromas variados para seu bem-estar espiritual. Conjunto perfeito para criar ambientes relaxantes.',
    price: 'R$ 35,90',
    category: 'Kits',
    badge: 'Completo',
    image: '/images/conjunto-insenso.webp',
    images: [
      '/images/conjunto-insenso.webp',
      '/images/conjunto-insenso.webp',
      '/images/conjunto-insenso.webp'
    ],
    details: {
      material: 'Incensos e óleos aromáticos',
      dimensao: 'Kit completo com 15 itens',
      peso: '200g total',
      cor: 'Variedade de cores e aromas',
      uso: 'Aromaterapia e relaxamento'
    },
    features: [
      'Variedade de aromas',
      'Kit completo',
      'Embalagem organizada',
      'Instruções incluídas',
      'Perfeito para iniciantes'
    ]
  }
];

const ProductDetailPage = () => {
  const [product, setProduct] = useState(null);
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [addedToCart, setAddedToCart] = useState(false);

  useEffect(() => {
    // Função para carregar produto
    const loadProduct = () => {
      // Obter ID do produto do window.currentProductId (definido pelo App.js)
      const productId = parseInt(window.currentProductId);
      const foundProduct = products.find(p => p.id === productId);
      
      if (foundProduct) {
        setProduct(foundProduct);
        setSelectedImage(0);
        // Resetar quantidade ao mudar de produto
        setQuantity(1);
        setAddedToCart(false);
      } else {
        // Redirecionar para home se não encontrar
        if (window.navigateTo) {
          window.navigateTo('home');
        } else {
          window.location.href = '/';
        }
      }
    };

    // Carregar produto inicial
    loadProduct();

    // Escutar mudanças de produto (via evento customizado)
    const handleProductChange = (event) => {
      // Usar o ID do evento se disponível, senão usar o global
      if (event && event.detail) {
        window.currentProductId = event.detail;
      }
      loadProduct();
    };

    // Também escutar mudanças de URL (popstate)
    const handlePopState = () => {
      // Extrair ID da URL atual
      const pathParts = window.location.pathname.split('/');
      if (pathParts[1] === 'produto' && pathParts[2]) {
        window.currentProductId = pathParts[2];
        loadProduct();
      }
    };

    window.addEventListener('productChange', handleProductChange);
    window.addEventListener('popstate', handlePopState);

    return () => {
      window.removeEventListener('productChange', handleProductChange);
      window.removeEventListener('popstate', handlePopState);
    };
  }, []);

  const handleImageChange = (index) => {
    setSelectedImage(index);
  };

  const handleAddToCart = () => {
    if (!product) return;

    const cart = JSON.parse(localStorage.getItem('moradaLunarCart') || '[]');
    
    const existingItem = cart.find(item => item.id === product.id);
    
    if (existingItem) {
      existingItem.quantity += quantity;
    } else {
      cart.push({
        id: product.id,
        title: product.title,
        price: product.price,
        image: product.image,
        quantity: quantity
      });
    }
    
    localStorage.setItem('moradaLunarCart', JSON.stringify(cart));
    
    // Disparar evento para atualizar o contador do carrinho
    window.dispatchEvent(new Event('cartUpdated'));
    
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 3000);
  };

  const handleQuantityChange = (change) => {
    const newQuantity = quantity + change;
    if (newQuantity >= 1 && newQuantity <= 10) {
      setQuantity(newQuantity);
    }
  };

  if (!product) {
    return (
      <div className="product-detail__loading">
        <div className="loading-spinner"></div>
        <p>Carregando produto...</p>
      </div>
    );
  }

  return (
    <div className="product-detail-page">
      <Header />
      
      <main className="product-detail">
        <div className="product-detail__container">
          <div className="product-detail__breadcrumb">
            <button onClick={() => {
              if (window.navigateTo) {
                window.navigateTo('home');
              } else {
                window.location.href = '/';
              }
            }} className="breadcrumb-link">
              Início
            </button>
            <span className="breadcrumb-separator">/</span>
            <button onClick={() => {
              if (window.navigateTo) {
                window.navigateTo('home');
              } else {
                window.location.href = '/';
              }
              // Rolar para seção de produtos
              setTimeout(() => {
                const productsSection = document.getElementById('produtos');
                if (productsSection) {
                  productsSection.scrollIntoView({ behavior: 'smooth' });
                }
              }, 100);
            }} className="breadcrumb-link">
              Produtos
            </button>
            <span className="breadcrumb-separator">/</span>
            <span className="breadcrumb-current">{product.title}</span>
          </div>

          <div className="product-detail__content">
            <div className="product-detail__images">
              <div className="product-detail__main-image">
                <img 
                  src={product.images[selectedImage]} 
                  alt={product.title}
                  onError={(e) => {
                    e.target.src = '/images/placeholder.jpg';
                  }}
                />
                {product.badge && (
                  <span className="product-detail__badge">{product.badge}</span>
                )}
              </div>
              
              <div className="product-detail__thumbnails">
                {product.images.map((image, index) => (
                  <button
                    key={index}
                    className={`product-detail__thumbnail ${index === selectedImage ? 'product-detail__thumbnail--active' : ''}`}
                    onClick={() => handleImageChange(index)}
                  >
                    <img 
                      src={image} 
                      alt={`${product.title} - Imagem ${index + 1}`}
                      onError={(e) => {
                        e.target.src = '/images/placeholder.jpg';
                      }}
                    />
                  </button>
                ))}
              </div>
            </div>

            <div className="product-detail__info">
              <div className="product-detail__header">
                <h1 className="product-detail__title">{product.title}</h1>
                <span className="product-detail__category">{product.category}</span>
              </div>

              <div className="product-detail__price">
                <span className="product-detail__price-value">{product.price}</span>
              </div>

              <div className="product-detail__description">
                <h3>Descrição</h3>
                <p>{product.description}</p>
              </div>

              <div className="product-detail__details">
                <h3>Detalhes do Produto</h3>
                <div className="product-detail__details-grid">
                  {Object.entries(product.details).map(([key, value]) => (
                    <div key={key} className="detail-item">
                      <span className="detail-label">
                        {key.charAt(0).toUpperCase() + key.slice(1).replace(/([A-Z])/g, ' $1')}:
                      </span>
                      <span className="detail-value">{value}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="product-detail__features">
                <h3>Características</h3>
                <ul className="features-list">
                  {product.features.map((feature, index) => (
                    <li key={index} className="feature-item">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <polyline points="20,6 9,17 4,12"></polyline>
                      </svg>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="product-detail__actions">
                <div className="quantity-selector">
                  <button 
                    className="quantity-btn quantity-btn--decrease"
                    onClick={() => handleQuantityChange(-1)}
                    disabled={quantity <= 1}
                  >
                    -
                  </button>
                  <input 
                    type="number" 
                    className="quantity-input"
                    value={quantity}
                    onChange={(e) => {
                      const val = parseInt(e.target.value);
                      if (val >= 1 && val <= 10) {
                        setQuantity(val);
                      }
                    }}
                    min="1"
                    max="10"
                  />
                  <button 
                    className="quantity-btn quantity-btn--increase"
                    onClick={() => handleQuantityChange(1)}
                    disabled={quantity >= 10}
                  >
                    +
                  </button>
                </div>

                <button 
                  className={`add-to-cart-btn ${addedToCart ? 'add-to-cart-btn--success' : ''}`}
                  onClick={handleAddToCart}
                  disabled={addedToCart}
                >
                  {addedToCart ? (
                    <>
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <polyline points="20,6 9,17 4,12"></polyline>
                      </svg>
                      Adicionado!
                    </>
                  ) : (
                    <>
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M9 2 3 9v13a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V9l-6-7Z"></path>
                        <path d="M3 9h18"></path>
                        <path d="M9 22V12h6v10"></path>
                      </svg>
                      Adicionar ao Carrinho
                    </>
                  )}
                </button>
              </div>

              <div className="product-detail__shipping">
                <div className="shipping-info">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="1" y="3" width="15" height="13"></rect>
                    <polygon points="16,8 20,8 23,16 16,16"></polygon>
                  </svg>
                  <span>Frete grátis para compras acima de R$ 150,00</span>
                </div>
                <div className="shipping-info">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M12 2L2 7l10 5 10-5-10-5z"></path>
                    <path d="M2 17l10 5 10-5"></path>
                    <path d="M2 12l10 5 10-5"></path>
                  </svg>
                  <span>Envio seguro e rastreável</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default ProductDetailPage;
