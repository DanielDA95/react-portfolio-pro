import React, { useState, useEffect } from "react";
import axios from "axios";
import parse from "html-react-parser"; // Esto convierte el HTML en algo visible
import { useParams } from "react-router-dom";

export default function BlogDetail() {
  const { slug } = useParams(); // Obtenemos el ID de la URL
  const [blogItem, setBlogItem] = useState({});
  const [content, setContent] = useState("");
  const [featuredImage, setFeaturedImage] = useState("");

  useEffect(() => {
    getBlogItem();
  }, [slug]);

  const getBlogItem = () => {
    axios
      .get(
        `https://danielduque.devcamp.space/portfolio/portfolio_blogs/${slug}`,
        { withCredentials: true }
      )
      .then(response => {
        setBlogItem(response.data.portfolio_blog);
        setContent(response.data.portfolio_blog.content);
        setFeaturedImage(response.data.portfolio_blog.featured_image_url);
      })
      .catch(error => {
        console.log("getBlogItem error", error);
      });
  };

  return (
    <div className="blog-container">
      <div className="content-container">
        <h1>{blogItem.title}</h1>

        {/* Si tiene imagen destacada, la mostramos */}
        {featuredImage ? (
          <div className="featured-image-wrapper">
            <img src={featuredImage} alt="blog" width="100%" />
          </div>
        ) : null}

        <div className="content">
            {/* Aquí ocurre la magia: convertimos el HTML guardado en React */}
            {parse(content)}
        </div>
      </div>
    </div>
  );
}