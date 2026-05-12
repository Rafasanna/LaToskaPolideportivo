export const siteConfig = {
  name: "La Toska",
  subtitle: "Tu punto de encuentro deportivo",
  description:
    "Fútbol, pádel, gimnasio y cantina en Alberdi 3800, Concepción del Uruguay.",
  address: "Alberdi 3800, Concepción del Uruguay",
  hours: "Abierto todos los días",
  instagram: "https://www.instagram.com/latoskacdu/",
  tags: ["Fútbol", "Pádel", "Gym", "Cantina"],
  links: {
    padel: "https://clubo.com.ar/clubs/latoskapadel-er",
    futbol: "https://clubo.com.ar/clubs/latoskafutbol-er",
    gym: "https://latoska.cdelu.com.ar/registro",
    whatsapp: "https://wa.me/5493442311384",
    footballSchool: "https://wa.me/5491133168307",
    padelClasses: "https://wa.me/5493442459486",
    salon: "https://wa.me/5493442311384?text=Hola%20La%20Toska%2C%20quiero%20consultar%20disponibilidad%20para%20reservar%20el%20sal%C3%B3n.",
    maps:
      "https://www.google.com/maps/search/?api=1&query=Alberdi%203800%2C%20Concepci%C3%B3n%20del%20Uruguay",
  },
  highlights: [
    { label: "Gym", icon: "dumbbell", tone: "gym", href: "https://latoska.cdelu.com.ar/registro" },
    { label: "Cantina", icon: "menu", tone: "cantina", href: "https://wa.me/5493442311384?text=Hola%20La%20Toska%2C%20quiero%20consultar%20el%20men%C3%BA%20de%20cantina." },
    { label: "Pádel", icon: "racket", tone: "padel", href: "https://clubo.com.ar/clubs/latoskapadel-er" },
    { label: "Fútbol", icon: "ball", tone: "football", href: "https://clubo.com.ar/clubs/latoskafutbol-er" },
    { label: "Ubicación", icon: "pin", tone: "location", href: "https://www.google.com/maps/search/?api=1&query=Alberdi%203800%2C%20Concepci%C3%B3n%20del%20Uruguay" },
  ],
  quickLinks: [
    {
      title: "Reservar pádel",
      description: "Elegí día y horario para tu cancha.",
      action: "Turnos",
      icon: "racket",
      href: "https://clubo.com.ar/clubs/latoskapadel-er",
    },
    {
      title: "Reservar fútbol",
      description: "Consultá disponibilidad y organizá el partido.",
      action: "Reservar",
      icon: "ball",
      href: "https://clubo.com.ar/clubs/latoskafutbol-er",
    },
    {
      title: "Registro GYM",
      description: "Sumate al espacio de entrenamiento.",
      action: "Inscribirme",
      icon: "dumbbell",
      href: "https://latoska.cdelu.com.ar/registro",
    },
    {
      title: "WhatsApp",
      description: "Hablá con el equipo de La Toska.",
      action: "Escribir",
      icon: "phone",
      href: "https://wa.me/5493442311384",
    },
    {
      title: "Reservas salón",
      description: "Consultá disponibilidad para eventos.",
      action: "Consultar",
      icon: "menu",
      href: "https://wa.me/5493442311384?text=Hola%20La%20Toska%2C%20quiero%20consultar%20disponibilidad%20para%20reservar%20el%20sal%C3%B3n.",
    },
    {
      title: "Cómo llegar",
      description: "Abrí la ubicación en Google Maps.",
      action: "Ver mapa",
      icon: "pin",
      href:
        "https://www.google.com/maps/search/?api=1&query=Alberdi%203800%2C%20Concepci%C3%B3n%20del%20Uruguay",
    },
  ],
  featureSections: [
    {
      title: "Pádel",
      eyebrow: "Cancha azul",
      text: "Reservá tu cancha de manera rápida y simple.",
      button: "Reservar pádel",
      href: "https://clubo.com.ar/clubs/latoskapadel-er",
      icon: "racket",
      tone: "padel",
    },
    {
      title: "Fútbol",
      eyebrow: "Césped y amigos",
      text: "Consultá disponibilidad y reservá tu turno.",
      button: "Reservar fútbol",
      href: "https://clubo.com.ar/clubs/latoskafutbol-er",
      icon: "ball",
      tone: "football",
    },
    {
      title: "Gimnasio",
      eyebrow: "Entrenamiento",
      text: "Registrate y formá parte del espacio de entrenamiento.",
      button: "Registro GYM",
      href: "https://latoska.cdelu.com.ar/registro",
      icon: "dumbbell",
      tone: "gym",
    },
  ],
  menu: [
    "Pizza muzzarella",
    "Pizza especial",
    "Pizza Roquefort",
    "Sándwich bondiola",
    "Sándwich matambre",
    "Pancho",
    "Hamburguesa simple",
    "Hamburguesa completa",
    "Tostados",
    "Papas fritas",
  ],
  programs: {
    footballSchool: {
      eyebrow: "Fútbol infantil",
      title: "Escuelita de fútbol",
      text: "Un espacio para aprender, jugar y crecer dentro del club.",
      professor: "Luciano Leguizamón “El negro”",
      contact: "+54 9 11 33168307",
      whatsapp: "https://wa.me/5491133168307",
      images: [
        {
          src: "/images/futbol-escuelita-cover.png",
          alt: "Placa de escuelita de fútbol infantil de La Toska",
        },
        {
          src: "/images/futbol-escuelita-info.png",
          alt: "Información de contacto de la escuelita de fútbol infantil",
        },
      ],
    },
    padelClasses: {
      eyebrow: "Clases de pádel",
      title: "Entrená con Diego Alba",
      text: "Clases individuales y grupales con foco en técnica, planteamiento táctico y gestión emocional.",
      professor: "Diego Alba",
      contact: "3442 459486",
      whatsapp: "https://wa.me/5493442459486",
      images: [
        {
          src: "/images/padel-clases-cover.png",
          alt: "Clases de pádel con Diego Alba en La Toska",
        },
        {
          src: "/images/padel-clases-info.png",
          alt: "Información de clases de pádel individuales y grupales",
        },
      ],
      details: ["Individuales y grupales", "Técnica", "Planteamiento táctico", "Gestión emocional"],
    },
    salon: {
      eyebrow: "Reservas salón",
      title: "Festejá en La Toska",
      text: "Nuestro quincho está disponible para cumpleaños, eventos privados y reuniones especiales.",
      whatsapp: "https://wa.me/5493442311384?text=Hola%20La%20Toska%2C%20quiero%20consultar%20disponibilidad%20para%20reservar%20el%20sal%C3%B3n.",
      details: ["Cumpleaños", "Eventos privados", "Reuniones especiales", "Espacios cerrados y abiertos"],
      images: [
        {
          src: "/images/salon-festeja.png",
          alt: "Mesa decorada para festejos en La Toska",
        },
        {
          src: "/images/salon-exterior.png",
          alt: "Exterior del quincho para eventos de La Toska",
        },
        {
          src: "/images/salon-entrada.png",
          alt: "Entrada vidriada del salón de La Toska",
        },
        {
          src: "/images/salon-interior.png",
          alt: "Interior del salón para eventos de La Toska",
        },
        {
          src: "/images/salon-cocina.png",
          alt: "Cocina y parrilla del salón de La Toska",
        },
      ],
    },
  },
};

export type QuickLink = (typeof siteConfig.quickLinks)[number];
export type FeatureSection = (typeof siteConfig.featureSections)[number];
