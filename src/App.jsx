import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import axios from "axios";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

// Importamos el helper de Iconos
import Icons from "./helpers/icons";

// Importamos Componentes y Páginas
import NavigationContainer from "./components/navigation/navigation-container";
import PortfolioContainer from "./components/portfolio/portfolio-container";
import About from "./pages/about";
import Contact from "./pages/contact";
import Blog from "./pages/blog";
import Auth from "./pages/auth";

function App() {
  // Inicializamos los iconos
  Icons();

  const [loggedInStatus, setLoggedInStatus] = useState("NOT_LOGGED_IN");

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
        console.log("Error", error);
      });
  };

  // Verificamos el estado al cargar la app
  useEffect(() => {
    checkLoginStatus();
  }, []);

  return (
    <div className="container">
      <Router>
        <div>
          <NavigationContainer 
              loggedInStatus={loggedInStatus} 
              handleSuccessfulLogout={handleSuccessfulLogout} 
          />

          {/* Puedes descomentar esto si quieres ver el estado en pantalla para debug */}
          {/* <h2>Estado actual: {loggedInStatus}</h2> */}

          <Routes>
            {/* Ruta Home (Portafolio) */}
            <Route path="/" element={<PortfolioContainer />} />
            
            {/* Ruta Login: Pasamos las funciones para actualizar el estado */}
            <Route 
              path="/auth" 
              element={
                <Auth
                  handleSuccessfulLogin={handleSuccessfulLogin}
                  handleUnsuccessfulLogin={handleUnsuccessfulLogin}
                />
              } 
            />

            {/* Páginas estáticas */}
            <Route path="/about-me" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/blog" element={<Blog />} />

            {/* Placeholder para el Manager (lo haremos luego) */}
            <Route path="/portfolio-manager" element={<div>Portfolio Manager (Pronto)</div>} />
            
            {/* Ruta 404 */}
            <Route path="*" element={<div>404 No Encontrado</div>} />
          </Routes>
        </div>
      </Router>
    </div>
  );
}

export default App;