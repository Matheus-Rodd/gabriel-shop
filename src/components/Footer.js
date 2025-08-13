import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer-container">
      <div className="container footer-content">
        <div className="footer-social-links">
          <a href="#" className="footer-link">
            👻
          </a>
          <a href="#" className="footer-link">
            💀
          </a>
          <a href="#" className="footer-link">
            😈
          </a>
        </div>
        <p className="footer-text">
          &copy; {new Date().getFullYear()} A Venda Sinistra. Todos os direitos reservados.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
