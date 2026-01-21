import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useTranslation } from "react-i18next"; // <--- Importamos traducción

export default function Contact() {
  const { t } = useTranslation(); // <--- Usamos el hook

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
    background: '#2563eb',
    color: 'white',
    border: 'none',
    borderRadius: '8px',
    fontWeight: 'bold',
    cursor: 'pointer',
    fontSize: '1rem',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
    transition: 'background 0.3s'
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
            {/* TÍTULOS TRADUCIDOS */}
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
            
            {/* RECUERDA PONER AQUÍ TU URL DE FORMSPREE */}
            <form action="https://formspree.io/f/mbejjrzr" method="POST"> 
                
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px', marginBottom: '15px' }}>
                    {/* PLACEHOLDERS TRADUCIDOS */}
                    <input type="text" name="name" placeholder={t('contact.name')} style={inputStyle} required />
                    <input type="email" name="email" placeholder={t('contact.email')} style={inputStyle} required />
                </div>
                
                <textarea name="message" placeholder={t('contact.msg')} style={{ ...inputStyle, minHeight: '100px', width: '100%', resize: 'vertical' }} required></textarea>
                
                <button type="submit" style={buttonStyle}>
                    {t('contact.send')} <FontAwesomeIcon icon="arrow-right" style={{ marginLeft: '10px' }}/>
                </button>
            </form>
        </div>

      </div>
    </div>
  );
}