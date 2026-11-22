export default {
  name: 'agencyInfo',
  title: 'Configuración de la Agencia & WhatsApp',
  type: 'document',
  icon: () => '⚙️',
  fields: [
    {
      name: 'name',
      title: 'Nombre Comercial',
      type: 'string',
      initialValue: 'Kanko Travel',
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'tagline',
      title: 'Lema / Eslogan',
      type: 'string',
      initialValue: 'Agencia de Viajes • Experiencias & Destinos Mundiales',
    },
    {
      name: 'whatsappNumber',
      title: 'Número WhatsApp para reservas (solo números, con código de país)',
      type: 'string',
      description: 'Sin signos "+" ni espacios. Ej: 584120000000 (este número recibe todos los clics de cotización).',
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'displayPhone',
      title: 'Teléfono con formato visible para el público',
      type: 'string',
      description: 'Ej: +58 (412) 000-0000',
    },
    {
      name: 'email',
      title: 'Correo Electrónico de Contacto',
      type: 'string',
      description: 'Ej: contacto@kankotravel.com',
    },
    {
      name: 'instagram',
      title: 'Usuario de Instagram',
      type: 'string',
      description: 'Ej: @kankotravel',
    },
    {
      name: 'instagramUrl',
      title: 'Enlace completo a Instagram',
      type: 'url',
      description: 'Ej: https://instagram.com/kankotravel',
    },
    {
      name: 'location',
      title: 'Ubicación física / Ciudad',
      type: 'string',
      initialValue: 'Caracas, Venezuela • Operador Internacional',
    },
    {
      name: 'yearsOfExperience',
      title: 'Años de Experiencia (para modales y footer)',
      type: 'string',
      initialValue: '6+ años',
    },
    {
      name: 'satisfiedTravelers',
      title: 'Viajeros felices atendidos',
      type: 'string',
      initialValue: '+4,500 viajeros felices',
    },
  ],
  preview: {
    select: {
      title: 'name',
      subtitle: 'displayPhone',
    },
  },
};
