import React, { useState } from "react";
import axios from "axios";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

export default function Login(props) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorText, setErrorText] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault(); // Evita que la página se recargue sola

    axios
      .post(
        "https://api.devcamp.space/sessions",
        {
          client: {
            email: email,
            password: password
          }
        },
        { withCredentials: true }
      )
      .then(response => {
        if (response.data.status === "created") {
          console.log("Login exitoso...");
          // Avisamos al componente padre (Auth) que hemos entrado
          props.handleSuccessfulAuth();
        } else {
          setErrorText("Email o contraseña incorrectos");
        }
      })
      .catch(error => {
        console.log("Error de login", error);
        setErrorText("Ocurrió un error en el servidor");
      });
  };

  return (
    <div>
      <h1>LOGIN TO ACCESS YOUR DASHBOARD</h1>

      <div>{errorText}</div>

      <form onSubmit={handleSubmit} className="auth-form-wrapper">
        <div className="form-group">
          <FontAwesomeIcon icon="envelope" />
          <input
            type="email"
            name="email"
            placeholder="Your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <div className="form-group">
          <FontAwesomeIcon icon="lock" />
          <input
            type="password"
            name="password"
            placeholder="Your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        <button className="btn" type="submit">Login</button>
      </form>
    </div>
  );
}