import React, { useState } from 'react';
import {
  Send,
  Sparkles,
  Check,
  Users,
  Calendar,
  MapPin,
  Clock,
  Compass,
  Palmtree,
  Globe,
  CreditCard,
  Plane,
  ShieldCheck,
  CheckCircle2
} from 'lucide-react';
import { useKankoData } from '../sanity/KankoDataContext';
import './TripPlanner.css';

// 1. Destinos Nacionales Predefinidos (Venezuela)
const nationalDestinations = [
  { id: 'los-roques', label: 'Los Roques (Cayo de Agua & Madrisquí)', icon: '🏝️', tag: 'Vuelo Chárter' },
  { id: 'canaima', label: 'Canaima & Salto Ángel', icon: '⛰️', tag: 'Aventura VIP' },
  { id: 'margarita', label: 'Isla de Margarita & Coche', icon: '🏖️', tag: 'All Inclusive' },
  { id: 'merida', label: 'Mérida & Teleférico Mukumbarí', icon: '🏔️', tag: 'Montaña' },
  { id: 'morrocoy', label: 'Morrocoy (Cayo Sombrero & Playuela)', icon: '🌊', tag: 'Playas' },
  { id: 'mochima', label: 'Mochima & Bahía de Conoma', icon: '🌴', tag: 'Oriente' },
  { id: 'colonia-tovar', label: 'Colonia Tovar & Ruta Alemana', icon: '🍓', tag: 'Relax' },
  { id: 'isla-larga', label: 'Isla Larga & Bahía de Patanemo', icon: '🐬', tag: 'Snorkel' },
  { id: 'otro-nacional', label: 'Otro destino en Venezuela', icon: '✨', tag: 'A la medida' }
];

// 2. Destinos Internacionales Predefinidos
const internationalDestinations = [
  { id: 'japon', label: 'Japón (Tokio, Kioto & Monte Fuji)', icon: '🎌', tag: 'Ruta Imperial' },
  { id: 'europa', label: 'Europa Soñada (París, Roma, Madrid)', icon: '🏰', tag: 'Circuito 4★' },
  { id: 'punta-cana', label: 'Punta Cana & República Dominicana', icon: '🏝️', tag: 'Resort All Inclusive' },
  { id: 'bali', label: 'Bali & Lombok (Indonesia)', icon: '🌺', tag: 'Exótico' },
  { id: 'dubai-maldivas', label: 'Dubái & Maldivas (Lujo en el Índico)', icon: '🏙️', tag: 'Villas de Lujo' },
  { id: 'estados-unidos', label: 'Estados Unidos (Miami & Orlando)', icon: '🗽', tag: 'Parques & Compras' },
  { id: 'espana-toledo', label: 'España & Toledo Histórico', icon: '🏛️', tag: 'Cultura' },
  { id: 'crucero-caribe', label: 'Crucero Caribe & Bahamas', icon: '🚢', tag: 'Pensión Completa' },
  { id: 'crucero-mediterraneo', label: 'Crucero Mediterráneo & Islas Griegas', icon: '⚓', tag: 'Alta Mar' },
  { id: 'vuelos-internacionales', label: 'Boletos Aéreos Internacionales', icon: '✈️', tag: 'Tarifas Aéreas' },
  { id: 'otro-internacional', label: 'Otro destino internacional', icon: '✨', tag: 'A la medida' }
];

// 3. Duración en días
const durations = [
  { id: '1-dia', label: '1 Día (Full Day / Escapada Exprés)', icon: '⚡' },
  { id: '3-4-dias', label: '3 a 4 Días (Fin de Semana Largo)', icon: '🗓️' },
  { id: '5-7-dias', label: '5 a 7 Días (1 Semana de Vacaciones)', icon: '🗓️' },
  { id: '8-12-dias', label: '8 a 12 Días (Circuito Completo)', icon: '🗓️' },
  { id: '15-mas', label: '15+ Días (Gran Travesía)', icon: '🗓️' },
  { id: 'otro-duracion', label: 'Otra duración', icon: '✍️' }
];

// 4. Cantidad de personas
const partySizes = [
  { id: '1', label: '1 Persona (Viajero Solo)', icon: '👤' },
  { id: '2', label: '2 Personas (En Pareja)', icon: '👥' },
  { id: '3-4', label: '3 a 4 Personas (Familia / Amigos)', icon: '👨‍👩‍👦' },
  { id: '5-8', label: '5 a 8 Personas (Grupo Pequeño)', icon: '👨‍👩‍👧‍👦' },
  { id: '9-mas', label: '9+ Personas (Grupo Grande / Corporativo)', icon: '🚌' },
  { id: 'otro-personas', label: 'Otra cantidad', icon: '✍️' }
];

