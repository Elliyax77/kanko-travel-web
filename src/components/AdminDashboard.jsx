import React, { useState, useEffect, useRef } from 'react';
import {
  Lock,
  Unlock,
  Key,
  Eye,
  EyeOff,
  LogOut,
  Download,
  Upload,
  RotateCcw,
  Plus,
  Trash2,
  Edit3,
  Check,
  X,
  Image as ImageIcon,
  Globe,
  MapPin,
  Ship,
  Sun,
  Settings,
  Search,
  ExternalLink,
  Save,
  AlertTriangle,
  UploadCloud,
  Plane,
  Sparkles,
  Phone,
  MessageCircle,
  Mail,
  Calendar,
  DollarSign,
  CreditCard,
  Code,
  Wand2,
  FileText,
  Copy
} from 'lucide-react';
import { InstagramIcon } from './InstagramIcon';
import {
  useKankoData,
  DEFAULT_FINANCING_PLAN,
  FINANCING_PRESETS,
  formatUsdPrice,
  resolveTripFinancing
} from '../sanity/KankoDataContext';
import './AdminDashboard.css';

const MASTER_PASSWORD = 'kanko2026'; // Clave maestra de acceso seguro
const SESSION_TIMEOUT_MS = 30 * 60 * 1000; // 30 minutos (cierre de sesión automático)

// Comprime imágenes locales grandes para evitar exceder la cuota de localStorage
const readAndCompressImage = (file) =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('No se pudo leer el archivo'));
    reader.onload = (event) => {
      const dataUrl = event.target.result;
      if (typeof dataUrl !== 'string' || file.size <= 220 * 1024 || file.type === 'image/svg+xml') {
        resolve(dataUrl);
        return;
      }
      const img = new Image();
      img.onload = () => {
        const maxDim = 1400;
        let { width, height } = img;
        if (width > maxDim || height > maxDim) {
          const ratio = Math.min(maxDim / width, maxDim / height);
          width = Math.round(width * ratio);
          height = Math.round(height * ratio);
        }
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(dataUrl);
          return;
        }
        ctx.drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL('image/jpeg', 0.82));
      };
      img.onerror = () => resolve(dataUrl);
      img.src = dataUrl;
    };
    reader.readAsDataURL(file);
  });

