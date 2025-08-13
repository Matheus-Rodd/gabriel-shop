import React from 'react';
import './Header.css';

const Header = ({ user, cartItemCount, onLoginClick, onLogoutClick, onCartClick }) => {
  return (
    <header className="header-container">
      <div className="container header-content">
        <h1 className="header-title font-creepy animate-pulse">A Venda Sinistra</h1>
        <nav className="header-nav">
          {user ? (
            <div className="header-user-menu">
              <span className="header-nav-text">Olá, {user.email}!</span>
              <button
                onClick={onLogoutClick}
                className="header-btn"
              >
                🚪
                <span className="header-nav-text">Sair</span>
              </button>
            </div>
          ) : (
            <button
              onClick={onLoginClick}
              className="header-btn"
            >
              👤
              <span className="header-nav-text">Login</span>
            </button>
          )}
          <button
            onClick={onCartClick}
            className="header-btn cart-button"
          >
            🛒
            {cartItemCount > 0 && (
              <span className="cart-badge">
                {cartItemCount}
              </span>
            )}
          </button>
        </nav>
      </div>
    </header>
  );
};

export default Header;
