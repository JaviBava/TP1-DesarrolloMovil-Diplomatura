import React from 'react';

const Nosotros = () => {
  const features = [
    {
      icon: "fa-solid fa-comments",
      title: "Comunicación directa",
      description: "Atendemos tus consultas antes, durante y después de la compra."
    },
    {
      icon: "fa-solid fa-box-open",
      title: "Acumulación de compras",
      description: "Podemos guardar tus productos ya abonados hasta que decidas retirarlos."
    },
    {
      icon: "fa-solid fa-truck-fast",
      title: "Entregas flexibles",
      description: "Coordinamos envíos a todo el país."
    },
    {
      icon: "fa-solid fa-users",
      title: "Redes sociales",
      description: "Estamos activos en las principales redes. ¡Unite a nuestra comunidad!"
    },
    {
      icon: "fa-solid fa-handshake",
      title: "Grupo de ventas",
      description: "Súmate a nuestro grupo de Ventas & Subastas en WhatsApp y no te pierdas ninguna oferta."
    },
    {
      icon: "fa-solid fa-shield-halved",
      title: "Seriedad y confianza",
      description: "Nos respalda nuestra reputación: cuidamos tus cosas y nuestro nombre."
    }
  ];

  return (
    <section className="nosotros" id="nosotros">
      <h2 className="section-title">Nosotros</h2>

      <p className="intro">
        Somos una tienda dedicada al coleccionismo numismático. Queremos que
        tu experiencia de compra sea única y segura.
      </p>

      <div className="nosotros-grid">
        {features.map((feature, index) => (
          <article key={index} className="nosotros-card">
            <h3>
              <i className={feature.icon}></i> {feature.title}
            </h3>
            <p>{feature.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
};

export default Nosotros;