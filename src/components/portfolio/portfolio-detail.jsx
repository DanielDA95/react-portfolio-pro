import React, { useState, useEffect } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";

export default function PortfolioDetail() {
  const { slug } = useParams(); // Leemos el ID de la URL
  const [portfolioItem, setPortfolioItem] = useState({});

  useEffect(() => {
    getPortfolioItem();
  }, [slug]);

  const getPortfolioItem = () => {
    axios
      .get(
        `https://danielduque.devcamp.space/portfolio/portfolio_items/${slug}`,
        { withCredentials: true }
      )
      .then(response => {
        setPortfolioItem(response.data.portfolio_item);
      })
      .catch(error => {
        console.log("getPortfolioItem error", error);
      });
  };

  const {
    banner_image_url,
    category,
    description,
    logo_url,
    name,
    thumb_image_url,
    url
  } = portfolioItem;

  // Estilos rápidos para el banner
  const bannerStyles = {
    backgroundImage: "url(" + banner_image_url + ")",
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat",
    height: "350px",
    width: "100%",
    borderRadius: "5px"
  };

  const logoStyles = {
    width: "200px"
  };

  return (
    <div className="portfolio-detail-wrapper">
      <div className="banner" style={bannerStyles}>
        {/* Si no hay banner, mostramos la imagen normal */}
        {!banner_image_url ? (
             <img src={thumb_image_url} style={{width: '100%', height: '100%', objectFit: 'cover'}} />
        ) : null}
      </div>

      <div className="portfolio-detail-description-wrapper">
        <div className="description">{description}</div>
      </div>

      <div className="bottom-content-wrapper">
        <a href={url} className="site-link" target="_blank" rel="noopener noreferrer">
          Visitar Sitio Web ({name})
        </a>
      </div>
    </div>
  );
}