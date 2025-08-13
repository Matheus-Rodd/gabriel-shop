import React, { useState } from 'react';
import Header from './components/Header';
import ProductList from './components/ProductList';
import CarrinhoModal from './components/CarrinhoModal';
import LoginModal from './components/LoginModal';
import Footer from './components/Footer';
import './App.css';

// Simulação de autenticação
const fakeUser = { email: 'dracula@transilvania.com' };

const App = () => {
  const [user, setUser] = useState(null);
  const [cart, setCart] = useState([]);
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [isCarrinhoModalOpen, setIsCarrinhoModalOpen] = useState(false);

  const login = (email, password) => {
    if (email === fakeUser.email && password === 'senha') {
      setUser(fakeUser);
      return true;
    }
    return false;
  };

  const signup = (email, password) => {
    setUser({ email });
    return true;
  };

  const logout = () => {
    setUser(null);
    setCart([]);
  };

  const addToCart = (product) => {
    setCart([...cart, product]);
  };

  const removeFromCart = (index) => {
    const newCart = [...cart];
    newCart.splice(index, 1);
    setCart(newCart);
  };

  return (
    <div className="app-container">
      <Header
        user={user}
        cartItemCount={cart.length}
        onLoginClick={() => setIsLoginModalOpen(true)}
        onLogoutClick={logout}
        onCartClick={() => setIsCarrinhoModalOpen(true)}
      />
      <main className="main-content">
        <div className="home-hero-section">
          <h2 className="home-hero-title font-creepy animate-pulse">Entre no Inferno das Compras!</h2>
          <p className="home-hero-subtitle">Encontre os artefatos mais aterrorizantes.</p>
        </div>
        <div className="container">
          <ProductList onAddToCart={addToCart} />
        </div>
      </main>
      <Footer />
      {isLoginModalOpen && (
        <LoginModal
          onClose={() => setIsLoginModalOpen(false)}
          onLogin={login}
          onSignup={signup}
        />
      )}
      {isCarrinhoModalOpen && (
        <CarrinhoModal
          cart={cart}
          onClose={() => setIsCarrinhoModalOpen(false)}
          onRemoveItem={removeFromCart}
        />
      )}
    </div>
  );
};

export default App;
