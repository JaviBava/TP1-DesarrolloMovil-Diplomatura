import React, { useState, useEffect } from 'react';

const Header = ({ onNavigate, isSecondaryPage = false }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const handleNavigation = (page) => {
    onNavigate(page);
    setIsMenuOpen(false);
  };

  const handleSmoothScroll = (e, targetId) => {
    e.preventDefault();
    const target = document.querySelector(targetId);
    if (target) {
      target.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
    setIsMenuOpen(false);
  };

  // Cerrar menú al hacer click fuera
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (!e.target.closest('.header')) {
        setIsMenuOpen(false);
      }
    };

    document.addEventListener('click', handleClickOutside);
    return () => {
      document.removeEventListener('click', handleClickOutside);
    };
  }, []);

  if (isSecondaryPage) {
    return (
      <header className="header">
        <nav className="nav-links">
          <button 
            onClick={() => onNavigate('home')}
            className="regresar-btn"
          >
            <i className="fa-solid fa-arrow-left"></i> Volver a inicio
          </button>
        </nav>
      </header>
    );
  }

  return (
    <header className="header">
      <img className="logo" src="/img/logo.png" alt="Logo" />
      <div className="marca">
        <h1 className="empresa">
          <span className="coin">COIN</span>Store
        </h1>
      </div>

      <button 
        className="menu-btn" 
        id="menu-btn"
        onClick={toggleMenu}
      >
        ☰
      </button>

      <nav className={`nav-links ${isMenuOpen ? 'open' : ''}`} id="nav-links">
        <a 
          href="#nosotros" 
          onClick={(e) => handleSmoothScroll(e, '#nosotros')}
        >
          Nosotros
        </a>
        <a 
          href="#productos" 
          onClick={(e) => handleSmoothScroll(e, '#productos')}
        >
          Productos
        </a>
        <a 
          href="#medios-pago" 
          onClick={(e) => handleSmoothScroll(e, '#medios-pago')}
        >
          Medios de pago
        </a>
        <a 
          href="#"
          onClick={(e) => {
            e.preventDefault();
            handleNavigation('calendario');
          }}
        >
          Subastas
        </a>
        <a 
          href="#"
          onClick={(e) => {
            e.preventDefault();
            handleNavigation('contacto');
          }}
        >
          Contacto
        </a>
      </nav>
    </header>
  );
};

export default Header;