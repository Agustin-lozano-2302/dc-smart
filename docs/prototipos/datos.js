// Contenido real de la landing (sale de src/content/siteContent.json y src/pages/index.astro).
// Lo comparten los tres prototipos para que la comparación sea solo de diseño.
window.DC = {
  frase: ['Tu rentabilidad,', 'nuestra gestión.'],
  bajada: 'Descubrí una nueva forma de gestionar tu información de manera simple, ágil y segura. Diseñamos un sistema para hacer tu experiencia más eficiente y ordenada.',
  negocios: {
    titulo: 'En DC Management acompañamos a empresas y emprendimientos con un enfoque integral de gestión.',
    texto: 'Brindamos un servicio continuo y personalizado que combina análisis, control y administración, adaptado a las necesidades reales de cada negocio.'
  },
  quienes: 'Con más de dos décadas de trayectoria, nos dedicamos a ofrecer soluciones integrales que optimizan la eficiencia y el rendimiento de las empresas. Especializados en dirección financiera y contable, nuevas tecnologías y soporte IT, trabajamos para asegurar la salud y continuidad de las empresas.',
  numeros: [
    { valor: 52, texto: 'Unidades de negocio' },
    { valor: 419, texto: 'Gestiones de RRHH' },
    { valor: 151861, texto: 'Órdenes procesadas' }
  ],
  servicios: [
    { t: 'Contabilidad', d: 'Registro contable, conciliaciones, balances e informes financieros.' },
    { t: 'Impuestos', d: 'Liquidación y presentación de obligaciones fiscales: IVA, IIBB, SICORE, cargas sociales.' },
    { t: 'Asesoramiento legal', d: 'Contratos, estatutos, normativa vigente y soporte jurídico corporativo.' },
    { t: 'Gestión de RRHH', d: 'Organización de equipos, roles, estructuras y procesos internos.' },
    { t: 'Liquidación de haberes', d: 'Cálculo, liquidación y emisión de sueldos. Cumplimiento sindical.' },
    { t: 'Controles internos', d: 'Diseño e implementación de sistemas de control adaptados a cada empresa.' },
    { t: 'Auditoría operativa', d: 'Revisión de procesos, detección de riesgos y oportunidades de mejora.' },
    { t: 'Costos', d: 'Análisis y seguimiento por áreas, productos o unidades de negocio.' },
    { t: 'Recursos e infraestructura', d: 'Evaluación y planificación de recursos materiales y humanos.' },
    { t: 'Control documental', d: 'Organización, digitalización y trazabilidad de documentación clave.' }
  ],
  unidades: [
    { t: 'DC Smart', d: 'Transformación digital: herramientas propias que agilizan procesos, ordenan los datos y generan reportes dinámicos.', href: 'dc-smart.html' },
    { t: 'DC Legales', d: 'López Libardi Abogados: contratos, estatutos, normativa vigente y soporte jurídico corporativo.', href: '/dc-legal' }
  ],
  direccion: [
    { n: 'Diego Calderón', r: 'CEO', f: '/images/diego.webp' },
    { n: 'Max Martinez', r: 'CTO', f: '/images/max.png' }
  ],
  legales: [
    { n: 'Genoveva López Libardi', r: 'Legales', f: '/images/geno.jpg' },
    { n: 'Silvia Analía Torres', r: 'Legales', f: '/images/silvia.png' },
    { n: 'María Antonella Aguirre', r: 'Legales', f: '/images/maria.png' }
  ],
  equipo: [
    { n: 'Nahuel Lencinas', r: 'Gestión de Costos', f: '/images/equipo/nahuel-lencinas.webp' },
    { n: 'Estefania Guzman', r: 'Gestora de Oficina', f: '/images/equipo/estefania-guzman.webp' },
    { n: 'Anaxi Melgarejo', r: 'Analista de Datos', f: '/images/anaxi melgarejo - analista de datos.jpeg' },
    { n: 'Jorge Herrera', r: 'Auditor', f: '/images/jorge herrera - auditor.jpeg' },
    { n: 'Agustin Lozano', r: 'Desarrollador', f: '/images/equipo/agustin-lozano.webp' },
    { n: 'Carolina Mora', r: 'Auditora', f: '/images/equipo/carolina-mora.webp' },
    { n: 'Daniela Mora', r: 'Gestión de Clientes', f: '/images/equipo/daniela-mora.webp' },
    { n: 'Gladys Gonzalez', r: 'Recursos Humanos', f: '/images/equipo/gladys-gonzalez.webp' },
    { n: 'Guillermo Llanos', r: 'Tesorería', f: '/images/guille llanos - tesorero.jpeg' },
    { n: 'Noralba Meza', r: 'Tesorería', f: '/images/equipo/noralba-meza.webp' },
    { n: 'Debora Benitez', r: 'Auditora', f: '/images/equipo/debora-benitez.webp' },
    { n: 'Gabriela Malachane', r: 'Analista de Datos', f: '/images/equipo/gabriela-malachane.webp' },
    { n: 'Ana Corra', r: 'RRHH', f: '/images/equipo/ana-corra.webp' },
    { n: 'Gabriela Crippa', r: 'Reportería', f: '/images/equipo/gabriela-crippa.webp' },
    { n: 'Genesis Quintero', r: 'Reportería', f: '/images/equipo/genesis-quintero.webp' },
    { n: 'Guadalupe Escobar', r: 'Reportería', f: '/images/equipo/guadalupe-escobar.webp' },
    { n: 'Julia Bardinella', r: 'Costos', f: '/images/equipo/julia-bardinella.webp' },
    { n: 'Julio Benitez', r: 'Auditoría', f: '/images/equipo/julio-benitez.webp' },
    { n: 'Jacqueline Benitez', r: 'Auditoría', f: '/images/equipo/jacqueline-benitez.webp' },
    { n: 'Andrea Panza', r: 'Responsable RRHH', f: '' },
    { n: 'Jimena Eceiza', r: 'Auditoría Externa', f: '' }
  ],
  clientes: ['aldos.png', 'ancora.png', 'basa.webp', 'basa2.webp', 'chd.webp', 'evelia.webp', 'galgos.webp', 'grand.webp', 'grandanzon.webp', 'laalacena.webp', 'lafuerza.png', 'lucero.webp', 'mona.webp', 'revolver.png', 'roma.png', 'sandwich.webp', 'tiamo.webp', 'togca.webp', 'togpi.webp', '3monos.png', 'ada.png', 'condarco.jpg', 'la-uat.jpg', 'nicky.jpg', 'tita.jpg'].map(function (f) { return '/images/negocios/' + f; }),
  alianzas: [
    { n: 'TapTap', f: '/images/alianzas/tap-tap.png', href: 'https://taptapchef.com.ar/' },
    { n: 'Flow-int', f: '/images/alianzas/flowuuint.svg', href: 'https://www.flow-int.com/' },
    { n: 'Rivemus', f: '/images/alianzas/rivemus.svg', href: '' },
    { n: 'Jumav', f: '/images/alianzas/jumav.png', href: 'http://jumavservices.com/' },
    { n: 'Ad-Cap', f: '/images/alianzas/Adcap.svg', href: 'https://www.ad-cap.com.ar/' },
    { n: 'Grupo Victum', f: '/images/alianzas/grupo-victum.jpg', href: 'https://www.instagram.com/grupo.victum/' },
    { n: 'Escribanía Urresti', f: '/images/alianzas/urresti.gif', href: '' }
  ],
  integraciones: [
    { n: 'Fudo', f: '/images/alianzas/fudo.svg' },
    { n: 'TapTap', f: '/images/alianzas/tap-tap.png' },
    { n: 'Nammu', f: '/images/alianzas/nammu.webp' },
    { n: 'WooCommerce', f: '/images/alianzas/woo.svg' },
    { n: 'Mercado Libre', f: '/images/alianzas/mercado.webp' },
    { n: 'Shopify', f: '/images/alianzas/shopify.svg' },
    { n: 'Flexxus', f: '/images/alianzas/flexxus.png' },
    { n: 'ARCA', f: '/images/alianzas/arca.jpg' },
    { n: 'Tienda Nube', f: '/images/alianzas/tienda-nube.svg' },
    { n: 'Provincia', f: '/images/alianzas/provincia.png' },
    { n: 'VTEX', f: '/images/alianzas/vtex.svg' }
  ],
  contacto: {
    direccion: 'Av. Luis María Campos 1161, Buenos Aires, Argentina',
    telefono: '+54 9 11 4086-3066',
    whatsapp: 'https://wa.me/5491140863066',
    mail: 'info@dcmanagement.com.ar'
  },
  logo: '/images/home/logo-home-header.png'
};

// Ayudas comunes
window.DCu = {
  iniciales: function (n) { return n.split(' ').map(function (p) { return p[0]; }).slice(0, 2).join(''); },
  miles: function (v) { return Math.round(v).toLocaleString('es-AR'); },
  sinMovimiento: window.matchMedia('(prefers-reduced-motion: reduce)').matches
};
