import React from 'react';

const Hero = ({ onNavigate }) => {
  return (
    <section className="hero">
      <div className="hero-content">
        <h2 className="hero-title">Calendario de subastas 2025</h2>
        <button 
          onClick={() => onNavigate('calendario')}
          className="calendario"
        >
          Ver Calendario
        </button>
      </div>
    </section>
  );
};

export default Hero;