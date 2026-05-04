import React, { useState, useEffect } from 'react';
import { Header, Footer } from '../components/layout';
import './CollectionsPage.css';

// Dados das coleções criativas
const collections = [
  {
    id: 1,
    name: 'Lunar Mystique',
    description: 'Peças místicas que capturam a essência da lua e dos sonhos',
    image: '/images/mandala.webp',
    color: '#8b5cf6',
    gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    products: [
      { id: 1, name: 'Mandala Lunar', price: 'R$ 89,90', image: '/images/mandala.webp' },
      { id: 6, name: 'Quadro Cogumelos', price: 'R$ 39,90', image: '/images/quadro-cogumelo.webp' },
      { id: 5, name: 'Incensário Místico', price: 'R$ 59,90', image: '/images/baleia-insenso.webp' }
    ],
    tags: ['místico', 'espiritual', 'meditação'],
    featured: true
  },
  {
    id: 2,
    name: 'Terra Orgânica',
    description: 'Artesanatos que conectam você com a natureza e a terra',
    image: '/images/folha-ceramica.webp',
    color: '#84cc16',
    gradient: 'linear-gradient(135deg, #84cc16 0%, #22c55e 100%)',
    products: [
      { id: 4, name: 'Vaso Folha', price: 'R$ 49,90', image: '/images/folha-ceramica.webp' },
      { id: 7, name: 'Cinzeiro Natural', price: 'R$ 45,90', image: '/images/et-cinzeiro.webp' },
      { id: 2, name: 'Conjunto Porta-Jóias', price: 'R$ 69,90', image: '/images/conjunto-portas.webp' }
    ],
    tags: ['natural', 'ecológico', 'orgânico'],
    featured: true
  },
  {
    id: 3,
    name: 'Cosmic Dreams',
    description: 'Objetos que transportam para universos paralelos e dimensões cósmicas',
    image: '/images/quadro-cogumelo.webp',
    color: '#06b6d4',
    gradient: 'linear-gradient(135deg, #06b6d4 0%, #3b82f6 100%)',
    products: [
      { id: 6, name: 'Quadro Espacial', price: 'R$ 39,90', image: '/images/quadro-cogumelo.webp' },
      { id: 1, name: 'Incensário Galáxia', price: 'R$ 59,90', image: '/images/baleia-insenso.webp' },
      { id: 5, name: 'Mandala Cósmica', price: 'R$ 89,90', image: '/images/mandala.webp' }
    ],
    tags: ['cósmico', 'espacial', 'sonhador'],
    featured: false
  },
  {
    id: 4,
    name: 'Bohemian Rhapsody',
    description: 'Liberdade e expressão em peças únicas e autênticas',
    image: '/images/conjunto-portas.webp',
    color: '#f59e0b',
    gradient: 'linear-gradient(135deg, #f59e0b 0%, #ef4444 100%)',
    products: [
      { id: 2, name: 'Conjunto Bohêmio', price: 'R$ 69,90', image: '/images/conjunto-portas.webp' },
      { id: 8, name: 'Kit Aromas', price: 'R$ 35,90', image: '/images/conjunto-insenso.webp' },
      { id: 4, name: 'Vaso Artístico', price: 'R$ 49,90', image: '/images/folha-ceramica.webp' }
    ],
    tags: ['boêmio', 'livre', 'artístico'],
    featured: true
  },
  {
    id: 5,
    name: 'Sacred Geometry',
    description: 'Formas perfeitas que elevam a consciência e harmonizam ambientes',
    image: '/images/mandala.webp',
    color: '#a855f7',
    gradient: 'linear-gradient(135deg, #a855f7 0%, #ec4899 100%)',
    products: [
      { id: 5, name: 'Mandala Sagrada', price: 'R$ 89,90', image: '/images/mandala.webp' },
      { id: 6, name: 'Quadro Geométrico', price: 'R$ 39,90', image: '/images/quadro-cogumelo.webp' },
      { id: 1, name: 'Incensário Geométrico', price: 'R$ 59,90', image: '/images/baleia-insenso.webp' }
    ],
    tags: ['geométrico', 'sagrado', 'harmonia'],
    featured: false
  },
  {
    id: 6,
    name: 'Forest Whispers',
    description: 'Segredos da floresta em cada detalhe artesanal',
    image: '/images/et-cinzeiro.webp',
    color: '#22c55e',
    gradient: 'linear-gradient(135deg, #22c55e 0%, #15803d 100%)',
    products: [
      { id: 7, name: 'Cinzeiro Floresta', price: 'R$ 45,90', image: '/images/et-cinzeiro.webp' },
      { id: 4, name: 'Vaso Botânico', price: 'R$ 49,90', image: '/images/folha-ceramica.webp' },
      { id: 3, name: 'Conjunto Natureza', price: 'R$ 39,90', image: '/images/conjunto-insenso.webp' }
    ],
    tags: ['floresta', 'natural', 'segredo'],
    featured: false
  }
];

