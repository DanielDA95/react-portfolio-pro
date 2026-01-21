import React, { useState, useEffect } from "react";
import axios from "axios";
import parse from "html-react-parser";
import { useParams, Link } from "react-router-dom"; // <--- AÑADIMOS Link
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"; // <--- AÑADIMOS Iconos

export default function BlogDetail() {
  const { slug } = useParams();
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
        setContent(response.data.portfolio_blog.content || "");
        setFeaturedImage(response.data.portfolio_blog.featured_image_url);
      })
      .catch(error => {
        console.log("getBlogItem error", error);
      });
  };

  return (
    <div className="blog-container">
      <div className="content-container">
        
        {/* --- BOTÓN DE VOLVER --- */}
        <div style={{ marginBottom: "20px" }}>
            <Link to="/blog" style={{ textDecoration: "none", color: "#666", fontWeight: "bold" }}>
                <FontAwesomeIcon icon="arrow-left" /> Volver al Blog
            </Link>
        </div>
        {/* ----------------------- */}

        <h1>{blogItem.title}</h1>

        {featuredImage ? (
          <div className="featured-image-wrapper">
            <img src={featuredImage} alt="blog" width="100%" />
          </div>
        ) : null}

        <div className="content">
            {parse(content)}
        </div>
      </div>
    </div>
  );
}