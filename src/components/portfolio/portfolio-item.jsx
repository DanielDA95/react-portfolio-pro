import React, { useState } from "react";
import { Link } from "react-router-dom";

export default function PortfolioItem(props) {
  // Estado para el hover de la imagen (mouse encima)
  const [portfolioItemClass, setPortfolioItemClass] = useState("");

  const handleMouseEnter = () => {
    setPortfolioItemClass("image-blur");
  };

  const handleMouseLeave = () => {
    setPortfolioItemClass("");
  };

  // Extraemos los datos que vienen de la API
  const { id, description, thumb_image_url, logo_url } = props.item;

  return (
    <Link to={`/portfolio/${id}`}>
      <div
        className="portfolio-item-wrapper"
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
      >
        <div
          className={"portfolio-img-background " + portfolioItemClass}
          style={{
            backgroundImage: "url(" + thumb_image_url + ")"
          }}
        />

        <div className="img-text-wrapper">
          <div className="logo-wrapper">
            <img src={logo_url} alt="Logo del proyecto" />
          </div>

          <div className="subtitle">{description}</div>
        </div>
      </div>
    </Link>
  );
}