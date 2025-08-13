import React, { useState } from 'react';
import './LoginModal.css';

const LoginModal = ({ onClose, onLogin, onSignup }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  const handleLogin = () => {
    setErrorMessage('');
    const success = onLogin(email, password);
    if (!success) {
      setErrorMessage('Email ou senha incorretos.');
    } else {
      onClose();
    }
  };

  const handleSignup = () => {
    setErrorMessage('');
    const success = onSignup(email, password);
    if (!success) {
      setErrorMessage('Falha ao criar conta.');
    } else {
      onClose();
    }
  };

  return (
    <div className="modal-overlay animate-fade-in">
      <div className="modal-content">
        <button onClick={onClose} className="modal-close-btn">
          ❌
        </button>
        <h2 className="modal-title font-creepy">Entrar no Covil</h2>
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="modal-input"
        />
        <input
          type="password"
          placeholder="Senha"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="modal-input"
        />
        {errorMessage && <p className="error-message">{errorMessage}</p>}
        <div className="modal-actions">
          <button onClick={handleLogin} className="btn btn-primary modal-btn">
            Entrar
          </button>
          <button onClick={handleSignup} className="btn secondary-btn modal-btn">
            Criar Conta
          </button>
        </div>
      </div>
    </div>
  );
};

export default LoginModal;
