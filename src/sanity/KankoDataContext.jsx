import React, { createContext, useContext, useState, useEffect, useCallback, useRef } from 'react';
import { client, isSanityConfigured, urlFor } from './client';
import {
  TRAVEL_PACKAGES_QUERY,
  HERO_SLIDES_QUERY,
  FULL_DAYS_QUERY,
  AGENCY_INFO_QUERY,
} from './queries';
import {
  agencyInfo as fallbackAgencyInfo,
  heroSlides as fallbackHeroSlides,
  travelPackages as fallbackTravelPackages,
  internationalPackages as fallbackInternationalPackages,
  nationalPackages as fallbackNationalPackages,
  cruisesList as fallbackCruisesList,
  fullDaysList as fallbackFullDaysList,
  destinationCategories,
  kankoFeatures,
  paymentMethods,
  aboutKanko,
  travelInsuranceInfo,
} from '../data/kankoData';

const KankoDataContext = createContext(null);
const STORAGE_KEY = 'kanko_custom_cms_data_v1';
const SYNC_CHANNEL_NAME = 'kanko_cms_sync_v1';

export const DEFAULT_FINANCING_PLAN = {
  pillLabel: 'Plan 30% en Cuotas',
  badge: 'FACILIDAD EXCLUSIVA KANKO TRAVEL',
  title: 'Reserva con el 30% Inicial',
  description:
    'No necesitas pagar la totalidad de inmediato. Congela tu tarifa hoy mismo y difiere el saldo restante en cómodas cuotas sin intereses hasta 15 días antes de la fecha de tu vuelo.',
  steps: [
    {
      title: '30% Inicial',
      desc: 'Bloquea boletos, reserva hotel y congela precio promocional.',
    },
    {
      title: 'Abonos Flexibles',
      desc: 'Paga cuotas mensuales a tu propio ritmo según tu comodidad.',
    },
    {
      title: '¡A Viajar!',
      desc: 'Recibe vouchers, seguro de viaje y kit de bienvenida completo.',
    },
  ],
};

export const FINANCING_PRESETS = [
  {
    id: '30-inicial',
    label: '30% Inicial (Estándar)',
    plan: DEFAULT_FINANCING_PLAN,
  },
  {
    id: '50-inicial',
    label: '50% Inicial / 2 Cuotas',
    plan: {
      pillLabel: 'Plan 50% en 2 Cuotas',
      badge: 'FINANCIAMIENTO DIRECTO KANKO',
      title: 'Reserva con el 50% Inicial',
      description:
        'Asegura tu cupo aéreo y hotelero abonando el 50% inicial y cancela el 50% restante antes de la emisión definitiva de boletos.',
      steps: [
        {
          title: '50% Inicial',
          desc: 'Confirmación inmediata de reserva y bloqueo de tarifa.',
        },
        {
          title: '50% Saldo Final',
          desc: 'Liquidación total antes de la fecha límite acordada.',
        },
        {
          title: 'Emisión & Vouchers',
          desc: 'Entrega de boletos, vouchers hoteleros y asistencia.',
        },
      ],
    },
  },
  {
    id: 'cuotas-mensuales',
    label: '4 Cuotas Mensuales',
    plan: {
      pillLabel: 'Hasta 4 Cuotas sin Intereses',
      badge: 'PLAN PROGRAMADO KANKO',
      title: 'Paga tu Viaje en 4 Cuotas Mensuales',
      description:
        'Planifica con anticipación dividiendo el monto total de tu paquete en 4 abonos mensuales fijos y sin intereses.',
      steps: [
        {
          title: 'Cuota 1 (Reserva)',
          desc: 'Congela tu tarifa promocional y asegura disponibilidad.',
        },
        {
          title: 'Cuotas 2 y 3',
          desc: 'Abonos mensuales programados mediante Zelle, Binance o BCV.',
        },
        {
          title: 'Cuota 4 (Cierre)',
          desc: 'Último pago 15 días antes de tu salida y entrega de kit de viaje.',
        },
      ],
    },
  },
];