const CollectionsPage = () => {
  const [selectedCollection, setSelectedCollection] = useState(null);
  const [hoveredCollection, setHoveredCollection] = useState(null);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const filteredCollections = collections.filter(collection => {
    if (filter === 'all') return true;
    if (filter === 'featured') return collection.featured;
    return collection.tags.includes(filter);
  });

  const handleCollectionClick = (collection) => {
    setSelectedCollection(selectedCollection?.id === collection.id ? null : collection);
  };

  const handleProductClick = (productId) => {
    // Navegar para página do produto
    window.currentProductId = productId;
    if (window.navigateTo) {
      window.history.pushState(null, '', `/produto/${productId}`);
      window.navigateTo('produto');
      setTimeout(() => {
        window.dispatchEvent(new CustomEvent('productChange', { detail: productId }));
      }, 100);
    } else {
      window.location.href = `/produto/${productId}`;
    }
  };

  const uniqueTags = ['all', 'featured', ...new Set(collections.flatMap(c => c.tags))];

  return (
    <div className="collections-page">
      <Header />
      
      <main className="collections-main">
        {/* Hero Section */}
        <section className="collections-hero">
          <div className="collections-hero__content">
            <h1 className="collections-hero__title">
              <span className="collections-hero__title-line">Coleções</span>
              <span className="collections-hero__title-line">Mágicas</span>
            </h1>
            <p className="collections-hero__subtitle">
              Descubra universos únicos em cada curated collection
            </p>
            <div className="collections-hero__floating-elements">
              <div className="floating-element floating-element--1">✨</div>
              <div className="floating-element floating-element--2">🌙</div>
              <div className="floating-element floating-element--3">⭐</div>
              <div className="floating-element floating-element--4">🔮</div>
              <div className="floating-element floating-element--5">💫</div>
            </div>
          </div>
          <div className="collections-hero__visual">
            <div className="hero-orb hero-orb--1"></div>
            <div className="hero-orb hero-orb--2"></div>
            <div className="hero-orb hero-orb--3"></div>
          </div>
        </section>

        {/* Filter Section */}
        <section className="collections-filter">
          <div className="collections-filter__container">
            <div className="filter-chips">
              {uniqueTags.map(tag => (
                <button
                  key={tag}
                  className={`filter-chip ${filter === tag ? 'filter-chip--active' : ''}`}
                  onClick={() => setFilter(tag)}
                >
                  {tag === 'all' ? 'Todas' : tag === 'featured' ? 'Destaques' : tag}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Collections Grid */}
        <section className="collections-grid-section">
          <div className="collections-grid">
            {filteredCollections.map((collection, index) => (
              <div
                key={collection.id}
                className={`collection-card ${selectedCollection?.id === collection.id ? 'collection-card--expanded' : ''}`}
                style={{ '--card-index': index }}
                onMouseEnter={() => setHoveredCollection(collection.id)}
                onMouseLeave={() => setHoveredCollection(null)}
                onClick={() => handleCollectionClick(collection)}
              >
                <div className="collection-card__visual" style={{ background: collection.gradient }}>
                  <div className="collection-card__image-container">
                    <img 
                      src={collection.image} 
                      alt={collection.name}
                      className="collection-card__image"
                    />
                    <div className="collection-card__overlay"></div>
                  </div>
                  <div className="collection-card__floating-tags">
                    {collection.tags.slice(0, 2).map((tag, tagIndex) => (
                      <span key={tagIndex} className="floating-tag floating-tag--1">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
                
                <div className="collection-card__content">
                  <h3 className="collection-card__name">{collection.name}</h3>
                  <p className="collection-card__description">{collection.description}</p>
                  
                  <div className="collection-card__products-preview">
                    {collection.products.slice(0, 3).map((product, productIndex) => (
                      <div 
                        key={productIndex}
                        className="product-preview-item"
                        style={{ '--delay': productIndex * 0.1 + 's' }}
                      >
                        <img src={product.image} alt={product.name} />
                        <span className="product-preview-name">{product.name}</span>
                        <span className="product-preview-price">{product.price}</span>
                      </div>
                    ))}
                  </div>
                  
                  <button className="collection-card__action">
                    {selectedCollection?.id === collection.id ? 'Ver Menos' : 'Explorar Coleção'}
                  </button>
                </div>
                
                {selectedCollection?.id === collection.id && (
                  <div className="collection-card__expanded-content">
                    <div className="expanded-products">
                      {collection.products.map((product) => (
                        <div 
                          key={product.id}
                          className="expanded-product-item"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleProductClick(product.id);
                          }}
                        >
                          <img src={product.image} alt={product.name} />
                          <div className="expanded-product-info">
                            <h4>{product.name}</h4>
                            <p>{product.price}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* CTA Section */}
        <section className="collections-cta">
          <div className="collections-cta__content">
            <h2 className="collections-cta__title">Encontre sua Alma Gêmea</h2>
            <p className="collections-cta__subtitle">
              Cada peça conta uma história. Qual será a sua?
            </p>
            <button 
              className="collections-cta__button"
              onClick={() => {
                if (window.navigateTo) {
                  window.navigateTo('home');
                } else {
                  window.location.href = '/';
                }
              }}
            >
              Explorar Todos os Produtos
            </button>
          </div>
          <div className="collections-cta__visual">
            <div className="cta-particles">
              {[...Array(12)].map((_, i) => (
                <div key={i} className="cta-particle" style={{ '--particle-index': i }}></div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default CollectionsPage;
