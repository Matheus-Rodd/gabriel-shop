import React from 'react';
import './ProductCard.css';

const ProductCard = ({ product, onAddToCart }) => {
  return (
    <div className="product-card">
      <img
        src={product.image}
        alt={product.name}
        className="product-card-image"
      />
      <h3 className="product-card-title font-creepy">{product.name}</h3>
      <p className="product-card-price">R$ {product.price.toFixed(2)}</p>
      <button
        onClick={() => onAddToCart(product)}
        className="btn btn-primary product-card-btn"
      >
        ➕ Adicionar
      </button>
    </div>
  );
};

export default ProductCard;
