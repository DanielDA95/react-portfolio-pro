import React, { useEffect, useState } from "react";
import logo from "../assets/images/logo-dad-black.png";

export function Intro() {
  const [showIntro, setShowIntro] = useState(true);
  const [isFadingOut, setIsFadingOut] = useState(false);

  useEffect(() => {
    const hasVisited = sessionStorage.getItem("introShown");

    if (hasVisited) {
      setShowIntro(false);
      return;
    }

    // Tiempos ajustados (+0.8s extra como pediste antes)
    const timer1 = setTimeout(() => {
      setIsFadingOut(true);
    }, 3300);

    const timer2 = setTimeout(() => {
      setShowIntro(false);
      sessionStorage.setItem("introShown", "true");
    }, 4300);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
    };
  }, []);

  if (!showIntro) return null;

  return (
    <div className={`intro-container ${isFadingOut ? "fade-out" : ""}`}>
      <div className="intro-content">
        <img src={logo} alt="Daniel Duque Logo" className="intro-logo" />
        
        {/* Nombre y Cargo */}
        <h2 className="intro-text">
            Daniel Duque
            <br />
            {/* Ajustamos fontSize a 0.5em para mantener jerarquía con el nombre grande */}
            <span style={{ fontSize: "0.5em", color: "#64748b", letterSpacing: "6px", display: "block", marginTop: "10px" }}>
                Software Engineer
            </span>
        </h2>
      </div>
    </div>
  );
}