export type Project = {
  name: string
  category: string
  description: string
  /** Stack real: nombres de tecnología concretos. */
  technologies: string[]
  /**
   * Bullets breves de capacidad/arquitectura. Opcional: solo el proyecto
   * destacado los muestra, para no convertir la sección en un catálogo de
   * tecnologías.
   */
  highlights?: string[]
  /** Captura del proyecto (16:9), servida desde public/projects/. */
  image?: {
    src: string
    alt: string
  }
  /** Sin repositorio público en la tarjeta: no existe campo `github`. */
  cta?: {
    label: string
    href: string
  }
}

// El orden define la jerarquía visual: el primer proyecto es el destacado
// de la sección (ver Projects.tsx). No se agrega un campo `featured`.
// Solo llevan `cta` los proyectos que se pueden ver sin login ni errores.
export const projects: Project[] = [
  {
    name: 'Inconsciente en Pantuflas',
    category: 'Freelance · Sitio web editorial',
    description:
      'Sitio web para un espacio de psicología, cultura y educación de Rosario, declarado de interés municipal. Reúne el catálogo de cursos y el contenido educativo de la marca, con una estética de collage alineada a su Instagram, y lleva cada consulta directo a WhatsApp.',
    technologies: ['Astro', 'TypeScript', 'Tailwind CSS', 'Vercel'],
    highlights: [
      'Diseño propio a partir de un brief, un sistema de diseño y una guía de voz',
      'Catálogo de cursos desplegable y buscador de contenido con filtros',
      'Contacto por WhatsApp con mensaje precargado según el curso',
      'Pensado primero para celular, con muy poco JavaScript',
    ],
    image: {
      src: 'projects/iep.jpg',
      alt: 'Portada del sitio de Inconsciente en Pantuflas',
    },
    cta: {
      label: 'Ver sitio',
      href: 'https://inconscienteenpantuflas.vercel.app/',
    },
  },
  {
    name: 'Rentabilidad de alquileres',
    category: 'Producto propio · SaaS',
    description:
      'App web que calcula la rentabilidad anual de una propiedad con la cotización del dólar del día. Incluye cuentas de usuario, seguimiento de pagos reales y planes de suscripción cobrados con Mercado Pago.',
    technologies: ['React', 'TypeScript', 'Vite', 'Supabase', 'Mercado Pago', 'PWA'],
    image: {
      src: 'projects/rentabilidad.jpg',
      alt: 'Calculadora de rentabilidad de alquileres con un ejemplo de cálculo',
    },
    cta: {
      label: 'Ver app',
      href: 'https://rentabilidad-app-web.vercel.app/',
    },
  },
  {
    name: 'MIKA',
    category: 'AI · Document Intelligence',
    description:
      'Plataforma de IA generativa orientada a industrias reguladas, con capacidades de inteligencia documental, procesamiento de documentos y funcionalidades de análisis mediante IA. Mi participación estuvo enfocada en el desarrollo frontend.',
    technologies: ['React', 'TypeScript', 'Markdown', 'PDF.js'],
    // No es demo (sin acceso público): apunta al sitio oficial del producto.
    cta: {
      label: 'Sobre MIKA',
      href: 'https://gen-ia.io/es/mika',
    },
  },
  {
    name: 'Sistema Contable',
    category: 'Full Stack · Business Management',
    description:
      'Aplicación web de gestión contable y administrativa orientada a empresas, con módulos para clientes, productos, ventas, compras, cobros, proveedores, informes y gestión documental.',
    technologies: [
      'React 19',
      'TypeScript',
      'Vite',
      'Tailwind CSS',
      'shadcn/ui',
      'Supabase',
      'PostgreSQL',
    ],
    // Demo oculta hasta tener un usuario de prueba público (hoy solo muestra
    // el login). URL: https://sistema-contable-ecru.vercel.app/login
  },
  {
    name: 'Sistema de Stock',
    category: 'Inventory · E-commerce Operations',
    description:
      'Sistema de gestión de inventario y pedidos para una tienda, con control de stock por variantes, importación de órdenes desde PDF, gestión de pedidos personalizados y reportes de conciliación.',
    technologies: [
      'React 19',
      'TypeScript',
      'Vite',
      'Tailwind CSS',
      'Supabase',
      'PostgreSQL',
      'pdfjs-dist',
    ],
    // Demo oculta: la URL anterior era un deploy de preview de Vercel que ya
    // no existe. Volver a agregar `cta` con el dominio de producción.
  },
]
