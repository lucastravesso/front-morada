import React, { useState } from 'react';
import Typography from '../Typography/Typography';
import ProductCard from '../ProductCard/ProductCard';
import { productImages } from '../../../assets/images/products';
import './ProductsSection.css';

const products = [
  {
    title: 'Incensário de Baleia',
    description: 'Lindo incensário de baleia resinado, perfeito para seus momentos de meditação.',
    image: productImages.baleiaIncenso,
    price: 'R$ 59,90',
    category: 'Incensários',
    badge: 'Novo'
  },
  {
    title: 'Conjunto Porta-Jóias',
    description: 'Conjunto com porta-jóias que podem ser usados como enfeites ou para sua imaginação.',
    image: productImages.conjuntoPortas,
    price: 'R$ 69,90',
    category: 'Conjuntos'
  },
  {
    title: 'Conjunto de Incensários',
    description: 'Conjunto com incensários de diferentes tamanhos para diversificar seus ambientes.',
    image: productImages.conjuntoIncenso,
    price: 'R$ 79,90',
    category: 'Incensários',
    badge: 'Conjunto'
  },
  {
    title: 'Cinzeiro de ET',
    description: 'Um cinzeiro que veio de outro mundo e decidiu se instalar na sua casa.',
    image: productImages.etCinzeiro,
    price: 'R$ 79,90',
    category: 'Acessórios'
  },
  {
    title: 'Porta-Jóias de Folha',
    description: 'Um lindo porta-jóias de folha para deixar seu ambiente mais vivo.',
    image: productImages.folhaCeramica,
    price: 'R$ 69,90',
    category: 'Cerâmica',
    badge: 'Personalizável'
  },
  {
    title: 'Quadro de Mandala',
    description: 'Com lindos tons de azul, uma mandala que traz paz e harmonia.',
    image: productImages.mandala,
    price: 'R$ 39,90',
    category: 'Quadros',
    badge: 'Kit'
  },
  {
    title: 'Quadro de Cogumelos Lunares',
    description: 'Obra de arte mística com cogumelos que iluminam a noite.',
    image: productImages.quadroCogumelo,
    price: 'R$ 39,90',
    category: 'Quadros'
  }
];

const ProductsSection = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  // Detectar se é mobile
  const [isMobile, setIsMobile] = useState(false);
  
  // Mostrar produtos diferentes por dispositivo
  const productsPerSlide = isMobile ? 1 : 3;
  const totalSlides = Math.ceil(products.length / productsPerSlide);
  
  // Detectar tamanho da tela
  React.useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 768);
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const nextSlide = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setCurrentIndex((prevIndex) => (prevIndex + 1) % totalSlides);
    setTimeout(() => setIsAnimating(false), 500);
  };

  const prevSlide = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setCurrentIndex((prevIndex) => (prevIndex - 1 + totalSlides) % totalSlides);
    setTimeout(() => setIsAnimating(false), 500);
  };

  const goToSlide = (index) => {
    if (isAnimating) return;
    setIsAnimating(true);
    setCurrentIndex(index);
    setTimeout(() => setIsAnimating(false), 500);
  };

  // Verificar se o slide atual precisa do card "Veja Mais"
  const needsSeeMoreCard = (slideIndex) => {
    const productsInSlide = products.slice(slideIndex * productsPerSlide, (slideIndex + 1) * productsPerSlide);
    return productsInSlide.length < productsPerSlide;
  };

  // Componente para o card "Veja Mais"
  const SeeMoreCard = () => (
    <div className="see-more-card">
      <div className="see-more-card__badge">Novo</div>
      <div className="see-more-card__image-container">
        <div className="see-more-card__icon">
          <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="11" cy="11" r="8"></circle>
            <path d="m21 21-4.35-4.35"></path>
            <line x1="8" y1="11" x2="14" y2="11"></line>
            <line x1="11" y1="8" x2="11" y2="14"></line>
          </svg>
        </div>
      </div>
      <div className="see-more-card__content">
        <div>
          <Typography variant="h3" className="see-more-card__title">
            Veja Mais Produtos
          </Typography>
          <Typography variant="body2" className="see-more-card__description">
            Explore nossa coleção completa de artesanatos únicos
          </Typography>
        </div>
        <div className="see-more-card__footer">
          <button 
            className="see-more-card__button"
            onClick={() => {
              alert('Em breve: página completa de produtos!');
            }}
          >
            Explorar Todos
          </button>
        </div>
      </div>
    </div>
  );

  
  return (
    <section id="produtos" className="products-section">
      <div className="products-section__container">
        <div className="products-section__header">
          <Typography 
            variant="h2" 
            component="h2"
            className="products-section__title"
          >
            Nossas Criações
          </Typography>
          <Typography 
            variant="body1" 
            className="products-section__subtitle"
          >
            Peças únicas feitas com amor e intenção
          </Typography>
        </div>
        
        <div className="products-carousel">
          <button 
            className="products-carousel__nav products-carousel__nav--prev"
            onClick={prevSlide}
            disabled={isAnimating}
            aria-label="Produtos anteriores"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="15,18 9,12 15,6"></polyline>
            </svg>
          </button>
          
          <div className="products-carousel__container">
            <div className={`products-carousel__track ${isAnimating ? 'products-carousel__track--animating' : ''}`}
                 style={{ transform: `translateX(-${currentIndex * 100}%)` }}>
              {Array.from({ length: totalSlides }, (_, slideIndex) => (
                <div key={slideIndex} className="products-carousel__slide-group">
                  {products.slice(slideIndex * productsPerSlide, (slideIndex + 1) * productsPerSlide).map((product, productIndex) => (
                    <div key={`${slideIndex}-${productIndex}`} className="products-carousel__slide">
                      <ProductCard
                        title={product.title}
                        description={product.description}
                        image={product.image}
                        price={product.price}
                        category={product.category}
                        badge={product.badge}
                      />
                    </div>
                  ))}
                  {needsSeeMoreCard(slideIndex) && (
                    <div className="products-carousel__slide">
                      <SeeMoreCard />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
          
          <button 
            className="products-carousel__nav products-carousel__nav--next"
            onClick={nextSlide}
            disabled={isAnimating}
            aria-label="Próximos produtos"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="9,18 15,12 9,6"></polyline>
            </svg>
          </button>
        </div>
        
        <div className="products-carousel__dots">
          {Array.from({ length: totalSlides }, (_, index) => (
            <button
              key={index}
              className={`products-carousel__dot ${index === currentIndex ? 'products-carousel__dot--active' : ''}`}
              onClick={() => goToSlide(index)}
              disabled={isAnimating}
              aria-label={`Ir para slide ${index + 1}`}
            />
          ))}
        </div>
        
              </div>
    </section>
  );
};

export default ProductsSection;
