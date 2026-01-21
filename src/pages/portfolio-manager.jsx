import React, { useState, useEffect } from "react";
import axios from "axios";
import PortfolioSidebarList from "../components/portfolio/portfolio-sidebar-list";
import PortfolioForm from "../components/portfolio/portfolio-form"; // <--- NUEVO IMPORT

export default function PortfolioManager() {
  const [portfolioItems, setPortfolioItems] = useState([]);

  // --- FUNCIÓN NUEVA: Qué hacer cuando el formulario guarda algo ---
  const handleSuccessfulFormSubmission = (portfolioItem) => {
    // Añadimos el nuevo item a la lista existente (al principio)
    setPortfolioItems([portfolioItem].concat(portfolioItems));
  };

  const handleFormSubmissionError = (error) => {
    console.log("handleFormSubmissionError", error);
  };
  // ----------------------------------------------------------------

  const handleDeleteClick = (portfolioItem) => {
    axios
      .delete(
        `https://api.devcamp.space/portfolio/portfolio_items/${portfolioItem.id}`,
        { withCredentials: true }
      )
      .then(response => {
        setPortfolioItems(
          portfolioItems.filter(item => {
            return item.id !== portfolioItem.id;
          })
        );
        return response.data;
      })
      .catch(error => {
        console.log("handleDeleteClick error", error);
      });
  };

  const getPortfolioItems = () => {
    axios
      .get("https://danielduque.devcamp.space/portfolio/portfolio_items?order_by=created_at&direction=desc", {
        withCredentials: true
      })
      .then(response => {
        setPortfolioItems([...response.data.portfolio_items]);
      })
      .catch(error => {
        console.log("error in getPortfolioItems", error);
      });
  };

  useEffect(() => {
    getPortfolioItems();
  }, []);

  return (
    <div className="portfolio-manager-wrapper">
      <div className="left-column">
        {/* AHORA USAMOS EL FORMULARIO REAL */}
        <PortfolioForm
          handleSuccessfulFormSubmission={handleSuccessfulFormSubmission}
          handleFormSubmissionError={handleFormSubmissionError}
        />
      </div>

      <div className="right-column">
        <PortfolioSidebarList
          handleDeleteClick={handleDeleteClick}
          data={portfolioItems}
        />
      </div>
    </div>
  );
}