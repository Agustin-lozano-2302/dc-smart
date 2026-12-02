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
    { valor: 224105, texto: 'Órdenes procesadas' }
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
    { n: 'Nahuel Lencinas', r: 'Costos', f: '/images/equipo/nahuel-lencinas.webp' },
    { n: 'Estefania Guzman', r: 'Gestora de Oficina', f: '/images/equipo/estefania-guzman.webp' },
    { n: 'Anaxi Melgarejo', r: 'Reporting', f: '/images/equipo/anaxi-melgarejo.webp' },
    { n: 'Jorge Herrera', r: 'Auditoría', f: '/images/equipo/jorge-herrera.webp' },
    { n: 'Agustin Lozano', r: 'Desarrollador', f: '/images/equipo/agustin-lozano.webp' },
    { n: 'Carolina Mora', r: 'Auditoría', f: '/images/equipo/carolina-mora.webp' },
    { n: 'Daniela Mora', r: 'Gestión de Clientes', f: '/images/equipo/daniela-mora.webp' },
    { n: 'Gladys Gonzalez', r: 'RRHH', f: '/images/equipo/gladys-gonzalez.webp' },
    { n: 'Guillermo Llanos', r: 'Tesorería', f: '/images/equipo/guillermo-llanos.webp' },
    { n: 'Noralba Meza', r: 'Tesorería', f: '/images/equipo/noralba-meza.webp' },
    { n: 'Debora Benitez', r: 'Auditoría', f: '/images/equipo/debora-benitez.webp' },
    { n: 'Gabriela Malachane', r: 'Reporting', f: '/images/equipo/gabriela-malachane.webp' },
    { n: 'Ana Corra', r: 'RRHH', f: '/images/equipo/ana-corra.webp' },
    { n: 'Gabriela Crippa', r: 'Reporting', f: '/images/equipo/gabriela-crippa.webp' },
    { n: 'Genesis Quintero', r: 'Reporting', f: '/images/equipo/genesis-quintero.webp' },
    { n: 'Guadalupe Escobar', r: 'Reporting', f: '/images/equipo/guadalupe-escobar.webp' },
    { n: 'Julia Bardinella', r: 'Costos', f: '/images/equipo/julia-bardinella.webp' },
    { n: 'Julio Benitez', r: 'Tesorería', f: '/images/equipo/julio-benitez.webp' },
    { n: 'Jacqueline Benitez', r: 'Auditoría', f: '/images/equipo/jacqueline-benitez.webp' },
    { n: 'Vicky Guzmán', r: 'Auditoría', f: '/images/equipo/victoria-guzman.webp' },
    { n: 'Andrea Panza', r: 'RRHH', f: '' },
    { n: 'Jimena Eceiza', r: 'Auditoría', f: '' }
  ],
  clientes: [
    { n: 'Tres Monos', f: '/images/negocios/claros/3monos.png', p: 4.33 },
    { n: 'ADA Café de Especialidad', f: '/images/negocios/claros/ada.png', p: 1.0 },
    { n: "Aldo's", f: '/images/negocios/claros/aldos.png', p: 5.25 },
    { n: 'CHD Arquitectos', f: '/images/negocios/claros/chd.png', p: 1.52 },
    { n: 'Evelia', f: '/images/negocios/claros/evelia.png', p: 3.62 },
    { n: 'Los Galgos', f: '/images/negocios/claros/galgos.png', p: 1.47 },
    { n: 'Bebop', f: '/images/negocios/claros/bebop.png', p: 0.99 },
    { n: 'Gran Bar Danzón', f: '/images/negocios/claros/grandanzon.png', p: 1.44 },
    { n: 'La Alacena', f: '/images/negocios/claros/laalacena.png', p: 0.8 },
    { n: 'La Fuerza', f: '/images/negocios/claros/lafuerza.png', p: 3.27 },
    { n: 'Club Lucero', f: '/images/negocios/claros/lucero.png', p: 2.21 },
    { n: 'Mona y Gallosi', f: '/images/negocios/claros/mona.png', p: 2.17 },
    { n: 'Revolver', f: '/images/negocios/claros/revolver.png', p: 5.13 },
    { n: 'Roma', f: '/images/negocios/claros/roma.png', p: 1.59 },
    { n: 'Latino Sandwich', f: '/images/negocios/claros/sandwich.png', p: 3.85 },
    { n: 'Tiamo', f: '/images/negocios/claros/tiamo.png', p: 1.88 },
    { n: "Togni's Café", f: '/images/negocios/claros/togca.png', p: 2.93 },
    { n: "Togni's", f: '/images/negocios/claros/togpi.png', p: 5.49 },
    { n: 'Condarco', f: '/images/negocios/claros/condarco.png', p: 1.0 },
    { n: 'La Uat', f: '/images/negocios/claros/la-uat.png', p: 1.07 },
    { n: '878', f: '/images/negocios/claros/878.png', p: 1.44 },
    { n: 'Tita La Vedette', f: '/images/negocios/claros/tita.png', p: 0.8 },
    { n: 'Astor Club', f: '/images/negocios/claros/astor.png', p: 3.86 },
    { n: 'Merci', f: '/images/negocios/claros/merci.png', p: 2.28 },
    { n: 'Picsa', f: '/images/negocios/claros/picsa.png', p: 1.03 },
    { n: 'La Sorellina', f: '/images/negocios/claros/sorellina.png', p: 0.99 },
    { n: 'Punto Mona', f: '/images/negocios/claros/puntomona.png', p: 1.46 },
    { n: 'Roa Bar', f: '/images/negocios/claros/roa.png', p: 4.6 },
    { n: 'Gris Gris', f: '/images/negocios/claros/grisgris.png', p: 0.74 },
    { n: 'Caprichito', f: '/images/negocios/claros/caprichito.png', p: 1.01, k: .72 },
    { n: 'El Pipistrello', f: '/images/negocios/claros/pipistrello.png', p: 4.7 }
  ],
  alianzas: [
    { n: 'TapTap', f: '/images/alianzas/tap-tap.png', href: 'https://taptapchef.com.ar/' },
    { n: 'Flow-int', f: '/images/alianzas/flowuuint.svg', href: 'https://www.flow-int.com/' },
    { n: 'Jumav', f: '/images/alianzas/jumav.png', href: 'http://jumavservices.com/' },
    { n: 'Ad-Cap', f: '/images/alianzas/Adcap.svg', href: 'https://www.ad-cap.com.ar/' },
    { n: 'Grupo Victum', f: '/images/alianzas/grupo-victum.jpg', href: 'https://www.instagram.com/grupo.victum/' },
    { n: 'Escribanía Urresti', f: '/images/alianzas/urresti.gif', href: '' },
    { n: 'Allaria+', f: '/images/alianzas/allaria.svg', href: '' }
  ],
  inmobiliario: [
    { n: '100 Barrios', f: '/images/alianzas/100-barrios.png', href: 'https://www.instagram.com/100_barrios/' },
    { n: 'Grupo KMR', f: '/images/alianzas/kmr.png', href: '' },
    { n: 'Rivemus', f: '', href: '' }
  ],
  integraciones: [
    { n: 'Fudo', f: '/images/alianzas/fudo.svg' },
    { n: 'TapTap', f: '/images/alianzas/tap-tap.png' },
    { n: 'Nammu', f: '/images/alianzas/nammu.webp' },
    { n: 'WooCommerce', f: '/images/alianzas/woo.svg' },
    { n: 'Mercado Libre', f: '/images/alianzas/mercado.webp' },
    { n: 'Shopify', f: '/images/alianzas/shopify.svg' },
    { n: 'Mercado Pago', f: '/images/alianzas/mercado-pago.png' },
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
