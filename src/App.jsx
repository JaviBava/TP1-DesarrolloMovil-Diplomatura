import React, { useState } from 'react';
import Home from './components/Home';
import Calendario from './components/Calendario';
import Contacto from './components/Contacto';

function App() {
  const [currentPage, setCurrentPage] = useState('home');

  const renderPage = () => {
    switch(currentPage) {
      case 'calendario':
        return <Calendario onNavigate={setCurrentPage} />;
      case 'contacto':
        return <Contacto onNavigate={setCurrentPage} />;
      default:
        return <Home onNavigate={setCurrentPage} />;
    }
  };

  return (
    <div className="App">
      {renderPage()}
    </div>
  );
}

export default App;