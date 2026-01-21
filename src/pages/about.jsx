import React from "react";

export default function About() {
  return (
    <div className="content-page-wrapper">
      <div
        className="left-column"
        style={{
          // Asegúrate de que esta ruta coincida con donde pusiste tu foto
          background: "url('/images/bio/headshot.jpg') no-repeat",
          backgroundSize: "cover",
          backgroundPosition: "center"
        }}
      />
      <div className="right-column">
        <h1>Sobre Mí</h1>
        <p>
          Hola, soy Daniel Duque. Soy un desarrollador apasionado por la tecnología...
          (Aquí puedes pegar tu biografía real o el texto Lorem Ipsum que tenías).
        </p>
        <p>
          Tengo experiencia en React, Python, y bases de datos. Me encanta resolver problemas complejos...
        </p>
      </div>
    </div>
  );
}