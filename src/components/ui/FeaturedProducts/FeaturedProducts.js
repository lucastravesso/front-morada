import React from 'react';
import ProductCard from '../ProductCard/ProductCard';
import { productImages } from '../../../assets/images/products';
import './FeaturedProducts.css';

const featuredProducts = [
  {
    title: 'Incensário de Baleia',
    description: 'Lindo incensário de baleia resinado.',
    image: productImages.baleiaIncenso,
    price: 'R$ 35,90',
    category: 'Velas',
    badge: 'Novo'
  },
  {
    title: 'Porta-Retrato Lua',
    description: 'Elegante porta-retrato com detalhes lunares.',
    image: productImages.portaRetrato,
    price: 'R$ 28,90',
    category: 'Quadros',
    badge: 'Popular'
  },
  {
    title: 'Colar Miçangas',
    description: 'Colar artesanal com miçangas coloridas.',
    image: productImages.colarMicangas,
    price: 'R$ 22,90',
    category: 'Miçangas',
    badge: 'Oferta'
  }
];

const FeaturedProducts = () => {
  return (
    <div className="featured-products">
      <div className="featured-products__container">
        <h3 className="featured-products__title">Destaques</h3>
        <div className="featured-products__grid">
          {featuredProducts.map((product, index) => (
            <ProductCard
              key={index}
              title={product.title}
              description={product.description}
              image={product.image}
              price={product.price}
              category={product.category}
              badge={product.badge}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default FeaturedProducts;