export const formatUsdPrice = (rawPrice, fallback = 'Consultar') => {
  if (rawPrice === undefined || rawPrice === null || String(rawPrice).trim() === '') {
    return fallback;
  }
  const str = String(rawPrice).trim();
  return str.startsWith('$') ? str : `$${str}`;
};

export const resolveTripFinancing = (trip) => {
  if (!trip) {
    return { enabled: false, plan: DEFAULT_FINANCING_PLAN };
  }
  const isFullDay = Boolean(trip.id && String(trip.id).startsWith('fd-'));
  const enabled =
    trip.hasFinancing !== undefined ? Boolean(trip.hasFinancing) : !isFullDay;

  const custom = trip.financingPlan || {};
  const plan = {
    pillLabel: custom.pillLabel || DEFAULT_FINANCING_PLAN.pillLabel,
    badge: custom.badge || DEFAULT_FINANCING_PLAN.badge,
    title: custom.title || DEFAULT_FINANCING_PLAN.title,
    description: custom.description || DEFAULT_FINANCING_PLAN.description,
    steps:
      Array.isArray(custom.steps) && custom.steps.length > 0
        ? custom.steps
        : DEFAULT_FINANCING_PLAN.steps,
  };

  return { enabled, plan };
};

const getFallbackBundle = () => ({
  agencyInfo: fallbackAgencyInfo,
  heroSlides: fallbackHeroSlides,
  travelPackages: fallbackInternationalPackages || fallbackTravelPackages,
  nationalPackages: fallbackNationalPackages,
  cruisesList: fallbackCruisesList,
  fullDaysList: fallbackFullDaysList,
});

// Carga inicial segura desde localStorage con respaldo de datos predeterminados
const loadSavedData = () => {
  const defaults = getFallbackBundle();
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      return {
        agencyInfo: parsed.agencyInfo || defaults.agencyInfo,
        heroSlides: parsed.heroSlides || defaults.heroSlides,
        travelPackages: parsed.travelPackages || defaults.travelPackages,
        nationalPackages: parsed.nationalPackages || defaults.nationalPackages,
        cruisesList: parsed.cruisesList || defaults.cruisesList,
        fullDaysList: parsed.fullDaysList || defaults.fullDaysList,
      };
    }
  } catch (err) {
    console.warn('Kanko CMS: Error al leer datos locales guardados, usando valores por defecto.', err);
  }
  return defaults;
};

