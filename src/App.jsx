import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import CategoryBar from './components/CategoryBar';
import HeroSlider from './components/HeroSlider';
import TripPlanner from './components/TripPlanner';
import PackagesGrid from './components/PackagesGrid';
import NationalPackagesSection from './components/NationalPackagesSection';
import FullDaysSection from './components/FullDaysSection';
import CruisesSection from './components/CruisesSection';
import FeaturesSection from './components/FeaturesSection';
import PaymentMethodsSection from './components/PaymentMethodsSection';
import Footer from './components/Footer';
import NavDrawer from './components/NavDrawer';
import DetailModals from './components/DetailModals';
import ContactModal from './components/ContactModal';
import MobileBottomBar from './components/MobileBottomBar';
import LegalModals from './components/LegalModals';
import CookieBanner from './components/CookieBanner';
import PackageDetailModal from './components/PackageDetailModal';
import AdminDashboard from './components/AdminDashboard';
import { useKankoData } from './sanity/KankoDataContext';
import './App.css';

function App() {
  const {
    heroSlides,
    travelPackages,
    nationalPackages,
    cruisesList,
    fullDaysList,
  } = useKankoData();
  const [contactOpen, setContactOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeModal, setActiveModal] = useState(null); // 'seguro-viaje' | 'quienes-somos' | null
  const [selectedTrip, setSelectedTrip] = useState(null); // Paquete, slide o full day seleccionado para modal detallado
  const [activeCategory, setActiveCategory] = useState('todos');

  // Mantener selectedTrip sincronizado con los cambios en vivo del CMS/Dashboard
  const liveSelectedTrip = selectedTrip
    ? [...heroSlides, ...travelPackages, ...nationalPackages, ...cruisesList, ...fullDaysList].find(
        (item) => item.id === selectedTrip.id
      ) || selectedTrip
    : null;

  // Cumplimiento Legal: Modales de textos normativos y configuración de cookies
  const [activeLegalDoc, setActiveLegalDoc] = useState(null); // 'avisoLegal' | 'privacidad' | 'cookies' | 'terminos' | null
  const [cookieSettingsOpen, setCookieSettingsOpen] = useState(false);

  // Panel de Desarrollador & Dashboard Administrativo
  const [adminOpen, setAdminOpen] = useState(() => {
    // Revisar hash o parámetro de URL al cargar
    if (typeof window !== 'undefined') {
      const hash = window.location.hash.toLowerCase();
      const search = window.location.search.toLowerCase();
      return hash === '#admin' || hash === '#dashboard' || hash === '#dev' || search.includes('admin=true');
    }
    return false;
  });

  // Atajo de teclado (Ctrl + Shift + K) y listener de URL hash para abrir el Dashboard
  useEffect(() => {
    const handleKeyDown = (e) => {
      // Ctrl + Shift + K (o Cmd + Shift + K en Mac)
      if ((e.ctrlKey || e.metaKey) && e.shiftKey && (e.key === 'K' || e.key === 'k')) {
        e.preventDefault();
        setAdminOpen(prev => !prev);
      }
    };

    const handleHashChange = () => {
      const hash = window.location.hash.toLowerCase();
      if (hash === '#admin' || hash === '#dashboard' || hash === '#dev') {
        setAdminOpen(true);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('hashchange', handleHashChange);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('hashchange', handleHashChange);
    };
  }, []);

  const handleScrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSelectMenuItem = (id, isScroll) => {
    if (isScroll) {
      handleScrollToSection(id);
    } else if (id === 'contacto') {
      setContactOpen(true);
    } else {
      // Modales como 'seguro-viaje', 'quienes-somos'
      setActiveModal(id);
    }
  };

  const handleSelectCategory = (catId) => {
    setActiveCategory(catId);
    if (catId === 'fulldays') {
      handleScrollToSection('full-days');
    } else if (catId === 'cruceros') {
      handleScrollToSection('cruceros');
    } else if (catId === 'vuelos') {
      setContactOpen(true);
    } else {
      handleScrollToSection('paquetes');
    }
  };

  return (
    <div className="kanko-app">
      {/* 1. Header con Logo Kanko Travel a la izquierda, Cotizar y Menú */}
      <Header
        onOpenContact={() => setContactOpen(true)}
        onOpenMenu={() => setMenuOpen(true)}
        onScrollToSection={handleScrollToSection}
      />

      {/* 2. Barra de Categorías Swipeable en Móvil */}
      <CategoryBar
        activeCategory={activeCategory}
        onSelectCategory={handleSelectCategory}
      />

      <main>
        {/* 3. Hero Slider Cinematográfico con soporte táctil Swipe y apertura de detalle */}
        <HeroSlider
          onOpenContact={() => setContactOpen(true)}
          onSelectSlide={(slide) => setSelectedTrip(slide)}
        />

        {/* 4. Cuadrícula de Paquetes Internacionales Curados con apertura de modal de detalle */}
        <PackagesGrid
          activeCategory={activeCategory}
          onOpenContact={() => setContactOpen(true)}
          onSelectPackage={(pkg) => setSelectedTrip(pkg)}
        />

        {/* 5. Sección Exclusiva de Paquetes Nacionales (Venezuela) */}
        <NationalPackagesSection
          onOpenContact={() => setContactOpen(true)}
          onSelectTrip={(trip) => setSelectedTrip(trip)}
        />

        {/* 6. Sección Exclusiva de Cruceros Internacionales en Alta Mar */}
        <CruisesSection
          onOpenContact={() => setContactOpen(true)}
          onSelectTrip={(trip) => setSelectedTrip(trip)}
        />

        {/* 7. Sección de Full Days & Escapadas Cortas */}
        <FullDaysSection
          onOpenContact={() => setContactOpen(true)}
          onSelectTrip={(trip) => setSelectedTrip(trip)}
        />

        {/* 7. Cotizador Interactivo: Diseña tu Viaje a la Medida (debajo de Full Days) */}
        <TripPlanner onOpenLegal={(docKey) => setActiveLegalDoc(docKey)} />

        {/* 7. Por qué elegir Kanko Travel (Pilares de Excelencia) */}
        <FeaturesSection />

        {/* 8. Métodos de Pago Transparentes & Plan de Cuotas desde 30% */}
        <PaymentMethodsSection onOpenContact={() => setContactOpen(true)} />
      </main>

      {/* 9. Footer Oscuro Premium con Canales de Contacto y Enlaces Legales Accesibles */}
      <Footer
        onOpenContact={() => setContactOpen(true)}
        onSelectModal={(modalId) => setActiveModal(modalId)}
        onOpenLegal={(docKey) => setActiveLegalDoc(docKey)}
        onOpenCookieSettings={() => setCookieSettingsOpen(true)}
        onOpenAdmin={() => setAdminOpen(true)}
      />

      {/* 10. Barra Inferior Fija para Móviles */}
      <MobileBottomBar
        onOpenContact={() => setContactOpen(true)}
        onOpenMenu={() => setMenuOpen(true)}
        onScrollPackages={() => handleScrollToSection('paquetes')}
      />

      {/* 11. Slide-over Drawer de Navegación Lateral */}
      <NavDrawer
        isOpen={menuOpen}
        onClose={() => setMenuOpen(false)}
        onSelectMenuItem={handleSelectMenuItem}
      />

      {/* 12. Modal de Detalle de Paquete / Viaje (Más información -> Pestaña de detalle -> WhatsApp) */}
      <PackageDetailModal
        trip={liveSelectedTrip}
        onClose={() => setSelectedTrip(null)}
      />

      {/* 13. Modal de Detalle (Seguros y Quiénes Somos) */}
      <DetailModals
        activeModal={activeModal}
        onClose={() => setActiveModal(null)}
      />

      {/* 14. Modal de Contacto Inmediato (WhatsApp / Llamada / Instagram con validación de privacidad) */}
      <ContactModal
        isOpen={contactOpen}
        onClose={() => setContactOpen(false)}
        onOpenLegal={(docKey) => setActiveLegalDoc(docKey)}
      />

      {/* 15. Modales de Documentos Legales Profesionales (Aviso Legal, Privacidad, Cookies, Términos) */}
      <LegalModals
        activeLegalDoc={activeLegalDoc}
        onClose={() => setActiveLegalDoc(null)}
        onSwitchDoc={(docKey) => setActiveLegalDoc(docKey)}
      />

      {/* 16. Banner de Consentimiento de Cookies (Aceptar, Rechazar, Configurar con bloqueo previo) */}
      <CookieBanner
        onOpenLegal={(docKey) => setActiveLegalDoc(docKey)}
        forceOpenSettings={cookieSettingsOpen}
        onCloseSettings={() => setCookieSettingsOpen(false)}
      />

      {/* 17. Panel de Desarrollador & Dashboard Administrativo Oculto */}
      {adminOpen && (
        <AdminDashboard
          isOpen={adminOpen}
          onClose={() => {
            setAdminOpen(false);
            if (window.location.hash === '#admin' || window.location.hash === '#dashboard' || window.location.hash === '#dev') {
              window.history.replaceState(null, '', window.location.pathname + window.location.search);
            }
          }}
        />
      )}
    </div>
  );
}

export default App;
