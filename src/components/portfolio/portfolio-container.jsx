import React, { useState, useEffect } from "react";
import axios from "axios";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom"; // <--- IMPORTANTE: Importar Link
import PortfolioItem from "./portfolio-item";

export default function PortfolioContainer() {
  const { t } = useTranslation(); 
  const [data, setData] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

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
    <div className="portfolio-main-wrapper">
      
      <h2 className="portfolio-section-title">
        {t('home.portfolio_title')}
      </h2>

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

      <div className="portfolio-items-wrapper">
        {/* 1. Tus proyectos reales */}
        {portfolioItems}

        {/* 2. LA TARJETA DE "TU PROYECTO AQUÍ" */}
        <Link to="/contact" className="portfolio-item-wrapper cta-card-wrapper">
            <div className="cta-content">
                <h3>{t('home.cta_card_title')}</h3>
                <p>{t('home.cta_card_subtitle')}</p>
                <span className="cta-icon">🚀</span>
            </div>
        </Link>

      </div>
      
    </div>
  );
}