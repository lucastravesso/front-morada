import React, { useState, useEffect, useRef } from 'react';
import './SearchDropdown.css';

// Produtos disponíveis para busca
const availableProducts = [
  {
    id: 1,
    title: 'Incensário de Baleia',
    description: 'Lindo incensário de baleia resinado, perfeito para seus momentos de meditação.',
    price: 'R$ 59,90',
    category: 'Incensários',
    badge: 'Novo',
    image: '/images/baleia-insenso.webp',
  },
  {
    id: 2,
    title: 'Conjunto Porta-Jóias',
    description: 'Conjunto com porta-jóias que podem ser usados como enfeites ou para sua imaginação.',
    price: 'R$ 69,90',
    category: 'Porta-Jóias',
    badge: 'Popular',
    image: '/images/conjunto-portas.webp',
  },
  {
    id: 3,
    title: 'Conjunto Incensos',
    description: 'Conjunto completo de incensos aromáticos para ambientes relaxantes.',
    price: 'R$ 39,90',
    category: 'Incensos',
    badge: 'Oferta',
    image: '/images/conjunto-insenso.webp',
  },
  {
    id: 4,
    title: 'Vaso Cerâmica Folha',
    description: 'Vaso de cerâmica com detalhes de folha, perfeito para plantas decorativas.',
    price: 'R$ 49,90',
    category: 'Vasos',
    badge: 'Artesanal',
    image: '/images/folha-ceramica.webp',
  },
  {
    id: 5,
    title: 'Mandala Decorativa',
    description: 'Mandala artesanal perfeita para meditação e decoração espiritual.',
    price: 'R$ 89,90',
    category: 'Mandalas',
    badge: 'Premium',
    image: '/images/mandala.webp',
  },
  {
    id: 6,
    title: 'Quadro Cogumelos Lunares',
    description: 'Obra de arte mística com cogumelos que iluminam a noite.',
    price: 'R$ 39,90',
    category: 'Quadros',
    badge: 'Kit',
    image: '/images/quadro-cogumelo.webp',
  },
  {
    id: 7,
    title: 'Cinzeiro Decorativo',
    description: 'Cinzeiro elegante com design moderno para ambientes sofisticados.',
    price: 'R$ 45,90',
    category: 'Acessórios',
    badge: 'Moderno',
    image: '/images/et-cinzeiro.webp',
  },
  {
    id: 8,
    title: 'Kit Aromas',
    description: 'Kit completo com aromas variados para seu bem-estar espiritual.',
    price: 'R$ 35,90',
    category: 'Kits',
    badge: 'Completo',
    image: '/images/conjunto-insenso.webp',
  }
];

