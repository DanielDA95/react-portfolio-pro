import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import axios from "axios";

// 1. IMPORTAMOS EL CONTENEDOR DE PROYECTOS
import PortfolioContainer from "./components/portfolio/portfolio-container";
import NavigationContainer from "./components/navigation/navigation-container";

function App() {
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

  useEffect(() => {
    checkLoginStatus();
  }, []);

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

  return (
    <div className="container">
      <Router>
        <div>
          {/* AHORA SÍ SE VE EL MENÚ */}
          <NavigationContainer 
          loggedInStatus={loggedInStatus} 
          handleSuccessfulLogout={handleSuccessfulLogout}
          />

          <h2>Estado actual: {loggedInStatus}</h2>

          <Routes>
            {/* 2. AQUÍ ESTÁ EL CAMBIO: Usamos PortfolioContainer */}
            <Route path="/" element={<PortfolioContainer />} />
            
            <Route path="/auth" element={<div>Login Page (Pronto)</div>} />
            <Route path="/about-me" element={<div>About Page (Pronto)</div>} />
            <Route path="/contact" element={<div>Contact Page (Pronto)</div>} />
            <Route path="/blog" element={<div>Blog Page (Pronto)</div>} />
            <Route path="*" element={<div>404 No Encontrado</div>} />
          </Routes>
        </div>
      </Router>
    </div>
  );
}

export default App;