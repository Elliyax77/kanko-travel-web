import React, { useState } from 'react';
import {
  X,
  MessageCircle,
  Phone,
  Mail,
  MapPin,
  Send,
  Plane,
  Ship,
  Sparkles,
  ArrowRight,
  Globe,
  Palmtree
} from 'lucide-react';
import { InstagramIcon } from './InstagramIcon';
import { useKankoData } from '../sanity/KankoDataContext';
import './ContactModal.css';

const ContactModal = ({ isOpen, onClose, onOpenLegal, onGoToPlanner }) => {
  const { agencyInfo } = useKankoData();
  const [privacyAccepted, setPrivacyAccepted] = useState(false);
  const [showError, setShowError] = useState(false);

  if (!isOpen) return null;

  const openWhatsApp = (topic, details) => {
    if (!privacyAccepted) {
      setShowError(true);
      return;
    }
    setShowError(false);

    let msg = `¡Hola Kanko Travel! 🎌 Me comunico desde su página web para solicitar asesoría y cotización para:
📌 MODALIDAD: ${topic}
${details ? `ℹ️ DETALLES: ${details}\n` : ''}(Acepto la Política de Privacidad en kankotravel.com)
¿Podrían compartirme paquetes disponibles, fechas y opciones de pago en cuotas?`;

    const encoded = encodeURIComponent(msg);
    window.open(`https://wa.me/${agencyInfo.whatsappNumber}?text=${encoded}`, '_blank');
  };

  const handleOpenPlanner = () => {
    onClose();
    if (onGoToPlanner) {
      onGoToPlanner();
    } else {
      const el = document.getElementById('cotizador');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="contact-overlay" onClick={onClose} role="dialog" aria-modal="true">
      <div className="contact-card" onClick={(e) => e.stopPropagation()}>
        
        <button 
          type="button" 
          onClick={onClose} 
          className="contact-close-btn"
          aria-label="Cerrar modal de contacto"
        >
          <X size={20} />
        </button>

        <div className="contact-card-header">
          <img 
            src="/kanko-isotype.jpg" 
            alt="Kanko Isotipo" 
            className="contact-isotype" 
          />
          <h2 className="contact-card-title">Atención Personalizada Kanko</h2>
          <p className="contact-card-desc">
            Elige el canal o cotiza tu viaje filtrado al instante con nuestros asesores expertos.
          </p>
        </div>

        {/* ACCESO DIRECTO AL COTIZADOR INTERACTIVO */}
        <div className="planner-modal-shortcut-box" onClick={handleOpenPlanner}>
          <div className="shortcut-icon-box">
            <Sparkles size={20} />
          </div>
          <div className="shortcut-text-group">
            <span className="shortcut-badge">¡RECOMENDADO!</span>
            <strong className="shortcut-title">Cotizador Interactivo a la Medida</strong>
            <span className="shortcut-desc">Filtra destinos nacionales e internacionales en 1 clic</span>
          </div>
          <ArrowRight size={18} className="shortcut-arrow" />
        </div>

        {/* Casilla obligatoria RGPD para contacto */}
        <div className="contact-consent-box">
          <label className={`contact-consent-label ${showError && !privacyAccepted ? 'error' : ''}`}>
            <input
              type="checkbox"
              checked={privacyAccepted}
              onChange={(e) => {
                setPrivacyAccepted(e.target.checked);
                if (e.target.checked) setShowError(false);
              }}
              className="contact-checkbox"
            />
            <span className="contact-consent-text">
              Acepto el tratamiento de mis datos de contacto conforme a la{' '}
              <button
                type="button"
                className="legal-inline-link"
                onClick={() => onOpenLegal && onOpenLegal('privacidad')}
              >
                Política de Privacidad
              </button>.
            </span>
          </label>
          {showError && !privacyAccepted && (
            <p className="contact-error-msg">⚠️ Debes marcar la casilla para iniciar el chat</p>
          )}
        </div>

        <div 
          className="contact-options-list"
          onClick={() => {
            if (!privacyAccepted) setShowError(true);
          }}
        >
          
          {/* Opción 1: WhatsApp Destinos Nacionales */}
          <button 
            type="button" 
            className={`contact-action-btn national-btn ${!privacyAccepted ? 'is-disabled' : ''}`}
            onClick={() => openWhatsApp("🇻🇪 Destinos Nacionales (Venezuela)", "Los Roques, Canaima, Margarita o Mérida con posadas VIP")}
            disabled={!privacyAccepted}
            title={!privacyAccepted ? "Acepta la política de privacidad arriba para chatear" : "Cotizar Nacionales por WhatsApp"}
          >
            <div className="btn-icon-wrapper national-icon">
              <Palmtree size={22} />
            </div>
            <div className="btn-label-group">
              <span className="btn-main-label">WhatsApp: Destinos Nacionales 🇻🇪</span>
              <span className="btn-sub-label">Los Roques, Canaima, Margarita & Mérida</span>
            </div>
            <Send size={16} className="btn-send-icon" />
          </button>

          {/* Opción 2: WhatsApp Paquetes Internacionales */}
          <button 
            type="button" 
            className={`contact-action-btn primary ${!privacyAccepted ? 'is-disabled' : ''}`}
            onClick={() => openWhatsApp("🌐 Paquetes Internacionales", "Japón, Europa, Dubái, Bali o Caribe con plan en cuotas")}
            disabled={!privacyAccepted}
            title={!privacyAccepted ? "Acepta la política de privacidad arriba para chatear" : "Cotizar Internacionales por WhatsApp"}
          >
            <div className="btn-icon-wrapper wa-icon">
              <Globe size={22} />
            </div>
            <div className="btn-label-group">
              <span className="btn-main-label">WhatsApp: Rutas Internacionales 🌐</span>
              <span className="btn-sub-label">Japón, Europa, Caribe y Plan en Cuotas 30%</span>
            </div>
            <Send size={16} className="btn-send-icon" />
          </button>

          {/* Opción 3: WhatsApp Cruceros */}
          <button 
            type="button" 
            className={`contact-action-btn cruise-btn ${!privacyAccepted ? 'is-disabled' : ''}`}
            onClick={() => openWhatsApp("🚢 Cruceros en Alta Mar", "Royal Caribbean, MSC, Celebrity con pensión completa")}
            disabled={!privacyAccepted}
            title={!privacyAccepted ? "Acepta la política de privacidad arriba para chatear" : "Cotizar Cruceros por WhatsApp"}
          >
            <div className="btn-icon-wrapper cruise-icon">
              <Ship size={22} />
            </div>
            <div className="btn-label-group">
              <span className="btn-main-label">WhatsApp: Cruceros en Alta Mar 🚢</span>
              <span className="btn-sub-label">Royal Caribbean, MSC y Celebrity Cruises</span>
            </div>
            <Send size={16} className="btn-send-icon" />
          </button>

          {/* Opción 4: WhatsApp Boletos Aéreos */}
          <button 
            type="button" 
            className={`contact-action-btn secondary ${!privacyAccepted ? 'is-disabled' : ''}`}
            onClick={() => openWhatsApp("✈️ Boletos Aéreos & Visas", "Tarifas internacionales, equipaje y conexiones")}
            disabled={!privacyAccepted}
            title={!privacyAccepted ? "Acepta la política de privacidad arriba para chatear" : "Cotizar Boletos por WhatsApp"}
          >
            <div className="btn-icon-wrapper flight-icon">
              <Plane size={22} />
            </div>
            <div className="btn-label-group">
              <span className="btn-main-label">WhatsApp: Boletos Aéreos & Visas ✈️</span>
              <span className="btn-sub-label">Emisión directa y asesoría en visados</span>
            </div>
            <Send size={16} className="btn-send-icon" />
          </button>

          {/* Opción 5: Llamada Telefónica */}
          <a 
            href={`tel:${agencyInfo.whatsappNumber}`} 
            className="contact-action-btn neutral"
          >
            <div className="btn-icon-wrapper call-icon">
              <Phone size={22} />
            </div>
            <div className="btn-label-group">
              <span className="btn-main-label">Llamada Telefónica Directa</span>
              <span className="btn-sub-label">{agencyInfo.displayPhone}</span>
            </div>
          </a>

          {/* Opción 6: Instagram */}
          <a 
            href={agencyInfo.instagramUrl} 
            target="_blank" 
            rel="noopener noreferrer" 
            className="contact-action-btn neutral"
          >
            <div className="btn-icon-wrapper ig-icon">
              <InstagramIcon size={22} />
            </div>
            <div className="btn-label-group">
              <span className="btn-main-label">Instagram Oficial</span>
              <span className="btn-sub-label">{agencyInfo.instagram} • Tips y Destinos</span>
            </div>
          </a>

        </div>

        <div className="contact-footer-note">
          <MapPin size={14} className="pin-icon" />
          <span>{agencyInfo.location} • Horario: Lunes a Sábado</span>
        </div>

      </div>
    </div>
  );
};

export default ContactModal;
