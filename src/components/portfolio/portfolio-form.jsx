import React, { useState, useEffect, useCallback } from "react";
import axios from "axios";
import { useDropzone } from "react-dropzone"; // <--- Importamos el hook
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

export default function PortfolioForm(props) {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [url, setUrl] = useState("");
  const [category, setCategory] = useState("eCommerce");
  const [position, setPosition] = useState("");

  // Estado para las imágenes
  const [thumbImage, setThumbImage] = useState(null);
  const [bannerImage, setBannerImage] = useState(null);
  const [logo, setLogo] = useState(null);

  // --- CONFIGURACIÓN DE LOS DROPZONES ---
  
  // Componente interno para no repetir código 3 veces
  const ImageDropzone = ({ setFile, file, label }) => {
    const onDrop = useCallback(acceptedFiles => {
      setFile(acceptedFiles[0]); // Guardamos el primer archivo que sueltan
    }, [setFile]);

    const { getRootProps, getInputProps, isDragActive } = useDropzone({ onDrop });

    return (
      <div 
        {...getRootProps()} 
        className="dropzone-box"
        // Estilos para que parezca una caja de subida
        style={{
            border: "2px dashed #00cb79",
            borderRadius: "5px",
            padding: "20px",
            textAlign: "center",
            cursor: "pointer",
            background: isDragActive ? "#f0fdf4" : "white",
            minHeight: "60px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center"
        }}
      >
        <input {...getInputProps()} />
        {/* Si ya hay archivo, mostramos su nombre, si no, el texto de ayuda */}
        {file ? (
             <div style={{fontWeight: "bold", color: "#00cb79"}}>
                 <FontAwesomeIcon icon="check" /> {file.name}
             </div>
        ) : (
             <div style={{color: "#aaa"}}>
                 {isDragActive ? "Suéltala..." : label}
             </div>
        )}
      </div>
    );
  };
  // --------------------------------------

  const buildForm = () => {
    let formData = new FormData();

    formData.append("portfolio_item[name]", name);
    formData.append("portfolio_item[description]", description);
    formData.append("portfolio_item[url]", url);
    formData.append("portfolio_item[category]", category);
    formData.append("portfolio_item[position]", position);

    // AHORA SÍ ADJUNTAMOS LAS IMÁGENES REALES
    if (thumbImage) formData.append("portfolio_item[thumb_image]", thumbImage);
    if (bannerImage) formData.append("portfolio_item[banner_image]", bannerImage);
    if (logo) formData.append("portfolio_item[logo]", logo);

    return formData;
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    axios
      .post(
        "https://danielduque.devcamp.space/portfolio/portfolio_items",
        buildForm(),
        { withCredentials: true }
      )
      .then(response => {
        props.handleSuccessfulFormSubmission(response.data.portfolio_item);
        
        // Limpiar formulario completo
        setName("");
        setDescription("");
        setUrl("");
        setPosition("");
        setCategory("eCommerce");
        setThumbImage(null);
        setBannerImage(null);
        setLogo(null);
      })
      .catch(error => {
        console.log("portfolio form handleSubmit error", error);
      });
  };

  return (
    <form onSubmit={handleSubmit} className="portfolio-form-wrapper">
      <div className="two-column">
        <input
          type="text"
          name="name"
          placeholder="Nombre del Proyecto"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          type="text"
          name="url"
          placeholder="URL"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
        />
      </div>

      <div className="two-column">
        <input
          type="text"
          name="position"
          placeholder="Posición (Ej: 1, 2, 3)"
          value={position}
          onChange={(e) => setPosition(e.target.value)}
        />

        <select
          name="category"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="select-element"
        >
          <option value="eCommerce">eCommerce</option>
          <option value="Scheduling">Scheduling</option>
          <option value="Enterprise">Enterprise</option>
        </select>
      </div>

      <div className="one-column">
        <textarea
          type="text"
          name="description"
          placeholder="Descripción"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
      </div>

      {/* ZONA DE IMÁGENES (3 Columnas) */}
      <div className="image-uploaders three-column">
        <ImageDropzone 
            setFile={setThumbImage} 
            file={thumbImage} 
            label="📷 Miniatura (Main)" 
        />
        <ImageDropzone 
            setFile={setBannerImage} 
            file={bannerImage} 
            label="🖼️ Banner" 
        />
        <ImageDropzone 
            setFile={setLogo} 
            file={logo} 
            label="🔹 Logo" 
        />
      </div>

      <div>
        <button className="btn" type="submit">Guardar Proyecto</button>
      </div>
    </form>
  );
}