// To add a project, add an object here. The section renders whatever is in this list
// and alternates the layout automatically.
//
// screenshots: put .webp files in public/assets/projects/<id>/ and list them here.
// The first one is the main image. An empty list shows placeholders.
// status: 'live' | 'in-progress'
// caseStudy (optional): { decisions: [{ title, text }], stackNote?, result } shown under "View full case".

export const projects = [
  {
    id: 'puentes-fiscales',
    name: 'Puentes Fiscales',
    meta: { es: 'NAF · UNA Sarapiquí', en: 'NAF · UNA Sarapiquí' },
    status: 'live',
    context: {
      es: 'El equipo del NAF gestionaba las solicitudes con un formulario de Google y un solo correo compartido, y el proceso era lento. Buscaban ordenar las citas, automatizar fechas y reuniones, tener la información en un solo lugar y poder darse a conocer.',
      en: 'The NAF team handled requests through a Google Form and a single shared inbox, and the process was slow. They wanted to organize appointments, automate dates and meetings, keep the information in one place and make themselves known.',
    },
    features: {
      es: [
        'Reserva de citas con confirmación por correo',
        'Panel interno con subusuarios y acceso por PIN',
        'Registro propio de citas e incidentes',
        'Landing de presentación y panel para publicar noticias e información del NAF',
      ],
      en: [
        'Appointment booking with email confirmation',
        'Internal panel with sub-users and PIN access',
        'Its own record of appointments and incidents',
        'Landing page and a panel to publish NAF news and information',
      ],
    },
    caseStudy: {
      decisions: [
        {
          title: { es: 'Roles con jerarquía y un PIN por persona', en: 'Role hierarchy and a PIN per person' },
          text: {
            es: 'El equipo sigue trabajando desde un mismo correo, así que cada integrante entra con su PIN. El profesor tiene más autoridad: agrega o desactiva usuarios, reinicia PIN olvidados y revisa los registros de quién hizo qué. Los estudiantes se dedican a su trabajo sin riesgo de desactivar a alguien o tocar algo por accidente. Por encima hay un usuario maestro que, si el profesor se va, lo desactiva y crea al siguiente responsable del NAF.',
            en: 'The team still works from a single shared email, so each member signs in with their own PIN. The professor has more authority: adding or deactivating users, resetting forgotten PINs and reviewing logs of who did what. Students focus on their work with no risk of deactivating anyone or changing something by accident. Above them sits a master user who, if the professor leaves, deactivates them and creates the next person in charge of the NAF.',
          },
        },
        {
          title: { es: 'Gestión de citas y presencia pública, en uno', en: 'Appointments and public presence, in one' },
          text: {
            es: 'El formulario de Google era incómodo, y el equipo también quería darse a conocer. Uní ambas necesidades: se agiliza el trabajo manual y, de paso, la gente los encuentra más fácil junto con su información.',
            en: 'The Google Form was awkward to use, and the team also wanted to make themselves known. I combined both needs: the manual work gets faster, and people can find them more easily along with their information.',
          },
        },
        {
          title: { es: 'Desactivar usuarios en vez de borrarlos', en: 'Deactivate users instead of deleting them' },
          text: {
            es: 'Cuando alguien se va, su usuario se desactiva y no se borra, para no perder las notas y comentarios que dejó en los casos. Si hace falta, se activa un usuario nuevo. Aplica a estudiantes y al profesor, este último a través del usuario maestro.',
            en: "When someone leaves, their account is deactivated rather than deleted, so the notes and comments they left on cases aren't lost. A new user can be activated if needed. This applies to students and to the professor, the latter through the master user.",
          },
        },
        {
          title: { es: 'Preguntar antes de publicar', en: 'Ask before publishing' },
          text: {
            es: 'Antes de lanzar, consulté con TI de la UNA si la universidad permitía este tipo de plataformas y pedí permiso para usar los logos de la sede de Sarapiquí. También hice reuniones con el equipo para mostrar avances y recoger sugerencias.',
            en: 'Before launching, I checked with the UNA IT department that the university allowed this kind of platform and asked permission to use the Sarapiquí campus logos. I also held meetings with the team to show progress and gather suggestions.',
          },
        },
      ],
      stackNote: {
        es: 'Stack: el que ya conocía por proyectos de aprendizaje anteriores y con el que me sentía más cómodo. Vercel fue posible porque el proyecto no tiene fines de lucro.',
        en: 'Stack: the one I already knew from earlier learning projects and felt most comfortable with. Vercel was possible because the project is non-profit.',
      },
      result: {
        es: 'Antes, el NAF solo se conocía por reuniones. Hoy la landing presenta quiénes son y, desde su panel administrativo, publican noticias, actividades e información general sobre su trabajo en la universidad. Además gestionan observaciones, notas y el estado de cada caso en un solo lugar, de forma más visual. Tienen más visibilidad.',
        en: 'Before, the NAF was known only through meetings. Today the landing page presents who they are and, from their admin panel, they publish news, activities and general information about their work at the university. They also manage observations, notes and the status of each case in one place, in a more visual way. They have greater visibility.',
      },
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
      es: 'Una empresa familiar de Sarapiquí vio la oportunidad de entrar al sector de bienes raíces, pero no tenía un lugar donde mostrar sus terrenos y casas ni darse a conocer.',
      en: 'A family business in Sarapiquí saw the chance to move into real estate, but had no place to showcase its land and houses or make itself known.',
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
    caseStudy: {
      decisions: [
        {
          title: { es: 'Investigar antes de construir', en: 'Research before building' },
          text: {
            es: 'Antes de construir, investigué qué necesitaba la empresa y qué le daría comodidad al usarlo. El resultado fue una página de anuncios clara, sin CRM, pagos ni cuentas de clientes, y hasta hoy no ha generado quejas.',
            en: "Before building, I researched what the business needed and what would make it comfortable to use. The result was a clear listings site, without a CRM, payments or customer accounts, and so far it hasn't drawn any complaints.",
          },
        },
        {
          title: { es: 'El sistema es del cliente', en: 'The system belongs to the client' },
          text: {
            es: 'Las cuentas quedaron a nombre del cliente porque el sistema es suyo. Si algún día quiere seguir con otro programador, el código está documentado para que pueda hacerlo.',
            en: "The accounts are in the client's name because the system is his. If he ever wants to work with another developer, the code is documented so he can.",
          },
        },
        {
          title: { es: 'Todo en Cloudflare, por costo', en: 'Everything on Cloudflare, for cost' },
          text: {
            es: 'El cliente buscaba una opción económica y sin tener que manejar tres cuentas distintas. Descarté otras alternativas porque el plan gratuito de Vercel no admite uso comercial y Cloudflare sí. Con una sola cuenta se gestionan la base de datos (D1), las imágenes (R2), el hosting y, a futuro, el dominio.',
            en: "The client wanted a low-cost option without juggling three separate accounts. I ruled out other options because Vercel's free plan doesn't allow commercial use and Cloudflare's does. A single account covers the database (D1), the images (R2), the hosting and, later, the domain.",
          },
        },
      ],
      result: {
        es: 'Entregado y en uso. Ya hay una casa publicada y más propiedades en espera de firmar contrato. El cliente me comentó que está muy satisfecho y que no se ve trabajando esta página con otra persona.',
        en: "Delivered and in use. One house is already published, with more properties awaiting contract signing. The client told me he is very satisfied and can't see himself working on this site with anyone else.",
      },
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
