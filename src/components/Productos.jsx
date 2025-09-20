import React from 'react';

const Productos = () => {
  const products = [
    {
      image: "/img/eagle.avif",
      title: "Double Eagle 1933",
      price: "u$s 250.000"
    },
    {
      image: "/img/dolar-plata.jpeg",
      title: "Flowing Hair 1794",
      price: "u$S 200.000"
    },
    {
      image: "/img/doblon.jpg",
      title: "Doblón Brasher",
      price: "u$s 150.000"
    },
    {
      image: "/img/dinar.jpg",
      title: "Dinar Omeya de 723 d.C.",
      price: "u$s 120.750"
    },
    {
      image: "/img/centavo.jpg",
      title: "Centavo Birch 1792",
      price: "u$s 170.900"
    },
    {
      image: "/img/nickel.webp",
      title: "V Nickel 1913",
      price: "u$s 100.600"
    },
    {
      image: "/img/dolar.jpeg",
      title: "Dolar 1904",
      price: "u$s 200.800"
    }
  ];

  const handlePurchase = (product) => {
    alert(`Producto seleccionado: ${product.title}`);
  };

  return (
    <section id="productos">
      <h2 className="section-title">Productos</h2>

      <div className="product-grid">
        {products.map((product, index) => (
          <article key={index} className="product-card">
            <img
              src={product.image}
              alt={product.title}
              className="product-img"
            />
            <h3 className="product-title">{product.title}</h3>
            <p className="product-price">{product.price}</p>
            <button 
              className="btn"
              onClick={() => handlePurchase(product)}
            >
              Comprar
            </button>
          </article>
        ))}
      </div>
    </section>
  );
};

export default Productos;