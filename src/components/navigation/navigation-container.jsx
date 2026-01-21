import React from "react";
import axios from "axios";
import { NavLink } from "react-router-dom";
import { useNavigate } from "react-router-dom"; // Hook para redirigir

export default function NavigationContainer(props) {
  const navigate = useNavigate();

  // Función para cerrar sesión
  const handleSignOut = () => {
    axios
      .delete("https://api.devcamp.space/logout", { withCredentials: true })
      .then(response => {
        if (response.status === 200) {
          // 1. Avisamos al App.jsx que hemos salido
          props.handleSuccessfulLogout();
          // 2. Redirigimos al inicio
          navigate("/");
        }
        return response.data;
      })
      .catch(error => {
        console.log("Error signing out", error);
      });
  };

  return (
    <div className="nav-wrapper">
      <div className="left-side">
        <div className="nav-link-wrapper">
          <NavLink to="/" className={({ isActive }) => (isActive ? "nav-link-active" : "")}>
            Home
          </NavLink>
        </div>

        <div className="nav-link-wrapper">
          <NavLink to="/about-me" className={({ isActive }) => (isActive ? "nav-link-active" : "")}>
            About
          </NavLink>
        </div>

        <div className="nav-link-wrapper">
          <NavLink to="/contact" className={({ isActive }) => (isActive ? "nav-link-active" : "")}>
            Contact
          </NavLink>
        </div>

        <div className="nav-link-wrapper">
          <NavLink to="/blog" className={({ isActive }) => (isActive ? "nav-link-active" : "")}>
            Blog
          </NavLink>
        </div>

        {/* Mostrar enlace al administrador SOLO si estamos logueados */}
        {props.loggedInStatus === "LOGGED_IN" ? (
           <div className="nav-link-wrapper">
             <NavLink to="/portfolio-manager" className={({ isActive }) => (isActive ? "nav-link-active" : "")}>
               Portfolio Manager
             </NavLink>
           </div>
        ) : null}
      </div>

      <div className="right-side">
        <div className="brand">DANIEL DUQUE</div>

        {/* Botón de Salir (Solo si estamos logueados) */}
        {props.loggedInStatus === "LOGGED_IN" ? (
          <a onClick={handleSignOut} style={{cursor: 'pointer'}}>
            Sign Out
          </a>
        ) : null}
      </div>
    </div>
  );
}