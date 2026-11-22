export default {
  name: 'heroSlide',
  title: 'Slider Principal (Hero)',
  type: 'document',
  icon: () => '🌄',
  fields: [
    {
      name: 'title',
      title: 'Título del Slide',
      type: 'string',
      description: 'Ej: Japón Fascinante: Tokio, Kioto & Monte Fuji',
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'subtitle',
      title: 'Subtítulo / Breve descripción',
      type: 'text',
      rows: 3,
      description: 'Texto descriptivo que cautiva al visitante.',
    },
    {
      name: 'badge',
      title: 'Distintivo Superior (Badge)',
      type: 'string',
      description: 'Ej: 🇯🇵 RUTA IMPERIAL ASIA, 🏰 CLÁSICO INTERNACIONAL...',
    },
    {
      name: 'price',
      title: 'Precio visible con símbolo',
      type: 'string',
      description: 'Ej: $2,490',
    },
    {
      name: 'days',
      title: 'Duración',
      type: 'string',
      description: 'Ej: 11 Días / 10 Noches',
    },
    {
      name: 'image',
      title: 'Foto de Fondo Panorámica',
      type: 'image',
      description: 'Imagen horizontal de alta calidad. Activa el hotspot para centrar el encuadre.',
      options: {
        hotspot: true,
      },
    },
    {
      name: 'imageUrl',
      title: 'O bien URL directa de imagen (opcional)',
      type: 'url',
    },
    {
      name: 'waMessage',
      title: 'Mensaje de WhatsApp para este destino',
      type: 'text',
      rows: 2,
    },
    {
      name: 'order',
      title: 'Posición en el carrusel (número)',
      type: 'number',
      description: '1 para el primer slide, 2 para el segundo, etc.',
      initialValue: 1,
    },
  ],
  preview: {
    select: {
      title: 'title',
      subtitle: 'price',
      media: 'image',
    },
  },
};
