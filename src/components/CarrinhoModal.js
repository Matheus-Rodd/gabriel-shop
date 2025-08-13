import React from 'react';
import './CarrinhoModal.css';

const CarrinhoModal = ({ cart, onClose, onRemoveItem }) => {
  const total = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <div className="modal-overlay animate-fade-in">
      <div className="modal-content">
        <button onClick={onClose} className="modal-close-btn">
          ❌
        </button>
        <h2 className="modal-title font-creepy">Seu Inventário</h2>
        {cart.length === 0 ? (
          <p className="carrinho-vazio">Seu carrinho está vazio. Adicione alguns itens assustadores!</p>
        ) : (
          <ul className="carrinho-lista">
            {cart.map((item, index) => (
              <li key={index} className="carrinho-item">
                <span className="carrinho-item-nome">{item.name}</span>
                <div className="carrinho-item-acoes">
                  <span className="carrinho-item-preco">R$ {item.price.toFixed(2)}</span>
                  <button onClick={() => onRemoveItem(index)} className="carrinho-remover-btn">
                    🗑️
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
        <div className="carrinho-resumo">
          <p className="carrinho-total font-creepy">
            <strong>Total:</strong>
            <span>R$ {total.toFixed(2)}</span>
          </p>
        </div>
        <button onClick={onClose} className="btn btn-primary modal-btn">
          Fechar
        </button>
      </div>
    </div>
  );
};

export default CarrinhoModal;
