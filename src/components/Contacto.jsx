import React, { useState } from 'react';
import Header from './Header';

const Contacto = ({ onNavigate }) => {
  const [formData, setFormData] = useState({
    nombre: '',
    email: '',
    mensaje: ''
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Mensaje enviado correctamente!');
    // Aquí podrías agregar la lógica para enviar el formulario
    setFormData({ nombre: '', email: '', mensaje: '' });
  };

  return (
    <div className="pagina-secundaria">
      <Header onNavigate={onNavigate} isSecondaryPage={true} />
      
      <section className="contacto" id="contacto">
        <h2 className="section-title">Contactanos</h2>
        
        <div className="contacto-flex-container">
          <div className="contact-form">
            <div className="form-group">
              <label htmlFor="nombre">Nombre</label>
              <input
                type="text"
                id="nombre"
                name="nombre"
                value={formData.nombre}
                onChange={handleInputChange}
                required
              />
            </div>
            
            <div className="form-group">
              <label htmlFor="email">Correo Electrónico</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                required
              />
            </div>
            
            <div className="form-group">
              <label htmlFor="mensaje">Mensaje</label>
              <textarea
                id="mensaje"
                name="mensaje"
                rows="4"
                value={formData.mensaje}
                onChange={handleInputChange}
                required
              ></textarea>
            </div>
            
            <button type="button" className="btn" onClick={handleSubmit}>
              Enviar Mensaje
            </button>
          </div>

          <div className="contacto-info">
            <h3>Información de Contacto</h3>
            <p>
              <i className="fa-solid fa-location-dot"></i> Dirección: Pellegrini 2010,
              S. A. de Giles
            </p>
            <p>
              <i className="fa-solid fa-phone"></i> Teléfono: +54 9 11 xxxx-xxxx
            </p>
            <p>
              <i className="fa-solid fa-envelope"></i> Email: info@coinstore.com
            </p>
            
            <div className="redes-sociales">
              <a href="#" aria-label="Facebook">
                <i className="fa-brands fa-facebook"></i>
              </a>
              <a href="#" aria-label="Instagram">
                <i className="fa-brands fa-instagram"></i>
              </a>
              <a href="#" aria-label="WhatsApp">
                <i className="fa-brands fa-whatsapp"></i>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contacto;