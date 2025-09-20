import React from 'react';
import Header from './Header';
import Hero from './Hero';
import Nosotros from './Nosotros';
import Productos from './Productos';
import MediosPago from './MediosPago';
import Footer from './Footer';

const Home = ({ onNavigate }) => {
  return (
    <>
      <Header onNavigate={onNavigate} />
      <Hero onNavigate={onNavigate} />
      
      <main className="main">
        <Nosotros />
        <Productos />
        <MediosPago />
      </main>
      
      <Footer />
    </>
  );
};

export default Home;