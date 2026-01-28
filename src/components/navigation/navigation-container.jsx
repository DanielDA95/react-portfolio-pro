import React from "react";
import axios from "axios";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { NavLink, useNavigate } from "react-router-dom"; // Link ya no es necesario aquí, pero no molesta si se queda
import { useTranslation } from "react-i18next"; 
import LanguageSwitcher from "../i18n/language-switcher";

export default function NavigationContainer(props) {
  const navigate = useNavigate();
  const { t } = useTranslation();

  const handleSignOut = () => {
    axios
      .delete("https://api.devcamp.space/logout", { withCredentials: true })
      .then(response => {
        if (response.status === 200) {
          props.handleSuccessfulLogout();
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
            {t('nav.home')}
          </NavLink>
        </div>

        <div className="nav-link-wrapper">
          <NavLink to="/about-me" className={({ isActive }) => (isActive ? "nav-link-active" : "")}>
            {t('nav.about')}
          </NavLink>
        </div>

        <div className="nav-link-wrapper">
          <NavLink to="/contact" className={({ isActive }) => (isActive ? "nav-link-active" : "")}>
            {t('nav.contact')}
          </NavLink>
        </div>

        <div className="nav-link-wrapper">
          <NavLink to="/blog" className={({ isActive }) => (isActive ? "nav-link-active" : "")}>
            {t('nav.blog')}
          </NavLink>
        </div>

        {props.loggedInStatus === "LOGGED_IN" ? (
           <div className="nav-link-wrapper">
             <NavLink to="/portfolio-manager" className={({ isActive }) => (isActive ? "nav-link-active" : "")}>
               {t('nav.manager')}
             </NavLink>
           </div>
        ) : null}
      </div>

      <div className="right-side" style={{display: 'flex', alignItems: 'center', gap: '20px'}}>
        {/* Selector de idiomas */}
        <LanguageSwitcher />

        <div className="brand">DANIEL DUQUE</div>

        {/* LÓGICA DE VISIBILIDAD DE LOGIN/LOGOUT */}
        {props.loggedInStatus === "LOGGED_IN" ? (
          // SI ESTÁS LOGUEADO: Ves el botón de salir
          <a onClick={handleSignOut} style={{cursor: 'pointer'}}>
            <FontAwesomeIcon icon="sign-out-alt" /> {t('nav.logout')}
          </a>
        ) : null} 
        {/* SI NO ESTÁS LOGUEADO: No ves nada (null) */}
        
      </div>
    </div>
  );
}