const AdminDashboard = ({ isOpen, onClose }) => {
  const {
    agencyInfo,
    heroSlides,
    travelPackages,
    nationalPackages,
    cruisesList,
    fullDaysList,
    storageWarning,
    syncStatus,
    syncError,
    updateAgencyInfo,
    updateTripItem,
    addTripItem,
    deleteTripItem,
    resetAllToDefaults,
    exportBackupData,
    importBackupData
  } = useKankoData();

  // 1. Estado de Autenticación con expiración de 30 minutos
  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    const active = sessionStorage.getItem('kanko_dev_session') === 'active';
    const expiresAt = sessionStorage.getItem('kanko_dev_session_expires');
    if (active && expiresAt) {
      if (Date.now() < parseInt(expiresAt, 10)) {
        return true;
      }
    }
    sessionStorage.removeItem('kanko_dev_session');
    sessionStorage.removeItem('kanko_dev_session_expires');
    return false;
  });
  const [passwordInput, setPasswordInput] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [authError, setAuthError] = useState('');
  const [attempts, setAttempts] = useState(0);
  const [lockoutTimer, setLockoutTimer] = useState(0);

  // 2. Navegación en el Dashboard
  const [activeTab, setActiveTab] = useState('internacionales'); // 'internacionales' | 'nacionales' | 'cruceros' | 'fulldays' | 'slides' | 'agencia'
  const [searchQuery, setSearchQuery] = useState('');

  // 3. Modal de Edición / Creación de Viaje
  const [editingItem, setEditingItem] = useState(null); // Objeto en edición o null
  const [editingCollection, setEditingCollection] = useState(null); // 'travelPackages' | 'nationalPackages' | etc.
  const [isNewItem, setIsNewItem] = useState(false);

  // 4. Feedback & Confirmaciones
  const [toastMessage, setToastMessage] = useState('');
  const [deleteConfirmId, setDeleteConfirmId] = useState(null);
  const [resetConfirmOpen, setResetConfirmOpen] = useState(false);

  // 4.5. Importar un viaje por código JSON y Extractor con IA (Texto / PDF / Flyer)
  const [codeImportOpen, setCodeImportOpen] = useState(false);
  const [codeImportCollection, setCodeImportCollection] = useState('travelPackages');
  const [codeImportText, setCodeImportText] = useState('');
  const [codeImportError, setCodeImportError] = useState('');

  const [aiExtractOpen, setAiExtractOpen] = useState(false);
  const [aiExtractCollection, setAiExtractCollection] = useState('travelPackages');
  const [aiExtractText, setAiExtractText] = useState('');
  const [aiExtractFile, setAiExtractFile] = useState(null); // { name, mimeType, dataBase64 }
  const [aiExtracting, setAiExtracting] = useState(false);
  const [aiExtractError, setAiExtractError] = useState('');

  // 5. Manejo de formulario de datos de la agencia
  const [agencyForm, setAgencyForm] = useState(agencyInfo);

  const fileInputRef = useRef(null);
  const backupInputRef = useRef(null);

  // Sincronizar formulario de agencia si cambia en el contexto
  useEffect(() => {
    setAgencyForm(agencyInfo);
  }, [agencyInfo]);

  // Temporizador de bloqueo tras 5 intentos fallidos
  useEffect(() => {
    if (lockoutTimer > 0) {
      const timer = setTimeout(() => setLockoutTimer(prev => prev - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [lockoutTimer]);

  // Comprobación de expiración de sesión cada 10 segundos (30 min)
  useEffect(() => {
    if (!isAuthenticated) return;

    const checkSessionExpiration = () => {
      const expiresAt = sessionStorage.getItem('kanko_dev_session_expires');
      if (!expiresAt || Date.now() >= parseInt(expiresAt, 10)) {
        sessionStorage.removeItem('kanko_dev_session');
        sessionStorage.removeItem('kanko_dev_session_expires');
        sessionStorage.removeItem('kanko_dev_pwd');
        setIsAuthenticated(false);
        setAuthError('Tu sesión ha expirado por seguridad tras 30 minutos. Por favor ingresa la clave nuevamente.');
        setToastMessage('Sesión cerrada por límite de 30 minutos');
      }
    };

    checkSessionExpiration();
    const interval = setInterval(checkSessionExpiration, 10000);
    return () => clearInterval(interval);
  }, [isAuthenticated]);

  // Toast automático
  useEffect(() => {
    if (toastMessage) {
      const timer = setTimeout(() => setToastMessage(''), 3500);
      return () => clearTimeout(timer);
    }
  }, [toastMessage]);

  // Si no está abierto el dashboard, no renderizar nada (después de todos los hooks)
  if (!isOpen) return null;

  // Manejo de inicio de sesión
  const handleLogin = (e) => {
    e.preventDefault();
    if (lockoutTimer > 0) return;

    if (passwordInput === MASTER_PASSWORD) {
      setIsAuthenticated(true);
      const expiresAt = Date.now() + SESSION_TIMEOUT_MS;
      sessionStorage.setItem('kanko_dev_session', 'active');
      sessionStorage.setItem('kanko_dev_session_expires', expiresAt.toString());
      sessionStorage.setItem('kanko_dev_pwd', passwordInput);
      setAuthError('');
      setAttempts(0);
      setPasswordInput('');
      setToastMessage('Sesión iniciada. Expira automáticamente en 30 minutos.');
    } else {
      const newAttempts = attempts + 1;
      setAttempts(newAttempts);
      if (newAttempts >= 5) {
        setLockoutTimer(30);
        setAuthError('Demasiados intentos fallidos. Bloqueado por 30 segundos.');
      } else {
        setAuthError(`Contraseña incorrecta. Te quedan ${5 - newAttempts} intentos.`);
      }
    }
  };

  const handleLogout = () => {
    sessionStorage.removeItem('kanko_dev_session');
    sessionStorage.removeItem('kanko_dev_session_expires');
    sessionStorage.removeItem('kanko_dev_pwd');
    setIsAuthenticated(false);
    setPasswordInput('');
    setAuthError('');
    setToastMessage('Sesión cerrada correctamente');
  };

  // Exportar respaldo JSON
  const handleExportBackup = () => {
    const data = exportBackupData();
    const jsonStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(data, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute('href', jsonStr);
    downloadAnchor.setAttribute('download', `kanko-backup-${new Date().toISOString().slice(0, 10)}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
    setToastMessage('Respaldo descargado exitosamente');
  };

  // Importar respaldo JSON
  const handleImportBackup = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const parsed = JSON.parse(event.target.result);
        importBackupData(parsed);
        setToastMessage('Datos importados y aplicados correctamente');
      } catch (err) {
        alert('El archivo seleccionado no es un JSON de respaldo válido.');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  // Restablecer valores de fábrica
  const handleConfirmReset = () => {
    resetAllToDefaults();
    setResetConfirmOpen(false);
    setToastMessage('Todos los datos se han restablecido a los valores por defecto');
  };

  // Abrir editor para nuevo ítem
  const handleCreateNew = (collectionKey) => {
    setIsNewItem(true);
    setEditingCollection(collectionKey);

    let template = {
      id: `custom-${Date.now()}`,
      title: 'Nuevo Destino',
      country: 'Destino Internacional',
      destination: 'Ciudad o Región',
      duration: '7 Días / 6 Noches',
      price: '1,200',
      originalPrice: '',
      badge: 'NUEVO VIAJE',
      flightIncluded: true,
      hasFinancing: true,
      financingPlan: JSON.parse(JSON.stringify(DEFAULT_FINANCING_PLAN)),
      image: 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=1200&q=80',
      gallery: [],
      description: 'Descripción completa y detallada de la experiencia de viaje...',
      highlights: ['Hoteles de categoría superior', 'Guía en español', 'Desayunos incluidos'],
      included: ['Boleto aéreo ida y vuelta', 'Hospedaje premium', 'Seguro médico de viaje'],
      notIncluded: ['Gastos personales', 'Propinas voluntarias'],
      requirements: ['Pasaporte con al menos 6 meses de vigencia.'],
      itinerary: [
        {
          day: 'Día 1',
          title: 'Llegada & Bienvenida',
          desc: 'Recepción y traslado privado al alojamiento.'
        }
      ],
      waMessage: '¡Hola Kanko Travel! Deseo cotizar este viaje.',
    };

    if (collectionKey === 'cruisesList') {
      template = {
        ...template,
        category: 'cruceros',
        title: 'Nuevo Crucero Internacional',
        cruiseLine: 'Royal Caribbean',
        ship: 'Buque Estelar',
        destination: 'Caribe & Bahamas',
        country: 'Alta Mar',
        badge: 'CRUCERO 5★',
        flightIncluded: false,
        image: 'https://images.unsplash.com/photo-1548574505-5e239809ee19?auto=format&fit=crop&w=1200&q=80',
      };
    } else if (collectionKey === 'nationalPackages') {
      template = {
        ...template,
        category: 'nacionales',
        country: 'Venezuela',
        title: 'Nuevo Paquete Nacional',
        destination: 'Los Roques / Canaima / Margarita',
        badge: 'DESTINO NACIONAL VIP',
      };
    } else if (collectionKey === 'fullDaysList') {
      template = {
        id: `fd-${Date.now()}`,
        title: 'Nuevo Full Day',
        country: 'Venezuela',
        location: 'Parque Nacional Morrocoy',
        destination: 'Parque Nacional Morrocoy',
        duration: '1 Día Completo (05:00 AM - 07:00 PM)',
        price: '$55',
        originalPrice: '',
        perPerson: 'por persona',
        badge: 'SALIDAS SEMANALES',
        hasFinancing: false,
        financingPlan: JSON.parse(JSON.stringify(DEFAULT_FINANCING_PLAN)),
        image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80',
        gallery: [],
        description: 'Jornada de un día completo con traslados, hidratación y guías.',
        includes: ['Transporte ejecutivo', 'Paseo en lancha deportiva', 'Hidratación & snack', 'Guías certificados'],
        included: ['Transporte ejecutivo', 'Paseo en lancha deportiva', 'Hidratación & snack', 'Guías certificados'],
        notIncluded: ['Gastos personales'],
        requirements: ['Cédula de identidad vigente y ropa cómoda.'],
        itinerary: [
          { day: '05:00 AM', time: '05:00 AM', title: 'Punto de Encuentro', desc: 'Salida puntual desde Caracas.' },
          { day: '09:00 AM', time: '09:00 AM', title: 'Llegada & Embarque', desc: 'Zarpe en lancha deportiva.' },
          { day: '04:30 PM', time: '04:30 PM', title: 'Retorno', desc: 'Regreso con parada de descanso.' }
        ],
        waMessage: '¡Hola Kanko Travel! Deseo reservar cupos para el Full Day.',
      };
    } else if (collectionKey === 'heroSlides') {
      template = {
        id: `slide-${Date.now()}`,
        badge: '🔥 PROMOCIÓN DEL MES',
        title: 'Nueva Promoción Destacada',
        subtitle: 'Subtítulo atractivo de la promoción para el carrusel principal.',
        image: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=1600&q=80',
        price: '$2,190',
        originalPrice: '',
        days: '10 Días / 9 Noches',
        duration: '10 Días / 9 Noches',
        country: 'Japón / Europa',
        destination: 'Ruta Imperial',
        flightIncluded: true,
        hasFinancing: true,
        financingPlan: JSON.parse(JSON.stringify(DEFAULT_FINANCING_PLAN)),
        description: 'Detalles completos de la promoción...',
        included: ['Boleto aéreo ida y vuelta', 'Hospedaje seleccionado', 'Seguro de viaje'],
        notIncluded: ['Gastos personales', 'Propinas voluntarias'],
        requirements: ['Pasaporte vigente con al menos 6 meses.'],
        itinerary: [
          {
            day: 'Días 1 - 3',
            title: 'Llegada & Primeros Recorridos',
            desc: 'Recepción en destino y alojamiento en hotel seleccionado.'
          }
        ],
        waMessage: '¡Hola Kanko Travel! Quiero cotizar esta promoción destacada.',
      };
    }

    setEditingItem(template);
  };

  // Abre el editor de viaje pre-llenado desde un JSON extraído por IA o pegado por código
  const openPrefilledTripFromData = (rawData, collectionKey) => {
    const data = rawData && typeof rawData === 'object' ? rawData : {};
    const prefix =
      collectionKey === 'fullDaysList'
        ? 'fd'
        : collectionKey === 'heroSlides'
          ? 'slide'
          : 'custom';
    const isFullDay = collectionKey === 'fullDaysList';
    const defaultHasFinancing = data.hasFinancing !== undefined ? Boolean(data.hasFinancing) : !isFullDay;
    const rawPlan = data.financingPlan && typeof data.financingPlan === 'object' ? data.financingPlan : {};
    const normalizedPlan = {
      pillLabel: rawPlan.pillLabel || DEFAULT_FINANCING_PLAN.pillLabel,
      badge: rawPlan.badge || DEFAULT_FINANCING_PLAN.badge,
      title: rawPlan.title || DEFAULT_FINANCING_PLAN.title,
      description: rawPlan.description || DEFAULT_FINANCING_PLAN.description,
      steps:
        Array.isArray(rawPlan.steps) && rawPlan.steps.length > 0
          ? rawPlan.steps
          : JSON.parse(JSON.stringify(DEFAULT_FINANCING_PLAN.steps)),
    };

    const includedList = Array.isArray(data.included)
      ? data.included
      : Array.isArray(data.includes)
        ? data.includes
        : [];

    const prefilled = {
      id: `${prefix}-${Date.now()}`,
      title: data.title || 'Nuevo Viaje',
      country: data.country || (collectionKey === 'nationalPackages' || isFullDay ? 'Venezuela' : 'Destino Internacional'),
      destination: data.destination || data.location || '',
      location: data.location || data.destination || '',
      duration: data.duration || data.days || '',
      days: data.days || data.duration || '',
      price: data.price ? String(data.price) : 'Consultar',
      originalPrice: data.originalPrice ? String(data.originalPrice) : '',
      badge: data.badge || 'NUEVO VIAJE',
      flightIncluded: Boolean(data.flightIncluded),
      hasFinancing: defaultHasFinancing,
      financingPlan: normalizedPlan,
      image: typeof data.image === 'string' && !data.keepEmptyImage ? data.image : '',
      gallery: Array.isArray(data.gallery) ? data.gallery : [],
      description: data.description || data.subtitle || '',
      subtitle: data.subtitle || data.description || '',
      highlights: Array.isArray(data.highlights) ? data.highlights : [],
      included: includedList,
      includes: includedList,
      notIncluded: Array.isArray(data.notIncluded) ? data.notIncluded : [],
      requirements: Array.isArray(data.requirements) ? data.requirements : [],
      itinerary: Array.isArray(data.itinerary) ? data.itinerary : [],
      waMessage: data.waMessage || `¡Hola Kanko Travel! Deseo cotizar "${data.title || 'este viaje'}".`,
    };

    if (collectionKey === 'nationalPackages') {
      prefilled.category = 'nacionales';
    } else if (collectionKey === 'cruisesList') {
      prefilled.category = 'cruceros';
      prefilled.cruiseLine = data.cruiseLine || 'Royal Caribbean';
      prefilled.ship = data.ship || '';
    } else if (collectionKey === 'fullDaysList') {
      prefilled.perPerson = data.perPerson || 'por persona';
    }

    setIsNewItem(true);
    setEditingCollection(collectionKey);
    setEditingItem(prefilled);
  };

  const handleOpenCodeImport = () => {
    setCodeImportCollection(getCurrentList().collectionKey);
    setCodeImportText('');
    setCodeImportError('');
    setCodeImportOpen(true);
  };

  const handleCopyPromptForExternalAI = async () => {
    const promptText = `Eres asistente de la agencia Kanko Travel. Convierte la información del siguiente viaje (WhatsApp, PDF o flyer) en UN SOLO objeto JSON válido (sin texto adicional ni markdown) con esta estructura exacta, dejando "image" como "" (vacío):
{
  "title": "Nombre del viaje",
  "country": "País o región",
  "destination": "Ciudades incluidas",
  "duration": "Ej: 8 Días / 7 Noches",
  "price": "Ej: 1,890",
  "originalPrice": "",
  "badge": "DESTACADO VIP",
  "flightIncluded": true,
  "description": "Resumen atractivo de 2 a 4 líneas",
  "highlights": ["4 puntos clave cortos para la tarjeta"],
  "included": ["Qué incluye"],
  "notIncluded": ["Qué no incluye"],
  "requirements": ["Documentos necesarios"],
  "itinerary": [{ "day": "Día 1", "title": "Etapa", "desc": "Detalle" }],
  "hasFinancing": true,
  "financingPlan": {
    "pillLabel": "Plan 30% en Cuotas",
    "badge": "FACILIDAD EXCLUSIVA KANKO TRAVEL",
    "title": "Reserva con el 30% Inicial",
    "description": "Condiciones de cuotas",
    "steps": [
      { "title": "30% Inicial", "desc": "Bloquea tu cupo." },
      { "title": "Abonos Flexibles", "desc": "Cuotas antes de viajar." },
      { "title": "¡A Viajar!", "desc": "Entrega de documentos." }
    ]
  },
  "waMessage": "¡Hola Kanko Travel! Quiero cotizar este viaje."
}

Pega aquí debajo el texto o adjunta el PDF del viaje:`;
    try {
      await navigator.clipboard.writeText(promptText);
      setToastMessage('Prompt copiado. Pégalo en ChatGPT/Gemini junto a tu PDF o texto.');
    } catch {
      setCodeImportError('No se pudo copiar automáticamente; selecciona el texto manualmente.');
    }
  };

  const handleConfirmCodeImport = () => {
    if (!codeImportText.trim()) {
      setCodeImportError('Pega el código JSON del viaje primero.');
      return;
    }
    try {
      const cleaned = codeImportText
        .trim()
        .replace(/^```json\s*/i, '')
        .replace(/^```\s*/i, '')
        .replace(/```$/i, '')
        .trim();
      const parsed = JSON.parse(cleaned);
      const targetObj = Array.isArray(parsed) ? parsed[0] : parsed;
      if (!targetObj || typeof targetObj !== 'object') {
        throw new Error('El código no contiene un objeto JSON de viaje válido.');
      }
      setCodeImportOpen(false);
      openPrefilledTripFromData({ ...targetObj, keepEmptyImage: !targetObj.image }, codeImportCollection);
      setToastMessage('Viaje cargado desde código. Sube la foto de portada y guarda.');
    } catch (err) {
      setCodeImportError(`JSON inválido: ${err.message}`);
    }
  };

  const handleOpenAiExtract = () => {
    setAiExtractCollection(getCurrentList().collectionKey);
    setAiExtractText('');
    setAiExtractFile(null);
    setAiExtractError('');
    setAiExtractOpen(true);
  };

  const handleSelectAiFile = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 3.8 * 1024 * 1024) {
      setAiExtractError('El archivo supera 3.8 MB. Comprímelo o pega el texto para procesarlo.');
      e.target.value = '';
      return;
    }
    const reader = new FileReader();
    reader.onload = (event) => {
      setAiExtractError('');
      setAiExtractFile({
        name: file.name,
        mimeType: file.type || 'application/pdf',
        dataBase64: event.target.result,
      });
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  const handleRunAiExtract = async () => {
    if (!aiExtractText.trim() && !aiExtractFile) {
      setAiExtractError('Pega el mensaje de WhatsApp o sube un PDF/imagen primero.');
      return;
    }
    setAiExtracting(true);
    setAiExtractError('');
    try {
      const adminPwd = sessionStorage.getItem('kanko_dev_pwd') || MASTER_PASSWORD;
      const res = await fetch('/api/extract-trip', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-admin-password': adminPwd,
        },
        body: JSON.stringify({
          collectionKey: aiExtractCollection,
          text: aiExtractText,
          file: aiExtractFile
            ? { mimeType: aiExtractFile.mimeType, dataBase64: aiExtractFile.dataBase64 }
            : null,
        }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok || !json.trip) {
        throw new Error(json.message || `Error HTTP ${res.status}`);
      }
      setAiExtractOpen(false);
      openPrefilledTripFromData({ ...json.trip, keepEmptyImage: true }, aiExtractCollection);
      setToastMessage('Información extraída con IA. Sube la foto de portada y guarda.');
    } catch (err) {
      setAiExtractError(err.message || 'No se pudo extraer la información.');
    } finally {
      setAiExtracting(false);
    }
  };

  // Abrir editor para ítem existente
  const handleEditItem = (item, collectionKey) => {
    setIsNewItem(false);
    setEditingCollection(collectionKey);
    // Clonar para no mutar directamente hasta guardar y normalizar campos editables
    const cloned = JSON.parse(JSON.stringify(item));
    const { enabled, plan } = resolveTripFinancing(cloned);
    cloned.hasFinancing = enabled;
    cloned.financingPlan = JSON.parse(JSON.stringify(plan));
    if (!Array.isArray(cloned.itinerary)) cloned.itinerary = [];
    if (!Array.isArray(cloned.requirements)) cloned.requirements = [];
    if (!Array.isArray(cloned.highlights)) cloned.highlights = [];
    if (!Array.isArray(cloned.notIncluded)) cloned.notIncluded = [];
    if (cloned.originalPrice === undefined) cloned.originalPrice = '';
    setEditingItem(cloned);
  };

  // Guardar ítem editado o creado
  const handleSaveItem = () => {
    if (!editingItem || !editingCollection) return;

    const itemToSave = { ...editingItem };
    if (editingCollection === 'heroSlides') {
      itemToSave.days = itemToSave.days || itemToSave.duration || '';
      itemToSave.subtitle = itemToSave.subtitle || itemToSave.description || '';
    }

    if (isNewItem) {
      addTripItem(editingCollection, itemToSave);
      setToastMessage('Elemento creado y publicado en la web');
    } else {
      updateTripItem(editingCollection, itemToSave);
      setToastMessage('Cambios guardados y aplicados en la web');
    }

    setEditingItem(null);
    setEditingCollection(null);
  };

  // Eliminar ítem
  const handleDeleteItem = (collectionKey, itemId) => {
    deleteTripItem(collectionKey, itemId);
    setDeleteConfirmId(null);
    setToastMessage('Elemento eliminado del catálogo');
  };

  // Subir imagen local y convertirla a DataURL base64 optimizada
  const handleLocalImageUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      const optimizedUrl = await readAndCompressImage(file);
      setEditingItem(prev => ({
        ...prev,
        image: optimizedUrl
      }));
      setToastMessage('Imagen cargada y optimizada desde tu dispositivo');
    } catch {
      setToastMessage('No se pudo cargar la imagen seleccionada');
    }
    e.target.value = '';
  };

  // Agregar imagen adicional a la galería
  const handleAddGalleryImage = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      const optimizedUrl = await readAndCompressImage(file);
      setEditingItem(prev => ({
        ...prev,
        gallery: [...(prev.gallery || []), optimizedUrl]
      }));
      setToastMessage('Foto agregada a la galería');
    } catch {
      setToastMessage('No se pudo cargar la foto seleccionada');
    }
    e.target.value = '';
  };

  const handleRemoveGalleryImage = (index) => {
    setEditingItem(prev => ({
      ...prev,
      gallery: (prev.gallery || []).filter((_, i) => i !== index)
    }));
  };

  const handleSaveAgency = (e) => {
    e.preventDefault();
    updateAgencyInfo(agencyForm);
    setToastMessage('Información de la agencia actualizada');
  };

  // Obtener lista actual según tab activo
  const getCurrentList = () => {
    let list = [];
    let collectionKey = 'travelPackages';

    if (activeTab === 'internacionales') {
      list = travelPackages;
      collectionKey = 'travelPackages';
    } else if (activeTab === 'nacionales') {
      list = nationalPackages;
      collectionKey = 'nationalPackages';
    } else if (activeTab === 'cruceros') {
      list = cruisesList;
      collectionKey = 'cruisesList';
    } else if (activeTab === 'fulldays') {
      list = fullDaysList;
      collectionKey = 'fullDaysList';
    } else if (activeTab === 'slides') {
      list = heroSlides;
      collectionKey = 'heroSlides';
    }

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      list = list.filter(item => 
        (item.title && item.title.toLowerCase().includes(q)) ||
        (item.destination && item.destination.toLowerCase().includes(q)) ||
        (item.country && item.country.toLowerCase().includes(q))
      );
    }

    return { list, collectionKey };
  };

  return (
    <div className="kanko-admin-overlay" role="dialog" aria-modal="true">
      
      {/* ============================================================== */}
      {/* 1. PANTALLA DE ACCESO RESTRINGIDO (LOCK SCREEN)                */}
      {/* ============================================================== */}
      {!isAuthenticated ? (
        <div className="kanko-auth-vault">
          <div className="auth-card">
            
            <div className="auth-header">
              <div className="auth-logo-badge">
                <span className="auth-kanji">旅</span>
              </div>
              <h2 className="auth-title">Panel de Desarrollador Kanko</h2>
              <p className="auth-desc">
                Acceso restringido. Ingrese la clave maestra para gestionar contenidos, imágenes y configuraciones.
              </p>
            </div>

            <form onSubmit={handleLogin} className="auth-form">
              <div className="auth-input-wrapper">
                <Key size={18} className="auth-input-icon" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  className="auth-password-field"
                  placeholder="Clave maestra de acceso..."
                  value={passwordInput}
                  onChange={(e) => setPasswordInput(e.target.value)}
                  disabled={lockoutTimer > 0}
                  autoFocus
                />
                <button
                  type="button"
                  className="auth-toggle-pwd"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label="Ver u ocultar contraseña"
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>

              {authError && <div className="auth-error-msg">{authError}</div>}
              {lockoutTimer > 0 && (
                <div className="auth-timer-warning">
                  Reintento habilitado en: <strong>{lockoutTimer}s</strong>
                </div>
              )}

              <div className="auth-actions">
                <button
                  type="submit"
                  className="auth-submit-btn"
                  disabled={lockoutTimer > 0 || !passwordInput}
                >
                  <Unlock size={16} />
                  <span>Desbloquear Dashboard</span>
                </button>

                <button
                  type="button"
                  className="auth-cancel-btn"
                  onClick={onClose}
                >
                  Volver al Sitio Público
                </button>
              </div>

            </form>

            <div className="auth-footer-note">
              🔒 Seguridad AES-256 • Cierre de sesión automático tras 30 minutos
            </div>

          </div>
        </div>
      ) : (
        
        /* ============================================================== */
        /* 2. DASHBOARD ADMINISTRATIVO COMPLETO                           */
        /* ============================================================== */
        <div className="kanko-admin-shell">
          
          {/* BARRA SUPERIOR DEL PANEL */}
          <header className="admin-topbar">
            <div className="topbar-left">
              <div className="admin-brand">
                <span className="admin-kanji">旅</span>
                <div>
                  <h1 className="admin-main-title">Kanko Travel CMS</h1>
                  <span className="admin-status-pill">
                    <span className="status-dot"></span> Modo Edición en Vivo
                  </span>
                </div>
              </div>
            </div>

            {/* Acciones Rápidas */}
            <div className="topbar-actions">
              <button
                type="button"
                className="btn-admin-action"
                onClick={onClose}
                title="Ver el sitio web con los cambios en vivo"
              >
                <Eye size={16} />
                <span>Ver Sitio Web</span>
              </button>

              <button
                type="button"
                className="btn-admin-action"
                onClick={handleExportBackup}
                title="Descargar copia de seguridad en JSON"
              >
                <Download size={16} />
                <span>Exportar Respaldo</span>
              </button>

              <button
                type="button"
                className="btn-admin-action"
                onClick={() => backupInputRef.current?.click()}
                title="Restaurar copia de seguridad"
              >
                <Upload size={16} />
                <span>Importar Respaldo</span>
              </button>
              <input
                type="file"
                ref={backupInputRef}
                style={{ display: 'none' }}
                accept=".json"
                onChange={handleImportBackup}
              />

              <button
                type="button"
                className="btn-admin-action btn-admin-reset"
                onClick={() => setResetConfirmOpen(true)}
                title="Restablecer valores originales de fábrica"
              >
                <RotateCcw size={16} />
                <span>Restablecer</span>
              </button>

              <button
                type="button"
                className="btn-admin-action btn-admin-logout"
                onClick={handleLogout}
                title="Cerrar sesión segura"
              >
                <LogOut size={16} />
                <span>Salir</span>
              </button>
            </div>
          </header>

          {/* MENÚ DE PESTAÑAS PRINCIPALES */}
          <nav className="admin-nav-tabs">
            <button
              type="button"
              className={`admin-tab-btn ${activeTab === 'internacionales' ? 'active' : ''}`}
              onClick={() => setActiveTab('internacionales')}
            >
              <Globe size={16} />
              <span>Paquetes Internacionales</span>
              <span className="tab-count">{travelPackages.length}</span>
            </button>

            <button
              type="button"
              className={`admin-tab-btn ${activeTab === 'nacionales' ? 'active' : ''}`}
              onClick={() => setActiveTab('nacionales')}
            >
              <MapPin size={16} />
              <span>Paquetes Nacionales</span>
              <span className="tab-count">{nationalPackages.length}</span>
            </button>

            <button
              type="button"
              className={`admin-tab-btn ${activeTab === 'cruceros' ? 'active' : ''}`}
              onClick={() => setActiveTab('cruceros')}
            >
              <Ship size={16} />
              <span>Cruceros</span>
              <span className="tab-count">{cruisesList.length}</span>
            </button>

            <button
              type="button"
              className={`admin-tab-btn ${activeTab === 'fulldays' ? 'active' : ''}`}
              onClick={() => setActiveTab('fulldays')}
            >
              <Sun size={16} />
              <span>Full Days</span>
              <span className="tab-count">{fullDaysList.length}</span>
            </button>

            <button
              type="button"
              className={`admin-tab-btn ${activeTab === 'slides' ? 'active' : ''}`}
              onClick={() => setActiveTab('slides')}
            >
              <Sparkles size={16} />
              <span>Promociones</span>
              <span className="tab-count">{heroSlides.length}</span>
            </button>

            <button
              type="button"
              className={`admin-tab-btn ${activeTab === 'agencia' ? 'active' : ''}`}
              onClick={() => setActiveTab('agencia')}
            >
              <Settings size={16} />
              <span>Datos Agencia & WhatsApp</span>
            </button>
          </nav>

          {/* CUERPO DEL DASHBOARD */}
          <main className="admin-content-area">
            {storageWarning && (
              <div className="admin-storage-warning">
                <AlertTriangle size={18} />
                <span>{storageWarning}</span>
              </div>
            )}
            {(syncStatus === 'local-only' || syncStatus === 'error') && syncError && (
              <div className="admin-storage-warning">
                <AlertTriangle size={18} />
                <span><strong>Modo local:</strong> {syncError}</span>
              </div>
            )}
            
            {/* VISTA 1: CONFIGURACIÓN DE LA AGENCIA */}
            {activeTab === 'agencia' ? (
              <div className="admin-agency-section">
                <div className="section-intro">
                  <h2 className="section-heading">Información Oficial de Kanko Travel</h2>
                  <p className="section-subheading">
                    Modifica los números de WhatsApp, teléfonos visibles, correos y redes sociales. Todos los botones de contacto en la web se actualizarán automáticamente.
                  </p>
                </div>

                <form onSubmit={handleSaveAgency} className="agency-editor-form">
                  <div className="form-grid-two">
                    
                    <div className="form-field">
                      <label>Nombre de la Agencia</label>
                      <input
                        type="text"
                        value={agencyForm.name || ''}
                        onChange={(e) => setAgencyForm({ ...agencyForm, name: e.target.value })}
                        required
                      />
                    </div>

                    <div className="form-field">
                      <label>Eslogan / Subtítulo</label>
                      <input
                        type="text"
                        value={agencyForm.tagline || ''}
                        onChange={(e) => setAgencyForm({ ...agencyForm, tagline: e.target.value })}
                      />
                    </div>

                    <div className="form-field highlight-field">
                      <label>Número WhatsApp para Reservas (Solo dígitos internacionales)</label>
                      <div className="input-with-icon">
                        <MessageCircle size={16} />
                        <input
                          type="text"
                          value={agencyForm.whatsappNumber || ''}
                          onChange={(e) => setAgencyForm({ ...agencyForm, whatsappNumber: e.target.value.replace(/\D/g, '') })}
                          placeholder="584120000000"
                          required
                        />
                      </div>
                      <span className="field-hint">Ej: 584120000000 (sin símbolos '+' ni guiones)</span>
                    </div>

                    <div className="form-field">
                      <label>Teléfono Visible al Público</label>
                      <div className="input-with-icon">
                        <Phone size={16} />
                        <input
                          type="text"
                          value={agencyForm.displayPhone || ''}
                          onChange={(e) => setAgencyForm({ ...agencyForm, displayPhone: e.target.value })}
                          placeholder="+58 (412) 000-0000"
                        />
                      </div>
                    </div>

                    <div className="form-field">
                      <label>Correo Electrónico de Contacto</label>
                      <div className="input-with-icon">
                        <Mail size={16} />
                        <input
                          type="email"
                          value={agencyForm.email || ''}
                          onChange={(e) => setAgencyForm({ ...agencyForm, email: e.target.value })}
                        />
                      </div>
                    </div>

                    <div className="form-field">
                      <label>Ubicación / Sede</label>
                      <div className="input-with-icon">
                        <MapPin size={16} />
                        <input
                          type="text"
                          value={agencyForm.location || ''}
                          onChange={(e) => setAgencyForm({ ...agencyForm, location: e.target.value })}
                        />
                      </div>
                    </div>

                    <div className="form-field">
                      <label>Usuario de Instagram</label>
                      <div className="input-with-icon">
                        <InstagramIcon size={16} />
                        <input
                          type="text"
                          value={agencyForm.instagram || ''}
                          onChange={(e) => setAgencyForm({ ...agencyForm, instagram: e.target.value })}
                          placeholder="@kankotravel"
                        />
                      </div>
                    </div>

                    <div className="form-field">
                      <label>Enlace URL de Instagram</label>
                      <input
                        type="url"
                        value={agencyForm.instagramUrl || ''}
                        onChange={(e) => setAgencyForm({ ...agencyForm, instagramUrl: e.target.value })}
                      />
                    </div>

                    <div className="form-field">
                      <label>Años de Experiencia (Insignia)</label>
                      <input
                        type="text"
                        value={agencyForm.yearsOfExperience || ''}
                        onChange={(e) => setAgencyForm({ ...agencyForm, yearsOfExperience: e.target.value })}
                      />
                    </div>

                    <div className="form-field">
                      <label>Contador de Viajeros Felices</label>
                      <input
                        type="text"
                        value={agencyForm.satisfiedTravelers || ''}
                        onChange={(e) => setAgencyForm({ ...agencyForm, satisfiedTravelers: e.target.value })}
                      />
                    </div>

                  </div>

                  <div className="agency-form-footer">
                    <button type="submit" className="btn-save-agency">
                      <Save size={18} />
                      <span>Guardar Información de Agencia</span>
                    </button>
                  </div>
                </form>
              </div>
            ) : (
              
              /* VISTA 2: LISTA DE PAQUETES, CRUCEROS, FULL DAYS O PROMOCIONES */
              <div className="admin-catalog-view">
                {activeTab === 'slides' && (
                  <div className="promo-tab-banner">
                    <Sparkles size={18} className="promo-banner-icon" />
                    <div>
                      <strong>Promociones del Mes (Carrusel Principal — #promociones)</strong>
                      <p>
                        Aquí puedes editar, crear o eliminar las promociones destacadas del banner superior de la web, incluyendo precios anteriores tachados, itinerarios y planes de financiamiento.
                      </p>
                    </div>
                  </div>
                )}

                {/* BARRA DE HERRAMIENTAS Y BÚSQUEDA */}
                <div className="catalog-toolbar">
                  <div className="search-box">
                    <Search size={18} className="search-icon" />
                    <input
                      type="text"
                      placeholder="Buscar por título, destino o país..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                    />
                    {searchQuery && (
                      <button type="button" className="clear-search" onClick={() => setSearchQuery('')}>
                        <X size={14} />
                      </button>
                    )}
                  </div>

                  <div className="toolbar-action-group">
                    <button
                      type="button"
                      className="btn-admin-secondary-action"
                      onClick={handleOpenAiExtract}
                      title="Extraer automáticamente desde texto de WhatsApp, PDF o flyer"
                    >
                      <Wand2 size={16} />
                      <span>Crear con IA (Texto / PDF)</span>
                    </button>

                    <button
                      type="button"
                      className="btn-admin-secondary-action"
                      onClick={handleOpenCodeImport}
                      title="Pegar el código JSON de un viaje específico"
                    >
                      <Code size={16} />
                      <span>Importar por Código</span>
                    </button>

                    <button
                      type="button"
                      className="btn-add-item"
                      onClick={() => handleCreateNew(getCurrentList().collectionKey)}
                    >
                      <Plus size={18} />
                      <span>Agregar Nuevo</span>
                    </button>
                  </div>
                </div>

                {/* GRILLA DE ELEMENTOS */}
                <div className="catalog-grid">
                  {getCurrentList().list.map((item) => (
                    <div key={item.id} className="catalog-card">
                      
                      {/* Portada */}
                      <div className="card-image-box">
                        <img src={item.image} alt={item.title} className="card-thumb-img" />
                        <span className="card-badge">{item.badge || 'VIAJE'}</span>
                        {item.flightIncluded && (
                          <span className="card-flight-pill">
                            <Plane size={11} /> Vuelo
                          </span>
                        )}
                      </div>

                      {/* Info Resumida */}
                      <div className="card-details">
                        <div className="card-meta">
                          <span>{item.country || 'Destino'}</span>
                          <span>•</span>
                          <span>{item.duration || item.days || 'Duración'}</span>
                        </div>
                        <h3 className="card-title">{item.title}</h3>
                        <p className="card-dest">{item.destination || item.subtitle || item.location}</p>

                        <div className="card-price-row">
                          <span className="card-price-label">
                            {resolveTripFinancing(item).enabled ? (
                              <span className="card-financing-pill yes">
                                <CreditCard size={12} /> {resolveTripFinancing(item).plan.pillLabel}
                              </span>
                            ) : (
                              <span className="card-financing-pill no">Sin financiamiento</span>
                            )}
                          </span>
                          <span className="card-price-val">
                            {item.originalPrice && (
                              <s className="card-price-strike">{formatUsdPrice(item.originalPrice, '')}</s>
                            )}{' '}
                            {formatUsdPrice(item.price)} <small>USD</small>
                          </span>
                        </div>
                      </div>

                      {/* Botones de Acción */}
                      <div className="card-actions">
                        <button
                          type="button"
                          className="btn-card-edit"
                          onClick={() => handleEditItem(item, getCurrentList().collectionKey)}
                          title="Editar información e imágenes"
                        >
                          <Edit3 size={15} />
                          <span>Editar</span>
                        </button>

                        <button
                          type="button"
                          className="btn-card-delete"
                          onClick={() => setDeleteConfirmId(item.id)}
                          title="Eliminar este elemento"
                        >
                          <Trash2 size={15} />
                        </button>
                      </div>

                      {/* Diálogo de Confirmación de Borrado */}
                      {deleteConfirmId === item.id && (
                        <div className="card-delete-prompt">
                          <p>¿Eliminar este viaje definitivamente?</p>
                          <div className="prompt-buttons">
                            <button
                              type="button"
                              className="btn-prompt-confirm"
                              onClick={() => handleDeleteItem(getCurrentList().collectionKey, item.id)}
                            >
                              Sí, borrar
                            </button>
                            <button
                              type="button"
                              className="btn-prompt-cancel"
                              onClick={() => setDeleteConfirmId(null)}
                            >
                              Cancelar
                            </button>
                          </div>
                        </div>
                      )}

                    </div>
                  ))}
                </div>

                {getCurrentList().list.length === 0 && (
                  <div className="catalog-empty">
                    <p>No se encontraron resultados para "{searchQuery}"</p>
                  </div>
                )}

              </div>
            )}

          </main>

        </div>
      )}

      {/* ============================================================== */}
      {/* 3. MODAL DE EDICIÓN / CREACIÓN COMPLETA (DRAWER / DIALOG)     */}
      {/* ============================================================== */}
      {editingItem && (
        <div className="kanko-edit-modal-overlay">
          <div className="edit-modal-dialog">
            
            {/* Header del Modal */}
            <div className="edit-modal-header">
              <div>
                <span className="edit-modal-pretitle">
                  {isNewItem ? 'Crear Nuevo' : 'Editar Elemento'}
                </span>
                <h2 className="edit-modal-title">{editingItem.title}</h2>
              </div>
              <button
                type="button"
                className="edit-modal-close"
                onClick={() => setEditingItem(null)}
              >
                <X size={20} />
              </button>
            </div>

            {/* Formulario con Secciones */}
            <div className="edit-modal-body">
              
              {/* SECCIÓN 1: GESTIÓN DE IMÁGENES */}
              <div className="edit-section-card">
                <div className="section-card-title">
                  <ImageIcon size={18} />
                  <span>Gestión de Imágenes (Portada & Galería)</span>
                </div>

                <div className="image-manager-grid">
                  
                  {/* Vista Previa de Imagen Principal */}
                  <div className="main-image-preview-col">
                    <label className="field-label-strong">Imagen Principal de Portada</label>
                    <div className="preview-container">
                      {editingItem.image ? (
                        <>
                          <img src={editingItem.image} alt="Portada" className="preview-img-active" />
                          <button
                            type="button"
                            className="btn-remove-main-img"
                            onClick={() => setEditingItem({ ...editingItem, image: '' })}
                            title="Eliminar imagen actual"
                          >
                            <Trash2 size={16} /> Quitar Portada
                          </button>
                        </>
                      ) : (
                        <div className="preview-empty">
                          <ImageIcon size={36} />
                          <span>Sin imagen seleccionada</span>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Controles de carga de imagen */}
                  <div className="image-controls-col">
                    <div className="form-field">
                      <label>Subir desde tu dispositivo (PC / Teléfono)</label>
                      <button
                        type="button"
                        className="btn-upload-file"
                        onClick={() => fileInputRef.current?.click()}
                      >
                        <UploadCloud size={18} />
                        <span>Seleccionar Foto Local...</span>
                      </button>
                      <input
                        type="file"
                        ref={fileInputRef}
                        style={{ display: 'none' }}
                        accept="image/*"
                        onChange={handleLocalImageUpload}
                      />
                      <span className="field-hint">Acepta JPG, PNG, WEBP. Se almacena directamente.</span>
                    </div>

                    <div className="form-field">
                      <label>O pegar URL de imagen web</label>
                      <input
                        type="url"
                        placeholder="https://images.unsplash.com/..."
                        value={editingItem.image || ''}
                        onChange={(e) => setEditingItem({ ...editingItem, image: e.target.value })}
                      />
                    </div>

                    {/* Galería Adicional de Fotos */}
                    <div className="gallery-manager">
                      <label className="field-label-strong">Galería de Fotos Secundarias</label>
                      
                      <div className="gallery-thumbnails-row">
                        {(editingItem.gallery || []).map((photoUrl, idx) => (
                          <div key={idx} className="gallery-thumb-item">
                            <img src={photoUrl} alt={`Foto ${idx + 1}`} />
                            <button
                              type="button"
                              className="btn-del-thumb"
                              onClick={() => handleRemoveGalleryImage(idx)}
                              title="Eliminar foto"
                            >
                              <X size={12} />
                            </button>
                          </div>
                        ))}

                        <label className="gallery-add-button">
                          <Plus size={20} />
                          <span>Agregar</span>
                          <input
                            type="file"
                            accept="image/*"
                            style={{ display: 'none' }}
                            onChange={handleAddGalleryImage}
                          />
                        </label>
                      </div>
                    </div>

                  </div>

                </div>
              </div>

              {/* SECCIÓN 2: DATOS BÁSICOS & PRECIOS */}
              <div className="edit-section-card">
                <div className="section-card-title">
                  <DollarSign size={18} />
                  <span>Información Principal & Precios</span>
                </div>

                <div className="form-grid-three">
                  <div className="form-field">
                    <label>Título del Viaje</label>
                    <input
                      type="text"
                      value={editingItem.title || ''}
                      onChange={(e) => setEditingItem({ ...editingItem, title: e.target.value })}
                      required
                    />
                  </div>

                  <div className="form-field">
                    <label>País / Región</label>
                    <input
                      type="text"
                      value={editingItem.country || ''}
                      onChange={(e) => setEditingItem({ ...editingItem, country: e.target.value })}
                    />
                  </div>

                  <div className="form-field">
                    <label>Destino Detallado</label>
                    <input
                      type="text"
                      value={editingItem.destination || editingItem.location || ''}
                      onChange={(e) => setEditingItem({ ...editingItem, destination: e.target.value, location: e.target.value })}
                    />
                  </div>

                  <div className="form-field">
                    <label>Duración</label>
                    <input
                      type="text"
                      value={editingItem.duration || editingItem.days || ''}
                      onChange={(e) => setEditingItem({ ...editingItem, duration: e.target.value, days: e.target.value })}
                      placeholder="10 Días / 9 Noches"
                    />
                  </div>

                  <div className="form-field">
                    <label>Precio en USD (Ej: 2,350)</label>
                    <input
                      type="text"
                      value={editingItem.price || ''}
                      onChange={(e) => setEditingItem({ ...editingItem, price: e.target.value })}
                      placeholder="1,890"
                    />
                  </div>

                  <div className="form-field">
                    <label>Precio Anterior Tachado (Opcional - Promo)</label>
                    <input
                      type="text"
                      value={editingItem.originalPrice || ''}
                      onChange={(e) => setEditingItem({ ...editingItem, originalPrice: e.target.value })}
                      placeholder="Ej: $2,790"
                    />
                  </div>

                  <div className="form-field">
                    <label>Etiqueta / Badge</label>
                    <input
                      type="text"
                      value={editingItem.badge || ''}
                      onChange={(e) => setEditingItem({ ...editingItem, badge: e.target.value })}
                      placeholder="DESTACADO VIP"
                    />
                  </div>

                  {editingCollection === 'cruisesList' && (
                    <>
                      <div className="form-field">
                        <label>Naviera</label>
                        <input
                          type="text"
                          value={editingItem.cruiseLine || ''}
                          onChange={(e) => setEditingItem({ ...editingItem, cruiseLine: e.target.value })}
                          placeholder="Royal Caribbean"
                        />
                      </div>

                      <div className="form-field">
                        <label>Nombre del Buque</label>
                        <input
                          type="text"
                          value={editingItem.ship || ''}
                          onChange={(e) => setEditingItem({ ...editingItem, ship: e.target.value })}
                          placeholder="Wonder of the Seas"
                        />
                      </div>
                    </>
                  )}

                  {editingCollection === 'fullDaysList' && (
                    <div className="form-field">
                      <label>Subtítulo de Tarifa</label>
                      <input
                        type="text"
                        value={editingItem.perPerson || ''}
                        onChange={(e) => setEditingItem({ ...editingItem, perPerson: e.target.value })}
                        placeholder="por persona"
                      />
                    </div>
                  )}

                  <div className="form-field switch-field">
                    <label>¿Incluye Vuelo Aéreo?</label>
                    <div className="toggle-switch-row">
                      <input
                        type="checkbox"
                        id="flightCheck"
                        checked={Boolean(editingItem.flightIncluded)}
                        onChange={(e) => setEditingItem({ ...editingItem, flightIncluded: e.target.checked })}
                      />
                      <label htmlFor="flightCheck" className="toggle-label">
                        {editingItem.flightIncluded ? 'Sí, vuelo incluido' : 'No incluye vuelo'}
                      </label>
                    </div>
                  </div>

                </div>

                <div className="form-field full-width">
                  <label>Descripción General de la Experiencia</label>
                  <textarea
                    rows={4}
                    value={editingItem.description || editingItem.subtitle || ''}
                    onChange={(e) => setEditingItem({ ...editingItem, description: e.target.value, subtitle: e.target.value })}
                    placeholder="Escribe un resumen atractivo del viaje..."
                  />
                </div>

                <div className="form-field full-width">
                  <label>Mensaje Automático para WhatsApp</label>
                  <input
                    type="text"
                    value={editingItem.waMessage || ''}
                    onChange={(e) => setEditingItem({ ...editingItem, waMessage: e.target.value })}
                    placeholder="¡Hola Kanko Travel! Quisiera cotizar este viaje..."
                  />
                </div>

              </div>

              {/* SECCIÓN 3: PUNTOS DESTACADOS, INCLUSIONES Y REQUISITOS */}
              <div className="edit-section-card">
                <div className="section-card-title">
                  <Check size={18} />
                  <span>Puntos Destacados, Inclusiones & Requisitos</span>
                </div>

                {editingCollection !== 'fullDaysList' && editingCollection !== 'heroSlides' && (
                  <div className="dynamic-list-box" style={{ marginBottom: '1.25rem' }}>
                    <div className="list-box-header">
                      <label>Puntos Clave Visibles en la Tarjeta</label>
                      <button
                        type="button"
                        className="btn-add-list-item"
                        onClick={() => {
                          const current = editingItem.highlights || [];
                          setEditingItem({
                            ...editingItem,
                            highlights: [...current, 'Nuevo punto destacado']
                          });
                        }}
                      >
                        <Plus size={14} /> Agregar
                      </button>
                    </div>

                    <div className="list-items-stack">
                      {(editingItem.highlights || []).map((hl, i) => (
                        <div key={i} className="list-item-row">
                          <input
                            type="text"
                            value={hl}
                            onChange={(e) => {
                              const updated = [...(editingItem.highlights || [])];
                              updated[i] = e.target.value;
                              setEditingItem({ ...editingItem, highlights: updated });
                            }}
                          />
                          <button
                            type="button"
                            className="btn-del-list-item"
                            onClick={() => {
                              const updated = (editingItem.highlights || []).filter((_, idx) => idx !== i);
                              setEditingItem({ ...editingItem, highlights: updated });
                            }}
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <div className="form-grid-two">
                  
                  {/* QUÉ INCLUYE */}
                  <div className="dynamic-list-box">
                    <div className="list-box-header">
                      <label>Qué Incluye (Modal de Detalles)</label>
                      <button
                        type="button"
                        className="btn-add-list-item"
                        onClick={() => {
                          const current = editingItem.included || editingItem.includes || [];
                          setEditingItem({
                            ...editingItem,
                            included: [...current, 'Nuevo beneficio incluido'],
                            includes: [...current, 'Nuevo beneficio incluido']
                          });
                        }}
                      >
                        <Plus size={14} /> Agregar
                      </button>
                    </div>

                    <div className="list-items-stack">
                      {(editingItem.included || editingItem.includes || []).map((inc, i) => (
                        <div key={i} className="list-item-row">
                          <input
                            type="text"
                            value={inc}
                            onChange={(e) => {
                              const updated = [...(editingItem.included || editingItem.includes || [])];
                              updated[i] = e.target.value;
                              setEditingItem({ ...editingItem, included: updated, includes: updated });
                            }}
                          />
                          <button
                            type="button"
                            className="btn-del-list-item"
                            onClick={() => {
                              const updated = (editingItem.included || editingItem.includes || []).filter((_, idx) => idx !== i);
                              setEditingItem({ ...editingItem, included: updated, includes: updated });
                            }}
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* QUÉ NO INCLUYE */}
                  <div className="dynamic-list-box">
                    <div className="list-box-header">
                      <label>Qué No Incluye</label>
                      <button
                        type="button"
                        className="btn-add-list-item"
                        onClick={() => {
                          const current = editingItem.notIncluded || [];
                          setEditingItem({ ...editingItem, notIncluded: [...current, 'Gastos no especificados'] });
                        }}
                      >
                        <Plus size={14} /> Agregar
                      </button>
                    </div>

                    <div className="list-items-stack">
                      {(editingItem.notIncluded || []).map((notInc, i) => (
                        <div key={i} className="list-item-row">
                          <input
                            type="text"
                            value={notInc}
                            onChange={(e) => {
                              const updated = [...(editingItem.notIncluded || [])];
                              updated[i] = e.target.value;
                              setEditingItem({ ...editingItem, notIncluded: updated });
                            }}
                          />
                          <button
                            type="button"
                            className="btn-del-list-item"
                            onClick={() => {
                              const updated = (editingItem.notIncluded || []).filter((_, idx) => idx !== i);
                              setEditingItem({ ...editingItem, notIncluded: updated });
                            }}
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>

                </div>

                {/* REQUISITOS DEL VIAJE */}
                <div className="dynamic-list-box" style={{ marginTop: '1.25rem' }}>
                  <div className="list-box-header">
                    <label>Requisitos & Documentación</label>
                    <button
                      type="button"
                      className="btn-add-list-item"
                      onClick={() => {
                        const current = editingItem.requirements || [];
                        setEditingItem({
                          ...editingItem,
                          requirements: [...current, 'Pasaporte vigente con al menos 6 meses.']
                        });
                      }}
                    >
                      <Plus size={14} /> Agregar
                    </button>
                  </div>

                  <div className="list-items-stack">
                    {(editingItem.requirements || []).map((req, i) => (
                      <div key={i} className="list-item-row">
                        <input
                          type="text"
                          value={req}
                          onChange={(e) => {
                            const updated = [...(editingItem.requirements || [])];
                            updated[i] = e.target.value;
                            setEditingItem({ ...editingItem, requirements: updated });
                          }}
                        />
                        <button
                          type="button"
                          className="btn-del-list-item"
                          onClick={() => {
                            const updated = (editingItem.requirements || []).filter((_, idx) => idx !== i);
                            setEditingItem({ ...editingItem, requirements: updated });
                          }}
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* SECCIÓN 3.5: PLAN DE FINANCIAMIENTO PERSONALIZABLE POR VIAJE */}
              <div className="edit-section-card">
                <div className="section-card-title">
                  <CreditCard size={18} />
                  <span>Plan de Financiamiento & Cuotas</span>
                </div>

                <div className="financing-toggle-box">
                  <div className="toggle-switch-row">
                    <input
                      type="checkbox"
                      id="financingCheck"
                      checked={Boolean(editingItem.hasFinancing)}
                      onChange={(e) => {
                        const checked = e.target.checked;
                        setEditingItem({
                          ...editingItem,
                          hasFinancing: checked,
                          financingPlan:
                            editingItem.financingPlan ||
                            JSON.parse(JSON.stringify(DEFAULT_FINANCING_PLAN))
                        });
                      }}
                    />
                    <label htmlFor="financingCheck" className="toggle-label">
                      {editingItem.hasFinancing
                        ? 'Sí, este viaje incluye Plan de Financiamiento en «Más información»'
                        : 'No lleva Plan de Financiamiento (Solo pago de contado)'}
                    </label>
                  </div>
                </div>

                {editingItem.hasFinancing ? (
                  <div className="financing-editor-body">
                    <div className="financing-presets-row">
                      <span className="presets-label">Plantillas rápidas:</span>
                      {FINANCING_PRESETS.map((preset) => (
                        <button
                          key={preset.id}
                          type="button"
                          className="btn-preset-chip"
                          onClick={() =>
                            setEditingItem({
                              ...editingItem,
                              financingPlan: JSON.parse(JSON.stringify(preset.plan))
                            })
                          }
                        >
                          {preset.label}
                        </button>
                      ))}
                    </div>

                    <div className="form-grid-two" style={{ marginTop: '1rem' }}>
                      <div className="form-field">
                        <label>Etiqueta corta en el precio</label>
                        <input
                          type="text"
                          value={editingItem.financingPlan?.pillLabel || ''}
                          onChange={(e) =>
                            setEditingItem({
                              ...editingItem,
                              financingPlan: {
                                ...(editingItem.financingPlan || DEFAULT_FINANCING_PLAN),
                                pillLabel: e.target.value
                              }
                            })
                          }
                          placeholder="Plan 30% en Cuotas"
                        />
                      </div>

                      <div className="form-field">
                        <label>Cintillo / Badge superior del plan</label>
                        <input
                          type="text"
                          value={editingItem.financingPlan?.badge || ''}
                          onChange={(e) =>
                            setEditingItem({
                              ...editingItem,
                              financingPlan: {
                                ...(editingItem.financingPlan || DEFAULT_FINANCING_PLAN),
                                badge: e.target.value
                              }
                            })
                          }
                          placeholder="FACILIDAD EXCLUSIVA KANKO TRAVEL"
                        />
                      </div>
                    </div>

                    <div className="form-field full-width" style={{ marginTop: '1rem' }}>
                      <label>Título del Plan de Financiamiento</label>
                      <input
                        type="text"
                        value={editingItem.financingPlan?.title || ''}
                        onChange={(e) =>
                          setEditingItem({
                            ...editingItem,
                            financingPlan: {
                              ...(editingItem.financingPlan || DEFAULT_FINANCING_PLAN),
                              title: e.target.value
                            }
                          })
                        }
                        placeholder="Reserva con el 30% Inicial"
                      />
                    </div>

                    <div className="form-field full-width" style={{ marginTop: '1rem' }}>
                      <label>Descripción / Condiciones del Financiamiento</label>
                      <textarea
                        rows={3}
                        value={editingItem.financingPlan?.description || ''}
                        onChange={(e) =>
                          setEditingItem({
                            ...editingItem,
                            financingPlan: {
                              ...(editingItem.financingPlan || DEFAULT_FINANCING_PLAN),
                              description: e.target.value
                            }
                          })
                        }
                        placeholder="Explica el porcentaje inicial, número de cuotas y fecha límite..."
                      />
                    </div>

                    <div className="dynamic-list-box" style={{ marginTop: '1rem' }}>
                      <div className="list-box-header">
                        <label>Pasos del Plan de Financiamiento</label>
                        <button
                          type="button"
                          className="btn-add-list-item"
                          onClick={() => {
                            const currentPlan = editingItem.financingPlan || DEFAULT_FINANCING_PLAN;
                            const currentSteps = currentPlan.steps || [];
                            setEditingItem({
                              ...editingItem,
                              financingPlan: {
                                ...currentPlan,
                                steps: [
                                  ...currentSteps,
                                  {
                                    title: `Paso ${currentSteps.length + 1}`,
                                    desc: 'Detalle de este abono o etapa.'
                                  }
                                ]
                              }
                            });
                          }}
                        >
                          <Plus size={14} /> Agregar Paso
                        </button>
                      </div>

                      <div className="itinerary-editor-stack">
                        {(editingItem.financingPlan?.steps || []).map((step, sIdx) => (
                          <div key={sIdx} className="itinerary-day-box">
                            <div className="itinerary-day-header">
                              <span className="financing-step-num">{sIdx + 1}</span>
                              <input
                                type="text"
                                className="day-title-input"
                                value={step.title || ''}
                                onChange={(e) => {
                                  const currentPlan = editingItem.financingPlan || DEFAULT_FINANCING_PLAN;
                                  const updated = [...(currentPlan.steps || [])];
                                  updated[sIdx] = { ...updated[sIdx], title: e.target.value };
                                  setEditingItem({
                                    ...editingItem,
                                    financingPlan: { ...currentPlan, steps: updated }
                                  });
                                }}
                                placeholder="Título del paso (Ej: 30% Inicial)"
                              />
                              <button
                                type="button"
                                className="btn-del-day"
                                onClick={() => {
                                  const currentPlan = editingItem.financingPlan || DEFAULT_FINANCING_PLAN;
                                  const updated = (currentPlan.steps || []).filter((_, i) => i !== sIdx);
                                  setEditingItem({
                                    ...editingItem,
                                    financingPlan: { ...currentPlan, steps: updated }
                                  });
                                }}
                              >
                                <Trash2 size={15} />
                              </button>
                            </div>
                            <input
                              type="text"
                              className="day-title-input"
                              value={step.desc || ''}
                              onChange={(e) => {
                                const currentPlan = editingItem.financingPlan || DEFAULT_FINANCING_PLAN;
                                const updated = [...(currentPlan.steps || [])];
                                updated[sIdx] = { ...updated[sIdx], desc: e.target.value };
                                setEditingItem({
                                  ...editingItem,
                                  financingPlan: { ...currentPlan, steps: updated }
                                });
                              }}
                              placeholder="Descripción corta del paso..."
                            />
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="financing-disabled-note">
                    Este viaje no mostrará la etiqueta ni la pestaña de «Plan en Cuotas» al abrir «Más información».
                  </div>
                )}
              </div>

              {/* SECCIÓN 4: ITINERARIO DÍA POR DÍA */}
              {editingItem.itinerary && Array.isArray(editingItem.itinerary) && (
                <div className="edit-section-card">
                  <div className="section-card-title">
                    <Calendar size={18} />
                    <span>Itinerario Día por Día</span>
                    <button
                      type="button"
                      className="btn-add-day"
                      onClick={() => {
                        const newDay = {
                          day: `Día ${(editingItem.itinerary.length + 1)}`,
                          title: 'Nueva Etapa',
                          desc: 'Descripción de actividades del día...'
                        };
                        setEditingItem({
                          ...editingItem,
                          itinerary: [...editingItem.itinerary, newDay]
                        });
                      }}
                    >
                      <Plus size={14} /> Agregar Día
                    </button>
                  </div>

                  <div className="itinerary-editor-stack">
                    {editingItem.itinerary.map((step, idx) => (
                      <div key={idx} className="itinerary-day-box">
                        <div className="itinerary-day-header">
                          <input
                            type="text"
                            className="day-tag-input"
                            value={step.day || step.time || ''}
                            onChange={(e) => {
                              const updated = [...editingItem.itinerary];
                              updated[idx] = { ...updated[idx], day: e.target.value, time: e.target.value };
                              setEditingItem({ ...editingItem, itinerary: updated });
                            }}
                            placeholder="Día 1 / 09:00 AM"
                          />
                          <input
                            type="text"
                            className="day-title-input"
                            value={step.title || ''}
                            onChange={(e) => {
                              const updated = [...editingItem.itinerary];
                              updated[idx] = { ...updated[idx], title: e.target.value };
                              setEditingItem({ ...editingItem, itinerary: updated });
                            }}
                            placeholder="Título de la etapa"
                          />
                          <button
                            type="button"
                            className="btn-del-day"
                            onClick={() => {
                              const updated = editingItem.itinerary.filter((_, i) => i !== idx);
                              setEditingItem({ ...editingItem, itinerary: updated });
                            }}
                          >
                            <Trash2 size={15} />
                          </button>
                        </div>
                        <textarea
                          rows={2}
                          className="day-desc-textarea"
                          value={step.desc || ''}
                          onChange={(e) => {
                            const updated = [...editingItem.itinerary];
                            updated[idx] = { ...updated[idx], desc: e.target.value };
                            setEditingItem({ ...editingItem, itinerary: updated });
                          }}
                          placeholder="Descripción detallada de este día..."
                        />
                      </div>
                    ))}
                  </div>

                </div>
              )}

            </div>

            {/* Footer con Guardar */}
            <div className="edit-modal-footer">
              <button
                type="button"
                className="btn-modal-cancel"
                onClick={() => setEditingItem(null)}
              >
                Cancelar
              </button>

              <button
                type="button"
                className="btn-modal-save"
                onClick={handleSaveItem}
              >
                <Save size={18} />
                <span>Guardar Cambios</span>
              </button>
            </div>

          </div>
        </div>
      )}

      {/* ============================================================== */}
      {/* 4. MODAL DE CONFIRMACIÓN DE RESTABLECIMIENTO DE DATOS           */}
      {/* ============================================================== */}
      {resetConfirmOpen && (
        <div className="kanko-confirm-overlay">
          <div className="confirm-card">
            <AlertTriangle size={36} className="confirm-icon-warning" />
            <h3>¿Restablecer todo a valores originales?</h3>
            <p>
              Esta acción borrará todas las modificaciones locales que hayas realizado en paquetes, imágenes y textos, restaurando los datos originales del sistema.
            </p>
            <div className="confirm-actions">
              <button
                type="button"
                className="btn-confirm-danger"
                onClick={handleConfirmReset}
              >
                Sí, restablecer de fábrica
              </button>
              <button
                type="button"
                className="btn-confirm-cancel"
                onClick={() => setResetConfirmOpen(false)}
              >
                Cancelar
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ============================================================== */}
      {/* 4.2. MODAL: IMPORTAR VIAJE POR CÓDIGO (JSON)                   */}
      {/* ============================================================== */}
      {codeImportOpen && (
        <div className="kanko-edit-modal-overlay">
          <div className="edit-modal-dialog" style={{ maxWidth: '680px' }}>
            <div className="edit-modal-header">
              <div>
                <span className="edit-modal-pretitle">Carga Rápida de Viaje</span>
                <h2 className="edit-modal-title">Importar Viaje por Código (JSON)</h2>
              </div>
              <button
                type="button"
                className="edit-modal-close"
                onClick={() => setCodeImportOpen(false)}
              >
                <X size={20} />
              </button>
            </div>

            <div className="edit-modal-body">
              <div className="quick-import-helper-bar">
                <span>¿Aún no tienes el código JSON? Copia este prompt para ChatGPT o Gemini web:</span>
                <button
                  type="button"
                  className="btn-preset-chip"
                  onClick={handleCopyPromptForExternalAI}
                >
                  <Copy size={13} /> Copiar Prompt Kanko
                </button>
              </div>

              <div className="form-field">
                <label>Sección donde se agregará el viaje</label>
                <select
                  className="admin-select-input"
                  value={codeImportCollection}
                  onChange={(e) => setCodeImportCollection(e.target.value)}
                >
                  <option value="travelPackages">Paquetes Internacionales</option>
                  <option value="nationalPackages">Paquetes Nacionales</option>
                  <option value="cruisesList">Cruceros</option>
                  <option value="fullDaysList">Full Days</option>
                  <option value="heroSlides">Promociones (Slider)</option>
                </select>
              </div>

              <div className="form-field">
                <label>Pega aquí el código JSON del viaje</label>
                <textarea
                  rows={10}
                  value={codeImportText}
                  onChange={(e) => {
                    setCodeImportText(e.target.value);
                    setCodeImportError('');
                  }}
                  placeholder='{ "title": "Punta Cana All Inclusive", "price": "890", ... }'
                  style={{ fontFamily: 'monospace', fontSize: '0.82rem' }}
                />
              </div>

              {codeImportError && <div className="auth-error-msg">{codeImportError}</div>}
            </div>

            <div className="edit-modal-footer">
              <button
                type="button"
                className="btn-modal-cancel"
                onClick={() => setCodeImportOpen(false)}
              >
                Cancelar
              </button>
              <button
                type="button"
                className="btn-modal-save"
                onClick={handleConfirmCodeImport}
              >
                <Code size={17} />
                <span>Cargar y Editar Foto</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ============================================================== */}
      {/* 4.3. MODAL: EXTRACTOR AUTOMÁTICO CON IA (TEXTO / PDF / FLYER)  */}
      {/* ============================================================== */}
      {aiExtractOpen && (
        <div className="kanko-edit-modal-overlay">
          <div className="edit-modal-dialog" style={{ maxWidth: '680px' }}>
            <div className="edit-modal-header">
              <div>
                <span className="edit-modal-pretitle">Asistente Automático Kanko</span>
                <h2 className="edit-modal-title">Crear Viaje desde WhatsApp, PDF o Flyer</h2>
              </div>
              <button
                type="button"
                className="edit-modal-close"
                onClick={() => !aiExtracting && setAiExtractOpen(false)}
              >
                <X size={20} />
              </button>
            </div>

            <div className="edit-modal-body">
              <div className="form-field">
                <label>Sección destino</label>
                <select
                  className="admin-select-input"
                  value={aiExtractCollection}
                  onChange={(e) => setAiExtractCollection(e.target.value)}
                  disabled={aiExtracting}
                >
                  <option value="travelPackages">Paquetes Internacionales</option>
                  <option value="nationalPackages">Paquetes Nacionales</option>
                  <option value="cruisesList">Cruceros</option>
                  <option value="fullDaysList">Full Days</option>
                  <option value="heroSlides">Promociones (Slider)</option>
                </select>
              </div>

              <div className="form-field">
                <label>1. Pega el mensaje de WhatsApp o texto del documento (opcional si subes archivo)</label>
                <textarea
                  rows={6}
                  value={aiExtractText}
                  onChange={(e) => {
                    setAiExtractText(e.target.value);
                    setAiExtractError('');
                  }}
                  disabled={aiExtracting}
                  placeholder="Pega aquí toda la información desordenada que te enviaron por WhatsApp o Drive..."
                />
              </div>

              <div className="form-field">
                <label>2. O adjunta un PDF / imagen del flyer (máx. 3.8 MB)</label>
                <div className="ai-file-upload-row">
                  <label className="btn-upload-file" style={{ flex: 1, margin: 0 }}>
                    <FileText size={17} />
                    <span>{aiExtractFile ? aiExtractFile.name : 'Seleccionar PDF o Imagen...'}</span>
                    <input
                      type="file"
                      accept=".pdf,application/pdf,image/*"
                      style={{ display: 'none' }}
                      onChange={handleSelectAiFile}
                      disabled={aiExtracting}
                    />
                  </label>
                  {aiExtractFile && (
                    <button
                      type="button"
                      className="btn-modal-cancel"
                      onClick={() => setAiExtractFile(null)}
                      disabled={aiExtracting}
                    >
                      Quitar
                    </button>
                  )}
                </div>
              </div>

              {aiExtractError && <div className="auth-error-msg">{aiExtractError}</div>}
            </div>

            <div className="edit-modal-footer">
              <button
                type="button"
                className="btn-modal-cancel"
                onClick={() => setAiExtractOpen(false)}
                disabled={aiExtracting}
              >
                Cancelar
              </button>
              <button
                type="button"
                className="btn-modal-save"
                onClick={handleRunAiExtract}
                disabled={aiExtracting}
              >
                <Wand2 size={17} />
                <span>{aiExtracting ? 'Extrayendo con IA...' : 'Extraer y Rellenar Viaje'}</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ============================================================== */}
      {/* 5. TOAST NOTIFICACIÓN                                          */}
      {/* ============================================================== */}
      {toastMessage && (
        <div className="admin-toast-badge">
          <Check size={16} />
          <span>{toastMessage}</span>
        </div>
      )}

    </div>
  );
};

export default AdminDashboard;
