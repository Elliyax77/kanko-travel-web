import { createClient } from '@sanity/client';
import {
  agencyInfo,
  heroSlides,
  travelPackages,
  fullDaysList,
} from '../src/data/kankoData.js';

const projectId = process.env.SANITY_STUDIO_PROJECT_ID || process.env.VITE_SANITY_PROJECT_ID;
const dataset = process.env.SANITY_STUDIO_DATASET || process.env.VITE_SANITY_DATASET || 'production';
const token = process.env.SANITY_API_TOKEN || process.env.SANITY_AUTH_TOKEN;

if (!projectId || !token) {
  console.error('\n❌ ERROR: Debes proporcionar SANITY_STUDIO_PROJECT_ID y SANITY_API_TOKEN.');
  console.log('Ejemplo de uso en PowerShell:');
  console.log('  $env:SANITY_STUDIO_PROJECT_ID="tu_id"; $env:SANITY_API_TOKEN="tu_token"; node seed.js\n');
  process.exit(1);
}

const client = createClient({
  projectId,
  dataset,
  apiVersion: '2024-03-01',
  token,
  useCdn: false,
});

async function seed() {
  console.log(`\n🚀 Iniciando migración inicial hacia Sanity (${projectId} / ${dataset})...\n`);

  // 1. Agency Info
  console.log('1️⃣ Migrando Información de la Agencia...');
  await client.createOrReplace({
    _id: 'agencyInfo-kanko',
    _type: 'agencyInfo',
    name: agencyInfo.name,
    tagline: agencyInfo.tagline,
    whatsappNumber: agencyInfo.whatsappNumber,
    displayPhone: agencyInfo.displayPhone,
    email: agencyInfo.email,
    instagram: agencyInfo.instagram,
    instagramUrl: agencyInfo.instagramUrl,
    location: agencyInfo.location,
    yearsOfExperience: agencyInfo.yearsOfExperience,
    satisfiedTravelers: agencyInfo.satisfiedTravelers,
  });
  console.log('  ✓ Información de agencia lista.');

  // 2. Hero Slides
  console.log('\n2️⃣ Migrando Hero Slides...');
  for (let i = 0; i < heroSlides.length; i++) {
    const slide = heroSlides[i];
    await client.createOrReplace({
      _id: `heroSlide-${slide.id}`,
      _type: 'heroSlide',
      title: slide.title,
      subtitle: slide.subtitle,
      badge: slide.badge,
      price: slide.price,
      days: slide.days,
      imageUrl: slide.image,
      waMessage: slide.waMessage,
      order: i + 1,
    });
    console.log(`  ✓ Slide: ${slide.title}`);
  }

  // 3. Travel Packages
  console.log('\n3️⃣ Migrando Paquetes Internacionales...');
  for (let i = 0; i < travelPackages.length; i++) {
    const pkg = travelPackages[i];
    await client.createOrReplace({
      _id: `pkg-${pkg.id}`,
      _type: 'travelPackage',
      title: pkg.title,
      id: { _type: 'slug', current: pkg.id },
      category: pkg.category,
      destination: pkg.destination,
      country: pkg.country,
      duration: pkg.duration,
      price: pkg.price,
      badge: pkg.badge,
      flightIncluded: Boolean(pkg.flightIncluded),
      imageUrl: pkg.image,
      highlights: pkg.highlights,
      waMessage: pkg.waMessage,
      order: i + 1,
    });
    console.log(`  ✓ Paquete: ${pkg.title} ($${pkg.price})`);
  }

  // 4. Full Days
  console.log('\n4️⃣ Migrando Full Days...');
  for (let i = 0; i < fullDaysList.length; i++) {
    const fd = fullDaysList[i];
    await client.createOrReplace({
      _id: `fullDay-${fd.id}`,
      _type: 'fullDay',
      title: fd.title,
      price: fd.price,
      perPerson: fd.perPerson || 'por persona',
      duration: fd.duration || '1 Día Completo',
      imageUrl: fd.image,
      includes: fd.includes,
      waMessage: fd.waMessage,
      order: i + 1,
    });
    console.log(`  ✓ Full Day: ${fd.title}`);
  }

  console.log('\n✨ ¡MIGRACIÓN COMPLETADA CON ÉXITO! Todos los datos están en Sanity.\n');
}

seed().catch((err) => {
  console.error('\n❌ Ocurrió un error en la migración:', err);
  process.exit(1);
});