export const KankoDataProvider = ({ children }) => {
  const initial = loadSavedData();

  const [agencyInfo, setAgencyInfo] = useState(initial.agencyInfo);
  const [heroSlides, setHeroSlides] = useState(initial.heroSlides);
  const [travelPackages, setTravelPackages] = useState(initial.travelPackages);
  const [nationalPackages, setNationalPackages] = useState(initial.nationalPackages);
  const [cruisesList, setCruisesList] = useState(initial.cruisesList);
  const [fullDaysList, setFullDaysList] = useState(initial.fullDaysList);
  const [loading, setLoading] = useState(isSanityConfigured);
  const [isFromSanity, setIsFromSanity] = useState(false);
  const [storageWarning, setStorageWarning] = useState('');

  const channelRef = useRef(null);
  const isFirstMountRef = useRef(true);
  const hadSavedDataOnMountRef = useRef(Boolean(localStorage.getItem(STORAGE_KEY)));

  const applyBundle = useCallback((bundle) => {
    if (!bundle || typeof bundle !== 'object') return;
    if (bundle.agencyInfo) setAgencyInfo(bundle.agencyInfo);
    if (Array.isArray(bundle.heroSlides)) setHeroSlides(bundle.heroSlides);
    if (Array.isArray(bundle.travelPackages)) setTravelPackages(bundle.travelPackages);
    if (Array.isArray(bundle.nationalPackages)) setNationalPackages(bundle.nationalPackages);
    if (Array.isArray(bundle.cruisesList)) setCruisesList(bundle.cruisesList);
    if (Array.isArray(bundle.fullDaysList)) setFullDaysList(bundle.fullDaysList);
  }, []);

  const persistAndBroadcast = useCallback((payload) => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
      setStorageWarning('');
      if (channelRef.current) {
        channelRef.current.postMessage({ type: 'SYNC_BUNDLE', payload });
      }
      return true;
    } catch (err) {
      console.error('Kanko CMS: Error guardando cambios en almacenamiento local', err);
      setStorageWarning(
        'Los cambios se aplicaron en esta sesión, pero superaron el límite de almacenamiento local del navegador (reduce el tamaño de las fotos).'
      );
      return false;
    }
  }, []);

  // Sincronización automática entre pestañas (storage + BroadcastChannel)
  useEffect(() => {
    if (typeof window === 'undefined') return;

    if (typeof BroadcastChannel !== 'undefined') {
      const channel = new BroadcastChannel(SYNC_CHANNEL_NAME);
      channelRef.current = channel;
      channel.onmessage = (event) => {
        if (event?.data?.type === 'SYNC_BUNDLE' && event.data.payload) {
          applyBundle(event.data.payload);
        } else if (event?.data?.type === 'RESET_BUNDLE') {
          applyBundle(getFallbackBundle());
        }
      };
    }

    const handleStorageChange = (e) => {
      if (e.key !== STORAGE_KEY) return;
      if (!e.newValue) {
        applyBundle(getFallbackBundle());
        return;
      }
      try {
        const parsed = JSON.parse(e.newValue);
        applyBundle(parsed);
      } catch (err) {
        console.warn('Kanko CMS: Error sincronizando desde otra pestaña.', err);
      }
    };

    window.addEventListener('storage', handleStorageChange);
    return () => {
      window.removeEventListener('storage', handleStorageChange);
      if (channelRef.current) {
        channelRef.current.close();
        channelRef.current = null;
      }
    };
  }, [applyBundle]);

  // Auto-guardado en localStorage cuando cualquier colección cambia (evita escribir en el primer render si no había ediciones previas)
  useEffect(() => {
    if (isFirstMountRef.current) {
      isFirstMountRef.current = false;
      if (!hadSavedDataOnMountRef.current) {
        return;
      }
    }
    persistAndBroadcast({
      agencyInfo,
      heroSlides,
      travelPackages,
      nationalPackages,
      cruisesList,
      fullDaysList,
    });
  }, [agencyInfo, heroSlides, travelPackages, nationalPackages, cruisesList, fullDaysList, persistAndBroadcast]);

  // Si Sanity está configurado y el usuario no tiene modificaciones locales previas, sincronizar con Sanity
  useEffect(() => {
    if (!isSanityConfigured || !client) {
      return;
    }

    const hasLocalEdits = Boolean(localStorage.getItem(STORAGE_KEY));
    if (hasLocalEdits) {
      // Si el usuario ya personalizó localmente en el Dashboard, respetamos sus cambios
      return;
    }

    let isMounted = true;

    const fetchData = async () => {
      try {
        setLoading(true);

        const [packagesData, heroData, fullDaysData, agencyData] = await Promise.all([
          client.fetch(TRAVEL_PACKAGES_QUERY),
          client.fetch(HERO_SLIDES_QUERY),
          client.fetch(FULL_DAYS_QUERY),
          client.fetch(AGENCY_INFO_QUERY),
        ]);

        if (!isMounted) return;

        // 1. Procesar Paquetes de Sanity si existen
        if (Array.isArray(packagesData) && packagesData.length > 0) {
          const mappedPackages = packagesData.map((pkg) => {
            const fallbackPkg = fallbackTravelPackages.find(f => f.id === pkg.id || f.id === pkg._id) || {};
            let resolvedImage = pkg.imageUrl || '';
            if (pkg.image) {
              const url = urlFor(pkg.image);
              resolvedImage = typeof url === 'string' ? url : url.url();
            }
            return {
              ...fallbackPkg,
              ...pkg,
              id: pkg.id || pkg._id,
              image: resolvedImage || fallbackPkg.image || fallbackTravelPackages[0]?.image,
              itinerary: pkg.itinerary || fallbackPkg.itinerary,
              included: pkg.included || fallbackPkg.included,
              notIncluded: pkg.notIncluded || fallbackPkg.notIncluded,
              requirements: pkg.requirements || fallbackPkg.requirements,
              description: pkg.description || fallbackPkg.description,
            };
          });
          setTravelPackages(mappedPackages.filter(p => p.category !== 'cruceros' && p.category !== 'nacionales'));
        }

        // 2. Procesar Hero Slides si existen
        if (Array.isArray(heroData) && heroData.length > 0) {
          const mappedSlides = heroData.map((slide) => {
            const fallbackSlide = fallbackHeroSlides.find(f => f.id === slide.id || f.id === slide._id) || {};
            let resolvedImage = slide.imageUrl || '';
            if (slide.image) {
              const url = urlFor(slide.image);
              resolvedImage = typeof url === 'string' ? url : url.url();
            }
            return {
              ...fallbackSlide,
              ...slide,
              id: slide.id || slide._id,
              image: resolvedImage || fallbackSlide.image || fallbackHeroSlides[0]?.image,
              itinerary: slide.itinerary || fallbackSlide.itinerary,
              included: slide.included || fallbackSlide.included,
              notIncluded: slide.notIncluded || fallbackSlide.notIncluded,
              requirements: slide.requirements || fallbackSlide.requirements,
              description: slide.description || fallbackSlide.description,
            };
          });
          setHeroSlides(mappedSlides);
        }

        // 3. Procesar Full Days si existen
        if (Array.isArray(fullDaysData) && fullDaysData.length > 0) {
          const mappedFullDays = fullDaysData.map((fd) => {
            const fallbackFd = fallbackFullDaysList.find(f => f.id === fd.id || f.id === fd._id) || {};
            let resolvedImage = fd.imageUrl || '';
            if (fd.image) {
              const url = urlFor(fd.image);
              resolvedImage = typeof url === 'string' ? url : url.url();
            }
            return {
              ...fallbackFd,
              ...fd,
              id: fd.id || fd._id,
              image: resolvedImage || fallbackFd.image || fallbackFullDaysList[0]?.image,
              itinerary: fd.itinerary || fallbackFd.itinerary,
              included: fd.included || fallbackFd.included,
              notIncluded: fd.notIncluded || fallbackFd.notIncluded,
              requirements: fd.requirements || fallbackFd.requirements,
              description: fd.description || fallbackFd.description,
            };
          });
          setFullDaysList(mappedFullDays);
        }

        // 4. Procesar Datos de la Agencia
        if (agencyData && typeof agencyData === 'object' && agencyData.name) {
          setAgencyInfo((prev) => ({
            ...prev,
            ...agencyData,
          }));
        }

        setIsFromSanity(true);
      } catch (err) {
        console.warn(
          'Kanko Travel: No se pudieron cargar los datos de Sanity, usando datos locales como respaldo.',
          err
        );
      } finally {
        if (isMounted) setLoading(false);
      }
    };

    fetchData();

    return () => {
      isMounted = false;
    };
  }, []);

  // MÉTODOS DE MUTACIÓN PARA EL DASHBOARD / CMS
  const updateAgencyInfo = (newInfo) => {
    setAgencyInfo((prev) => ({ ...prev, ...newInfo }));
  };

  const updateTripItem = (collectionKey, updatedItem) => {
    const updateList = (list) => {
      const exists = list.some(item => item.id === updatedItem.id);
      if (exists) {
        return list.map(item => (item.id === updatedItem.id ? { ...item, ...updatedItem } : item));
      }
      return [updatedItem, ...list];
    };

    if (collectionKey === 'travelPackages') setTravelPackages(updateList);
    else if (collectionKey === 'nationalPackages') setNationalPackages(updateList);
    else if (collectionKey === 'cruisesList') setCruisesList(updateList);
    else if (collectionKey === 'fullDaysList') setFullDaysList(updateList);
    else if (collectionKey === 'heroSlides') setHeroSlides(updateList);
  };

  const addTripItem = (collectionKey, newItem) => {
    const itemWithId = {
      ...newItem,
      id: newItem.id || `kanko-${Date.now()}-${Math.random().toString(36).substr(2, 5)}`,
    };

    if (collectionKey === 'travelPackages') setTravelPackages(prev => [itemWithId, ...prev]);
    else if (collectionKey === 'nationalPackages') setNationalPackages(prev => [itemWithId, ...prev]);
    else if (collectionKey === 'cruisesList') setCruisesList(prev => [itemWithId, ...prev]);
    else if (collectionKey === 'fullDaysList') setFullDaysList(prev => [itemWithId, ...prev]);
    else if (collectionKey === 'heroSlides') setHeroSlides(prev => [itemWithId, ...prev]);
  };

  const deleteTripItem = (collectionKey, itemId) => {
    const filterList = list => list.filter(item => item.id !== itemId);

    if (collectionKey === 'travelPackages') setTravelPackages(filterList);
    else if (collectionKey === 'nationalPackages') setNationalPackages(filterList);
    else if (collectionKey === 'cruisesList') setCruisesList(filterList);
    else if (collectionKey === 'fullDaysList') setFullDaysList(filterList);
    else if (collectionKey === 'heroSlides') setHeroSlides(filterList);
  };

  const resetAllToDefaults = () => {
    const defaults = getFallbackBundle();
    applyBundle(defaults);
    try {
      localStorage.removeItem(STORAGE_KEY);
      setStorageWarning('');
      if (channelRef.current) {
        channelRef.current.postMessage({ type: 'RESET_BUNDLE' });
      }
    } catch (err) {
      console.warn('Kanko CMS: No se pudo limpiar localStorage.', err);
    }
  };

  const exportBackupData = () => {
    return {
      version: '1.0',
      exportedAt: new Date().toISOString(),
      agencyInfo,
      heroSlides,
      travelPackages,
      nationalPackages,
      cruisesList,
      fullDaysList,
    };
  };

  const importBackupData = (importedData) => {
    if (!importedData || typeof importedData !== 'object') {
      throw new Error('El archivo importado no tiene un formato válido.');
    }
    if (importedData.agencyInfo) setAgencyInfo(importedData.agencyInfo);
    if (Array.isArray(importedData.heroSlides)) setHeroSlides(importedData.heroSlides);
    if (Array.isArray(importedData.travelPackages)) setTravelPackages(importedData.travelPackages);
    if (Array.isArray(importedData.nationalPackages)) setNationalPackages(importedData.nationalPackages);
    if (Array.isArray(importedData.cruisesList)) setCruisesList(importedData.cruisesList);
    if (Array.isArray(importedData.fullDaysList)) setFullDaysList(importedData.fullDaysList);
  };

  const value = {
    agencyInfo,
    heroSlides,
    travelPackages,
    nationalPackages,
    cruisesList,
    fullDaysList,
    destinationCategories,
    kankoFeatures,
    paymentMethods,
    aboutKanko,
    travelInsuranceInfo,
    loading,
    isFromSanity,
    storageWarning,
    updateAgencyInfo,
    updateTripItem,
    addTripItem,
    deleteTripItem,
    resetAllToDefaults,
    exportBackupData,
    importBackupData,
  };

  return <KankoDataContext.Provider value={value}>{children}</KankoDataContext.Provider>;
};

export const useKankoData = () => {
  const context = useContext(KankoDataContext);
  if (!context) {
    return {
      agencyInfo: fallbackAgencyInfo,
      heroSlides: fallbackHeroSlides,
      travelPackages: fallbackInternationalPackages || fallbackTravelPackages,
      nationalPackages: fallbackNationalPackages,
      cruisesList: fallbackCruisesList,
      fullDaysList: fallbackFullDaysList,
      destinationCategories,
      kankoFeatures,
      paymentMethods,
      aboutKanko,
      travelInsuranceInfo,
      loading: false,
      isFromSanity: false,
      storageWarning: '',
      updateAgencyInfo: () => {},
      updateTripItem: () => {},
      addTripItem: () => {},
      deleteTripItem: () => {},
      resetAllToDefaults: () => {},
      exportBackupData: () => ({}),
      importBackupData: () => {},
    };
  }
  return context;
};
