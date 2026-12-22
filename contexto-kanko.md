# CONTEXTO — Kanko Travel Web (観光)

> ⚠️ **REGLA OBLIGATORIA**
> Cada vez que se realice cualquier cambio en la web (nuevo componente, nueva sección, cambio de paquetes, ajuste de precios, nuevos enlaces de contacto, etc.), este archivo **debe actualizarse** para reflejar el estado actual del proyecto. El contexto siempre debe estar sincronizado con el código.

---

## ¿Qué es este proyecto?
Sitio web oficial de **Kanko Travel — Agencia de Viajes** (観光, *Kankō* significa "turismo" o "el arte de contemplar la belleza del mundo" en japonés). Es una agencia especializada en experiencias turísticas internacionales de alto nivel, con fuerte enfoque en:
- Rutas por **Japón y Asia** (Tokio, Kioto, Monte Fuji, Bali, etc.).
- Circuitos clásicos por **Europa** (París, Roma, Madrid, Venecia).
- Destinos de sol y lujo en el **Caribe** (Punta Cana, Maldivas, Los Roques, Curazao).
- **Full Days** nacionales de aventura y relax (Morrocoy Cayo Sombrero, Isla Larga, Colonia Tovar).
- Emisión de **Boletos Aéreos**, asesoría en visados y **Seguros de Asistencia Médica Internacional**.

La plataforma está construida con una filosofía estricta **Mobile-First**, garantizando que los usuarios que navegan desde teléfonos celulares vivan una experiencia fluida, rápida y con conversión directa a WhatsApp en un solo clic.

