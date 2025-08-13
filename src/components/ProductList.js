import React from 'react';
import ProductCard from './ProductCard';
import './ProductList.css';

const products = [
  {
    id: 1,
    name: 'Amuleto Amaldiçoado',
    price: 66.60,
    image: 'https://http2.mlstatic.com/D_NQ_NP_909741-MLB76548992676_052024-O-colar-elmo-do-terror-amuleto-nordico-de-proteco.webp',
  },
  {
    id: 2,
    name: 'Boneca Possuída',
    price: 139.99,
    image: 'https://img.freepik.com/fotos-premium/boneca-antiga-possuida-em-cadeira-de-balanco-texto-de-maldicao-na-parede-atras_803496-6555.jpg',
  },
  {
    id: 3,
    name: 'Diário de Horrores',
    price: 49.50,
    image: 'https://http2.mlstatic.com/D_NQ_NP_829078-MLB41952188794_052020-O.webp',
  },
];

const ProductList = ({ onAddToCart }) => {
  return (
    <div className="product-list-container">
      <h2 className="product-list-title font-creepy">Nossos Artefatos Malditos</h2>
      <div className="product-list-grid">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} onAddToCart={onAddToCart} />
        ))}
      </div>
    </div>
  );
};

export default ProductList;
