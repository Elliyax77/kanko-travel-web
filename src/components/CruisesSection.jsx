import React from 'react';
import { Ship, Anchor, Calendar, MapPin, Check, ArrowRight, Sparkles, Waves, ShieldCheck } from 'lucide-react';
import { useKankoData, formatUsdPrice } from '../sanity/KankoDataContext';
import './CruisesSection.css';

const cruiseLines = [
  { name: 'Royal Caribbean', logoText: 'Royal Caribbean' },
  { name: 'MSC Cruceros', logoText: 'MSC Cruceros' },
  { name: 'Celebrity Cruises', logoText: 'Celebrity Cruises' },
  { name: 'Disney Cruise Line', logoText: 'Disney Cruise Line' },
  { name: 'Norwegian Cruise Line', logoText: 'Norwegian Cruise Line' }
];

const CruisesSection = ({ onOpenContact, onSelectTrip }) => {
  const { cruisesList, agencyInfo } = useKankoData();

  const openWhatsApp = (msg) => {
    const encoded = encodeURIComponent(msg);
    window.open(`https://wa.me/${agencyInfo.whatsappNumber}?text=${encoded}`, '_blank');
  };

  const handleTripAction = (cruise) => {
    if (onSelectTrip) {
      onSelectTrip(cruise);
    } else {
      openWhatsApp(cruise.waMessage);
    }
  };

  return (
    <section className="kanko-cruises-section" id="cruceros">
      <div className="container">
        
        {/* Encabezado de la sección */}
        <div className="cruises-header">
          <div className="cruises-badge">
            <Ship size={14} />
            <span>TRAVESÍAS EN ALTA MAR</span>
          </div>
          <h2 className="cruises-title">Cruceros Internacionales</h2>
          <p className="cruises-subtitle">
            Navega por los mares más deslumbrantes del mundo con pensión completa, entretenimiento de Broadway y plan de reserva en cuotas al 30%.
          </p>

          {/* Navieras Aliadas */}
          <div className="cruise-lines-pills">
            <span className="lines-lead">Navieras aliadas:</span>
            <div className="lines-tags">
              {cruiseLines.map((line, idx) => (
                <span key={idx} className="line-pill">
                  <Anchor size={12} className="line-icon" />
                  {line.name}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Cuadrícula de Cruceros */}
        <div className="cruises-grid">
          {cruisesList.map((cruise) => (
            <article key={cruise.id} className="cruise-card">
              
              {/* Imagen del Crucero con Badges */}
              <div 
                className="cruise-image-wrapper"
                style={{ cursor: 'pointer' }}
                onClick={() => handleTripAction(cruise)}
              >
                <img src={cruise.image} alt={cruise.title} className="cruise-img" loading="lazy" />
                <div className="cruise-overlay"></div>

                {/* Badge Superior Izquierdo: Naviera / Tipo */}
                <div className="cruise-badge-top-left">
                  <span className="c-badge-tag">{cruise.badge}</span>
                </div>

                {/* Badge Superior Derecho: Buque o All Inclusive */}
                <div className="cruise-ship-tag">
                  <Waves size={12} />
                  <span>{cruise.ship || 'Pensión Completa'}</span>
                </div>

                {/* BOTÓN OBLIGATORIO: Inferior Izquierda -> Abre modal de detalle */}
                <div className="cruise-action-bottom-left" onClick={(e) => e.stopPropagation()}>
                  <button
                    type="button"
                    className="btn-kanko-action cruise-btn-more"
                    onClick={() => handleTripAction(cruise)}
                    aria-label={`Más información sobre ${cruise.title}`}
                  >
                    <span>Más información</span>
                    <ArrowRight size={15} />
                  </button>
                </div>
              </div>

              {/* Contenido descriptivo del crucero */}
              <div className="cruise-content-body">
                <div className="cruise-meta-row">
                  <span className="cruise-country">
                    <MapPin size={13} />
                    {cruise.country}
                  </span>
                  <span className="cruise-duration">
                    <Calendar size={13} />
                    {cruise.duration}
                  </span>
                </div>

                <h3 
                  className="cruise-title"
                  style={{ cursor: 'pointer' }}
                  onClick={() => handleTripAction(cruise)}
                >
                  {cruise.title}
                </h3>
                <p className="cruise-destination">{cruise.destination}</p>

                {/* Lista de inclusiones destacadas */}
                <ul className="cruise-highlights-list">
                  {(cruise.highlights || []).map((item, idx) => (
                    <li key={idx} className="c-highlight-item">
                      <Check size={14} className="c-item-check" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                {/* Pie de tarjeta con precio y CTA directo */}
                <div className="cruise-footer-row">
                  <div className="cruise-price-col">
                    <span className="c-price-from">Tarifa desde</span>
                    <span className="c-price-amount">{formatUsdPrice(cruise.price)} <small>USD</small></span>
                  </div>

                  <button
                    type="button"
                    className="cruise-quote-cta"
                    onClick={() => handleTripAction(cruise)}
                  >
                    Ver Itinerario
                  </button>
                </div>

              </div>

            </article>
          ))}
        </div>

        {/* Banner de Asesoría de Cruceros a la Medida */}
        <div className="cruises-banner">
          <div className="cruises-banner-info">
            <div className="banner-kicker-row">
              <Sparkles size={14} />
              <span>CABINAS CON BALCÓN, SUITES & CRUCEROS TEMÁTICOS</span>
            </div>
            <h3 className="banner-cruises-title">¿Tienes una naviera o ruta en mente?</h3>
            <p className="banner-cruises-desc">
              Cotizamos salidas en todas las temporadas con camarotes interiores, exteriores, vista al mar o suites familiares. Incluimos seguro marítimo y plan de pago en cuotas.
            </p>
          </div>

          <button 
            type="button" 
            className="btn-kanko-primary cruises-cta-btn"
            onClick={onOpenContact}
          >
            <span>Consultar con un Asesor de Cruceros</span>
            <ArrowRight size={18} />
          </button>
        </div>

      </div>
    </section>
  );
};

export default CruisesSection;
