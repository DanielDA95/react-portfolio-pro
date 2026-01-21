import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import BlogItem from "../components/blog/blog-item";
import BlogModal from "../components/modals/blog-modal";

export default function Blog(props) {
  const [blogItems, setBlogItems] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [blogModalIsOpen, setBlogModalIsOpen] = useState(false);

  const getBlogItems = () => {
    axios
      .get("https://danielduque.devcamp.space/portfolio/portfolio_blogs?order_by=created_at&direction=desc", {
        withCredentials: true
      })
      .then(response => {
        setBlogItems(response.data.portfolio_blogs);
        setIsLoading(false);
      })
      .catch(error => {
        console.log("getBlogItems error", error);
        setIsLoading(false);
      });
  };

  // --- FUNCIÓN NUEVA: BORRAR BLOG ---
  const handleDeleteClick = (blog) => {
    axios
      .delete(
        `https://danielduque.devcamp.space/portfolio/portfolio_blogs/${blog.id}`,
        { withCredentials: true }
      )
      .then(response => {
        // Filtramos la lista para quitar el borrado
        setBlogItems(blogItems.filter(blogItem => {
          return blog.id !== blogItem.id;
        }));
      })
      .catch(error => {
        console.log("delete blog error", error);
      });
  };
  // ----------------------------------

  const handleNewBlogClick = () => {
    setBlogModalIsOpen(true);
  };

  const handleModalClose = () => {
    setBlogModalIsOpen(false);
  };

  const handleSuccessfulNewBlogSubmission = (blog) => {
    setBlogModalIsOpen(false);
    setBlogItems([blog].concat(blogItems));
  };

  useEffect(() => {
    getBlogItems();
  }, []);

  const blogRecords = blogItems.map(blogItem => {
    return (
        <BlogItem 
            key={blogItem.id} 
            blogItem={blogItem}
            loggedInStatus={props.loggedInStatus} // Pasamos el permiso
            handleDeleteClick={handleDeleteClick} // Pasamos la función borrar
        />
    );
  });

  return (
    <div className="blog-container">
      <BlogModal
        handleSuccessfulNewBlogSubmission={handleSuccessfulNewBlogSubmission}
        handleModalClose={handleModalClose}
        modalIsOpen={blogModalIsOpen}
      />

      {/* El botón de "+" solo sale si estás logueado */}
      {props.loggedInStatus === "LOGGED_IN" ? (
        <div className="new-blog-link">
            <a onClick={handleNewBlogClick} style={{cursor: "pointer", fontSize: "2rem", color: "#00cb79"}}>
                <FontAwesomeIcon icon="plus-circle" />
            </a>
        </div>
      ) : null}

      {isLoading ? (
        <div className="content-loader">
            <FontAwesomeIcon icon="spinner" spin /> Cargando...
        </div>
      ) : (
        <div className="blog-wrapper">
            {blogRecords}
        </div>
      )}
    </div>
  );
};