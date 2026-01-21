import React, { useState, useEffect } from "react";
import axios from "axios";
import { useTranslation } from "react-i18next"; // <--- 1. Importamos la librería de traducción
import PortfolioItem from "./portfolio-item";

export default function PortfolioContainer() {
  const { t } = useTranslation(); // <--- 2. Activamos el traductor
  const [data, setData] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  // LOGICA DE FILTROS
  const handleFilter = (filter) => {
    if (filter === "CLEAR_FILTERS") {
      getPortfolioItems();
    } else {
      getPortfolioItems(filter);
    }
  };

  const getPortfolioItems = (filter = null) => {
    axios
      .get("https://danielduque.devcamp.space/portfolio/portfolio_items")
      .then((response) => {
        if (filter) {
          setData(response.data.portfolio_items.filter(item => item.category === filter));
        } else {
          setData(response.data.portfolio_items);
        }
        setIsLoading(false);
      })
      .catch((error) => {
        console.log(error);
        setIsLoading(false);
      });
  };

  useEffect(() => {
    getPortfolioItems();
  }, []);

  const portfolioItems = data.map((item) => {
    return <PortfolioItem key={item.id} item={item} />;
  });

  if (isLoading) {
    return <div>Cargando proyectos...</div>;
  }

  return (
    // ESTRUCTURA MODERNA: Un padre envuelve todo
    <div className="portfolio-main-wrapper">
      
      {/* ZONA DE FILTROS (Arriba) - Usamos t() para traducir */}
      <div className="filter-links">
          <button className="btn" onClick={() => handleFilter("eCommerce")}>
            {t('filters.ecommerce')}
          </button>
          
          <button className="btn" onClick={() => handleFilter("Scheduling")}>
            {t('filters.scheduling')}
          </button>
          
          <button className="btn" onClick={() => handleFilter("Enterprise")}>
            {t('filters.enterprise')}
          </button>
          
          <button className="btn" onClick={() => handleFilter("CLEAR_FILTERS")}>
            {t('filters.all')}
          </button>
      </div>

      {/* ZONA DE PROYECTOS (Grid) */}
      <div className="portfolio-items-wrapper">
        {portfolioItems}
      </div>
      
    </div>
  );
}