import React from "react";
import ReactModal from "react-modal";
import BlogForm from "../blog/blog-form";

// Esto evita un error de accesibilidad (le dice a React cuál es el elemento raíz)
ReactModal.setAppElement("#root");

export default function BlogModal(props) {
  const customStyles = {
    content: {
      top: "50%",
      left: "50%",
      right: "auto",
      bottom: "auto",
      marginRight: "-50%",
      transform: "translate(-50%, -50%)",
      width: "800px", // Ancho del modal
      maxHeight: "90vh", // Altura máxima
      overflowY: "auto" // Scroll si es muy largo
    },
    overlay: {
      backgroundColor: "rgba(1, 1, 1, 0.75)" // Fondo oscuro transparente
    }
  };

  const handleSuccessfullFormSubmission = (blog) => {
    // Cuando se guarda, cerramos el modal y pasamos el dato
    props.handleSuccessfulNewBlogSubmission(blog);
  };

  return (
    <ReactModal
      style={customStyles}
      onRequestClose={() => {
        props.handleModalClose();
      }}
      isOpen={props.modalIsOpen}
    >
      <h1 style={{textAlign: 'center'}}>Nuevo Artículo</h1>
      
      <BlogForm
        handleSuccessfullFormSubmission={handleSuccessfullFormSubmission}
      />
    </ReactModal>
  );
}