import {
  Boxes,
  CalendarDays,
  Download,
  ShieldCheck,
  Shirt,
  Smartphone,
} from 'lucide-react'

// Proyectos para negocios reales. Las imágenes están en public/projects.
// Usa `link` si se puede visitar, o `privateNote` si el sistema es privado.
export const clientProjects = [
  {
    id: 'cocina-y-tradicion',
    business: 'Restaurante Cocina y Tradición',
    title: 'Catálogo digital',
    description:
      'El restaurante necesitaba mostrar sus productos en línea. Le hice un catálogo que se hojea como un libro, desde el celular o el computador, y que lleva al cliente directo a WhatsApp para cotizar.',
    highlights: [
      'Platos con foto, descripción y precio',
      'Índice para ir directo a cada sección',
      'Botón para cotizar cada plato por WhatsApp',
    ],
    images: [
      { src: '/projects/cocina-indice.webp', label: 'Índice', alt: 'Catálogo de Cocina y Tradición abierto en el índice y el tamal valluno' },
      { src: '/projects/cocina-platos.webp', label: 'Platos', alt: 'Páginas del catálogo con tamal tolimense y almuerzos ejecutivos' },
      { src: '/projects/cocina-temporada.webp', label: 'Temporada', alt: 'Páginas del catálogo con rollo de carne y pernil horneado' },
      { src: '/projects/cocina-portada.webp', label: 'Portada', alt: 'Portada del catálogo de Cocina y Tradición' },
    ],
    tags: ['React', 'Vite', 'Tailwind CSS'],
    link: 'https://cocinaytradicion.netlify.app',
    linkLabel: 'Ver catálogo',
  },
  {
    id: 'yumbileta',
    business: 'Yumbileta, paletas y waffles',
    title: 'Sistema de ventas',
    description:
      'El local llevaba en Excel la cuenta de lo que vendía. Le hice una aplicación web donde la caja registra cada venta tocando los productos, y el historial y los totales se llenan solos.',
    highlights: [
      'Cobro con cálculo automático de la devuelta',
      'Resumen por producto, forma de pago y día',
      'Descarga de las ventas en Excel',
      'Usuarios con permisos de administrador o vendedor',
    ],
    images: [
      { src: '/projects/yumbileta-vender.webp', label: 'Vender', alt: 'Pantalla de venta de Yumbileta con la cuenta y la devuelta' },
      { src: '/projects/yumbileta-resumen.webp', label: 'Resumen', alt: 'Resumen de ventas de siete días por producto, forma de pago y día' },
      { src: '/projects/yumbileta-ventas.webp', label: 'Ventas', alt: 'Historial de ventas con fecha, productos, forma de pago y valor' },
      { src: '/projects/yumbileta-productos.webp', label: 'Productos', alt: 'Lista de productos con categoría y precio' },
    ],
    tags: ['JavaScript', 'Supabase', 'PostgreSQL'],
    privateNote:
      'Es un sistema interno, solo para el equipo del local. Las imágenes usan datos de ejemplo.',
  },
]

// Proyectos destacados: se muestran en su propia sección, antes del resto.
export const featuredProjects = [
  {
    id: 'centinela',
    title: 'Centinela',
    subtitle: 'Escáner modular de vulnerabilidades',
    description:
      'Herramienta de ciberseguridad para auditar entornos autorizados: aplicaciones web, red e infraestructura, sistemas operativos, apps móviles, dispositivos IoT y dependencias de software. Clasifica cada hallazgo por severidad según CVSS v3 y genera informes HTML, JSON, Markdown y SARIF. Incluye un panel web multiusuario donde un super usuario aprueba qué activos puede analizar cada persona.',
    highlights: [
      'Módulos web, red, IoT, sistema, móvil y dependencias',
      'Severidad CVSS 3.1 con referencias a CWE y OWASP',
      'Control de alcance: nada se escanea sin autorización',
      'Integración CI/CD con SARIF y GitHub Code Scanning',
    ],
    icon: ShieldCheck,
    tags: ['Python', 'FastAPI', 'React', 'TypeScript', 'Supabase'],
    link: 'https://centinela-panel-xzwf.onrender.com',
    linkLabel: 'Ver Centinela',
  },
]

// Reemplaza `image` por la ruta de una captura real (ej. '/projects/inventario.png').
// Si lo dejas en null, la tarjeta muestra un placeholder azul con el ícono.
export const projects = [
  {
    id: 'inventario',
    title: 'Defini - Sistema de gestión de inventario',
    description:
      'Control de stock en tiempo real con alertas de reposición, historial de movimientos y reportes exportables. Diseñado para ejecución local, garantizando la continuidad operativa del negocio incluso sin conexión a internet o ante cortes de energía.',
    image: null,
    icon: Boxes,
    tags: ['React', 'Django', 'PostgreSQL'],
    github: 'https://github.com/hbrandon1116/Defini',
    demo: null,
  },
  {
    id: 'eventos',
    title: 'Plataforma de eventos',
    description:
      'Creación de eventos, registro de asistentes y check-in con código QR, con panel de métricas para organizadores.',
    image: null,
    icon: CalendarDays,
    tags: ['React', 'TypeScript', 'Supabase'],
    github: 'https://github.com/Grupo-9-PI',
    demo: 'https://frontend-eventos-pi-seven.vercel.app',
  },
  {
    id: 'finanzas-app',
    title: 'FinalFinancy - App de finanzas personales (Android)',
    description:
      'App móvil para registrar ingresos y gastos por categoría, controlar presupuestos mensuales y ver gráficos de a dónde va tu dinero. Descarga el APK e instálalo directamente en tu teléfono Android.',
    image: null,
    icon: Smartphone,
    tags: ['React Native', 'Expo', 'Android'],
    github: null,
    demo: 'https://expo.dev/accounts/brandinz10/projects/app-finanzas/builds/714baabe-77e8-4bb4-820d-3951de00502e',
    demoLabel: 'Descargar APK',
    demoIcon: Download,
    demoRel: 'noopener noreferrer',
  },
  {
    id: 'sprites',
    title: 'Sprites - App para organizar tu armario',
    description:
      'App móvil y web para digitalizar tu armario: fotografía tus prendas y accesorios, arma outfits, registra cada vez que los usas y descubre cuáles son tus prendas más usadas y las olvidadas. Incluye cuentas con roles de administrador y una función de IA para generar la imagen del outfit y sugerir combinaciones.',
    image: null,
    icon: Shirt,
    tags: ['React Native', 'Expo', 'TypeScript', 'Supabase'],
    github: null,
    demo: 'https://expo.dev/accounts/brandinz10/projects/app-ropa/builds/d1781964-1cb1-49a4-b986-ffcd3cb31425',
    demoLabel: 'Descargar APK',
    demoIcon: Download,
    demoRel: 'noopener noreferrer',
    web: 'https://sprites-keoy7mvfw-si-c353.vercel.app',
    webLabel: 'Ver app web',
  },
]