// 5. Temporada o fecha estimada
const seasons = [
  { id: 'inmediato', label: 'Próximos 30 días / Inmediato', icon: '⚡' },
  { id: 'vacaciones', label: 'Vacaciones Escolares (Julio - Agosto)', icon: '☀️' },
  { id: 'fin-ano', label: 'Navidad / Fin de Año 2026', icon: '🎄' },
  { id: 'flexible', label: 'Fechas Flexibles / Temporada Baja', icon: '🌸' },
  { id: 'otro-temporada', label: 'Otra fecha / temporada', icon: '✍️' }
];

// 6. Preferencias adicionales (Multi-selección)
const preferenceOptions = [
  { id: 'cuotas', label: 'Plan de Pago en Cuotas (desde 30%)', icon: '💳' },
  { id: 'vuelos', label: 'Boletos Aéreos / Chárter incluidos', icon: '✈️' },
  { id: 'all-inclusive', label: 'Hoteles 4★/5★ o Posadas VIP', icon: '🏨' },
  { id: 'seguro', label: 'Seguro Médico de Viaje obligatorio', icon: '🛡️' },
  { id: 'otro-preferencia', label: 'Otra preferencia', icon: '✍️' }
];

const TripPlanner = ({ onOpenLegal }) => {
  const { agencyInfo } = useKankoData();

  // Tipo de viaje: 'nacional' o 'internacional' (SEPARADOS)
  const [tripType, setTripType] = useState('nacional');

  // Estados de selección sin que el usuario tenga que escribir
  const [selectedDest, setSelectedDest] = useState(nationalDestinations[0].id);
  const [selectedDuration, setSelectedDuration] = useState(durations[1].id);
  const [selectedParty, setSelectedParty] = useState(partySizes[1].id);
  const [selectedSeason, setSelectedSeason] = useState(seasons[0].id);
  const [selectedPreferences, setSelectedPreferences] = useState(['cuotas', 'vuelos']);

  // Campos de texto personalizados cuando el usuario elige "Otro"
  const [customDest, setCustomDest] = useState('');
  const [customDuration, setCustomDuration] = useState('');
  const [customParty, setCustomParty] = useState('');
  const [customSeason, setCustomSeason] = useState('');
  const [customPreference, setCustomPreference] = useState('');

  // Cumplimiento RGPD
  const [privacyAccepted, setPrivacyAccepted] = useState(false);
  const [showError, setShowError] = useState(false);

  // Cambiar tipo de viaje reseteando el destino al primero de la lista correspondiente
  const handleSwitchTripType = (type) => {
    setTripType(type);
    if (type === 'nacional') {
      setSelectedDest(nationalDestinations[0].id);
    } else {
      setSelectedDest(internationalDestinations[0].id);
    }
  };

  // Toggle de preferencias adicionales
  const handleTogglePreference = (prefId) => {
    setSelectedPreferences(prev => {
      if (prev.includes(prefId)) {
        return prev.filter(id => id !== prefId);
      } else {
        return [...prev, prefId];
      }
    });
  };

  // Obtener los objetos seleccionados para armar el mensaje y el resumen
  const activeDestList = tripType === 'nacional' ? nationalDestinations : internationalDestinations;
  const currentDestObj = activeDestList.find(d => d.id === selectedDest) || activeDestList[0];
  const currentDurationObj = durations.find(d => d.id === selectedDuration) || durations[1];
  const currentPartyObj = partySizes.find(p => p.id === selectedParty) || partySizes[1];
  const currentSeasonObj = seasons.find(s => s.id === selectedSeason) || seasons[0];

  const isCustomDest = selectedDest === 'otro-nacional' || selectedDest === 'otro-internacional';
  const isCustomDuration = selectedDuration === 'otro-duracion';
  const isCustomParty = selectedParty === 'otro-personas';
  const isCustomSeason = selectedSeason === 'otro-temporada';
  const isCustomPreference = selectedPreferences.includes('otro-preferencia');

  const resolvedDestLabel = isCustomDest && customDest.trim() ? customDest.trim() : currentDestObj.label;
  const resolvedDurationLabel = isCustomDuration && customDuration.trim() ? customDuration.trim() : currentDurationObj.label;
  const resolvedPartyLabel = isCustomParty && customParty.trim() ? customParty.trim() : currentPartyObj.label;
  const resolvedSeasonLabel = isCustomSeason && customSeason.trim() ? customSeason.trim() : currentSeasonObj.label;

  const activePrefLabels = preferenceOptions
    .filter(p => selectedPreferences.includes(p.id))
    .map(p => {
      if (p.id === 'otro-preferencia') {
        return customPreference.trim() ? `${p.icon} ${customPreference.trim()}` : `${p.icon} Otra preferencia`;
      }
      return `${p.icon} ${p.label}`;
    });

  // Generar y enviar cotización con formato limpio a WhatsApp
  const handleGenerateQuote = () => {
    if (!privacyAccepted) {
      setShowError(true);
      return;
    }
    setShowError(false);

    const tripTypeLabel = tripType === 'nacional' 
      ? '🇻🇪 Destino Nacional (Venezuela)' 
      : '🌐 Destino Internacional';

    const prefsText = activePrefLabels.length > 0
      ? activePrefLabels.map(p => `  • ${p}`).join('\n')
      : '  • Estándar según propuesta';

    const message = `¡Hola Kanko Travel! 🎌 Quisiera solicitar una cotización a la medida para mi viaje:

📌 MODALIDAD: ${tripTypeLabel}
📍 DESTINO: ${currentDestObj.icon} ${resolvedDestLabel}
⏱️ DURACIÓN: ${currentDurationObj.icon} ${resolvedDurationLabel}
👥 PASAJEROS: ${currentPartyObj.icon} ${resolvedPartyLabel}
🗓️ TEMPORADA ESTIMADA: ${currentSeasonObj.icon} ${resolvedSeasonLabel}
✨ PREFERENCIAS:
${prefsText}

(He aceptado la Política de Privacidad y Términos en kankotravel.com)
¿Podrían confirmarme disponibilidad, opciones recomendadas y opciones de pago en cuotas? ¡Muchas gracias!`;

    const encoded = encodeURIComponent(message);
    window.open(`https://wa.me/${agencyInfo.whatsappNumber}?text=${encoded}`, '_blank');
  };

  return (
    <section className="trip-planner-section" id="cotizador">
      <div className="container">
        
        <div className="planner-card">
          
          {/* ENCABEZADO */}
          <div className="planner-header">
            <div className="planner-badge">
              <Sparkles size={14} className="badge-sparkle" />
              <span>COTIZADOR INTERACTIVO A LA MEDIDA</span>
            </div>
            <h2 className="planner-title">Diseña tu Experiencia en Pocos Clics</h2>
            <p className="planner-desc">
              Elige tus preferencias con un toque — o escribe tu propia opción si no la ves en la lista. Tu asesor de Kanko Travel recibirá tu cotización 100% filtrada al instante en WhatsApp.
            </p>
          </div>

          {/* SELECTOR PRINCIPAL: NACIONAL VS INTERNACIONAL (SEPARADOS) */}
          <div className="planner-type-tabs">
            <button
              type="button"
              className={`type-tab-btn ${tripType === 'nacional' ? 'active national' : ''}`}
              onClick={() => handleSwitchTripType('nacional')}
            >
              <span className="type-flag">🇻🇪</span>
              <div className="type-tab-text">
                <span className="type-title">Destinos Nacionales</span>
                <span className="type-subtitle">Venezuela (Los Roques, Canaima, Margarita...)</span>
              </div>
            </button>

            <button
              type="button"
              className={`type-tab-btn ${tripType === 'internacional' ? 'active international' : ''}`}
              onClick={() => handleSwitchTripType('internacional')}
            >
              <span className="type-flag">🌐</span>
              <div className="type-tab-text">
                <span className="type-title">Destinos Internacionales</span>
                <span className="type-subtitle">Japón, Europa, Caribe, Cruceros & Vuelos</span>
              </div>
            </button>
          </div>

          {/* PASOS DE CONFIGURACIÓN */}
          <div className="planner-steps-grid">
            
            {/* PASO 1: DESTINOS PREDEFINIDOS SEGÚN MODALIDAD */}
            <div className="step-block">
              <div className="step-label">
                <MapPin size={17} className="step-icon" />
                <span>
                  1. Selecciona tu Destino {tripType === 'nacional' ? 'en Venezuela' : 'Internacional'}
                </span>
              </div>
              <div className="destinations-pills-grid">
                {activeDestList.map((dest) => (
                  <button
                    key={dest.id}
                    type="button"
                    className={`destination-card-pill ${selectedDest === dest.id ? 'active' : ''}`}
                    onClick={() => setSelectedDest(dest.id)}
                  >
                    <span className="pill-icon">{dest.icon}</span>
                    <div className="pill-content">
                      <span className="pill-name">{dest.label}</span>
                      <span className="pill-tag">{dest.tag}</span>
                    </div>
                    {selectedDest === dest.id && (
                      <CheckCircle2 size={16} className="pill-selected-check" />
                    )}
                  </button>
                ))}
              </div>
              {isCustomDest && (
                <div className="planner-custom-input-wrap">
                  <input
                    type="text"
                    className="planner-custom-input"
                    value={customDest}
                    onChange={(e) => setCustomDest(e.target.value)}
                    placeholder={
                      tripType === 'nacional'
                        ? 'Escribe el destino en Venezuela que deseas (ej. Choroní, La Tortuga, Gran Sabana...)'
                        : 'Escribe el destino internacional que deseas (ej. Colombia, México, Tailandia...)'
                    }
                    autoFocus
                  />
                </div>
              )}
            </div>

            {/* PASO 2: DURACIÓN EN DÍAS */}
            <div className="step-block">
              <div className="step-label">
                <Clock size={17} className="step-icon" />
                <span>2. ¿Cuántos días planeas viajar?</span>
              </div>
              <div className="chip-selector-group">
                {durations.map((dur) => (
                  <button
                    key={dur.id}
                    type="button"
                    className={`planner-chip ${selectedDuration === dur.id ? 'active' : ''}`}
                    onClick={() => setSelectedDuration(dur.id)}
                  >
                    <span className="chip-icon">{dur.icon}</span>
                    <span>{dur.label}</span>
                    {selectedDuration === dur.id && <Check size={14} className="chip-check" />}
                  </button>
                ))}
              </div>
              {isCustomDuration && (
                <div className="planner-custom-input-wrap">
                  <input
                    type="text"
                    className="planner-custom-input"
                    value={customDuration}
                    onChange={(e) => setCustomDuration(e.target.value)}
                    placeholder="Escribe cuántos días planeas viajar (ej. 2 noches, 10 días, 1 mes...)"
                    autoFocus
                  />
                </div>
              )}
            </div>

            {/* PASO 3: CANTIDAD DE PERSONAS */}
            <div className="step-block">
              <div className="step-label">
                <Users size={17} className="step-icon" />
                <span>3. ¿Quiénes viajan? (Cantidad de personas)</span>
              </div>
              <div className="chip-selector-group">
                {partySizes.map((party) => (
                  <button
                    key={party.id}
                    type="button"
                    className={`planner-chip ${selectedParty === party.id ? 'active' : ''}`}
                    onClick={() => setSelectedParty(party.id)}
                  >
                    <span className="chip-icon">{party.icon}</span>
                    <span>{party.label}</span>
                    {selectedParty === party.id && <Check size={14} className="chip-check" />}
                  </button>
                ))}
              </div>
              {isCustomParty && (
                <div className="planner-custom-input-wrap">
                  <input
                    type="text"
                    className="planner-custom-input"
                    value={customParty}
                    onChange={(e) => setCustomParty(e.target.value)}
                    placeholder="Especifica quiénes viajan (ej. 2 adultos y 2 niños, 15 personas...)"
                    autoFocus
                  />
                </div>
              )}
            </div>

            {/* PASO 4: ÉPOCA / TEMPORADA ESTIMADA */}
            <div className="step-block">
              <div className="step-label">
                <Calendar size={17} className="step-icon" />
                <span>4. ¿En qué época del año planeas viajar?</span>
              </div>
              <div className="chip-selector-group">
                {seasons.map((season) => (
                  <button
                    key={season.id}
                    type="button"
                    className={`planner-chip ${selectedSeason === season.id ? 'active' : ''}`}
                    onClick={() => setSelectedSeason(season.id)}
                  >
                    <span className="chip-icon">{season.icon}</span>
                    <span>{season.label}</span>
                    {selectedSeason === season.id && <Check size={14} className="chip-check" />}
                  </button>
                ))}
              </div>
              {isCustomSeason && (
                <div className="planner-custom-input-wrap">
                  <input
                    type="text"
                    className="planner-custom-input"
                    value={customSeason}
                    onChange={(e) => setCustomSeason(e.target.value)}
                    placeholder="Escribe la fecha o mes estimado (ej. del 10 al 17 de mayo, Semana Santa...)"
                    autoFocus
                  />
                </div>
              )}
            </div>

            {/* PASO 5: PREFERENCIAS & PLAN DE CUOTAS */}
            <div className="step-block">
              <div className="step-label">
                <CreditCard size={17} className="step-icon" />
                <span>5. Preferencias adicionales (Selecciona las que desees)</span>
              </div>
              <div className="chip-selector-group">
                {preferenceOptions.map((pref) => {
                  const isChecked = selectedPreferences.includes(pref.id);
                  return (
                    <button
                      key={pref.id}
                      type="button"
                      className={`planner-chip pref-chip ${isChecked ? 'active' : ''}`}
                      onClick={() => handleTogglePreference(pref.id)}
                    >
                      <span className="chip-icon">{pref.icon}</span>
                      <span>{pref.label}</span>
                      {isChecked && <Check size={14} className="chip-check" />}
                    </button>
                  );
                })}
              </div>
              {isCustomPreference && (
                <div className="planner-custom-input-wrap">
                  <input
                    type="text"
                    className="planner-custom-input"
                    value={customPreference}
                    onChange={(e) => setCustomPreference(e.target.value)}
                    placeholder="Escribe alguna preferencia extra (ej. traslados privados, habitación vista al mar, luna de miel...)"
                    autoFocus
                  />
                </div>
              )}
            </div>

          </div>

          {/* TARJETA DE RESUMEN EN VIVO ANTES DE ENVIAR */}
          <div className="planner-summary-card">
            <div className="summary-header">
              <Compass size={16} />
              <span>Resumen de tu Cotización Filtrada</span>
            </div>
            <div className="summary-details-row">
              <div className="summary-item">
                <span className="s-label">Modalidad:</span>
                <span className="s-val">
                  {tripType === 'nacional' ? '🇻🇪 Destino Nacional' : '🌐 Internacional'}
                </span>
              </div>
              <div className="summary-item">
                <span className="s-label">Destino:</span>
                <span className="s-val highlight">{currentDestObj.icon} {resolvedDestLabel}</span>
              </div>
              <div className="summary-item">
                <span className="s-label">Duración:</span>
                <span className="s-val">{resolvedDurationLabel}</span>
              </div>
              <div className="summary-item">
                <span className="s-label">Viajeros:</span>
                <span className="s-val">{resolvedPartyLabel}</span>
              </div>
              <div className="summary-item">
                <span className="s-label">Temporada:</span>
                <span className="s-val">{resolvedSeasonLabel}</span>
              </div>
            </div>
          </div>

          {/* CASILLA OBLIGATORIA DE CUMPLIMIENTO RGPD */}
          <div className="planner-consent-wrapper">
            <label className={`planner-consent-label ${showError && !privacyAccepted ? 'error' : ''}`}>
              <input
                type="checkbox"
                id="kanko-privacy-check"
                checked={privacyAccepted}
                onChange={(e) => {
                  setPrivacyAccepted(e.target.checked);
                  if (e.target.checked) setShowError(false);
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

            {showError && !privacyAccepted && (
              <p className="consent-error-msg" role="alert">
                ⚠️ Por favor marque la casilla para aceptar la Política de Privacidad antes de cotizar.
              </p>
            )}
          </div>

          {/* BOTÓN DE ACCIÓN A WHATSAPP */}
          <div 
            className="planner-action-box"
            onClick={() => {
              if (!privacyAccepted) setShowError(true);
            }}
          >
            <button
              type="button"
              className={`btn-planner-send ${!privacyAccepted ? 'is-disabled' : ''}`}
              onClick={handleGenerateQuote}
              disabled={!privacyAccepted}
              aria-disabled={!privacyAccepted}
              title={!privacyAccepted ? 'Debes marcar la casilla arriba para habilitar la cotización' : 'Solicitar Cotización por WhatsApp'}
            >
              <Send size={18} />
              <span>Solicitar Cotización Filtrada por WhatsApp</span>
            </button>
            
            {!privacyAccepted ? (
              <p className="planner-lock-warning">
                🔒 Debes aceptar la casilla de arriba para habilitar la cotización
              </p>
            ) : (
              <p className="planner-subnote">
                ⚡ Recibirás respuesta rápida con disponibilidad de vuelos, hoteles y facilidades de pago en cuotas.
              </p>
            )}
          </div>

        </div>

      </div>
    </section>
  );
};

export default TripPlanner;
