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
  fullDaysList as fallbackFullDaysList,
  destinationCategories,
  kankoFeatures,
  paymentMethods,
  aboutKanko,
  travelInsuranceInfo,
} from '../data/kankoData';

const KankoDataContext = createContext(null);

export const KankoDataProvider = ({ children }) => {
  const [agencyInfo, setAgencyInfo] = useState(fallbackAgencyInfo);
  const [heroSlides, setHeroSlides] = useState(fallbackHeroSlides);
  const [travelPackages, setTravelPackages] = useState(fallbackTravelPackages);
  const [fullDaysList, setFullDaysList] = useState(fallbackFullDaysList);
  const [loading, setLoading] = useState(isSanityConfigured);
  const [isFromSanity, setIsFromSanity] = useState(false);

  useEffect(() => {
    if (!isSanityConfigured || !client) {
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
          setTravelPackages(mappedPackages);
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

  const value = {
    agencyInfo,
    heroSlides,
    travelPackages,
    fullDaysList,
    destinationCategories,
    kankoFeatures,
    paymentMethods,
    aboutKanko,
    travelInsuranceInfo,
    loading,
    isFromSanity,
  };

  return <KankoDataContext.Provider value={value}>{children}</KankoDataContext.Provider>;
};

export const useKankoData = () => {
  const context = useContext(KankoDataContext);
  if (!context) {
    // Si algún componente se usa fuera del Provider, devuelve los datos de respaldo sin romperse
    return {
      agencyInfo: fallbackAgencyInfo,
      heroSlides: fallbackHeroSlides,
      travelPackages: fallbackTravelPackages,
      fullDaysList: fallbackFullDaysList,
      destinationCategories,
      kankoFeatures,
      paymentMethods,
      aboutKanko,
      travelInsuranceInfo,
      loading: false,
      isFromSanity: false,
    };
  }
  return context;
};
