import React, { useState } from 'react';
import { Send } from 'lucide-react';
import { useKankoData } from '../sanity/KankoDataContext';
import './TripPlanner.css';

const TripPlanner = ({ onOpenLegal }) => {
  const { agencyInfo } = useKankoData();

  const [tripType, setTripType] = useState('nacional');
  const [destination, setDestination] = useState('');
  const [travelDate, setTravelDate] = useState('');
  const [duration, setDuration] = useState('');
  const [travelers, setTravelers] = useState('');
  const [notes, setNotes] = useState('');

  const [privacyAccepted, setPrivacyAccepted] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleGenerateQuote = (e) => {
    e.preventDefault();

    if (!destination.trim()) {
      setErrorMsg('Por favor escribe a qué destino te gustaría viajar.');
      return;
    }

    if (!privacyAccepted) {
      setErrorMsg('Por favor marca la casilla para aceptar la Política de Privacidad antes de enviar.');
      return;
    }

    setErrorMsg('');

    const tripTypeLabel = tripType === 'nacional' ? 'Nacional (Venezuela)' : 'Internacional';

    const lines = [
      'Hola Kanko Travel, quisiera solicitar una cotización para mi viaje:',
      '',
      `Tipo de viaje: ${tripTypeLabel}`,
      `Destino: ${destination.trim()}`,
      `Fecha o mes estimado: ${travelDate.trim() || 'Por definir'}`,
      `Duración: ${duration.trim() || 'Por definir'}`,
      `Personas que viajan: ${travelers.trim() || 'Por definir'}`,
    ];

    if (notes.trim()) {
      lines.push(`Detalles adicionales: ${notes.trim()}`);
    }

    lines.push(
      '',
      '(He aceptado la Política de Privacidad y Términos en kankotravel.com)',
      'Quedo atento a disponibilidad y opciones de pago. Muchas gracias.'
    );

    const encoded = encodeURIComponent(lines.join('\n'));
    window.open(`https://wa.me/${agencyInfo.whatsappNumber}?text=${encoded}`, '_blank');
  };

  return (
    <section className="trip-planner-section" id="cotizador">
      <div className="container">
        <div className="planner-card">
          <div className="planner-header">
            <span className="planner-badge">Cotizador a la medida</span>
            <h2 className="planner-title">Cotiza tu próximo viaje</h2>
            <p className="planner-desc">
              Escríbenos con tus propias palabras a dónde quieres ir y cuándo. Un asesor de Kanko Travel te responderá por WhatsApp con las mejores opciones.
            </p>
          </div>

          <form className="planner-form" onSubmit={handleGenerateQuote} noValidate>
            {/* Tipo de viaje */}
            <div className="planner-field">
              <span className="planner-label">Tipo de viaje</span>
              <div className="planner-segmented" role="radiogroup" aria-label="Tipo de viaje">
                <button
                  type="button"
                  role="radio"
                  aria-checked={tripType === 'nacional'}
                  className={`segmented-btn ${tripType === 'nacional' ? 'active' : ''}`}
                  onClick={() => setTripType('nacional')}
                >
                  🇻🇪 Nacional (Venezuela)
                </button>
                <button
                  type="button"
                  role="radio"
                  aria-checked={tripType === 'internacional'}
                  className={`segmented-btn ${tripType === 'internacional' ? 'active' : ''}`}
                  onClick={() => setTripType('internacional')}
                >
                  🌎 Internacional
                </button>
              </div>
            </div>

            {/* Destino */}
            <div className="planner-field">
              <label htmlFor="kanko-destino" className="planner-label">
                ¿A dónde te gustaría viajar? <span className="required-mark">*</span>
              </label>
              <input
                id="kanko-destino"
                type="text"
                className="planner-input"
                value={destination}
                onChange={(e) => {
                  setDestination(e.target.value);
                  if (errorMsg) setErrorMsg('');
                }}
                placeholder={
                  tripType === 'nacional'
                    ? 'Ej. Isla de Margarita, Los Roques, Canaima, Mérida...'
                    : 'Ej. Punta Cana, Madrid, Japón, crucero por el Caribe...'
                }
              />
            </div>

            {/* Fecha y Duración */}
            <div className="planner-row">
              <div className="planner-field">
                <label htmlFor="kanko-fecha" className="planner-label">
                  ¿En qué fecha o mes planeas viajar?
                </label>
                <input
                  id="kanko-fecha"
                  type="text"
                  className="planner-input"
                  value={travelDate}
                  onChange={(e) => setTravelDate(e.target.value)}
                  placeholder="Ej. Agosto, diciembre o fechas flexibles"
                />
              </div>

              <div className="planner-field">
                <label htmlFor="kanko-duracion" className="planner-label">
                  ¿Cuántos días?
                </label>
                <input
                  id="kanko-duracion"
                  type="text"
                  className="planner-input"
                  value={duration}
                  onChange={(e) => setDuration(e.target.value)}
                  placeholder="Ej. 4 días / 3 noches"
                />
              </div>
            </div>

            {/* Personas */}
            <div className="planner-field">
              <label htmlFor="kanko-personas" className="planner-label">
                ¿Cuántas personas viajan?
              </label>
              <input
                id="kanko-personas"
                type="text"
                className="planner-input"
                value={travelers}
                onChange={(e) => setTravelers(e.target.value)}
                placeholder="Ej. 2 adultos, o 2 adultos y 1 niño"
              />
            </div>

            {/* Detalles opcionales */}
            <div className="planner-field">
              <label htmlFor="kanko-notas" className="planner-label">
                Detalles o preferencias adicionales <span className="optional-mark">(opcional)</span>
              </label>
              <textarea
                id="kanko-notas"
                rows={3}
                className="planner-textarea"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Ej. Quisiera pagar en cuotas, incluir vuelos, hotel todo incluido o seguro de viaje..."
              />
            </div>

            {/* Casilla obligatoria RGPD */}
            <div className="planner-consent-wrapper">
              <label className={`planner-consent-label ${errorMsg && !privacyAccepted ? 'error' : ''}`}>
                <input
                  type="checkbox"
                  id="kanko-privacy-check"
                  checked={privacyAccepted}
                  onChange={(e) => {
                    setPrivacyAccepted(e.target.checked);
                    if (e.target.checked && errorMsg) setErrorMsg('');
                  }}
                  className="planner-checkbox"
                  required
                />
                <span className="consent-text">
                  He leído y acepto la{' '}
                  <button
                    type="button"
                    className="legal-inline-link"
                    onClick={() => onOpenLegal && onOpenLegal('privacidad')}
                  >
                    Política de Privacidad
                  </button>{' '}
                  y los{' '}
                  <button
                    type="button"
                    className="legal-inline-link"
                    onClick={() => onOpenLegal && onOpenLegal('terminos')}
                  >
                    Términos de Contratación
                  </button>.
                </span>
              </label>

              {errorMsg && (
                <p className="consent-error-msg" role="alert">
                  {errorMsg}
                </p>
              )}
            </div>

            {/* Botón de envío */}
            <div className="planner-action-box">
              <button type="submit" className="btn-planner-send">
                <Send size={18} />
                <span>Enviar cotización por WhatsApp</span>
              </button>
              <p className="planner-subnote">
                Atención directa por WhatsApp con un asesor de Kanko Travel.
              </p>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};

export default TripPlanner;
