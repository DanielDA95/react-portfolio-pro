import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './i18n'; // <--- IMPORTANTE: Carga la configuración de idiomas

// Estilos Antiguos
import './style/main.scss' 

// ESTILOS NUEVOS (MODERNOS) - ¡IMPORTANTE QUE VAYA EL ÚLTIMO!
import './style/modern-overrides.scss' 

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)