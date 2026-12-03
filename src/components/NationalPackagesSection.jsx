import React from 'react';
import { Plane, Calendar, Check, ArrowRight, Sparkles, MapPin, ShieldCheck, Palmtree } from 'lucide-react';
import { useKankoData, formatUsdPrice } from '../sanity/KankoDataContext';
import './NationalPackagesSection.css';

const NationalPackagesSection = ({ onOpenContact, onSelectTrip }) => {
  const { nationalPackages, agencyInfo } = useKankoData();

  const openWhatsApp = (msg) => {
    const encoded = encodeURIComponent(msg);
    window.open(`https://wa.me/${agencyInfo.whatsappNumber}?text=${encoded}`, '_blank');
  };

  const handleTripAction = (pkg) => {
    if (onSelectTrip) {
      onSelectTrip(pkg);
    } else {
      openWhatsApp(pkg.waMessage);
    }
  };

  return (
    <section className="kanko-national-section" id="nacionales">
      <div className="container">
        
        {/* Encabezado de la sección Nacional */}
        <div className="national-section-header">
          <div className="national-badge">
            <Palmtree size={14} />
            <span>DESTINOS NACIONALES VENEZUELA</span>
          </div>
          <h2 className="national-title">Paquetes Nacionales: Lo Mejor de Venezuela</h2>
          <p className="national-subtitle">
            Descubre los paraísos más impactantes de nuestro país con la máxima comodidad: vuelos chárter, posadas VIP exclusivas, pensión completa y asesoría personalizada.
          </p>
        </div>

        {/* Cuadrícula de Paquetes Nacionales */}
        <div className="national-grid">
          {nationalPackages.map((pkg) => (
            <article key={pkg.id} className="national-card">
              
              {/* Contenedor de la Imagen con Tags */}
              <div 
                className="national-image-wrapper"
                style={{ cursor: 'pointer' }}
                onClick={() => handleTripAction(pkg)}
              >
                <img src={pkg.image} alt={pkg.title} className="national-img" loading="lazy" />
                <div className="national-overlay"></div>

                {/* Badge superior izquierdo */}
                <div className="national-badge-top-left">
                  <span className="n-badge-tag">{pkg.badge}</span>
                </div>

                {/* Badge superior derecho: Vuelo incluido */}
                {pkg.flightIncluded && (
                  <div className="national-flight-tag">
                    <Plane size={13} />
                    <span>Vuelo incluido</span>
                  </div>
                )}

                {/* BOTÓN OBLIGATORIO: Inferior Izquierda -> Más información */}
                <div className="national-action-bottom-left" onClick={(e) => e.stopPropagation()}>
                  <button
                    type="button"
                    className="btn-kanko-action national-btn-more"
                    onClick={() => handleTripAction(pkg)}
                    aria-label={`Más información sobre ${pkg.title}`}
                  >
                    <span>Más información</span>
                    <ArrowRight size={15} />
                  </button>
                </div>
              </div>

              {/* Contenido descriptivo de la tarjeta */}
              <div className="national-content-body">
                <div className="national-meta-row">
                  <span className="national-country">
                    <MapPin size={13} />
                    {pkg.country}
                  </span>
                  <span className="national-duration">
                    <Calendar size={13} />
                    {pkg.duration}
                  </span>
                </div>

                <h3 
                  className="national-pkg-title"
                  style={{ cursor: 'pointer' }}
                  onClick={() => handleTripAction(pkg)}
                >
                  {pkg.title}
                </h3>
                <p className="national-destination">{pkg.destination}</p>

                {/* Lista de Inclusiones Clave */}
                <ul className="national-highlights-list">
                  {(pkg.highlights || []).map((item, idx) => (
                    <li key={idx} className="n-highlight-item">
                      <Check size={14} className="n-item-check" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                {/* Pie de tarjeta con precio y CTA directo */}
                <div className="national-footer-row">
                  <div className="national-price-col">
                    <span className="n-price-from">Precio desde</span>
                    <span className="n-price-amount">{formatUsdPrice(pkg.price)} <small>USD</small></span>
                  </div>

                  <button
                    type="button"
                    className="national-quote-cta"
                    onClick={() => handleTripAction(pkg)}
                  >
                    Ver Detalles
                  </button>
                </div>

              </div>

            </article>
          ))}
        </div>

        {/* Banner interactivo: Venezuela a tu Medida */}
        <div className="national-quote-banner">
          <div className="national-banner-info">
            <span className="n-banner-sub">¿PLANEAS UN VIAJE FAMILIAR O EN PAREJA POR VENEZUELA?</span>
            <h3 className="n-banner-title">Diseñamos tu Experiencia Nacional a la Medida</h3>
            <p className="n-banner-desc">
              Organizamos vuelos chárter privados, posadas boutique con alta cocina, traslados en lanchas deportivas y planes de pago en cuotas con solo un 30% inicial.
            </p>
          </div>
          <button 
            type="button" 
            className="btn-kanko-primary national-cta-btn"
            onClick={onOpenContact}
          >
            <span>Cotizar Destino Nacional</span>
            <ArrowRight size={18} />
          </button>
        </div>

      </div>
    </section>
  );
};

export default NationalPackagesSection;
