import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import axios from "axios";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

// Importamos el helper de Iconos (para que funcionen en toda la app)
import Icons from "./helpers/icons";

// --- IMPORTACIÓN DE COMPONENTES Y PÁGINAS ---
import NavigationContainer from "./components/navigation/navigation-container";
import PortfolioContainer from "./components/portfolio/portfolio-container";
import PortfolioManager from "./pages/portfolio-manager";
import PortfolioDetail from "./components/portfolio/portfolio-detail"; 
import Auth from "./pages/auth";
import About from "./pages/about";
import Contact from "./pages/contact";
import Blog from "./pages/blog";
import BlogDetail from "./components/blog/blog-detail";

// 👇 ¡ESTA ES LA LÍNEA QUE FALTABA! 👇
import { Intro } from "./components/Intro"; 

function App() {
  // 1. Inicializamos la librería de iconos
  Icons();

  // 2. Estado de autenticación
  const [loggedInStatus, setLoggedInStatus] = useState("NOT_LOGGED_IN");

  // 3. Funciones manejadoras (Handlers)
  const handleSuccessfulLogin = () => {
    setLoggedInStatus("LOGGED_IN");
  };

  const handleUnsuccessfulLogin = () => {
    setLoggedInStatus("NOT_LOGGED_IN");
  };

  const handleSuccessfulLogout = () => {
    setLoggedInStatus("NOT_LOGGED_IN");
  };

  const checkLoginStatus = () => {
    axios
      .get("https://api.devcamp.space/logged_in", {
        withCredentials: true
      })
      .then(response => {
        const loggedIn = response.data.logged_in;
        
        if (loggedIn && loggedInStatus === "LOGGED_IN") {
          return loggedIn;
        } else if (loggedIn && loggedInStatus === "NOT_LOGGED_IN") {
          setLoggedInStatus("LOGGED_IN");
        } else if (!loggedIn && loggedInStatus === "LOGGED_IN") {
          setLoggedInStatus("NOT_LOGGED_IN");
        }
      })
      .catch(error => {
        console.log("Error checking login status", error);
      });
  };

  // 4. Verificar login al cargar la página
  useEffect(() => {
    checkLoginStatus();
  }, []);

  return (
    <div className="container">
      {/* AHORA SÍ FUNCIONARÁ PORQUE ESTÁ IMPORTADO */}
      <Intro />
      
      <Router>
        <div>
          {/* BARRA DE NAVEGACIÓN */}
          <NavigationContainer 
              loggedInStatus={loggedInStatus} 
              handleSuccessfulLogout={handleSuccessfulLogout} 
          />

          {/* RUTAS DE LA APLICACIÓN */}
          <Routes>
            {/* Home: Muestra la rejilla de proyectos */}
            <Route path="/" element={<PortfolioContainer />} />
            
            {/* Login */}
            <Route 
              path="/auth" 
              element={
                <Auth
                  handleSuccessfulLogin={handleSuccessfulLogin}
                  handleUnsuccessfulLogin={handleUnsuccessfulLogin}
                />
              } 
            />

            {/* Páginas Estáticas */}
            <Route path="/about-me" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            
            {/* Blog */}
            <Route path="/blog" element={<Blog loggedInStatus={loggedInStatus} />} />
            <Route path="/b/:slug" element={<BlogDetail />} />

            {/* Gestor del Portafolio (Solo visible si entraste, pero accesible por URL) */}
            <Route path="/portfolio-manager" element={<PortfolioManager />} />

            {/* --- RUTA DE DETALLE --- */}
            <Route path="/portfolio/:slug" element={<PortfolioDetail />} />
            
            {/* Error 404 */}
            <Route path="*" element={<div>404 - Página no encontrada</div>} />
          </Routes>
        </div>
      </Router>
    </div>
  );
}

export default App;