import React, { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useTranslation } from "react-i18next";
import axios from "axios"; // <--- Necesario para enviar sin recargar

export default function Contact() {
  const { t } = useTranslation();
  
  // ESTADO: Guardamos los datos del formulario y el estado del envío
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  });
  const [formStatus, setFormStatus] = useState("IDLE"); // IDLE, SENDING, SUCCESS, ERROR

  // Maneja lo que escribes en los inputs
  const handleChange = (event) => {
    setFormData({
      ...formData,
      [event.target.name]: event.target.value
    });
  };

  // Maneja el botón de ENVIAR
  const handleSubmit = (event) => {
    event.preventDefault(); // 1. Evita que la página se recargue
    setFormStatus("SENDING");

    // 2. Envía los datos con Axios
    axios.post("https://formspree.io/f/maqennjz", formData)
      .then(response => {
        // 3. SI TODO SALE BIEN:
        setFormStatus("SUCCESS");
        setFormData({ name: "", email: "", message: "" }); // <--- AQUÍ SE LIMPIAN LOS CAMPOS
        
        // Opcional: Volver al estado normal después de 3 segundos
        setTimeout(() => setFormStatus("IDLE"), 5000);
      })
      .catch(error => {
        // SI HAY ERROR:
        console.log("Error enviando formulario", error);
        setFormStatus("ERROR");
      });
  };

  // Estilos locales
  const inputStyle = {
    padding: '12px 15px',
    borderRadius: '8px',
    border: '1px solid #cbd5e1',
    width: '100%',
    boxSizing: 'border-box',
    fontSize: '0.95rem',
    outline: 'none',
    transition: 'border-color 0.3s'
  };

  const buttonStyle = {
    marginTop: '15px',
    padding: '12px 25px',
    background: formStatus === "SUCCESS" ? "#10b981" : '#2563eb', // Verde si éxito, Azul normal
    color: 'white',
    border: 'none',
    borderRadius: '8px',
    fontWeight: 'bold',
    cursor: formStatus === "SENDING" ? "not-allowed" : 'pointer',
    fontSize: '1rem',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
    transition: 'background 0.3s',
    opacity: formStatus === "SENDING" ? 0.7 : 1
  };

  return (
    <div className="content-page-wrapper">
      <div
        className="left-column"
        style={{
          background: "url('/images/auth/login.jpg') no-repeat",
          backgroundSize: "cover",
          backgroundPosition: "center",
          filter: "grayscale(20%) contrast(110%)"
        }}
      />

      <div className="right-column" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
        
        <div className="contact-header" style={{ marginBottom: '30px' }}>
            <h1 style={{ fontSize: '2.5rem', marginBottom: '10px' }}>{t('contact.title')}</h1>
            <p style={{ color: '#64748b', fontSize: '1.1rem' }}>
                {t('contact.subtitle')}
            </p>
        </div>

        <div className="contact-bullet-points" style={{ marginBottom: '40px' }}>
          <div className="bullet-point-group" style={{ marginBottom: '15px', display: 'flex', alignItems: 'center', gap: '15px' }}>
            <div className="icon" style={{ background: '#eff6ff', color: '#2563eb', padding: '12px', borderRadius: '50%' }}>
              <FontAwesomeIcon icon="envelope" />
            </div>
            <div className="text" style={{ fontWeight: 'bold' }}>daniel.duke95@outlook.es</div>
          </div>
          
          <div className="bullet-point-group" style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
            <div className="icon" style={{ background: '#eff6ff', color: '#2563eb', padding: '12px', borderRadius: '50%' }}>
              <FontAwesomeIcon icon="map-marked-alt" />
            </div>
            <div className="text" style={{ fontWeight: 'bold' }}>Bilbao, España</div>
          </div>
        </div>

        <div className="contact-form-container" style={{ background: '#f8fafc', padding: '25px', borderRadius: '12px', border: '1px solid #e2e8f0' }}>
            <h3 style={{ marginTop: 0, color: '#0f172a' }}>{t('contact.form_title')}</h3>
            
            {/* Si el envío fue exitoso, mostramos mensaje bonito */}
            {formStatus === "SUCCESS" ? (
                <div style={{ padding: "20px", textAlign: "center", color: "#10b981", fontWeight: "bold", border: "2px dashed #10b981", borderRadius: "8px" }}>
                    <FontAwesomeIcon icon="check" style={{fontSize: "2rem", marginBottom: "10px"}}/>
                    <br/>
                    ¡Mensaje enviado correctamente! <br/>
                    Te responderé pronto.
                </div>
            ) : (
                // Si no, mostramos el formulario
                <form onSubmit={handleSubmit}> 
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px', marginBottom: '15px' }}>
                        <input 
                            type="text" 
                            name="name" 
                            placeholder={t('contact.name')} 
                            value={formData.name} // CONECTADO AL ESTADO
                            onChange={handleChange}
                            style={inputStyle} 
                            required 
                        />
                        <input 
                            type="email" 
                            name="email" 
                            placeholder={t('contact.email')} 
                            value={formData.email} // CONECTADO AL ESTADO
                            onChange={handleChange}
                            style={inputStyle} 
                            required 
                        />
                    </div>
                    
                    <textarea 
                        name="message" 
                        placeholder={t('contact.msg')} 
                        value={formData.message} // CONECTADO AL ESTADO
                        onChange={handleChange}
                        style={{ ...inputStyle, minHeight: '100px', width: '100%', resize: 'vertical' }} 
                        required
                    ></textarea>
                    
                    <button type="submit" style={buttonStyle} disabled={formStatus === "SENDING"}>
                        {formStatus === "SENDING" ? (
                            <span><FontAwesomeIcon icon="spinner" spin /> Enviando...</span>
                        ) : (
                            <span>{t('contact.send')} <FontAwesomeIcon icon="arrow-right" style={{ marginLeft: '10px' }}/></span>
                        )}
                    </button>
                    
                    {formStatus === "ERROR" && <p style={{color: "red", marginTop: "10px"}}>Hubo un error. Inténtalo de nuevo.</p>}
                </form>
            )}
        </div>

      </div>
    </div>
  );
}