import React, { useState } from "react";
import axios from "axios";

export default function BlogForm(props) {
  const [title, setTitle] = useState("");
  const [blogStatus, setBlogStatus] = useState("draft"); // 'draft' o 'published'
  const [content, setContent] = useState("");

  const buildForm = () => {
    let formData = new FormData();

    formData.append("portfolio_blog[title]", title);
    formData.append("portfolio_blog[blog_status]", blogStatus);
    formData.append("portfolio_blog[content]", content);

    return formData;
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    axios
      .post(
        "https://danielduque.devcamp.space/portfolio/portfolio_blogs",
        buildForm(),
        { withCredentials: true }
      )
      .then(response => {
        // 1. Enviamos el nuevo artículo al padre (BlogModal -> Blog)
        props.handleSuccessfullFormSubmission(response.data.portfolio_blog);

        // 2. Limpiamos el formulario
        setTitle("");
        setBlogStatus("draft");
        setContent("");
      })
      .catch(error => {
        console.log("handleSubmit blog error", error);
      });
  };

  return (
    <form onSubmit={handleSubmit} className="blog-form-wrapper">
      <div className="two-column">
        <input
          type="text"
          onChange={(e) => setTitle(e.target.value)}
          name="title"
          placeholder="Título del Artículo"
          value={title}
        />

        <input
          type="text"
          onChange={(e) => setBlogStatus(e.target.value)}
          name="blog_status"
          placeholder="Estado (draft / published)"
          value={blogStatus}
        />
      </div>

      <div className="one-column">
        {/* Usamos un textarea simple por ahora */}
        <textarea
          onChange={(e) => setContent(e.target.value)}
          name="content"
          placeholder="Escribe aquí tu contenido..."
          value={content}
          style={{minHeight: '200px'}} 
        />
      </div>

      <button className="btn">Guardar Artículo</button>
    </form>
  );
}