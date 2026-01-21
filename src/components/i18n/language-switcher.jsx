import React from "react";
import { useTranslation } from "react-i18next";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

export default function LanguageSwitcher() {
  const { i18n } = useTranslation();

  const changeLanguage = (event) => {
    i18n.changeLanguage(event.target.value);
  };

  return (
    <div className="language-switcher" style={{ position: "relative" }}>
      <FontAwesomeIcon 
        icon="globe" 
        style={{ position: "absolute", left: "10px", top: "50%", transform: "translateY(-50%)", color: "#64748b", zIndex: 1 }} 
      />
      
      <select
        onChange={changeLanguage}
        value={i18n.language}
        style={{
          padding: "8px 10px 8px 35px", // Espacio para el icono
          borderRadius: "20px",
          border: "1px solid #e2e8f0",
          background: "white",
          color: "#334155",
          fontWeight: "600",
          fontSize: "0.85rem",
          cursor: "pointer",
          outline: "none",
          appearance: "none", // Quita el estilo feo por defecto del navegador
          minWidth: "140px",
          boxShadow: "0 2px 5px rgba(0,0,0,0.05)"
        }}
      >
        <option value="es">🇪🇸 Español</option>
        <option value="en">🇺🇸 English</option>
        <option value="fr">🇫🇷 Français</option>
        <option value="de">🇩🇪 Deutsch</option>
        <option value="it">🇮🇹 Italiano</option>
        <option value="zh">🇨🇳 中文 (Chino)</option>
        <option value="hi">🇮🇳 हिन्दी (Hindi)</option>
      </select>
    </div>
  );
}