- **Repositorio oficial en GitHub:** [https://github.com/Elliyax77/kanko-travel-web](https://github.com/Elliyax77/kanko-travel-web)
- **Rama principal:** `main`

---

## Stack tecnológico
- **Framework:** React 19 + Vite
- **Animaciones:** Framer Motion (transiciones fluidas de slides, efectos de entrada y gestos táctiles de swipe)
- **Íconos:** Lucide React
- **Tipografías:**
  - Títulos, números y display: **Outfit** (Google Fonts — moderna, geométrica, elegante y de alta gama)
  - Cuerpo y lectura: **Plus Jakarta Sans** (Google Fonts — nitidez total en pantallas retina y móviles)
- **CSS:** Vanilla CSS modular por componente (sin Tailwind CSS)
- **Gestor de Contenidos (CMS Headless) & Backend Serverless:** API Serverless en Vercel (`api/cms.js`) compatible con Upstash Redis / Vercel KV, Supabase o GitHub API para persistencia global entre todos los dispositivos (`GET/POST/DELETE /api/cms`), junto con Sanity.io (`@sanity/client` y `@sanity/image-url`). Conexión reactiva mediante `KankoDataContext.jsx` con respaldo en `localStorage`, sincronización entre pestañas (`BroadcastChannel` + `storage`) y fallback offline a `kankoData.js`. Panel de administración independiente en `studio/`.
- **Rendimiento de Scroll & Modales:** Implementación anti-flicker con histéresis de desplazamiento (compacta a > 60px, expande a < 15px), `overflow-anchor: none`, aceleración por GPU (`transform: translateZ(0)`), y ocultación estética de barras de scroll nativas (`scrollbar-width: none` y `::-webkit-scrollbar { display: none }`) en todos los modales para una navegación limpia.

---

## Identidad Visual y Paleta de Colores
Inspirada en el isotipo oficial con el Kanji rojo **旅** (*Tabi*, travesía/viaje) y líneas de globo terráqueo en plata:

- **Rojo Torii Carmesí:** `#DC2626` (color primario de marca, energía, llamados a la acción, badges de distinción)
  - Hover / Dark: `#B91C1C` / `#991B1B`
  - Tinte suave: `#FEE2E2`
  - Resplandor: `rgba(220, 38, 38, 0.35)`
- **Tinta Sumi / Jet Black:** `#09090B` (elegancia, fondos de contraste, footer y acentos de lujo)
- **Charcoal / Pizarra Oscuro:** `#18181B` a `#27272A` (tarjetas dark, texto principal)
- **Oro Sol Naciente:** `#F59E0B` (acentos VIP, etiquetas de precio y elementos estelares)
- **Fondo Lienzo Seda:** `#F8F9FA` con sutiles degradados radiales translúcidos en rojo y carbón.
- **Blanco Puro:** `#FFFFFF` (tarjetas con sombras refinadas y cabecera limpia).

---

## Estructura del proyecto
```
kanko-travel-web/
├── public/
│   ├── kanko-logo.png           ← Logotipo oficial horizontal Kanko Travel (globo terráqueo a la izquierda y texto a la derecha)
│   ├── kanko-isotype.jpg        ← Isotipo circular oficial (kanji rojo 旅 en globo terráqueo)
│   ├── favicon.png              ← Isotipo para favicon del navegador
│   └── favicon.ico              ← Icono ICO para compatibilidad
├── src/
│   ├── App.jsx                  ← Ensamblador principal de la web y control de modales
│   ├── App.css                  ← Estilos del contenedor general y espaciado para barra móvil
│   ├── index.css                ← Variables globales, tokens de color, tipografía y utilidades
│   ├── main.jsx                 ← Punto de entrada React 19
│   ├── sanity/                Capa de integración con Sanity CMS
│   │   ├── client.js          Cliente @sanity/client y constructor de URLs de imágenes
│   │   ├── queries.js         Consultas GROQ para paquetes, slides, full days y agencia
│   │   └── KankoDataContext.jsx Provider y hook useKankoData() con fallback automático
│   ├── data/
│   │   ├── kankoData.js         ← Base de datos local (slides, paquetes, categorías, full days, pagos, seguros, FAQ)
│   │   └── legalContent.js      ← Redacción jurídica completa (Aviso Legal, Privacidad RGPD/ARCO, Cookies, Términos/Cancelaciones)
│   └── components/
│       ├── Header.jsx / .css        ← Encabezado sticky anti-parpadeo con logo Kanko, botón de cotizar y menú circular
│       ├── CategoryBar.jsx / .css   ← Barra horizontal swipeable con categorías rápidas (Todos, Japón, Europa, Caribe, Full Days, Vuelos)
│       ├── HeroSlider.jsx / .css    ← Slider panorámico (16:9 desktop / 4:3 móvil min 360px) con swipe táctil, precios y botón obligatorio abajo-izquierda
│       ├── TripPlanner.jsx / .css   ← Cotizador interactivo en 3 pasos con checkbox de privacidad no pre-marcada y generación de cotización
│       ├── PackagesGrid.jsx / .css  ← Grilla reactiva de paquetes internacionales filtrables, tags de vuelos y asesoría
│       ├── NationalPackagesSection.jsx/.css ← Sección dedicada a Paquetes Nacionales (Los Roques, Canaima, Margarita, Mérida) con posadas VIP y vuelos
│       ├── CruisesSection.jsx / .css ← Sección dedicada a Cruceros Internacionales (Royal Caribbean, MSC, Celebrity) con navieras aliadas y cotización
│       ├── FullDaysSection.jsx/.css ← Tours de 1 día (Morrocoy, Isla Larga, Colonia Tovar) con precios y reserva directa
│       ├── FeaturesSection.jsx/.css ← 4 pilares: Especialistas en Asia, Plan en cuotas al 30%, Seguro internacional y Asesoría 24/7
│       ├── PaymentMethodsSection.jsx/.css ← Métodos de pago (Zelle, BCV, Binance, Efectivo, Tarjetas) y banner de pago en cuotas
│       ├── NavDrawer.jsx / .css     ← Panel lateral desplegable estilo japonés con isotipo Kanko y 8 opciones de navegación
│       ├── PackageDetailModal.jsx/.css ← Modal interactivo con pestañas de itinerario, inclusiones, plan de financiamiento personalizable por viaje (o desactivable) y CTA a WhatsApp
│       ├── DetailModals.jsx / .css  ← Modales con detalles para Seguro de Viaje Schengen y Quiénes Somos / Filosofía Kanko
│       ├── ContactModal.jsx / .css  ← Modal de contacto directo con checkbox activa de consentimiento previo y validación estricta
│       ├── LegalModals.jsx / .css   ← Visor modal accesible de textos legales con pestañas, selector directo y función de impresión
│       ├── CookieBanner.jsx / .css  ← Banner de consentimiento de cookies RGPD/ePrivacy con botones equilibrados (Aceptar, Rechazar, Configurar) y bloqueo previo
│       ├── MobileBottomBar.jsx/.css ← Barra de navegación fija inferior para celulares (Destinos, Cotizar WhatsApp, Menú)
│       ├── AdminDashboard.jsx / .css ← Panel de Desarrollador & Dashboard CMS administrativo oculto para edición en vivo de imágenes y contenidos con seguridad máxima
│       └── Footer.jsx / .css        ← Pie de página premium en Sumi Black con barra accesible de enlaces legales, botón de ajuste de cookies y trigger oculto de desarrollo
├── contexto-kanko.md            ← Documento de contexto y reglas obligatorias del proyecto Kanko Travel
├── package.json                 ← Dependencias (React 19, Vite, Framer Motion, Lucide React)
└── vite.config.js               ← Configuración de Vite con puerto 3000
```

---

## Secciones y Elementos de la Web (en orden de navegación)
1. **Header Kanko:**
   - Logotipo oficial horizontal Kanko Travel a la izquierda: disposición panorámica (~2.5:1) con isotipo a la izquierda y tipografía a la derecha (60px en desktop / 48px en smartphones y 48px/40px en modo scrolled), integrándose de forma limpia y estilizada.
   - A la derecha: Botón directo Carmesí de **Cotizar Viaje** + Botón de Menú circular estilizado.
   - Algoritmo de scroll estabilizado con histéresis (compacta a 60px y expande a 15px, con `overflow-anchor: none`).
2. **CategoryBar (Barra de Categorías Swipeable):**
   - Acceso inmediato en móviles y desktop a: *Todos, Internacionales, Nacionales (Venezuela), Cruceros, Full Days y Boletos & Visas*.
3. **Hero Slider:**
   - Destinos insignia (Japón Fascinante, Europa Soñada, Dubái & Maldivas, Punta Cana Todo Incluido).
   - Tag flotante de precio y duración en esquina superior derecha.
   - Botón obligatorio **"Más información"** en la **esquina inferior izquierda**: abre el modal interactivo con itinerario detallado, inclusiones, plan de cuotas y enlace de reserva directa a WhatsApp.
4. **Cuadrícula de Paquetes Internacionales (`PackagesGrid`):**
   - Exclusiva para rutas mundiales: Japón, Europa, Bali, Curazao y Madrid.
   - Tarjetas modernas con relación de aspecto adaptada, etiquetas de *Vuelo incluido*, lista de inclusiones clave, precio referencial y botón obligatorio de acción en esquina inferior izquierda.
   - Al hacer clic en **"Más información"**, en la imagen o en el título del paquete, se despliega una ventana/modal con pestañas de detalle completo (*Itinerario día a día*, *Qué incluye / No incluye*, *Plan en cuotas desde 30%* y *Requisitos*). Desde allí, el usuario cuenta con el botón directo de conversión para cotizar o reservar a través de WhatsApp.
   - Banner interactivo: *"¿Tienes una ruta diferente en mente? Creamos tu itinerario personalizado con plan de cuotas al 30%"*.
5. **Sección de Paquetes Nacionales: Lo Mejor de Venezuela (`NationalPackagesSection`):**
   - Módulo exclusivo e independiente para los grandes paraísos de Venezuela: *Los Roques VIP (Cayo de Agua), Canaima & Salto Ángel, Margarita & Coche All Inclusive, y Mérida Mágica con Teleférico Mukumbarí*.
   - Tarjetas con tags de vuelos chárter, posadas VIP, pensión completa, duración y botón obligatorio "Más información" inferior-izquierda conectado al modal de detalles y WhatsApp.
   - Banner de experiencias nacionales personalizadas para familias o parejas con plan de cuotas al 30%.
6. **Cruceros Internacionales en Alta Mar (`CruisesSection`):**
   - Módulo exclusivo para experiencias en crucero por el Caribe, Mediterráneo y Fiordos Nórdicos.
   - Píldoras de navieras aliadas: Royal Caribbean, MSC Cruceros, Celebrity Cruises, Disney Cruise Line y Norwegian Cruise Line.
   - Tarjetas con tags de buque, camarote con balcón, pensión completa, duración y botón "Más información" conectado al visor modal detallado y WhatsApp.
   - Banner de cabinas a la medida y asesoría en alta mar con plan de reserva al 30%.
7. **Full Days & Escapadas Cortas:**
   - Tours de 1 día (Morrocoy VIP, Isla Larga y Colonia Tovar) con detalles de transporte, lanchas e hidratación.
8. **TripPlanner (Cotizador Interactivo a la Medida y Ultra-Filtrado):**
   - Ubicado estratégicamente justo después de los Full Days.
   - **Separación estricta entre Destinos Nacionales e Internacionales:** Pestañas superiores que separan 🇻🇪 *Destinos Nacionales (Venezuela)* y 🌐 *Destinos Internacionales*.
   - **Experiencia sin escribir (100% interactiva en 1 clic):**
     - **Paso 1: Destino:** Selección de tarjetas predefinidas con iconos y tags distintivos (Nacionales: Los Roques, Canaima, Margarita, Mérida, Morrocoy, Mochima, Colonia Tovar, Isla Larga; Internacionales: Japón, Europa, Punta Cana, Bali, Dubái & Maldivas, EE.UU., España, Cruceros, Vuelos).
     - **Paso 2: Duración:** 1 Día (Full Day), 3 a 4 Días (Fin de semana largo), 5 a 7 Días (1 semana), 8 a 12 Días (Circuito completo), 15+ Días (Gran travesía).
     - **Paso 3: Pasajeros:** 1 persona solo, 2 en pareja, 3-4 familia/amigos, 5-8 grupo pequeño, 9+ grupo grande.
     - **Paso 4: Temporada estimada:** Próximos 30 días, Vacaciones escolares (Julio-Agosto), Navidad / Fin de Año, o Fechas flexibles.
     - **Paso 5: Preferencias & Financiación:** Plan de cuotas desde 30%, boletos aéreos incluidos, hoteles All Inclusive / posadas VIP, y seguro médico internacional.
   - **Tarjeta de Resumen en Vivo:** Muestra en tiempo real todos los parámetros seleccionados antes de enviar.
   - **Mensaje de WhatsApp estructurado:** Genera un mensaje detallado y clasificado con emojis para que el agente de viajes reciba un prospecto altamente filtrado.
   - **Cumplimiento legal y bloqueo estricto:** Casilla de verificación activa (no pre-marcada) de aceptación de Política de Privacidad y Términos con enlace directo.
   - **Botón de cotización deshabilitado:** El botón "Solicitar Cotización Filtrada por WhatsApp" permanece inactivo con advertencia hasta aceptar la política.
7. **¿Por qué viajar con Kanko Travel?:**
   - Tarjetas de respaldo: Especialistas en Rutas Mundiales, Reserva en Cuotas (30%), Seguro Internacional Schengen y Asistencia 24/7.
8. **Métodos de Pago & Facilidades en Cuotas:**
   - Zelle, Pago Móvil (tasa BCV), Binance Pay (USDT), Efectivo USD/EUR y Tarjetas Internacionales.
   - Destacado especial del Plan de Reserva en Cuotas.
9. **Footer Accesible & Enlaces Legales Obligatorios:**
   - Diseño Sumi Black con isotipo Kanko, lema de marca, canales de atención y sellos de confianza.
   - **Barra de navegación legal accesible (`.footer-legal-bar`):** Enlaces directos a *Aviso Legal*, *Política de Privacidad*, *Política de Cookies*, *Términos de Contratación & Cancelación* y botón persistente `⚙️ Configurar Cookies` para revocar o alterar consentimientos en cualquier momento.
10. **Mobile Bottom Bar (Barra fija inferior móvil):**
    - Acceso persistente con 1 solo toque en smartphones: *Destinos*, *Cotizar por WhatsApp* (botón carmesí elevado) y *Menú*.
11. **Sistema Normativo y Cumplimiento Digital (RGPD / LOPDGDD / Ley de Comercio Electrónico):**
    - **Banner de Cookies:** Consentimiento previo obligatorio (no se inyectan cookies analíticas/marketing antes de consentimiento expreso). Botones visualmente equilibrados de *Aceptar Todas*, *Rechazar Opcionales* y *Configurar Preferencias*. Panel granular con interruptores independientes para Cookies Necesarias (fijas), Analíticas y Publicitarias. Persistencia en `localStorage` y emisión de eventos `kankoConsentChanged`.
    - **Visor Modal de Textos Legales (`LegalModals`):** Lectura rápida y accesible de los 4 cuerpos normativos redactados profesionalmente (sin placeholders genéricos ni *lorem ipsum*), con pestañas de intercambio dinámico, botón de impresión y cierre accesible.
    - **Formularios con consentimiento expreso:** Checkboxes en `TripPlanner` y `ContactModal` no pre-marcadas por defecto con enlace a la Política de Privacidad y bloqueo de acción con aviso en caso de omitirse.
12. **Panel de Desarrollador & Dashboard Administrativo Oculto (`AdminDashboard`):**
    - **Objetivo:** Panel CMS de control integral integrado dentro de la misma web que permite a los administradores y desarrolladores editar, crear y eliminar paquetes, imágenes e información textual sin necesidad de tocar código.
    - **Seguridad Máxima & Acceso Restringido:**
      - Pantalla de bloqueo con clave maestra (`kanko2026`).
      - Protección contra fuerza bruta: bloqueo temporal de 30 segundos tras 5 intentos fallidos.
      - Sesión con expiración automática tras 30 minutos: al transcurrir 30 min, cerrar la pestaña o pulsar "Cerrar Sesión", la sesión expira y se solicita la contraseña nuevamente.
    - **Mecanismos de Activación Ocultos:**
      - Atajo de teclado global: `Ctrl + Shift + K` (o `Cmd + Shift + K` en Mac).
      - Parámetro o Hash de URL: `#admin`, `#dashboard`, `#dev` o `?admin=true`.
      - Trigger discreto en el Footer: Clic en el Kanji `(観光)` del copyright o en el candado sutil en la barra inferior de seguridad.
    - **Capacidades de Edición:**
      - **Sincronización Automática en Vivo:** Todos los cambios guardados en el Dashboard se aplican al instante en la web activa (incluido el modal de detalles si está abierto) y se sincronizan automáticamente entre otras pestañas abiertas del navegador mediante `localStorage` + `BroadcastChannel`.
      - **Gestión de Imágenes:** Permite subir fotos locales directamente desde la PC o celular (comprimidas/optimizadas automáticamente y convertidas a Base64 sin exceder el almacenamiento local), pegar URLs web, eliminar imágenes y gestionar galerías secundarias de miniaturas.
      - **Gestión de Contenido:** Títulos, países, destinos, duraciones, precios, precios anteriores tachados (para promociones), badges, conmutador de vuelo incluido, descripciones completas, mensajes personalizados para WhatsApp, puntos clave visibles en tarjetas (`highlights`), listas dinámicas de Qué Incluye / No Incluye / Requisitos, e itinerarios interactivos día por día.
      - **Plan de Financiamiento Configurable por Viaje:** Interruptor para activar o desactivar el plan de financiamiento en cada paquete, crucero, promoción o Full Day (los Full Days vienen sin financiamiento por defecto), plantillas rápidas (30% inicial, 50% inicial / 2 cuotas, 4 cuotas mensuales) y edición completa de etiqueta, cintillo, título, descripción y pasos personalizados.
      - **Secciones Editables:** Paquetes Internacionales, Paquetes Nacionales (Venezuela), Cruceros en Alta Mar, Full Days, **Promociones** (carrusel principal `#promociones` / Hero Slider) y Datos Generales de la Agencia (números de WhatsApp, teléfonos, correos y redes).
      - **Copias de Seguridad & Sincronización:** Exportación e importación de archivos de respaldo JSON (`.json`) y botón de restablecimiento a valores de fábrica originales.
      - **Carga Rápida de Viajes (IA + Importación por Código):**
        - **Crear con IA (Texto / PDF):** Endpoint serverless (`/api/extract-trip`) conectado a Gemini (`GEMINI_API_KEY`) que lee mensajes de WhatsApp, textos, PDFs o flyers y pre-llena automáticamente un viaje completo (sin la imagen, lista para subirla y guardar).
        - **Importar por Código (JSON):** Permite pegar el JSON de un solo viaje (e incluye botón para copiar el prompt exacto de Kanko para ChatGPT/Gemini web si no se usa API Key) y abre el editor pre-llenado.


---

## Reglas de diseño y cumplimiento a respetar
- **Identidad de Kanko:** Distinguirse totalmente de InspiraViaje. Kanko utiliza Rojo Torii Carmesí, Negro Tinta Sumi y Blanco Seda con toques dorados, evocando precisión, lujo y viaje internacional.
- **Tipografías:** Siempre **Outfit** para encabezados y **Plus Jakarta Sans** para cuerpo.
- **Ubicación del botón de acción en imágenes:** Siempre en la **parte inferior izquierda**.
- **Mobile-First & Bloqueo Horizontal Estricto:** Botones generosos (mínimo 44px de altura), soporte para gestos táctiles (swipe), sin recortes indeseados de texto y barra fija inferior en móviles. Aplicar rigurosamente `overflow-x: hidden` en `html` y `body`, y `overflow-x: clip` en contenedores maestros: la navegación en teléfonos móviles es estrictamente vertical (arriba y abajo), con cero desplazamiento lateral.
- **Preservación intacta del diseño de computadora:** Cualquier ajuste, media query o regla de adaptación para celulares debe restringirse a `@media (max-width: ...)` sin modificar bajo ninguna circunstancia el diseño o dimensiones de la versión de escritorio (`@media (min-width: 1024px)`).
- **Vanilla CSS modular:** Sin Tailwind CSS. Todo ordenado en archivos `.css` limpios por componente.
- **Cumplimiento legal y privacidad digital:** NINGUNA casilla de consentimiento puede estar pre-marcada (Reglamento UE 2016/679 / RGPD Sentencia Planet49). El banner de cookies debe ofrecer opciones simétricas de aceptación y rechazo. La configuración de cookies debe permanecer accesible en todo momento desde el pie de página.

