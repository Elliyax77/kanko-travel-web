export default {
  name: 'fullDay',
  title: 'Full Days & Escapadas Cortas',
  type: 'document',
  icon: () => '🏝️',
  fields: [
    {
      name: 'title',
      title: 'Título del Full Day',
      type: 'string',
      description: 'Ej: Morrocoy VIP: Cayo Sombrero & Playuela, Isla Larga, Colonia Tovar...',
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'price',
      title: 'Precio por persona',
      type: 'string',
      description: 'Ej: $45, $40, $35...',
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'perPerson',
      title: 'Subtexto del precio',
      type: 'string',
      initialValue: 'por persona',
    },
    {
      name: 'duration',
      title: 'Duración',
      type: 'string',
      initialValue: '1 Día Completo',
    },
    {
      name: 'image',
      title: 'Foto del Full Day',
      type: 'image',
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
      name: 'includes',
      title: 'Servicios Incluidos',
      type: 'array',
      of: [{ type: 'string' }],
      description: 'Ej: Transporte ida y vuelta, lancha rápida, almuerzo playero, hidratación...',
    },
    {
      name: 'waMessage',
      title: 'Mensaje de WhatsApp',
      type: 'text',
      rows: 2,
    },
    {
      name: 'order',
      title: 'Orden de aparición',
      type: 'number',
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
