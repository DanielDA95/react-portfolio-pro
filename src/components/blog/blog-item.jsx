import React from "react";
import { Link } from "react-router-dom";
import striptags from "striptags";

const BlogItem = props => {
  const {
    id,
    blog_status,
    content,
    title,
    featured_image_url
  } = props.blogItem;

  // PROTECCIÓN: Si el contenido viene vacío, ponemos un texto por defecto
  const safeContent = content ? striptags(content) : "Sin descripción disponible.";

  return (
    <div className="blog-item-wrapper" style={{marginBottom: '20px', borderBottom: '1px solid #eee', paddingBottom: '20px'}}>
      <Link to={`/b/${id}`} style={{textDecoration: 'none', color: 'black'}}>
        <h1 style={{fontSize: '1.5rem', fontWeight: 'bold'}}>{title}</h1>
      </Link>
      <div>
        <div className="content-preview" style={{color: '#666', marginTop: '10px'}}>
            {safeContent.substring(0, 150)}...
        </div>
      </div>
    </div>
  );
};

export default BlogItem;