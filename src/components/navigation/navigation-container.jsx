import React from "react";
import axios from "axios";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { NavLink, Link, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next"; // <--- 1. Importar hook
import LanguageSwitcher from "../i18n/language-switcher"; // <--- 2. Importar selector

export default function NavigationContainer(props) {
  const navigate = useNavigate();
  const { t } = useTranslation(); // <--- 3. Activar traducciones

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
        {/* AHORA USAMOS t('clave') EN LUGAR DE TEXTO FIJO */}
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
        {/* Aquí ponemos el SELECTOR DE IDIOMAS */}
        <LanguageSwitcher />

        <div className="brand">DANIEL DUQUE</div>

        {props.loggedInStatus === "LOGGED_IN" ? (
          <a onClick={handleSignOut} style={{cursor: 'pointer'}}>
            <FontAwesomeIcon icon="sign-out-alt" /> {t('nav.logout')}
          </a>
        ) : (
          <Link to="/auth" style={{cursor: 'pointer', textDecoration: 'none', color: '#2563eb', fontWeight: 'bold'}}>
             <FontAwesomeIcon icon="lock" /> {t('nav.login')}
          </Link>
        )}
      </div>
    </div>
  );
}