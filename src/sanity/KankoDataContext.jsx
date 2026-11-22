import React, { createContext, useContext, useState, useEffect } from 'react';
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

// Carga inicial segura desde localStorage con respaldo de datos predeterminados
const loadSavedData = () => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      return {
        agencyInfo: parsed.agencyInfo || fallbackAgencyInfo,
        heroSlides: parsed.heroSlides || fallbackHeroSlides,
        travelPackages: parsed.travelPackages || fallbackInternationalPackages || fallbackTravelPackages,
        nationalPackages: parsed.nationalPackages || fallbackNationalPackages,
        cruisesList: parsed.cruisesList || fallbackCruisesList,
        fullDaysList: parsed.fullDaysList || fallbackFullDaysList,
      };
    }
  } catch (err) {
    console.warn('Kanko CMS: Error al leer datos locales guardados, usando valores por defecto.', err);
  }
  return {
    agencyInfo: fallbackAgencyInfo,
    heroSlides: fallbackHeroSlides,
    travelPackages: fallbackInternationalPackages || fallbackTravelPackages,
    nationalPackages: fallbackNationalPackages,
    cruisesList: fallbackCruisesList,
    fullDaysList: fallbackFullDaysList,
  };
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

  // Auto-guardado en localStorage cada vez que algún elemento cambia
  useEffect(() => {
    try {
      const payload = {
        agencyInfo,
        heroSlides,
        travelPackages,
        nationalPackages,
        cruisesList,
        fullDaysList,
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch (err) {
      console.error('Kanko CMS: Error guardando cambios en almacenamiento local', err);
    }
  }, [agencyInfo, heroSlides, travelPackages, nationalPackages, cruisesList, fullDaysList]);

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
    localStorage.removeItem(STORAGE_KEY);
    setAgencyInfo(fallbackAgencyInfo);
    setHeroSlides(fallbackHeroSlides);
    setTravelPackages(fallbackInternationalPackages || fallbackTravelPackages);
    setNationalPackages(fallbackNationalPackages);
    setCruisesList(fallbackCruisesList);
    setFullDaysList(fallbackFullDaysList);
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
