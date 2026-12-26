import React, { useState, useEffect, useRef } from 'react';
import { 
  X, 
  Calendar, 
  MapPin, 
  Plane, 
  CheckCircle2, 
  XCircle, 
  CreditCard, 
  ShieldCheck, 
  Clock, 
  Sparkles, 
  MessageCircle, 
  ChevronRight,
  FileCheck,
  Award,
  ArrowRight
} from 'lucide-react';
import { useKankoData, formatUsdPrice, resolveTripFinancing } from '../sanity/KankoDataContext';
import './PackageDetailModal.css';

const PackageDetailModal = ({ trip, onClose }) => {
  const { agencyInfo } = useKankoData();
  const [activeTab, setActiveTab] = useState('itinerario');
  const dialogRef = useRef(null);

  const { enabled: hasFinancing, plan: financingPlan } = resolveTripFinancing(trip);

  // Scroll al tope y reiniciar pestaña cada vez que cambia el viaje abierto
  useEffect(() => {
    if (trip) {
      setActiveTab('itinerario');
      if (dialogRef.current) {
        dialogRef.current.scrollTop = 0;
      }
    }
  }, [trip?.id]);

  // Si el viaje actual no tiene financiamiento y estaba seleccionada la pestaña pagos, volver a itinerario
  useEffect(() => {
    if (!hasFinancing && activeTab === 'pagos') {
      setActiveTab('itinerario');
    }
  }, [hasFinancing, activeTab]);

  // Cerrar con la tecla Escape y bloquear scroll del body
  useEffect(() => {
    if (!trip) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = originalOverflow;
    };
  }, [trip, onClose]);

  if (!trip) return null;

  const handleWhatsApp = () => {
    const defaultMsg = `¡Hola Kanko Travel! 🎌 Me gustaría recibir más información y cotización sobre el paquete "${trip.title}". ¿Tienen fechas disponibles?`;
    const message = trip.waMessage || defaultMsg;
    const encoded = encodeURIComponent(message);
    window.open(`https://wa.me/${agencyInfo.whatsappNumber}?text=${encoded}`, '_blank');
  };

  // Normalización de datos para soportar tanto paquetes como slides y full days
  const title = trip.title;
  const destination = trip.destination || trip.subtitle || '';
  const country = trip.country || (trip.badge ? trip.badge.replace(/[^\w\sÁÉÍÓÚáéíóúÑñ]/gi, '').trim() : 'Destino Internacional');
  const duration = trip.duration || trip.days || 'Consultar duración';
  const price = formatUsdPrice(trip.price);
  const originalPrice = trip.originalPrice ? formatUsdPrice(trip.originalPrice, '') : '';
  const badge = trip.badge || 'EXPERIENCIA KANKO';
  const flightIncluded = trip.flightIncluded ?? (trip.badge?.toLowerCase().includes('vuelo') || false);

  const itinerary = trip.itinerary && trip.itinerary.length > 0 
    ? trip.itinerary 
    : [
        {
          day: 'Inicio de la Travesía',
          title: 'Bienvenida & Traslado al Alojamiento',
          desc: 'Recepción por parte de nuestro equipo de anfitriones, traslado privado y check-in en hotel de categoría seleccionada.'
        },
        {
          day: 'Días de Experiencias',
          title: 'Circuitos Guiados & Visitas Principales',
          desc: 'Recorrido por los puntos más emblemáticos del destino con guía en español y entradas prioritarias incluidas.'
        },
        {
          day: 'Cierre del Viaje',
          title: 'Tiempo Libre & Retorno',
          desc: 'Tiempo para compras de recuerdos, gastronomía libre y traslado al aeropuerto o punto de retorno.'
        }
      ];

  const included = trip.included && trip.included.length > 0 
    ? trip.included 
    : (trip.includes && trip.includes.length > 0
      ? trip.includes
      : (trip.highlights || [
        'Alojamiento en hoteles de categoría superior con desayunos diarios',
        'Traslados terrestres y marítimos según programa',
        'Guía profesional de habla hispana',
        'Asistencia médica internacional de viaje 24/7'
      ]));

  const notIncluded = trip.notIncluded && trip.notIncluded.length > 0 
    ? trip.notIncluded 
    : [
        'Gastos y compras estrictamente personales',
        'Comidas y bebidas no especificadas en el plan',
        'Propinas voluntarias a guías locales o choferes'
      ];

  const requirements = trip.requirements && trip.requirements.length > 0
    ? trip.requirements
    : [
        'Pasaporte vigente con un mínimo de 6 meses de validez.',
        'Verificación de visas o permisos consulares (te asesoramos en todo el trámite).',
        'Póliza de seguro médico internacional (gestionada por Kanko Travel).'
      ];

  return (
    <div className="pkg-modal-backdrop" onClick={onClose} role="dialog" aria-modal="true">
      <div className="pkg-modal-dialog" ref={dialogRef} onClick={(e) => e.stopPropagation()}>
        
        {/* Botón Flotante de Cerrar */}
        <button 
          type="button" 
          onClick={onClose} 
          className="pkg-modal-close"
          aria-label="Cerrar detalles del viaje"
        >
          <X size={20} />
        </button>

        {/* HERO DEL MODAL: Imagen, Badges, Título y Precios */}
        <div className="pkg-modal-hero">
          <img src={trip.image} alt={title} className="pkg-modal-img" />
          <div className="pkg-modal-overlay"></div>

          <div className="pkg-modal-hero-content">
            <div className="pkg-modal-tags">
              <span className="pkg-hero-badge">{badge}</span>
              {flightIncluded && (
                <span className="pkg-hero-flight">
                  <Plane size={13} />
                  <span>Vuelo Incluido</span>
                </span>
              )}
            </div>

            <div className="pkg-modal-meta-row">
              <span className="pkg-modal-country">
                <MapPin size={14} />
                {country}
              </span>
              <span className="pkg-modal-duration">
                <Calendar size={14} />
                {duration}
              </span>
            </div>

            <h2 className="pkg-modal-title">{title}</h2>
            {destination && <p className="pkg-modal-dest">{destination}</p>}

            <div className="pkg-modal-price-pill">
              <span className="price-pill-lbl">Tarifa desde</span>
              {originalPrice && (
                <span className="price-pill-strike">{originalPrice}</span>
              )}
              <span className="price-pill-val">{price} <small>USD</small></span>
              {hasFinancing && (
                <span className="price-pill-plan">{financingPlan.pillLabel}</span>
              )}
            </div>
          </div>
        </div>

        {/* BARRA DE PESTAÑAS (TABS) */}
        <div className="pkg-modal-tabs" role="tablist">
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'requisitos'}
            className={`pkg-tab-btn pkg-tab-btn--requisitos ${activeTab === 'requisitos' ? 'active' : ''}`}
            onClick={() => setActiveTab('requisitos')}
          >
            <FileCheck size={16} />
            <span>Requisitos</span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'itinerario'}
            className={`pkg-tab-btn ${activeTab === 'itinerario' ? 'active' : ''}`}
            onClick={() => setActiveTab('itinerario')}
          >
            <Clock size={16} />
            <span>Itinerario</span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'incluye'}
            className={`pkg-tab-btn ${activeTab === 'incluye' ? 'active' : ''}`}
            onClick={() => setActiveTab('incluye')}
          >
            <CheckCircle2 size={16} />
            <span>Qué Incluye</span>
          </button>

          {hasFinancing && (
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'pagos'}
              className={`pkg-tab-btn ${activeTab === 'pagos' ? 'active' : ''}`}
              onClick={() => setActiveTab('pagos')}
            >
              <CreditCard size={16} />
              <span>Plan en Cuotas</span>
            </button>
          )}
        </div>

        {/* CUERPO DEL MODAL (SEGÚN PESTAÑA ACTIVA) */}
        <div className="pkg-modal-body">
          
          {/* PESTAÑA 1: ITINERARIO DÍA A DÍA */}
          {activeTab === 'itinerario' && (
            <div className="pkg-tab-content fade-in">
              {trip.description && (
                <div className="pkg-intro-card">
                  <Sparkles size={18} className="intro-icon" />
                  <p className="intro-text">{trip.description}</p>
                </div>
              )}

              <h3 className="tab-heading">Cronograma & Hitos de la Ruta</h3>
              <div className="itinerary-timeline">
                {itinerary.map((step, idx) => (
                  <div key={idx} className="timeline-node">
                    <div className="timeline-marker">
                      <span className="marker-number">{idx + 1}</span>
                      <div className="marker-line"></div>
                    </div>
                    <div className="timeline-info">
                      <span className="timeline-day">{step.day || step.time}</span>
                      <h4 className="timeline-title">{step.title}</h4>
                      <p className="timeline-desc">{step.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* PESTAÑA 2: QUÉ INCLUYE Y QUÉ NO INCLUYE */}
          {activeTab === 'incluye' && (
            <div className="pkg-tab-content fade-in">
              <h3 className="tab-heading">Inclusiones de este Paquete</h3>
              <p className="tab-subheading">
                Con Kanko Travel viajas con total transparencia, sin cargos ocultos ni sorpresas en destino.
              </p>

              <div className="inclusions-grid">
                <div className="inclusions-box inc-yes">
                  <div className="inc-box-header">
                    <CheckCircle2 size={18} className="text-green" />
                    <h4>El paquete incluye</h4>
                  </div>
                  <ul className="inc-list">
                    {included.map((item, idx) => (
                      <li key={idx} className="inc-item">
                        <CheckCircle2 size={15} className="item-icon-green" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="inclusions-box inc-no">
                  <div className="inc-box-header">
                    <XCircle size={18} className="text-muted" />
                    <h4>No incluye</h4>
                  </div>
                  <ul className="inc-list">
                    {notIncluded.map((item, idx) => (
                      <li key={idx} className="inc-item inc-item-muted">
                        <XCircle size={15} className="item-icon-gray" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          )}

          {/* PESTAÑA 3: PLAN DE PAGO EN CUOTAS (PERSONALIZABLE POR VIAJE) */}
          {hasFinancing && activeTab === 'pagos' && (
            <div className="pkg-tab-content fade-in">
              <div className="payment-plan-card">
                <div className="plan-badge">
                  <Award size={16} />
                  <span>{financingPlan.badge}</span>
                </div>
                <h3 className="plan-title">{financingPlan.title}</h3>
                <p className="plan-desc">{financingPlan.description}</p>

                <div className="plan-steps">
                  {financingPlan.steps.map((step, idx) => (
                    <div key={idx} className="plan-step">
                      <span className="step-num">{idx + 1}</span>
                      <div>
                        <strong>{step.title}</strong>
                        <p>{step.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="payment-methods-strip">
                  <span className="methods-lbl">Métodos de pago aceptados:</span>
                  <div className="methods-tags">
                    <span className="method-tag">Zelle</span>
                    <span className="method-tag">Pago Móvil (BCV)</span>
                    <span className="method-tag">Binance Pay (USDT)</span>
                    <span className="method-tag">Efectivo USD/EUR</span>
                    <span className="method-tag">Tarjetas Internacionales</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* PESTAÑA 4: REQUISITOS Y DOCUMENTACIÓN */}
          {activeTab === 'requisitos' && (
            <div className="pkg-tab-content fade-in">
              <h3 className="tab-heading">Requisitos para este Destino</h3>
              <p className="tab-subheading">
                Te asesoramos paso a paso con los documentos necesarios para garantizar un viaje sin tropiezos.
              </p>

              <ul className="requirements-list">
                {requirements.map((req, idx) => (
                  <li key={idx} className="req-item">
                    <ShieldCheck size={18} className="req-icon" />
                    <span>{req}</span>
                  </li>
                ))}
              </ul>

              <div className="requirements-note">
                <span className="note-title">¿Necesitas tramitar visa o renovar pasaporte?</span>
                <p className="note-text">
                  Nuestro departamento consular revisa tu caso particular y te acompaña en el llenado de planillas, citas y requisitos migratorios.
                </p>
              </div>
            </div>
          )}

          {/* BANNER DE ACCIÓN WHATSAPP FINAL */}
          <div className="pkg-cta-footer-card">
            <div className="cta-footer-info">
              <span className="cta-kicker">¿LISTO PARA VIAJAR?</span>
              <h4 className="cta-heading">Cotiza o Reserva tu Cupo</h4>
              <p className="cta-sub">
                Atención personalizada al instante por WhatsApp con un asesor de Kanko Travel.
              </p>
            </div>

            <button
              type="button"
              className="btn-kanko-whatsapp-cta"
              onClick={handleWhatsApp}
            >
              <MessageCircle size={20} />
              <span>Cotizar este Viaje por WhatsApp</span>
              <ArrowRight size={18} />
            </button>
          </div>

        </div>

        {/* BARRA INFERIOR FIJA PARA MÓVILES */}
        <div className="pkg-modal-mobile-bar">
          <div className="mobile-bar-price">
            <span className="m-price-lbl">Desde</span>
            <span className="m-price-val">{price} <small>USD</small></span>
          </div>
          <button
            type="button"
            className="mobile-bar-cta"
            onClick={handleWhatsApp}
          >
            <MessageCircle size={17} />
            <span>Cotizar WhatsApp</span>
          </button>
        </div>

      </div>
    </div>
  );
};

export default PackageDetailModal;
