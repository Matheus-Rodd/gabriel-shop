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
  {
    id: 4,
    name: 'Vela de Cera Sombria',
    price: 29.99,
    image: 'https://static9.depositphotos.com/1394326/1236/i/450/depositphotos_12361473-stock-photo-candle-on-skull-2.jpg',
  },
  {
    id: 5,
    name: 'Lâmina Enferrujada',
    price: 99.90,
    image: 'https://png.pngtree.com/png-vector/20250325/ourmid/pngtree-bloody-survival-machete-with-sharp-blade-for-horror-and-adventure-themes-png-image_15870406.png',
  },
  {
    id: 6,
    name: 'Livro de Feitiços Esquecidos',
    price: 199.99,
    image: 'https://m.media-amazon.com/images/I/61jUYwNvp2L.jpg',
  },
  {
    id: 7,
    name: 'Máscara de Peste Negra',
    price: 85.00,
    image: 'https://m.media-amazon.com/images/I/41o-zLWSaAL._SY1000_.jpg',
  },
  {
    id: 8,
    name: 'Tomo Proibido',
    price: 250.00,
    image: 'https://img.freepik.com/fotos-premium/um-tomo-mistico-contendo-feiticos-antigos-e-incas-00235-02_883586-57193.jpg',
  },
];

const ProductList = ({ onAddToCart }) => {
  return (
    <div className="product-list-container container">
      <h2 className="product-list-title font-creepy">Objetos Amaldiçoados</h2>
      <div className="product-list-grid">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            onAddToCart={onAddToCart}
          />
        ))}
      </div>
    </div>
  );
};

export default ProductList;
