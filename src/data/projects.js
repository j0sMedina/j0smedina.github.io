// To add a project, add an object here. The section renders whatever is in this list
// and alternates the layout automatically.
//
// screenshots: put .webp files in public/assets/projects/<id>/ and list them here.
// The first one is the main image. An empty list shows placeholders.
// status: 'live' | 'in-progress'

export const projects = [
  {
    id: 'puentes-fiscales',
    name: 'Puentes Fiscales',
    meta: { es: 'NAF · UNA Sarapiquí', en: 'NAF · UNA Sarapiquí' },
    status: 'live',
    context: {
      es: 'El Núcleo de Apoyo Fiscal de la UNA necesitaba ordenar sus citas de atención presencial y virtual.',
      en: "UNA's tax assistance office needed a clear way to manage in-person and online appointments.",
    },
    features: {
      es: [
        'Reserva de citas con confirmación por correo',
        'Panel interno con subusuarios y acceso por PIN',
        'Registro propio de citas e incidentes',
      ],
      en: [
        'Appointment booking with email confirmation',
        'Internal panel with sub-users and PIN access',
        'Its own record of appointments and incidents',
      ],
    },
    stack: ['Next.js', 'PostgreSQL', 'Google API', 'Vercel'],
    url: 'https://puentesfiscales.vercel.app',
    screenshots: [
      {
        src: 'assets/projects/puentes-fiscales/reserva.webp',
        alt: {
          es: 'Página de inicio de Puentes Fiscales con el horario de atención y el botón para solicitar una cita',
          en: 'Puentes Fiscales home page showing office hours and the button to request an appointment',
        },
      },
    ],
  },
  {
    id: 'hq-bienes-raices',
    name: 'H&Q Bienes Raíces',
    meta: { es: 'Bienes raíces · Sarapiquí', en: 'Real estate · Sarapiquí' },
    status: 'live',
    context: {
      es: 'Un catálogo de casas y terrenos en venta que el dueño pudiera actualizar solo, en minutos.',
      en: 'A listing site for houses and land for sale that the owner can update on his own in minutes.',
    },
    features: {
      es: [
        'Panel admin para publicar, retirar o marcar como vendida',
        'WhatsApp con mensaje según la propiedad',
        'Ubicación exacta con mapa satelital',
      ],
      en: [
        'Admin panel to publish, remove or mark as sold',
        'WhatsApp button with a message for each property',
        'Exact location on a satellite map',
      ],
    },
    stack: ['React', 'TypeScript', 'Tailwind', 'Hono', 'Cloudflare'],
    url: 'https://hqbienesraices.jmirandaqm.workers.dev',
    screenshots: [
      {
        src: 'assets/projects/hq-bienes-raices/catalogo.webp',
        alt: {
          es: 'Catálogo de H&Q con filtros por tipo, ubicación y precio, y una propiedad disponible',
          en: 'H&Q catalog with filters by type, location and price, showing one available property',
        },
      },
      {
        src: 'assets/projects/hq-bienes-raices/propiedad.webp',
        alt: {
          es: 'Ficha de una casa en H&Q con fotografía, precio y ubicación',
          en: 'H&Q house listing with photo, price and location',
        },
      },
      {
        src: 'assets/projects/hq-bienes-raices/admin.webp',
        alt: {
          es: 'Panel de administración de H&Q con el resumen de propiedades y opciones para editar, retirar o cambiar el estado',
          en: 'H&Q admin panel with the property summary and options to edit, withdraw or change status',
        },
      },
      {
        src: 'assets/projects/hq-bienes-raices/zona.webp',
        alt: {
          es: 'Sección "Dónde estamos" de H&Q con el mapa satelital del cantón de Sarapiquí, Heredia',
          en: 'H&Q "Where we are" section with a satellite map of the Sarapiquí district, Heredia',
        },
      },
    ],
  },
]

export const statusLabels = {
  live: { es: 'En producción', en: 'Live' },
  'in-progress': { es: 'En desarrollo', en: 'In progress' },
}
