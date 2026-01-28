import React from "react"; // Ya no necesitamos useState
import { Link } from "react-router-dom";

export default function PortfolioItem(props) {
  // Extraer datos de las props
  const { id, description, thumb_image_url, logo_url } = props.item;

  return (
    <Link to={`/portfolio/${id}`}>
        {/* Quitamos los eventos onMouseEnter/Leave. El CSS se encargará. */}
        <div className="portfolio-item-wrapper">
            
            {/* IMAGEN DE FONDO: Ya no necesita la clase "image-blur" dinámica */}
            <div
                className="portfolio-img-background"
                style={{
                    backgroundImage: "url(" + thumb_image_url + ")"
                }}
            />

            {/* TEXTO Y LOGO */}
            <div className="img-text-wrapper">
                <div className="logo-wrapper">
                    <img src={logo_url} alt="logo" />
                </div>

                <div className="subtitle">{description}</div>
            </div>
        </div>
    </Link>
  );
}