const SearchDropdown = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [selectedIndex, setSelectedIndex] = useState(-1);
  const searchRef = useRef(null);
  const dropdownRef = useRef(null);

  // Filtrar produtos baseado no termo de busca
  useEffect(() => {
    if (searchTerm.trim() === '') {
      setFilteredProducts([]);
      setSelectedIndex(-1);
      return;
    }

    const filtered = availableProducts
      .filter(product => 
        product.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.description.toLowerCase().includes(searchTerm.toLowerCase())
      )
      .slice(0, 5); // Limitar a 5 resultados

    setFilteredProducts(filtered);
    setSelectedIndex(-1);
  }, [searchTerm]);

  // Fechar dropdown ao clicar fora
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Navegação com teclado
  const handleKeyDown = (e) => {
    if (!isOpen || filteredProducts.length === 0) return;

    switch (e.key) {
      case 'ArrowDown':
        e.preventDefault();
        setSelectedIndex(prev => 
          prev < filteredProducts.length - 1 ? prev + 1 : 0
        );
        break;
      case 'ArrowUp':
        e.preventDefault();
        setSelectedIndex(prev => 
          prev > 0 ? prev - 1 : filteredProducts.length - 1
        );
        break;
      case 'Enter':
        e.preventDefault();
        if (selectedIndex >= 0) {
          handleProductClick(filteredProducts[selectedIndex]);
        }
        break;
      case 'Escape':
        setIsOpen(false);
        setSelectedIndex(-1);
        break;
      default:
        // Para outros casos, não faz nada
        break;
    }
  };

  // Abrir/fechar dropdown
  const toggleDropdown = () => {
    setIsOpen(!isOpen);
    if (!isOpen) {
      setTimeout(() => searchRef.current?.focus(), 100);
    }
  };

  // Clicar no produto
  const handleProductClick = (product) => {
    // Forçar navegação direta para evitar bugs
    setIsOpen(false);
    setSearchTerm('');
    setFilteredProducts([]);
    
    // Usar navegação direta para garantir funcionamento
    if (window.navigateTo) {
      // Atualizar o ID global primeiro
      window.currentProductId = product.id;
      
      // Forçar atualização da URL para garantir recarregamento
      window.history.pushState(null, '', `/produto/${product.id}`);
      
      // Navegar para a página
      window.navigateTo('produto');
      
      // Forçar recarregamento do componente se já estiver na página
      setTimeout(() => {
        window.dispatchEvent(new CustomEvent('productChange', { detail: product.id }));
      }, 100);
    } else {
      window.location.href = `/produto/${product.id}`;
    }
  };

  // Mudar termo de busca
  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
    if (!isOpen && e.target.value.trim() !== '') {
      setIsOpen(true);
    }
  };

  return (
    <div className="search-dropdown" ref={dropdownRef}>
      <button 
        className="search-dropdown__toggle"
        onClick={toggleDropdown}
        aria-label="Pesquisar produtos"
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="11" cy="11" r="8"></circle>
          <path d="m21 21-4.35-4.35"></path>
        </svg>
      </button>

      {isOpen && (
        <div className="search-dropdown__content">
          <div className="search-dropdown__input-wrapper">
            <input
              ref={searchRef}
              type="text"
              className="search-dropdown__input"
              placeholder="Buscar produtos..."
              value={searchTerm}
              onChange={handleSearchChange}
              onKeyDown={handleKeyDown}
              autoFocus
            />
            {searchTerm && (
              <button 
                className="search-dropdown__clear"
                onClick={() => {
                  setSearchTerm('');
                  searchRef.current?.focus();
                }}
                aria-label="Limpar busca"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <line x1="18" y1="6" x2="6" y2="18"></line>
                  <line x1="6" y1="6" x2="18" y2="18"></line>
                </svg>
              </button>
            )}
          </div>

          {filteredProducts.length > 0 ? (
            <div className="search-dropdown__results">
              {filteredProducts.map((product, index) => (
                <button
                  key={product.id}
                  className={`search-dropdown__item ${index === selectedIndex ? 'search-dropdown__item--selected' : ''}`}
                  onClick={() => handleProductClick(product)}
                  onMouseEnter={() => setSelectedIndex(index)}
                >
                  <div className="search-dropdown__item-image">
                    <img 
                      src={product.image} 
                      alt={product.title}
                    />
                  </div>
                  <div className="search-dropdown__item-content">
                    <div className="search-dropdown__item-title">{product.title}</div>
                    <div className="search-dropdown__item-category">{product.category}</div>
                    <div className="search-dropdown__item-price">{product.price}</div>
                  </div>
                  {product.badge && (
                    <span className="search-dropdown__item-badge">{product.badge}</span>
                  )}
                </button>
              ))}
            </div>
          ) : searchTerm.trim() !== '' ? (
            <div className="search-dropdown__no-results">
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
                <circle cx="11" cy="11" r="8"></circle>
                <path d="m21 21-4.35-4.35"></path>
              </svg>
              <p>Nenhum produto encontrado para "{searchTerm}"</p>
            </div>
          ) : null}
        </div>
      )}
    </div>
  );
};

export default SearchDropdown;
