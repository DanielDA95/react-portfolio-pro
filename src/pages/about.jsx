import React from "react";
// BORRADA LA LÍNEA DE IMPORTACIÓN PORQUE ESTÁ EN PUBLIC
import { useTranslation, Trans } from "react-i18next";

export default function About() {
  const { t } = useTranslation();

  return (
    <div className="content-page-wrapper">
      {/* Columna Izquierda: Imagen de fondo */}
      <div 
        className="left-column"
        style={{
          // REACT BUSCA AUTOMÁTICAMENTE EN LA CARPETA PUBLIC AL EMPEZAR CON "/"
          background: "url(/images/bio/headshot.jpg) no-repeat",
          backgroundSize: "cover",
          backgroundPosition: "center"
        }}
      ></div>

      {/* Columna Derecha: Texto */}
      <div className="right-column">
        {/* Título */}
        <h1 style={{ marginBottom: "20px", fontWeight: "900", color: "#0F172A" }}>
           {t('about.title')}
        </h1>
        
        {/* Párrafo 1 */}
        <p style={{ marginBottom: "15px" }}>
            <Trans i18nKey="about.bio_p1" />
        </p>

        {/* Párrafo 2 */}
        <p style={{ marginBottom: "15px" }}>
            <Trans i18nKey="about.bio_p2" />
        </p>

        {/* Párrafo 3 */}
        <p>
            <Trans i18nKey="about.bio_p3" />
        </p>
      </div>
    </div>
  );
}