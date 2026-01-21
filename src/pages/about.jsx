import React from "react";
import { useTranslation } from "react-i18next"; // <--- 1. Importar

export default function About() {
  const { t } = useTranslation(); // <--- 2. Activar

  return (
    <div className="content-page-wrapper">
      <div
        className="left-column"
        style={{
          background: "url('/images/bio/headshot.jpg') no-repeat", // Asegúrate de tener tu foto aquí
          backgroundSize: "cover",
          backgroundPosition: "center"
        }}
      />
      
      <div className="right-column">
        {/* USAMOS LAS VARIABLES DE TRADUCCIÓN */}
        <h1>{t('about.title')}</h1> 
        
        <p>
            {t('about.bio')}
        </p>

        {/* Puedes añadir más párrafos si quieres en el diccionario */}
      </div>
    </div>
  );
}