export default {
  name: 'travelPackage',
  title: 'Paquetes Internacionales',
  type: 'document',
  icon: () => '✈️',
  fields: [
    {
      name: 'title',
      title: 'Nombre del Paquete',
      type: 'string',
      description: 'Ej: Japón Esencial & Ruta del Té, Joyas de Europa...',
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'id',
      title: 'ID / Código único (sin espacios)',
      type: 'slug',
      description: 'Haz clic en "Generate" para crearlo automáticamente desde el título.',
      options: {
        source: 'title',
        maxLength: 96,
      },
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'category',
      title: 'Categoría de Viaje',
      type: 'string',
      options: {
        list: [
          { title: 'Japón & Asia', value: 'asia' },
          { title: 'Europa', value: 'europa' },
          { title: 'Caribe & Playas', value: 'caribe' },
          { title: 'Full Days', value: 'fulldays' },
          { title: 'Boletos & Visas', value: 'vuelos' },
        ],
        layout: 'radio',
      },
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'destination',
      title: 'Destinos / Ciudades',
      type: 'string',
      description: 'Ej: Tokio, Kioto, Osaka & Nara',
    },
    {
      name: 'country',
      title: 'País o Región',
      type: 'string',
      description: 'Ej: Japón, Europa Multidestino, República Dominicana...',
    },
    {
      name: 'duration',
      title: 'Duración del Viaje',
      type: 'string',
      description: 'Ej: 10 Días / 9 Noches',
    },
    {
      name: 'price',
      title: 'Precio referencial en USD ($)',
      type: 'string',
      description: 'Solo el número o monto. Ej: 2,350',
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'badge',
      title: 'Etiqueta o Distintivo (Badge)',
      type: 'string',
      description: 'Ej: DESTACADO VIP, MÁS VENDIDO, LUNA DE MIEL...',
    },
    {
      name: 'flightIncluded',
      title: '¿Incluye vuelo aéreo?',
      type: 'boolean',
      description: 'Activa si el paquete ya contempla boletos de avión.',
      initialValue: true,
    },
    {
      name: 'image',
      title: 'Foto Principal del Paquete',
      type: 'image',
      description: 'Sube la foto del destino. Puedes ajustar el foco central (hotspot).',
      options: {
        hotspot: true,
      },
    },
    {
      name: 'imageUrl',
      title: 'O bien URL directa de imagen (opcional)',
      type: 'url',
      description: 'Por si prefieres enlazar una foto externa (ej: Unsplash) en lugar de subir archivo.',
    },
    {
      name: 'highlights',
      title: 'Inclusiones Clave (Puntos destacados)',
      type: 'array',
      of: [{ type: 'string' }],
      description: 'Lista de lo que incluye. Ej: "Pase Shinkansen ilimitado", "Hotel 4★ con desayuno buffet"...',
    },
    {
      name: 'waMessage',
      title: 'Mensaje de WhatsApp predeterminado',
      type: 'text',
      rows: 2,
      description: 'Texto que se abrirá en el WhatsApp del cliente cuando haga clic en "Cotizar por WhatsApp".',
    },
    {
      name: 'order',
      title: 'Orden de aparición (número)',
      type: 'number',
      description: '1 para que aparezca de primero, 2 de segundo, etc.',
      initialValue: 10,
    },
  ],
  preview: {
    select: {
      title: 'title',
      subtitle: 'destination',
      price: 'price',
      media: 'image',
    },
    prepare({ title, subtitle, price, media }) {
      return {
        title,
        subtitle: `${subtitle || ''} • $${price || ''}`,
        media,
      };
    },
  },
};
