// Consultas GROQ para Sanity CMS - Kanko Travel

export const TRAVEL_PACKAGES_QUERY = `*[_type == "travelPackage"] | order(order asc, _createdAt desc) {
  _id,
  id,
  title,
  category,
  destination,
  country,
  duration,
  price,
  badge,
  flightIncluded,
  image,
  imageUrl,
  highlights,
  description,
  itinerary,
  included,
  notIncluded,
  requirements,
  waMessage,
  order
}`;

export const HERO_SLIDES_QUERY = `*[_type == "heroSlide"] | order(order asc, _createdAt desc) {
  _id,
  id,
  badge,
  title,
  subtitle,
  price,
  days,
  country,
  destination,
  flightIncluded,
  image,
  imageUrl,
  description,
  itinerary,
  included,
  notIncluded,
  requirements,
  waMessage,
  order
}`;

export const FULL_DAYS_QUERY = `*[_type == "fullDay"] | order(order asc, _createdAt desc) {
  _id,
  id,
  title,
  price,
  perPerson,
  duration,
  country,
  destination,
  badge,
  image,
  imageUrl,
  includes,
  description,
  itinerary,
  included,
  notIncluded,
  requirements,
  waMessage,
  order
}`;

export const AGENCY_INFO_QUERY = `*[_type == "agencyInfo"][0] {
  name,
  tagline,
  kanji,
  kanjiMeaning,
  whatsappNumber,
  displayPhone,
  email,
  instagram,
  instagramUrl,
  location,
  yearsOfExperience,
  satisfiedTravelers
}`;
