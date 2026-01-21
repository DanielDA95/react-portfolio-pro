import React from "react";
import { useNavigate } from "react-router-dom";
import Login from "../components/auth/login";

export default function Auth(props) {
  const navigate = useNavigate();

  const handleSuccessfulAuth = () => {
    // 1. Avisamos a App.jsx que cambie el estado a LOGGED_IN
    props.handleSuccessfulLogin();
    // 2. Redirigimos al usuario a la página de inicio
    navigate("/");
  };

  const handleUnsuccessfulAuth = () => {
    props.handleUnsuccessfulLogin();
  };

  return (
    <div className="auth-page-wrapper">
      <div
        className="left-column"
        style={{
          backgroundImage: "url('/images/auth/login.jpg')", // Asegúrate de tener esta imagen
          backgroundSize: "cover",
          backgroundPosition: "center"
        }}
      />

      <div className="right-column">
        <Login
          handleSuccessfulAuth={handleSuccessfulAuth}
          handleUnsuccessfulAuth={handleUnsuccessfulAuth}
        />
      </div>
    </div>
  );
}