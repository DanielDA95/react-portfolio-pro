import React, { useState, useEffect } from "react";
import axios from "axios";
import PortfolioItem from "./portfolio-item";

export default function PortfolioContainer() {
  const [pageTitle, setPageTitle] = useState("Bienvenido a mi Portafolio");
  const [data, setData] = useState([]); // Aquí guardaremos tus proyectos
  const [isLoading, setIsLoading] = useState(true);

  // CATEGORÍAS: Filtros para los botones (puedes cambiarlos según tus proyectos reales)
  // Ejemplo: "eCommerce", "Scheduling", "Enterprise"
  const handleFilter = (filter) => {
    if (filter === "CLEAR_FILTERS") {
      getPortfolioItems();
    } else {
      // Filtrado local (más rápido que llamar a la API otra vez)
      getPortfolioItems(filter);
    }
  };

  const getPortfolioItems = (filter = null) => {
    axios
      .get("https://danielduque.devcamp.space/portfolio/portfolio_items")
      .then((response) => {
        if (filter) {
          // Si hay filtro, mostramos solo esa categoría
          setData(response.data.portfolio_items.filter(item => item.category === filter));
        } else {
          // Si no, mostramos todos
          setData(response.data.portfolio_items);
        }
        setIsLoading(false);
      })
      .catch((error) => {
        console.log(error);
        setIsLoading(false);
      });
  };

  // useEffect vacío = Se ejecuta una sola vez al cargar la página
  useEffect(() => {
    getPortfolioItems();
  }, []);

  // Mapeamos los datos para crear las tarjetas
  const portfolioItems = data.map((item) => {
    return <PortfolioItem key={item.id} item={item} />;
  });

  if (isLoading) {
    return <div>Cargando proyectos...</div>;
  }

  return (
    <div className="portfolio-items-wrapper">
      <div className="filter-links">
          {/* Botones de filtro: Ajusta estos nombres a las categorías que usaste en el curso */}
          <button className="btn" onClick={() => handleFilter("eCommerce")}>eCommerce</button>
          <button className="btn" onClick={() => handleFilter("Scheduling")}>Scheduling</button>
          <button className="btn" onClick={() => handleFilter("Enterprise")}>Enterprise</button>
          <button className="btn" onClick={() => handleFilter("CLEAR_FILTERS")}>Todos</button>
      </div>

      {/* Grid de items */}
      {portfolioItems}
    </div>
  );
}