import React from 'react';
import Header from './Header';

const Calendario = ({ onNavigate }) => {
  // Días con subastas (basado en el HTML original)
  const daysWithAuctions = [1, 5, 7, 11, 15, 16, 20, 22, 27, 28, 30];

  const weekDays = ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'];

  // Generar los días del calendario para noviembre 2025
  const generateCalendarDays = () => {
    const days = [];
    
    // Días vacíos al inicio (noviembre 2025 empieza en sábado)
    for (let i = 0; i < 6; i++) {
      days.push(
        <div key={`empty-${i}`} className="day-cell empty-day"></div>
      );
    }

    // Días del mes
    for (let day = 1; day <= 30; day++) {
      const hasAuction = daysWithAuctions.includes(day);
      
      days.push(
        <div key={day} className="day-cell">
          <span className="day-number">{day}</span>
          <div className="day-content">
            {hasAuction && <img src="/img/subasta.jpg" alt="Subasta" />}
          </div>
        </div>
      );
    }

    return days;
  };

  return (
    <div className="pagina-secundaria">
      <Header onNavigate={onNavigate} isSecondaryPage={true} />
      
      <main className="main">
        <div className="calendar-container">
          <div className="calendar-header">
            <h1>Noviembre 2025</h1>
          </div>

          <div className="week-days">
            {weekDays.map((day, index) => (
              <div key={index}>{day}</div>
            ))}
          </div>

          <div className="calendar-grid">
            {generateCalendarDays()}
          </div>
        </div>
      </main>
    </div>
  );
};

export default Calendario;