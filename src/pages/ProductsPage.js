import React, { useState, useEffect, useMemo } from 'react';
import { Header, Footer } from '../components/layout';
import { Typography, ProductCard } from '../components/ui';
import './ProductsPage.css';

const ProductsPage = ({ category }) => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  // Dados de produtos por categoria
  const categoryData = useMemo(() => ({
    ceramica: {
      title: 'Cerâmica Artesanal',
      subtitle: 'Peças únicas moldadas com amor e tradição',
      description: 'Nossa coleção de cerâmica combina técnicas ancestrais com design contemporâneo, criando peças que contam histórias e transformam espaços.',
      background: 'linear-gradient(135deg, #f5e6d3 0%, #e8d4b0 100%)',
      accentColor: '#8b6f47',
      products: [
        {
          id: 1,
          title: 'Porta-Jóias de Folha',
          description: 'Um lindo porta-jóias de folha para deixar seu ambiente mais vivo.',
          image: '/images/folha-ceramica.webp',
          price: 'R$ 69,90',
          category: 'Cerâmica',
          badge: 'Personalizável'
        },
        {
          id: 2,
          title: 'Conjunto Porta-Jóias',
          description: 'Conjunto com porta-jóias que podem ser usados como enfeites ou para sua imaginação.',
          image: '/images/conjunto-portas.webp',
          price: 'R$ 69,90',
          category: 'Cerâmica',
          badge: 'Conjunto'
        },
        {
          id: 3,
          title: 'Vaso Cerâmico Tribal',
          description: 'Vaso inspirado em padrões tribais com acabamento único.',
          image: '/images/folha-ceramica.webp',
          price: 'R$ 89,90',
          category: 'Cerâmica',
          badge: 'Exclusivo'
        }
      ]
    },
    micangas: {
      title: 'Miçangas Coloridas',
      subtitle: 'Arte em cada detalhe, cor em cada ponto',
      description: 'Trabalhos manuais com miçangas que unem tradição indígena com design moderno, criando acessórios vibrantes e cheios de significado.',
      background: 'linear-gradient(135deg, #ffeaa7 0%, #fdcb6e 100%)',
      accentColor: '#fdcb6e',
      products: [
        {
          id: 4,
          title: 'Pulseira Tribal',
          description: 'Pulseira feita com miçangas coloridas em padrões tradicionais.',
          image: '/images/conjunto-portas.webp',
          price: 'R$ 39,90',
          category: 'Miçangas',
          badge: 'Feito à mão'
        },
        {
          id: 5,
          title: 'Colar Mandala',
          description: 'Colar com miçangas formando mandala sagrada.',
          image: '/images/mandala.webp',
          price: 'R$ 49,90',
          category: 'Miçangas',
          badge: 'Especial'
        }
      ]
    },
    quadros: {
      title: 'Quadros Artísticos',
      subtitle: 'Arte que transforma paredes em galerias',
      description: 'Nossos quadros são mais que decoração, são janelas para universos imaginários, criados com técnicas mistas e muita inspiração.',
      background: 'linear-gradient(135deg, #e8d4ff 0%, #d4b6ff 100%)',
      accentColor: '#8b5cf6',
      products: [
        {
          id: 6,
          title: 'Quadro de Mandala',
          description: 'Com lindos tons de azul, uma mandala que traz paz e harmonia.',
          image: '/images/mandala.webp',
          price: 'R$ 39,90',
          category: 'Quadros',
          badge: 'Kit'
        },
        {
          id: 7,
          title: 'Quadro de Cogumelos Lunares',
          description: 'Obra de arte mística com cogumelos que iluminam a noite.',
          image: '/images/quadro-cogumelo.webp',
          price: 'R$ 39,90',
          category: 'Quadros'
        }
      ]
    },
    velas: {
      title: 'Velas Aromáticas',
      subtitle: 'Luz e aroma para iluminar seus momentos',
      description: 'Velas artesanais feitas com cera de alta qualidade e essências naturais, perfeitas para criar ambientes relaxantes e aconchegantes.',
      background: 'linear-gradient(135deg, #ffcccc 0%, #ffb3b3 100%)',
      accentColor: '#ff6b6b',
      products: [
        {
          id: 8,
          title: 'Vela de Lavanda',
          description: 'Vela aromática com essência de lavanda para relaxamento.',
          image: '/images/mandala.webp',
          price: 'R$ 29,90',
          category: 'Velas',
          badge: 'Aromática'
        },
        {
          id: 9,
          title: 'Vela de Sândalo',
          description: 'Vela com aroma de sândalo para meditação.',
          image: '/images/quadro-cogumelo.webp',
          price: 'R$ 34,90',
          category: 'Velas',
          badge: 'Meditação'
        }
      ]
    },
    artesanatos: {
      title: 'Artesanatos Únicos',
      subtitle: 'O talento manual em cada detalhe',
      description: 'Uma coleção diversificada de artesanatos que celebram a criatividade humana e a riqueza cultural brasileira.',
      background: 'linear-gradient(135deg, #d4f4dd 0%, #b8e6cc 100%)',
      accentColor: '#27ae60',
      products: [
        {
          id: 10,
          title: 'Incensário de Baleia',
          description: 'Lindo incensário de baleia resinado, perfeito para seus momentos de meditação.',
          image: '/images/baleia-insenso.webp',
          price: 'R$ 59,90',
          category: 'Incensários',
          badge: 'Novo'
        },
        {
          id: 11,
          title: 'Conjunto de Incensários',
          description: 'Conjunto com incensários de diferentes tamanhos para diversificar seus ambientes.',
          image: '/images/conjunto-insenso.webp',
          price: 'R$ 79,90',
          category: 'Incensários',
          badge: 'Conjunto'
        },
        {
          id: 12,
          title: 'Cinzeiro de ET',
          description: 'Um cinzeiro que veio de outro mundo e decidiu se instalar na sua casa.',
          image: '/images/et-cinzeiro.webp',
          price: 'R$ 79,90',
          category: 'Acessórios'
        }
      ]
    },
    mandalas: {
      title: 'Mandalas Sagradas',
      subtitle: 'Geometria sagrada em harmonia perfeita',
      description: 'Mandalas criadas com intenção e precisão, cada uma com seu próprio significado energético e propósito de cura.',
      background: 'linear-gradient(135deg, #ffe5f1 0%, #ffc2d1 100%)',
      accentColor: '#e91e63',
      products: [
        {
          id: 13,
          title: 'Mandala Semente da Vida',
          description: 'Mandala sagrada representando a criação e a unidade.',
          image: '/images/mandala.webp',
          price: 'R$ 89,90',
          category: 'Mandalas',
          badge: 'Sagrada'
        },
        {
          id: 14,
          title: 'Mandala Flor de Lótus',
          description: 'Símbolo de pureza e renascimento espiritual.',
          image: '/images/quadro-cogumelo.webp',
          price: 'R$ 79,90',
          category: 'Mandalas',
          badge: 'Espiritual'
        }
      ]
    }
  }), []);

  useEffect(() => {
    const currentCategory = categoryData[category];
    if (currentCategory) {
      setProducts(currentCategory.products);
      setLoading(false);
    }
  }, [category, categoryData]);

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

  const currentCategory = categoryData[category];

  return (
    <div className="products-page" style={{ background: currentCategory.background }}>
      <Header />
      <main className="products-page__main">
        <div className="products-page__hero">
          <div className="container">
            <Typography variant="h1" className="products-page__title">
              {currentCategory.title}
            </Typography>
            <Typography variant="h2" className="products-page__subtitle">
              {currentCategory.subtitle}
            </Typography>
            <Typography variant="body1" className="products-page__description">
              {currentCategory.description}
            </Typography>
          </div>
        </div>

        <div className="products-page__content">
          <div className="container">
            <div className="products-page__grid">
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
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default ProductsPage;
