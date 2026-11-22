import { createClient } from '@sanity/client';
import { createImageUrlBuilder } from '@sanity/image-url';

export const projectId = import.meta.env.VITE_SANITY_PROJECT_ID || '';
export const dataset = import.meta.env.VITE_SANITY_DATASET || 'production';
export const apiVersion = import.meta.env.VITE_SANITY_API_VERSION || '2024-03-01';

// Valida si el proyecto de Sanity fue configurado con un ID real
export const isSanityConfigured = Boolean(
  projectId && 
  projectId.trim() !== '' && 
  projectId !== 'tu_project_id_aqui'
);

export const client = isSanityConfigured
  ? createClient({
      projectId,
      dataset,
      apiVersion,
      useCdn: true,
    })
  : null;

const imageBuilder = isSanityConfigured && client ? createImageUrlBuilder(client) : null;

/**
 * Resuelve la URL de una imagen.
 * - Si es un asset de Sanity, devuelve el builder de @sanity/image-url.
 * - Si es una URL directa (Unsplash u otra), devuelve el string.
 */
export function urlFor(source) {
  if (!source) return '';
  if (typeof source === 'string') return source;
  if (source.asset && source.asset._ref && imageBuilder) {
    return imageBuilder.image(source).auto('format').fit('max');
  }
  if (source.imageUrl) return source.imageUrl;
  if (source.url) return source.url;
  return '';
}
