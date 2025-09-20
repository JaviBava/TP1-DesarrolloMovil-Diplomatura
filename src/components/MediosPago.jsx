import React from 'react';

const MediosPago = () => {
  const paymentMethods = [
    {
      icon: "fa-solid fa-money-check-dollar",
      title: "Transferencia Bancaria",
      description: "Con total seguridad a nuestras cuentas bancarias oficiales."
    },
    {
      icon: "fa-solid fa-hand-holding-dollar",
      title: "Efectivo",
      description: "Podes abonar en efectivo en todas nuestras oficinas."
    },
    {
      icon: "fa-solid fa-credit-card",
      title: "Tarjetas de Crédito",
      description: "Aceptamos todas las tarjetas."
    },
    {
      icon: "fa-solid fa-qrcode",
      title: "Mercado Pago",
      description: "Podes comprar y abonar desde MercadoLibre y su plataforma de pagos."
    },
    {
      icon: "fa-solid fa-coins",
      title: "Permutas",
      description: "Aceptamos permutas por objetos de valor similar."
    }
  ];

  return (
    <section className="medios-pagos nosotros" id="medios-pago">
      <h2 className="section-title">Medios de Pago</h2>

      <p className="intro">
        Contamos con diversas modalidades de pago para que elijas la que más
        te convenga.
      </p>

      <div className="nosotros-grid">
        {paymentMethods.map((method, index) => (
          <article key={index} className="nosotros-card">
            <h3>
              <i className={method.icon}></i> {method.title}
            </h3>
            <p>{method.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
};

export default MediosPago;