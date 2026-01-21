import React from "react";
import { Link } from "react-router-dom";
import striptags from "striptags";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

const BlogItem = props => {
  const {
    id,
    content,
    title,
    blog_status
  } = props.blogItem;

  const safeContent = content ? striptags(content) : "Sin descripción disponible.";

  return (
    <div className="blog-item-wrapper" style={{marginBottom: '20px', borderBottom: '1px solid #eee', paddingBottom: '20px'}}>
      {/* CAMBIO: El Link ahora envuelve TODO, no solo el título */}
      <Link to={`/b/${id}`} style={{textDecoration: 'none', color: 'inherit', display: 'block'}}>
        
        <h1 style={{fontSize: '1.5rem', fontWeight: 'bold', color: 'black'}}>{title}</h1>
        
        <div className="content-preview" style={{color: '#666', marginTop: '10px'}}>
            {safeContent.substring(0, 150)}...
        </div>
      
      </Link>

      {/* El botón de borrar lo sacamos fuera del Link para que no choquen los clics */}
      {props.loggedInStatus === "LOGGED_IN" ? (
        <div style={{marginTop: '10px'}}>
            <a 
                onClick={() => props.handleDeleteClick(props.blogItem)} 
                style={{color: "#900", cursor: "pointer"}}
                title="Borrar artículo"
            >
                <FontAwesomeIcon icon="trash" /> Borrar
            </a>
        </div>
      ) : null}
    </div>
  );
};

export default BlogItem;