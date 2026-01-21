import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import BlogItem from "../components/blog/blog-item";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

export default function Blog() {
  const [blogItems, setBlogItems] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(false);

  const getBlogItems = () => {
    axios
      .get("https://danielduque.devcamp.space/portfolio/portfolio_blogs", {
        withCredentials: true
      })
      .then(response => {
        // MIRA AQUÍ: Esto imprimirá los datos en la consola del navegador (F12)
        console.log("Datos del Blog:", response.data); 
        setBlogItems(response.data.portfolio_blogs);
        setIsLoading(false);
      })
      .catch(error => {
        console.log("getBlogItems error", error);
        setError(true);
        setIsLoading(false);
      });
  };

  useEffect(() => {
    getBlogItems();
  }, []);

  const blogRecords = blogItems.map(blogItem => {
    return <BlogItem key={blogItem.id} blogItem={blogItem} />;
  });

  return (
    <div className="blog-container">
      {/* 1. Muestra Loading mientras carga */}
      {isLoading ? (
        <div className="content-loader">
            <FontAwesomeIcon icon="spinner" spin /> Cargando...
        </div>
      ) : null}

      {/* 2. Si hubo error */}
      {error ? <div className="error">Hubo un error cargando el blog.</div> : null}

      {/* 3. Si no hay error, pero la lista está vacía */}
      {!isLoading && !error && blogItems.length === 0 ? (
          <div className="no-posts" style={{textAlign: 'center', marginTop: '50px'}}>
              <h2>No hay entradas publicadas todavía.</h2>
              <p>Inicia sesión en el administrador para crear tu primer post.</p>
          </div>
      ) : null}

      {/* 4. Si hay posts, los muestra */}
      <div className="blog-wrapper">
        {blogRecords}
      </div>
    </div>
  );
};