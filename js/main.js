/**
 * ============================================================================
 * AGUSTIN TABBITA — PORTFOLIO
 * Interaction & Architecture Engine (Frame 1 & Frame 2)
 * ============================================================================
 */

(function () {
  'use strict';

  /* ==========================================================================
   * === ZONA EDITABLE DE FLYERS =============================================
   * ==========================================================================
   * Modifica aquí la ruta de la carpeta, el texto introductorio y la lista
   * de flyers para agregarlos o editarlos fácilmente.
   * ========================================================================== */

  // Idioma activo ('es' | 'en') con persistencia en localStorage
  let currentLang = (() => {
    try {
      const saved = localStorage.getItem('portfolio_lang');
      return saved === 'en' ? 'en' : 'es';
    } catch {
      return 'es';
    }
  })();

  const I18N = {
    es: {
      pageTitle: 'Agustin Tabbita | Portfolio',
      metaDescription: 'Portfolio de Agustin Tabbita, Multimedial Designer. Exploración de diseño, interacción y experiencias digitales.',
      goHome: 'Ir al inicio',
      viewPortfolio: 'Ver el portfolio',
      navAria: 'Categorías del portfolio',
      panelAria: 'Descripción de categoría',
      dragHandleAria: 'Desplegar o replegar información',
      langSwitchAria: 'Selector de idioma',
      nav: {
        'sobre-mi': 'Sobre mi',
        'multimediales': 'Multimediales',
        'flyers': 'Flyers',
        'contacto': 'Contacto'
      },
      sobreMi: {
        title: 'Agustin Tabbita',
        p1: (edad) => `Holaa, me dicen Tabbi, tengo <span id="userAge">${edad}</span> años y actualmente estudio Licenciatura en Diseño Multimedial en la Facultad de Artes UNLP.`,
        p2: 'Me considero una persona muy creativa y predispuesta para cualquier tipo de proyecto. Elegí Diseño Multimedial porque me cuesta quedarme con una sola área del diseño y arte, siento que siempre hay algo innovador para hacer.',
        p3: 'Me gustan mucho los videojuegos, la música y el cine. No me encasillo en un solo género, siento que todo tiene algo bueno para ofrecer.',
        p4: 'Por ese mismo motivo creo que Diseño Multimedial es la carrera perfecta para mí, y es un poco lo que demuestro en este portfolio.',
        cvBtn: 'ver curriculum vitae',
        appsTitle: 'Softwares en los cuales me destaco',
        cvDialogTitle: 'Curriculum Vitae',
        cvDownload: 'descargar pdf',
        cvClose: 'Cerrar Curriculum Vitae'
      },
      multimediales: {
        title: 'Proyectos',
        intro: 'Instalaciones interactivas, desarrollos digitales, motion graphics y proyectos integrales donde cruzo diseño, código y experiencias visuales.',
        behanceDesc: 'Cada carpeta guarda un proyecto sincronizado desde mi cuenta de Behance. Seleccioná cualquiera para desplegar y recorrer la presentación completa.',
        profileBtn: 'ver perfil en behance',
        profileAria: 'Ver perfil de Behance de Agustin Tabbita',
        projectBtn: 'ver en behance',
        projectAria: (title) => `Abrir ${title} en Behance`,
        footerNote: 'Presentación completa sincronizada con Behance',
        footerLink: 'Abrir original en Behance',
        closeProject: 'Cerrar proyecto',
        backToTop: 'Volver al inicio del proyecto',
        otherProjects: 'Otros proyectos de Multimediales'
      },
      flyers: {
        title: 'Afiches',
        intro: 'Flyers, posters, afiches, postales. Piezas graficas que hago de cosas que me gustan, de cosas que vi, de lo que me fanatice o que simplemente tenia ganas de hacer.',
        instagramDesc: 'Todos estos diseños y muchos más los comparto en mi cuenta de Instagram',
        instagramBtn: 'ver más en @tabbidm02',
        instagramAria: 'Ver más en @tabbidm02',
        prevVariation: 'Variación anterior',
        nextVariation: 'Variación siguiente',
        closeFlyer: 'Cerrar flyer'
      },
      contacto: {
        title: 'Laburemos juntos',
        intro: '¿Tenés un proyecto, una idea o ganas de colaborar? Escribime por cualquiera de estos canales.',
        channelsAria: 'Canales de contacto',
        thanks: 'Muchas gracias!'
      }
    },
    en: {
      pageTitle: 'Agustin Tabbita | Portfolio',
      metaDescription: 'Portfolio of Agustin Tabbita, Multimedia Designer. Exploring design, interaction, and digital experiences.',
      goHome: 'Go to home',
      viewPortfolio: 'View portfolio',
      navAria: 'Portfolio categories',
      panelAria: 'Category description',
      dragHandleAria: 'Expand or collapse information',
      langSwitchAria: 'Language selector',
      nav: {
        'sobre-mi': 'About me',
        'multimediales': 'Multimedia',
        'flyers': 'Flyers',
        'contacto': 'Contact'
      },
      sobreMi: {
        title: 'Agustin Tabbita',
        p1: (edad) => `Hi! People call me Tabbi, I'm <span id="userAge">${edad}</span> years old and I'm currently studying a Bachelor's Degree in Multimedia Design at the Faculty of Arts, UNLP.`,
        p2: 'I consider myself a very creative person, always eager to take on any kind of project. I chose Multimedia Design because I find it hard to stick to just one area of design and art — I always feel there is something innovative to create.',
        p3: 'I love video games, music, and cinema. I never box myself into a single genre; I feel everything has something great to offer.',
        p4: 'For that exact reason I believe Multimedia Design is the perfect degree for me, and that is what I showcase throughout this portfolio.',
        cvBtn: 'view curriculum vitae',
        appsTitle: 'Software I specialize in',
        cvDialogTitle: 'Curriculum Vitae',
        cvDownload: 'download pdf',
        cvClose: 'Close Curriculum Vitae'
      },
      multimediales: {
        title: 'Projects',
        intro: 'Interactive installations, digital developments, motion graphics, and multidisciplinary projects where design, code, and visual experiences intersect.',
        behanceDesc: 'Each folder holds a project synced from my Behance profile. Select any folder to open and browse the full presentation.',
        profileBtn: 'view behance profile',
        profileAria: 'View Agustin Tabbita Behance profile',
        projectBtn: 'view on behance',
        projectAria: (title) => `Open ${title} on Behance`,
        footerNote: 'Full presentation synced with Behance',
        footerLink: 'Open original on Behance',
        closeProject: 'Close project',
        backToTop: 'Back to top of project',
        otherProjects: 'Other Multimedia projects'
      },
      flyers: {
        title: 'Posters',
        intro: 'Flyers, posters, prints, and postcards. Graphic pieces I create about things I love, things I watched, obsessions, or simply ideas I felt like making.',
        instagramDesc: 'I share all these designs and many more on my Instagram account',
        instagramBtn: 'see more on @tabbidm02',
        instagramAria: 'See more on @tabbidm02',
        prevVariation: 'Previous variation',
        nextVariation: 'Next variation',
        closeFlyer: 'Close flyer'
      },
      contacto: {
        title: "Let's work together",
        intro: 'Have a project, an idea, or want to collaborate? Reach out through any of these channels.',
        channelsAria: 'Contact channels',
        thanks: 'Thank you!'
      }
    }
  };

  const PROJECT_TRANSLATIONS_EN = {
    '260393023': {
      title: 'Laguna Mapping',
      description: 'Final project for the Tecno 3 course, where we created an interactive projection mapping of a lagoon with projected fish and corals. When passing a hand over the different colored corals, the fish took on that coral’s color.\n\nThis was a large group project, and I focused on executing the projection mapping.'
    },
    '260392257': {
      title: 'Typographic Sign',
      description: 'Assignment #2 for the Art, Design, Gender, and Diversity course in the Multimedia Design degree. The brief asked us to create a typographic sign based on the things each of us felt defined us.'
    },
    '260391635': {
      title: 'Babasónicos Vinyl - Mucho',
      description: 'Final project for Visual Language 1 in the Multimedia Design degree, focused on working with texture both digitally and physically.\nMy idea was to recreate the cover of Babasónicos’ album "Mucho", forming its illustrations out of the actual lyrics of the songs on the record — using a very small, dense typeface to fill most of the space.'
    },
    '258383987': {
      title: 'Fanzine — “The Iron Youth”',
      description: 'A small fanzine based on a study project by Danna Cipollone about the book and film “All Quiet on the Western Front”.'
    },
    '258156263': {
      title: 'Paren las Notis',
      description: 'Paren las Notis is a browser extension built by a neurotic fan who ONLY wants notifications for the show Paren La Mano on the Vorterix channel — and not all of their other shows or clips. (Always with respect for the rest of their shows.)\n\nReal-time notifications the moment a new video drops, a favorites tab to save iconic episodes, and a smart search by title or month.'
    }
  };

  const CATEGORY_CHIP_TRANSLATIONS_EN = {
    'Técnicas de proyección visual': 'Projection Mapping',
    'Diseño interactivo': 'Interactive Design',
    'Diseño gráfico': 'Graphic Design',
    'Tipografía': 'Typography',
    'Música': 'Music',
    'Dirección artística': 'Art Direction',
    'Ilustración': 'Illustration',
    'Diseño web': 'Web Design'
  };

  const MONTH_TRANSLATIONS_EN = {
    'Enero': 'January',
    'Febrero': 'February',
    'Marzo': 'March',
    'Abril': 'April',
    'Mayo': 'May',
    'Junio': 'June',
    'Julio': 'July',
    'Agosto': 'August',
    'Septiembre': 'September',
    'Octubre': 'October',
    'Noviembre': 'November',
    'Diciembre': 'December'
  };

  const t = () => I18N[currentLang] || I18N.es;

  const getFlyerTitle = (flyer) => (currentLang === 'en' && flyer.tituloEn) ? flyer.tituloEn : flyer.titulo;
  const getFlyerDesc = (flyer) => (currentLang === 'en' && flyer.descripcionEn) ? flyer.descripcionEn : flyer.descripcion;

  const localizePublishedLabel = (label = '') => {
    if (currentLang !== 'en' || !label) return label;
    return label.replace(/\b(Enero|Febrero|Marzo|Abril|Mayo|Junio|Julio|Agosto|Septiembre|Octubre|Noviembre|Diciembre)\b/g, (m) => MONTH_TRANSLATIONS_EN[m] || m);
  };

  const getLocalizedProject = (project) => {
    if (!project || currentLang !== 'en') return project;
    const tr = PROJECT_TRANSLATIONS_EN[String(project.id)];
    return {
      ...project,
      title: tr?.title || project.title,
      description: tr?.description || project.description,
      publishedLabel: localizePublishedLabel(project.publishedLabel),
      categories: (project.categories || []).map((c) => CATEGORY_CHIP_TRANSLATIONS_EN[c] || c)
    };
  };

  const CARPETA_FLYERS = './flyers/';

  // Título de la categoría Flyers en el panel lateral:
  const TITULO_FLYERS = "Afiches";

  // Texto introductorio inicial de la categoría:
  const TEXTO_INTRO_FLYERS = "Flyers, posters, afiches, postales. Piezas graficas que hago de cosas que me gustan, de cosas que vi, de lo que me fanatice o que simplemente tenia ganas de hacer.";

  // Configuración de Instagram y segundo párrafo para Flyers:
  const URL_INSTAGRAM = "https://www.instagram.com/tabbidm02"; // Modificar con tu usuario de Instagram si es diferente
  const TEXTO_INSTAGRAM_FLYERS = "Todos estos diseños y muchos más los comparto en mi cuenta de Instagram";

  /* ==========================================================================
   * === ZONA EDITABLE DE MULTIMEDIALES (BEHANCE) =============================
   * ========================================================================== */
  const BEHANCE_USER = "tabbidm02";
  const URL_BEHANCE = `https://www.behance.net/${BEHANCE_USER}`;
  const BEHANCE_DATA_URL = "./assets/data/behance.json";

  // Allowlists y sanitización estricta de URLs externas (defensa contra XSS / javascript: / iframes no confiables)
  const BEHANCE_ALLOWED_HOSTS = ['www.behance.net', 'behance.net'];
  const BEHANCE_CDN_HOSTS = ['mir-s3-cdn-cf.behance.net'];
  const EMBED_ALLOWED_HOSTS = [
    'www-ccv.adobe.io',
    'player.vimeo.com',
    'www.youtube.com',
    'www.youtube-nocookie.com'
  ];

  const sanitizeSafeUrl = (rawUrl, allowedHosts = null) => {
    if (typeof rawUrl !== 'string' || !rawUrl.trim()) return '';
    try {
      const parsed = new URL(rawUrl.trim());
      if (parsed.protocol !== 'https:') return '';
      if (Array.isArray(allowedHosts) && !allowedHosts.includes(parsed.hostname)) {
        return '';
      }
      return parsed.href;
    } catch {
      return '';
    }
  };

  const TEXTO_INTRO_MULTIMEDIALES = "Instalaciones interactivas, desarrollos digitales, motion graphics y proyectos integrales donde cruzo diseño, código y experiencias visuales.";
  const TEXTO_BEHANCE_MULTIMEDIALES = "Cada carpeta guarda un proyecto sincronizado desde mi cuenta de Behance. Seleccioná cualquiera para desplegar y recorrer la presentación completa.";

  // Iconos SVG vectoriales con trazo consistente de 1.8px (sin glifos Unicode decorativos)
  const SVG_ICON_EXTERNAL = `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>`;
  const SVG_ICON_CLOSE = `<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>`;
  const SVG_ICON_ARROW_UP = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="12" y1="19" x2="12" y2="5"></line><polyline points="5 12 12 5 19 12"></polyline></svg>`;

  /* ==========================================================================
   * === ZONA EDITABLE DE CONTACTO ============================================
   * ========================================================================== */
  const TITULO_CONTACTO = "Laburemos juntos";
  const TEXTO_INTRO_CONTACTO = "¿Tenés un proyecto, una idea o ganas de colaborar? Escribime por cualquiera de estos canales.";

  const CONTACTO_ICONS = {
    email: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="4" width="20" height="16" rx="2"></rect><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path></svg>`,
    whatsapp: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9L3 21"></path><path d="M9 10a.5.5 0 0 0 1 0V9a.5.5 0 0 0-1 0v1a5 5 0 0 0 5 5h1a.5.5 0 0 0 0-1h-1a.5.5 0 0 0 0 1"></path></svg>`,
    instagram: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>`,
    behance: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 7h5.5a2.5 2.5 0 0 1 0 5H3V7z"></path><path d="M3 12h6a2.5 2.5 0 0 1 0 5H3v-5z"></path><path d="M14.5 14h6.5a3.25 3.25 0 1 0-.8 2.4"></path><line x1="15.5" y1="8.5" x2="19.5" y2="8.5"></line></svg>`,
    linktree: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 21v-7"></path><path d="M12 10V3"></path><path d="M4.5 10h15"></path><path d="M6.8 5.2 12 10.4l5.2-5.2"></path><path d="M7.2 14.8 12 10l4.8 4.8"></path></svg>`,
    linkedin: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>`,
    github: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"></path><path d="M9 18c-4.51 2-5-2-7-2"></path></svg>`
  };

  // Canales de contacto definitivos
  const CANALES_CONTACTO = [
    { id: 'email', label: 'Email', value: 'agustintabbita@gmail.com', href: 'https://mail.google.com/mail/?view=cm&fs=1&to=agustintabbita@gmail.com' },
    { id: 'whatsapp', label: 'WhatsApp', value: '221-6135854', href: 'https://wa.me/5492216135854' },
    { id: 'instagram', label: 'Instagram', value: '@tabbidm02', href: URL_INSTAGRAM },
    { id: 'behance', label: 'Behance', value: `behance.net/${BEHANCE_USER}`, href: URL_BEHANCE },
    { id: 'linktree', label: 'Linktree', value: 'linktr.ee/tabbidm02', href: 'https://linktr.ee/tabbidm02' },
    { id: 'linkedin', label: 'LinkedIn', value: 'linkedin.com/in/agustin-tabbita', href: 'https://www.linkedin.com/in/agustin-tabbita' },
    { id: 'github', label: 'GitHub', value: 'github.com/tabbidm02', href: 'https://github.com/tabbidm02' }
  ];

  // Respaldo instantáneo (0ms y compatible incluso abriendo index.html en file://)
  const FALLBACK_BEHANCE_PROJECTS = [
    {
      id: "260393023",
      title: "Laguna Mapping",
      tabTitle: "Laguna Mapping",
      url: "https://www.behance.net/gallery/260393023/Laguna-Mapping",
      publishedIso: "2026-12-24",
      publishedLabel: "Diciembre 2026",
      description: "Trabajo final de la materia Tecno 3, en la cual realizamos un mapping interactivo de una laguna, sobre la cual se proyectaban peces y corales. Al pasar la mano por los diferentes corales de colores los peces adquirían el color del mismo.\n\nEste fue un trabajo en un grupo grande, yo me centré en la realización del mapeo.",
      tools: ["Resolume Arena", "Unity 3D", "Python"],
      categories: ["Técnicas de proyección visual", "Diseño interactivo"],
      canvasBg: "#383937",
      folderTheme: { front: "#265963", back: "#1B4048", text: "#FFFEF6", isDark: true },
      coverUrl: "https://mir-s3-cdn-cf.behance.net/projects/808/b2dc90260393023.Y3JvcCwxOTMzLDE1MTIsMCww.jpeg",
      previewImages: [
        "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/b2d074260393023.6b2c161be82af.png",
        "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/9c451e260393023.6b2c161be88e1.png",
        "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/77759e260393023.6b2c161be9548.jpeg"
      ],
      modules: [
        { type: "image", src: "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/b2d074260393023.6b2c161be82af.png", hdSrc: "https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/b2d074260393023.6b2c161be82af.png", width: 1400, height: 788, alt: "Laguna Mapping — Portada y presentación" },
        { type: "image", src: "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/852788260393023.6b2c161be7c08.png", hdSrc: "https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/852788260393023.6b2c161be7c08.png", width: 1400, height: 108, alt: "" },
        { type: "embed", src: "https://www-ccv.adobe.io/v1/player/ccv/4FdVrF4ffik/embed?api_key=behance1&bgcolor=%23191919", width: 975, height: 1200, maxWidth: 975, title: "Laguna Mapping — Video de instalación 1" },
        { type: "embed", src: "https://www-ccv.adobe.io/v1/player/ccv/D8L7WiToyua/embed?api_key=behance1&bgcolor=%23191919", width: 975, height: 1200, maxWidth: 975, title: "Laguna Mapping — Video de instalación 2" },
        { type: "image", src: "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/8fd1fd260393023.6b2c93b487254.png", hdSrc: "https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/8fd1fd260393023.6b2c93b487254.png", width: 1400, height: 108, alt: "" },
        { type: "image", src: "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/9c451e260393023.6b2c161be88e1.png", hdSrc: "https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/9c451e260393023.6b2c161be88e1.png", width: 1400, height: 788, alt: "Laguna Mapping — Proceso de mapeo y proyección" },
        { type: "image", src: "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/320964260393023.6b2c93b487ec7.png", hdSrc: "https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/320964260393023.6b2c93b487ec7.png", width: 1400, height: 108, alt: "" },
        { type: "embed", src: "https://www-ccv.adobe.io/v1/player/ccv/CMunZMzCoFM/embed?api_key=behance1&bgcolor=%23191919", width: 1200, height: 1182, maxWidth: 1200, title: "Laguna Mapping — Video de interacción 1" },
        { type: "embed", src: "https://www-ccv.adobe.io/v1/player/ccv/J6aiRPsPNHF/embed?api_key=behance1&bgcolor=%23191919", width: 1200, height: 1182, maxWidth: 1200, title: "Laguna Mapping — Video de interacción 2" },
        { type: "image", src: "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/1e5308260393023.6b2c93b4878b0.png", hdSrc: "https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/1e5308260393023.6b2c93b4878b0.png", width: 1400, height: 108, alt: "" },
        { type: "image", src: "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/77759e260393023.6b2c161be9548.jpeg", hdSrc: "https://mir-s3-cdn-cf.behance.net/project_modules/max_3840_webp/77759e260393023.6b2c161be9548.jpeg", width: 1400, height: 788, alt: "Laguna Mapping — Registro final" }
      ]
    },
    {
      id: "260392257",
      title: "Signo Tipográfico",
      tabTitle: "Signo Tipográfico",
      url: "https://www.behance.net/gallery/260392257/Signo-Tipografico",
      publishedIso: "2026-12-23",
      publishedLabel: "Diciembre 2026",
      description: "Este fue el Trabajo practico 2 para la materia Arte, Diseño, Genero y Diversidad de la carrera de Diseño Multimedial. La consigna pedía crear un singo tipográfico en base a las cosas que cada uno creen que lo definían.",
      tools: ["Illustrator"],
      categories: ["Diseño gráfico", "Tipografía"],
      canvasBg: "#1B1B1B",
      folderTheme: { front: "#2C4A6E", back: "#1E3552", text: "#FFFEF6", isDark: true },
      coverUrl: "https://mir-s3-cdn-cf.behance.net/projects/808/7e2b3b260392257.Y3JvcCwxMDA3LDc4OCwxOTcsMA.jpeg",
      previewImages: [
        "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/9f2141260392257.6b2c114705c0d.png",
        "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/6a0d74260392257.6b2c114704967.png",
        "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/8ac02e260392257.6b2c11470444d.png",
        "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/59f3b8260392257.6b2c114704d4d.png"
      ],
      modules: [
        { type: "image", src: "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/9f2141260392257.6b2c114705c0d.png", hdSrc: "https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/9f2141260392257.6b2c114705c0d.png", width: 1400, height: 788, alt: "Signo Tipográfico — Portada y presentación" },
        { type: "image", src: "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/54062a260392257.6b2c114705874.png", hdSrc: "https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/54062a260392257.6b2c114705874.png", width: 1400, height: 108, alt: "" },
        { type: "image", src: "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/6a0d74260392257.6b2c114704967.png", hdSrc: "https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/6a0d74260392257.6b2c114704967.png", width: 1400, height: 788, alt: "Signo Tipográfico — Desarrollo y concepto" },
        { type: "image", src: "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/8ac02e260392257.6b2c11470444d.png", hdSrc: "https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/8ac02e260392257.6b2c11470444d.png", width: 1400, height: 788, alt: "Signo Tipográfico — Construcción del signo" },
        { type: "image", src: "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/59f3b8260392257.6b2c114704d4d.png", hdSrc: "https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/59f3b8260392257.6b2c114704d4d.png", width: 1400, height: 788, alt: "Signo Tipográfico — Variaciones y aplicaciones" },
        { type: "image", src: "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/5a7da3260392257.6b2c114705484.png", hdSrc: "https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/5a7da3260392257.6b2c114705484.png", width: 1400, height: 108, alt: "" },
        { type: "image", src: "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/42e1fa260392257.6b2c114705104.jpeg", hdSrc: "https://mir-s3-cdn-cf.behance.net/project_modules/max_3840_webp/42e1fa260392257.6b2c114705104.jpeg", width: 1400, height: 788, alt: "Signo Tipográfico — Cierre y pieza final" }
      ]
    },
    {
      id: "260391635",
      title: "Babasonicos Vinilo - Mucho",
      tabTitle: "Babasonicos Vinilo — Mucho",
      url: "https://www.behance.net/gallery/260391635/Babasonicos-Vinilo-Mucho",
      publishedIso: "2026-12-23",
      publishedLabel: "Diciembre 2026",
      description: "Este es el trabajo final de la materia Lenguaje Visual 1 de la carrera Diseño Multimedial. En el se pedía trabajar con la textura de manera tanto digital como física.\nMi idea fue recrear la tapa del disco de Babasonicos \"Mucho\" con sus ilustraciones distinguidas por las propias letras de las canciones que este incluye. Trabajando con un tamaño de fuente muy pequeña y robusta, para ocupar la mayor parte del espacio.",
      tools: ["Illustrator"],
      categories: ["Diseño gráfico", "Música", "Tipografía"],
      canvasBg: "#1B1B1B",
      folderTheme: { front: "#4C433B", back: "#362F29", text: "#FFFEF6", isDark: true },
      coverUrl: "https://mir-s3-cdn-cf.behance.net/projects/808/cadc9c260391635.Y3JvcCwxOTMzLDE1MTIsMzY4LDA.jpeg",
      previewImages: [
        "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/e16bad260391635.6b2c0d7d4400c.png",
        "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/d033a5260391635.6b2c0d7d457fe.png",
        "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/9af689260391635.6b2c0d7d4501d.png",
        "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/ea0566260391635.6b2c0d7d45f91.png"
      ],
      modules: [
        { type: "image", src: "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/e16bad260391635.6b2c0d7d4400c.png", hdSrc: "https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/e16bad260391635.6b2c0d7d4400c.png", width: 1400, height: 788, alt: "Babasonicos Vinilo Mucho — Portada y presentación" },
        { type: "image", src: "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/e42a14260391635.6b2c0d7d4385e.png", hdSrc: "https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/e42a14260391635.6b2c0d7d4385e.png", width: 1400, height: 108, alt: "" },
        { type: "image", src: "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/d033a5260391635.6b2c0d7d457fe.png", hdSrc: "https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/d033a5260391635.6b2c0d7d457fe.png", width: 1400, height: 788, alt: "Babasonicos Vinilo Mucho — Tapa y texturas tipográficas" },
        { type: "image", src: "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/9af689260391635.6b2c0d7d4501d.png", hdSrc: "https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/9af689260391635.6b2c0d7d4501d.png", width: 1400, height: 788, alt: "Babasonicos Vinilo Mucho — Detalle de trama y letras" },
        { type: "image", src: "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/ea0566260391635.6b2c0d7d45f91.png", hdSrc: "https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/ea0566260391635.6b2c0d7d45f91.png", width: 1400, height: 788, alt: "Babasonicos Vinilo Mucho — Edición física" },
        { type: "image", src: "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/ded790260391635.6b2c0d7d43073.png", hdSrc: "https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/ded790260391635.6b2c0d7d43073.png", width: 1400, height: 108, alt: "" },
        { type: "image", src: "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/90c458260391635.6b2c0d7d447ed.jpeg", hdSrc: "https://mir-s3-cdn-cf.behance.net/project_modules/max_3840_webp/90c458260391635.6b2c0d7d447ed.jpeg", width: 1400, height: 788, alt: "Babasonicos Vinilo Mucho — Cierre y fotografía final" }
      ]
    },
    {
      id: "258383987",
      title: "Fanzine — “La Juventud de Hierro”",
      tabTitle: "Fanzine — La Juventud de Hierro",
      url: "https://www.behance.net/gallery/258383987/Fanzine-La-Juventud-de-Hierro",
      publishedIso: "2026-11-12",
      publishedLabel: "Noviembre 2026",
      description: "Un pequeño Fanzine basado en un proyecto de estudio de Danna Cipollone sobre el libro y película “Sin Novedades en el Frente”.",
      tools: ["Illustrator"],
      categories: ["Dirección artística", "Diseño gráfico", "Ilustración"],
      canvasBg: "#1B1B1B",
      folderTheme: { front: "#6E302C", back: "#52211E", text: "#FFFEF6", isDark: true },
      coverUrl: "https://mir-s3-cdn-cf.behance.net/projects/808/68bb23258383987.Y3JvcCwxMDA3LDc4OCwxOTcsMA.png",
      previewImages: [
        "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/761743258383987.6b295c717af3d.png",
        "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/cf20ba258383987.6af5618a7a0e5.jpg",
        "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/efa5a1258383987.6af5618a7ae2f.jpg",
        "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/35125d258383987.6af5618a784b8.jpg"
      ],
      modules: [
        { type: "image", src: "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/761743258383987.6b295c717af3d.png", hdSrc: "https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/761743258383987.6b295c717af3d.png", width: 1400, height: 788, alt: "Fanzine La Juventud de Hierro — Portada y presentación" },
        { type: "image", src: "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/9c9d9f258383987.6af5618a7bb4a.png", hdSrc: "https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/9c9d9f258383987.6af5618a7bb4a.png", width: 1400, height: 108, alt: "" },
        { type: "image", src: "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/cf20ba258383987.6af5618a7a0e5.jpg", hdSrc: "https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/cf20ba258383987.6af5618a7a0e5.jpg", width: 1400, height: 788, alt: "Fanzine La Juventud de Hierro — Apertura editorial" },
        { type: "image", src: "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/efa5a1258383987.6af5618a7ae2f.jpg", hdSrc: "https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/efa5a1258383987.6af5618a7ae2f.jpg", width: 1400, height: 788, alt: "Fanzine La Juventud de Hierro — Pliego interior" },
        { type: "image", src: "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/35125d258383987.6af5618a784b8.jpg", hdSrc: "https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/35125d258383987.6af5618a784b8.jpg", width: 1400, height: 788, alt: "Fanzine La Juventud de Hierro — Composición gráfica" },
        { type: "image", src: "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/c19382258383987.6af5618a7a747.png", hdSrc: "https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/c19382258383987.6af5618a7a747.png", width: 1400, height: 108, alt: "" },
        { type: "image", src: "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/d61db7258383987.6b295c717a897.png", hdSrc: "https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/d61db7258383987.6b295c717a897.png", width: 1400, height: 788, alt: "Fanzine La Juventud de Hierro — Detalle de puesta" },
        { type: "image", src: "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/edc22f258383987.6af5618a78c72.png", hdSrc: "https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/edc22f258383987.6af5618a78c72.png", width: 1400, height: 108, alt: "" },
        { type: "image", src: "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/94aa77258383987.6af5618a799e1.jpg", hdSrc: "https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/94aa77258383987.6af5618a799e1.jpg", width: 1400, height: 788, alt: "Fanzine La Juventud de Hierro — Cierre" }
      ]
    },
    {
      id: "258156263",
      title: "Paren las Notis",
      tabTitle: "Paren las Notis",
      url: "https://www.behance.net/gallery/258156263/Paren-las-Notis",
      publishedIso: "2026-11-06",
      publishedLabel: "Noviembre 2026",
      description: "Paren las Notis es una extensión para navegadores, creada por un fan neurótico que quiere SOLO recibir las notificaciones del programa de Paren La Mano del canal de Vorterix y no de todos sus programas o recortes. (Siempre desde el respeto con sus demás programas).\n\nNotificaciones en tiempo real apenas suben un nuevo video, pestaña de favoritos para guardar programas épicos y buscador inteligente por título o mes.",
      repoUrl: "https://github.com/tabbidm02/extension-paren-la-mano",
      tools: ["Antigravity", "Figma"],
      categories: ["Diseño web", "UI/UX"],
      canvasBg: "#212121",
      folderTheme: { front: "#473866", back: "#33274B", text: "#FFFEF6", isDark: true },
      coverUrl: "https://mir-s3-cdn-cf.behance.net/projects/808/241da8258156263.Y3JvcCw5NTYsNzQ3LDEyNSw3NQ.png",
      previewImages: [
        "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/6324dc258156263.6aee63ca6b5d1.png",
        "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/cda3f8258156263.6aee63ca6aee4.png",
        "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/d64e74258156263.6aee63ca6a7c7.png"
      ],
      modules: [
        { type: "image", src: "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/6324dc258156263.6aee63ca6b5d1.png", hdSrc: "https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/6324dc258156263.6aee63ca6b5d1.png", width: 1400, height: 788, alt: "Paren las Notis — Vista principal en navegador" },
        { type: "image", src: "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/c5bc27258156263.6aee63ca697de.png", hdSrc: "https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/c5bc27258156263.6aee63ca697de.png", width: 1400, height: 108, alt: "" },
        { type: "image", src: "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/cda3f8258156263.6aee63ca6aee4.png", hdSrc: "https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/cda3f8258156263.6aee63ca6aee4.png", width: 1400, height: 788, alt: "Paren las Notis — Interfaz y funcionalidades" },
        { type: "image", src: "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/528476258156263.6aee63ca69fc0.png", hdSrc: "https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/528476258156263.6aee63ca69fc0.png", width: 1400, height: 108, alt: "" },
        { type: "image", src: "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/d64e74258156263.6aee63ca6a7c7.png", hdSrc: "https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/d64e74258156263.6aee63ca6a7c7.png", width: 1400, height: 788, alt: "Paren las Notis — Detalle de extensión" }
      ]
    }
  ];

  // Fecha de nacimiento para cálculo dinámico de edad (2 de julio de 2002):
  // Se actualiza automáticamente cada 2 de julio de cada año.
  const NACIMIENTO_AGUSTIN = { anio: 2002, mes: 6, dia: 2 }; // Mes 6 = Julio (0-indexed en JavaScript)

  const calcularEdad = (nacimiento = NACIMIENTO_AGUSTIN) => {
    const hoy = new Date();
    let edad = hoy.getFullYear() - nacimiento.anio;
    const mesActual = hoy.getMonth();
    const diaActual = hoy.getDate();

    if (mesActual < nacimiento.mes || (mesActual === nacimiento.mes && diaActual < nacimiento.dia)) {
      edad--;
    }
    return edad;
  };

  // Velocidad de la cinta de empaque en píxeles por segundo (Ajustable a gusto):
  const VELOCIDAD_CINTA_FLYERS = 95;

  // Preferencias de movimiento y tipo de puntero (reactivas a cambios del sistema)
  const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  const prefersReducedMotion = () => reducedMotionQuery.matches;
  const fineHoverQuery = window.matchMedia('(hover: hover) and (pointer: fine)');
  const hasFineHover = () => fineHoverQuery.matches;

  // Lista de flyers y series (archivos WebP normalizados en ./flyers/):
  // NOTA: PlayStation, Star Wars y Gracias Eternas están agrupados en series rotatorias.
  // Todos los demás flyers se presentan individualmente y su orden se baraja
  // aleatoriamente cada vez que se ingresa a la categoría "Flyers".
  const LISTA_FLYERS = [
    {
      archivos: ["dtmf-bad-bunny.webp"],
      titulo: "DTmF - Bad Bunny",
      descripcion: "Afiche que hice cuando escuché por completo el álbum. Dibujos propios, muchas texturas y pruebas de composición.",
      descripcionEn: "Poster I made after listening to the entire album. Original illustrations, layered textures, and composition experiments."
    },
    {
      archivos: ["mdq-mar-del-plata.webp"],
      titulo: "MDQ - Mar Del Plata",
      descripcion: "Poster de la hermosa ciudad de Mar Del Plata, con una fotografía propia de la playa Alfonsina, un bello día de Febrero.",
      descripcionEn: "Poster of the beautiful city of Mar del Plata, featuring my own photo of Alfonsina Beach on a sunny February day."
    },
    {
      archivos: ["cadaver-exquisito.webp"],
      titulo: "Cadáver Exquisito",
      tituloEn: "Tender Is the Flesh",
      descripcion: "Flyer un poco básico, de una de las mejores obras literarias que leí, probando con texturas.",
      descripcionEn: "A minimal flyer inspired by one of the best books I've ever read, experimenting with textures."
    },
    {
      archivos: ["cato-y-paco-v1.webp"],
      titulo: "Cato & Paco - Ver.1",
      descripcion: "Diseño que hice cuando Catriel y Paco sacaron su disco debut como duo.",
      descripcionEn: "Design I made when Ca7riel & Paco Amoroso released their debut album as a duo."
    },
    {
      archivos: ["cato-y-paco-v2.webp"],
      titulo: "Cato & Paco - Ver.2",
      descripcion: "Segundo diseño que hice cuando Catriel y Paco sacaron su disco debut como duo.",
      descripcionEn: "Second design I made when Ca7riel & Paco Amoroso released their debut album as a duo."
    },
    {
      archivos: ["tunic-v1.webp"],
      titulo: "Tunic - Ver.1",
      descripcion: "Uno de los diseños que hice para este hermoso juego, me volvió loco la primera vez que lo jugué. Prueba con transparencias y texto.",
      descripcionEn: "One of the designs I made for this gorgeous game — it blew my mind the first time I played it. Experimenting with transparencies and typography."
    },
    {
      archivos: ["tunic-v2.webp"],
      titulo: "Tunic - Ver.2",
      descripcion: "Diseño por lo que me enloqueció el juego de Tunic. Tratando de imitar algo más verosímil del juego.",
      descripcionEn: "Another tribute to how obsessed I was with Tunic, aiming for a look closer to the game's own aesthetic."
    },
    {
      archivos: ["misternacho-offline.webp"],
      titulo: "Misternacho - Offline",
      descripcion: "Banner que hice para el streamer Misternacho para su canal de Kick, utilizado actualmente.",
      descripcionEn: "Offline banner I designed for streamer Misternacho's Kick channel, currently in use.",
      scale: 2.6
    },
    {
      archivos: ["porsche-911.webp"],
      titulo: "Porsche 911",
      descripcion: "En una época me fanaticé con este auto, lo adoro. Jugué mucho con texturas además de contrastes de grises y rojos.",
      descripcionEn: "I went through a phase where I was obsessed with this car — I love it. Played heavily with textures alongside gray and red contrasts."
    },
    // --- SERIE AGRUPADA 1: PlayStation 30th Anniversary (Rotación de variaciones) ---
    {
      archivos: ["ps1-30th-black.webp", "ps1-30th-grey.webp", "ps1-30th-white.webp"],
      intervalo: 3000,
      titulo: "PlayStation 30th Anniversary",
      descripcion: "Una serie de Flyers que hice para el aniversario de la PlayStation 1, unos cuantos recolors",
      descripcionEn: "A flyer series I made for the PlayStation 1 30th anniversary, featuring several color variations."
    },
    {
      archivos: ["horizon-zero-dawn-v1.webp"],
      titulo: "Horizon Zero Dawn - Ver.1",
      descripcion: "Uno de los primeros Flyers que hice, había terminado de jugar este juego y necesitaba demostrar lo que me había gustado.",
      descripcionEn: "One of the very first flyers I ever made — I had just finished the game and needed to express how much I loved it."
    },
    {
      archivos: ["horizon-zero-dawn-v2.webp"],
      titulo: "Horizon Zero Dawn - Ver.2",
      descripcion: "Otro de los primeros Flyers que hice, había terminado de jugar este juego y necesitaba demostrar lo que me había gustado.",
      descripcionEn: "Another one of my earliest flyers, created right after finishing Horizon Zero Dawn."
    },
    // --- SERIE AGRUPADA 2: Star Wars (Colección rotatoria de carátulas) ---
    {
      archivos: [
        "star-wars-01.webp",
        "star-wars-02.webp",
        "star-wars-03.webp",
        "star-wars-04.webp",
        "star-wars-05.webp",
        "star-wars-06.webp"
      ],
      intervalo: 3000,
      titulo: "Star Wars - Carátulas",
      tituloEn: "Star Wars - Covers",
      descripcion: "Colección de carátulas que hice de la saga de Star Wars, jugando con minimalismo y paletas de colores específicas",
      descripcionEn: "Collection of Star Wars saga covers I designed, playing with minimalism and curated color palettes.",
      scale: 2.15
    },
    {
      archivos: ["darth-maul-v1.webp"],
      titulo: "Darth Maul - Ver.1",
      descripcion: "Villano que amo de Star Wars, mi personaje favorito incluso. Contrastes y juego de texturas en los textos.",
      descripcionEn: "A Star Wars villain I love — my favorite character, actually. Bold contrasts and textured typography."
    },
    {
      archivos: ["darth-maul-v2.webp"],
      titulo: "Darth Maul - Ver.2",
      descripcion: "Villano que amo de Star Wars, mi personaje favorito incluso. Contrastes y juego de texturas en los textos. Ilustraciones sacadas de sus propios comics.",
      descripcionEn: "My favorite Star Wars character. Bold contrasts, textured lettering, and artwork pulled from his own comics."
    },
    {
      archivos: ["desde-el-respeto-neuropibes.webp"],
      titulo: "Desde el Respeto - Neuropibes",
      descripcion: "Flyer que hice con cariño para un gran programa de streaming en Vorterix, Desde El Respeto.",
      descripcionEn: "A flyer I made with love for a great streaming show on Vorterix, Desde El Respeto."
    },
    {
      archivos: ["senna.webp"],
      titulo: "Senna",
      descripcion: "Flyer hecho después de ver el documental de Senna",
      descripcionEn: "Flyer made right after watching the Senna documentary."
    },
    {
      archivos: ["la-virgen-de-la-tosquera.webp"],
      titulo: "La Virgen de la Tosquera",
      descripcion: "Flyer que hice para participar del concurso de Diseños para la película La Virgen de la Tosquera, basado en el cuento de Mariana Enriquez",
      descripcionEn: "Poster submitted to the design contest for the film La Virgen de la Tosquera, based on Mariana Enriquez's short story."
    },
    {
      archivos: ["argentina-inglaterra.webp"],
      titulo: "Argentina - Inglaterra",
      tituloEn: "Argentina vs. England",
      descripcion: "Homenaje al partido del Mundial 2026 de Argentina contra Inglaterra, emocionante partido. De mis flyers favoritos",
      descripcionEn: "Tribute to the thrilling 2026 World Cup match between Argentina and England. One of my personal favorites."
    },
    {
      archivos: ["bad-bunny-dtmf-tour.webp"],
      titulo: "Bad Bunny - Dtmf Tour",
      descripcion: "Flyer que hice con fotos propias tomadas en el increíble recital de Bad Bunny en el Monumental.",
      descripcionEn: "Poster built with my own photos taken at Bad Bunny's incredible concert at Estadio Monumental."
    },
    {
      archivos: ["vuelo-de-brujas.webp"],
      titulo: "Vuelo de Brujas",
      tituloEn: "Witches' Flight",
      descripcion: "Flyer inspirado en la obra 'Vuelo de brujas' de Francisco de Goya.",
      descripcionEn: "Poster inspired by Francisco de Goya's painting 'Witches' Flight'."
    },
    {
      archivos: ["calendario-2026.webp"],
      titulo: "Calendario 2026",
      tituloEn: "2026 Calendar",
      descripcion: "Calendario hecho para regalar, con cariño y dibujos propios.",
      descripcionEn: "A gift calendar made with care and original hand-drawn illustrations."
    },
    {
      archivos: ["placa-dental.webp"],
      titulo: "Placa dental",
      tituloEn: "Dental X-Ray",
      descripcion: "Sí, es una placa dental mía, no sé a qué vino, pero quedó cool.",
      descripcionEn: "Yes, that's my own dental X-ray. Not sure how the idea came up, but it turned out cool."
    },
    // --- SERIE AGRUPADA 3: Gracias Eternas (Colección rotatoria de 3 piezas) ---
    {
      archivos: [
        "gracias-eternas-01.webp",
        "gracias-eternas-02.webp",
        "gracias-eternas-03.webp"
      ],
      intervalo: 3000,
      titulo: "Gracias Eternas",
      descripcion: "Serie de Flyers realizada en conmemoración del subcampeonato obtenido por la Selección Argentina en el Mundial 2026.",
      descripcionEn: "Poster series celebrating the Argentina National Team's runner-up finish at the 2026 World Cup.",
      fit: "contain",
      bg: "#FDFCF8"
    }
  ];
  /* ========================================================================== */

  /* --------------------------------------------------------------------------
   * 1. CONTROLADOR DE CARGA INICIAL + INTRO ANIMADA (ASCII HD -> Barra a pasos -> Viaje)
   * -------------------------------------------------------------------------- */
  const initLoadAnimation = () => {
    const finishIntroImmediately = () => {
      const splash = document.getElementById('introSplash');
      if (splash) splash.remove();
      document.body.classList.remove('intro-active');
      document.body.classList.add('intro-grid-on', 'loaded');
    };

    const runIntroSequence = () => {
      const userAgeEl = document.getElementById('userAge');
      if (userAgeEl) {
        userAgeEl.textContent = calcularEdad().toString();
      }

      const splash = document.getElementById('introSplash');
      const stageEl = document.getElementById('introLogoStage');
      const canvas = document.getElementById('introAsciiCanvas');
      const svgEl = document.getElementById('introLogoSvg');
      const targetLogo = document.querySelector('.hero-logo-light');

      if (!splash || !stageEl || !canvas || !svgEl || prefersReducedMotion()) {
        finishIntroImmediately();
        return;
      }

      const COLS = 20;
      const ROWS = 16;
      const RAMP = ' .:-=+*#%@';
      const SCRAMBLE = '.:-=+*#%@/';

      const buildAsciiGrid = () => new Promise((resolve) => {
        try {
          const xml = new XMLSerializer().serializeToString(svgEl);
          const dataUrl = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(xml)}`;
          const img = new Image();
          img.onload = () => {
            const off = document.createElement('canvas');
            off.width = COLS;
            off.height = ROWS;
            const octx = off.getContext('2d', { willReadFrequently: true });
            octx.clearRect(0, 0, COLS, ROWS);
            octx.drawImage(img, 0, 0, COLS, ROWS);
            const data = octx.getImageData(0, 0, COLS, ROWS).data;

            const cells = [];
            for (let y = 0; y < ROWS; y++) {
              for (let x = 0; x < COLS; x++) {
                const a = data[(y * COLS + x) * 4 + 3] / 255;
                if (a > 0.14) {
                  const idx = Math.min(RAMP.length - 1, Math.max(1, Math.round(a * (RAMP.length - 1))));
                  cells.push({
                    x,
                    y,
                    ch: RAMP[idx],
                    alpha: Math.min(1, a * 1.15),
                    delay: ((x / COLS) * 0.45 + (y / ROWS) * 0.35 + Math.random() * 0.2)
                  });
                }
              }
            }
            resolve(cells);
          };
          img.onerror = () => resolve([]);
          img.src = dataUrl;
        } catch {
          resolve([]);
        }
      });

      const drawAsciiFrame = (cells, progress) => {
        if (!cells.length) return;
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const rect = canvas.getBoundingClientRect();
        const w = Math.max(1, Math.round(rect.width * dpr));
        const h = Math.max(1, Math.round(rect.height * dpr));
        if (canvas.width !== w || canvas.height !== h) {
          canvas.width = w;
          canvas.height = h;
        }
        const ctx = canvas.getContext('2d');
        ctx.clearRect(0, 0, w, h);

        const cellW = w / COLS;
        const cellH = h / ROWS;
        const fontSize = Math.max(6, cellH * 1.05);
        ctx.font = `600 ${fontSize}px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';

        for (let i = 0; i < cells.length; i++) {
          const cell = cells[i];
          const local = (progress - cell.delay * 0.65) / 0.35;
          if (local <= 0) continue;

          const ch = local >= 1
            ? cell.ch
            : SCRAMBLE[Math.floor((progress * 30 + i * 7) % SCRAMBLE.length)];
          const a = Math.min(1, local) * cell.alpha;
          ctx.fillStyle = `rgba(255, 254, 246, ${a.toFixed(2)})`;
          ctx.fillText(ch, (cell.x + 0.5) * cellW, (cell.y + 0.52) * cellH);
        }
      };

      const animateDecode = (cells, durationMs) => {
        const start = performance.now();
        const step = (now) => {
          const p = Math.min(1, (now - start) / durationMs);
          drawAsciiFrame(cells, p);
          if (p < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
      };

      buildAsciiGrid().then((cells) => {
        // Fase 1 (220ms): decodificación ASCII HD en el centro
        setTimeout(() => {
          animateDecode(cells, 760);
        }, 220);

        // Fase 2 (1080ms): aparece barra de tipeo vertical (sin glow)
        setTimeout(() => {
          splash.classList.add('bar-show');
        }, 1080);

        // Fase 3 (1180ms): la barra cruza a pasos revelando el logo sólido
        setTimeout(() => {
          splash.classList.add('wipe-go');
        }, 1180);

        // Fase 4 (1960ms): breve parpadeo final de la barra con el logo sólido ya revelado
        setTimeout(() => {
          splash.classList.add('bar-blink');
        }, 1960);

        // Fase 4b (2380ms): se apaga la barra y el logo sólido respira limpio en el centro
        setTimeout(() => {
          splash.classList.add('bar-hide');
        }, 2380);

        // Fase 5 (2760ms): aparece la grilla y el logo viaja exactamente a su esquina
        setTimeout(() => {
          document.body.classList.add('intro-grid-on');

          if (targetLogo) {
            const startRect = stageEl.getBoundingClientRect();
            const endRect = targetLogo.getBoundingClientRect();

            // Fijar coordenadas iniciales exactas antes de activar la transición FLIP
            stageEl.style.left = `${startRect.left}px`;
            stageEl.style.top = `${startRect.top}px`;
            stageEl.style.width = `${startRect.width}px`;
            stageEl.style.height = `${startRect.height}px`;
            stageEl.style.transform = 'translate(0, 0)';
            void stageEl.offsetWidth;

            splash.classList.add('is-docking');
            stageEl.style.left = `${endRect.left}px`;
            stageEl.style.top = `${endRect.top}px`;
            stageEl.style.width = `${endRect.width}px`;
            stageEl.style.height = `${endRect.height}px`;
          }
        }, 2760);

        // Fase 6 (3810ms): aterriza el logo -> handoff 1:1 al logo real y entran título, subtítulo, autor y switch
        setTimeout(() => {
          document.body.classList.remove('intro-active');
          document.body.classList.add('loaded');
          requestAnimationFrame(() => {
            splash.remove();
          });
        }, 3810);
      });
    };

    if (document.readyState === 'complete' || document.readyState === 'interactive') {
      runIntroSequence();
    } else {
      window.addEventListener('DOMContentLoaded', runIntroSequence);
    }
  };

  /* --------------------------------------------------------------------------
   * 2. GRILLA TÉCNICA DE FONDO (Figma Reticle: sutil, balanceada y sin linterna)
   * -------------------------------------------------------------------------- */
  class TechGrid {
    constructor(canvasId) {
      this.canvas = document.getElementById(canvasId);
      if (!this.canvas) return;

      this.ctx = this.canvas.getContext('2d');
      this.dpr = Math.min(window.devicePixelRatio || 1, 2);

      // Dimensiones de la retícula de Figma (base 53.2px, mayores a 266px)
      this.baseStep = 53.2;
      this.majorStepCount = 5;
      this.majorStep = this.baseStep * this.majorStepCount;

      this.init();
    }

    init() {
      this.resize();
      this.bindEvents();
    }

    resize() {
      this.width = window.innerWidth;
      this.height = window.innerHeight;

      this.canvas.width = Math.floor(this.width * this.dpr);
      this.canvas.height = Math.floor(this.height * this.dpr);
      this.canvas.style.width = `${this.width}px`;
      this.canvas.style.height = `${this.height}px`;

      this.ctx.setTransform(1, 0, 0, 1, 0, 0);
      this.ctx.scale(this.dpr, this.dpr);

      this.draw();
    }

    bindEvents() {
      window.addEventListener('resize', () => {
        this.resize();
      });

      window.addEventListener('orientationchange', () => {
        setTimeout(() => this.resize(), 150);
      });
    }

    drawCross(x, y, size, alpha) {
      this.ctx.strokeStyle = `rgba(255, 255, 255, ${alpha})`;
      this.ctx.lineWidth = 1;
      this.ctx.beginPath();

      const half = size / 2;
      this.ctx.moveTo(x - half, y);
      this.ctx.lineTo(x + half, y);
      this.ctx.moveTo(x, y - half);
      this.ctx.lineTo(x, y + half);

      this.ctx.stroke();
    }

    drawDot(x, y, size, alpha) {
      this.ctx.fillStyle = `rgba(255, 255, 255, ${alpha})`;
      this.ctx.fillRect(x - size / 2, y - size / 2, size, size);
    }

    draw() {
      const { ctx, width, height, baseStep, majorStep, majorStepCount } = this;
      ctx.clearRect(0, 0, width, height);

      // --- 1. Líneas verticales ---
      const totalCols = Math.ceil(width / baseStep) + 1;
      for (let i = 0; i <= totalCols; i++) {
        const x = i * baseStep;
        const isMajor = (i % majorStepCount === 0);

        const alpha = isMajor ? 0.022 : 0.009;
        ctx.strokeStyle = `rgba(255, 255, 255, ${alpha})`;
        ctx.lineWidth = isMajor ? 0.8 : 0.6;

        ctx.beginPath();
        ctx.moveTo(x + 0.5, 0);
        ctx.lineTo(x + 0.5, height);
        ctx.stroke();
      }

      // --- 2. Líneas horizontales ---
      const totalRows = Math.ceil(height / baseStep) + 1;
      for (let j = 0; j <= totalRows; j++) {
        const y = j * baseStep;
        const isMajor = (j % majorStepCount === 0);

        const alpha = isMajor ? 0.022 : 0.009;
        ctx.strokeStyle = `rgba(255, 255, 255, ${alpha})`;
        ctx.lineWidth = isMajor ? 0.8 : 0.6;

        ctx.beginPath();
        ctx.moveTo(0, y + 0.5);
        ctx.lineTo(width, y + 0.5);
        ctx.stroke();
      }

      // --- 3. Cruces (+) en intersecciones maestras y Puntos (•) ---
      const majorCols = Math.ceil(width / majorStep) + 1;
      const majorRows = Math.ceil(height / majorStep) + 1;

      for (let i = 0; i <= majorCols; i++) {
        for (let j = 0; j <= majorRows; j++) {
          const crossX = i * majorStep;
          const crossY = j * majorStep;

          this.drawCross(crossX, crossY, 14, 0.032);

          const dotX = crossX + majorStep / 2;
          const dotY = crossY + majorStep / 2;

          if (dotX < width && dotY < height) {
            this.drawDot(dotX, dotY, 2, 0.018);
          }
        }
      }
    }
  }

  /* --------------------------------------------------------------------------
   * 3. ANIMACIÓN CONTINUA DE LETTERING A MANO (Stop-Motion / Tinta Viva)
   * Modula suavemente el trazo caligráfico a 8 cuadros por segundo
   * -------------------------------------------------------------------------- */
  class ContinuousInkAnimation {
    constructor() {
      this.turbulence = document.getElementById('inkTurbulence');
      this.displace   = document.getElementById('inkDisplace');
      if (!this.turbulence) return;

      // ── Parámetros ajustables ──────────────────────────────────────────────
      // Frecuencia del ruido fractal (cuánto "riza" la tinta en X e Y)
      this.FREQ_X            = 0.040;
      this.FREQ_Y            = 0.018;
      // Intensidad del displacement (cuánto "mueve" la tinta)
      this.SCALE             = 4.5;
      // Cada cuántos ms salta el seed (varía el patrón fractal)
      this.INTERVALO_SEED    = 85;
      // ──────────────────────────────────────────────────────────────────────

      this.seed      = 1;
      this.seedTimer = null;

      this.init();
    }

    init() {
      // Aplicar valores fijos al iniciar
      this.turbulence.setAttribute('baseFrequency', `${this.FREQ_X} ${this.FREQ_Y}`);
      if (this.displace) this.displace.setAttribute('scale', this.SCALE);

      if (!prefersReducedMotion()) {
        this.start();
      }

      document.addEventListener('visibilitychange', () => {
        if (document.hidden || prefersReducedMotion()) {
          this.stop();
        } else {
          this.start();
        }
      });

      reducedMotionQuery.addEventListener('change', () => {
        if (prefersReducedMotion()) {
          this.stop();
        } else if (!document.hidden) {
          this.start();
        }
      });
    }

    start() {
      if (this.seedTimer || prefersReducedMotion()) return;
      // Solo el seed cambia: varía el patrón sin animar la intensidad
      this.seedTimer = setInterval(() => {
        this.seed = (this.seed % 12) + 1;
        this.turbulence.setAttribute('seed', this.seed.toString());
      }, this.INTERVALO_SEED);
    }

    stop() {
      if (this.seedTimer) { clearInterval(this.seedTimer); this.seedTimer = null; }
    }
  }

  /* --------------------------------------------------------------------------
   * 4. CONTROLADOR DE TRANSICIÓN ENTRE FRAMES (Frame 1 <-> Frame 2)
   * -------------------------------------------------------------------------- */
  class FrameTransitionController {
    constructor(categoriesController) {
      this.categoriesController = categoriesController;
      this.currentFrame = 1;
      this.isThrottled = false;
      this.throttleTimer = null;
      this.readyTimer = null;
      this.lineTimer = null;
      this.panelInitTimer = null;
      this.flipTimer = null;
      this.touchStartY = 0;
      this.titleWrapper = document.getElementById('heroTitleWrapper');
      this.titleBtn = document.getElementById('titleHomeBtn');
      this.heroContainer = document.getElementById('frame1Elements');

      this.init();
    }

    init() {
      this.bindEvents();
    }

    /**
     * Anima el título entre Frame 1 y Frame 2 usando FLIP (solo transform).
     * Evita layout reflow por frame y es 100% interruptible desde la posición actual.
     */
    _animateTitleFlip(applyStateFn) {
      const el = this.titleWrapper;
      if (!el || prefersReducedMotion()) {
        if (el) {
          el.style.transition = '';
          el.style.transform = '';
          el.classList.remove('is-flipping');
        }
        applyStateFn();
        return;
      }

      clearTimeout(this.flipTimer);
      const first = el.getBoundingClientRect();

      // Quitar cualquier transform previa para medir el rect final real
      el.style.transition = 'none';
      el.style.transform = '';
      applyStateFn();

      const last = el.getBoundingClientRect();
      if (!last.width || !last.height) return;

      const dx = first.left - last.left;
      const dy = first.top - last.top;
      const sx = first.width / last.width;
      const sy = first.height / last.height;

      el.classList.add('is-flipping');
      el.style.transform = `translate3d(${dx}px, ${dy}px, 0) scale(${sx}, ${sy})`;
      // Forzar flush de estilo antes de habilitar la transición
      void el.offsetWidth;

      el.style.transition = 'transform 0.85s cubic-bezier(0.16, 1, 0.3, 1)';
      el.style.transform = 'translate3d(0, 0, 0) scale(1, 1)';

      const finish = () => {
        clearTimeout(this.flipTimer);
        el.style.transition = '';
        el.style.transform = '';
        el.classList.remove('is-flipping');
      };

      el.addEventListener('transitionend', finish, { once: true });
      this.flipTimer = setTimeout(finish, 900);
    }

    setFrame(frameNumber) {
      if (this.currentFrame === frameNumber) return;

      // Cancelar todos los timers pendientes de transiciones previas (interruptibilidad)
      clearTimeout(this.readyTimer);
      clearTimeout(this.lineTimer);
      clearTimeout(this.panelInitTimer);

      this.currentFrame = frameNumber;

      this._animateTitleFlip(() => {
        document.body.setAttribute('data-frame', frameNumber.toString());
      });

      // Emitir evento personalizado para que PolaroidsManager y otros módulos escuchen el cambio
      document.dispatchEvent(new CustomEvent('framechange', { detail: { frame: frameNumber } }));

      const categoriesNav = document.getElementById('categoriesNav');
      const reduced = prefersReducedMotion();

      if (frameNumber === 2) {
        if (categoriesNav) {
          categoriesNav.classList.remove('is-ready');
          if (reduced) {
            categoriesNav.classList.add('is-ready');
          } else {
            // Luego de que terminen de emerger todas las categorías por guillotina, liberamos overflow
            this.readyTimer = setTimeout(() => {
              if (this.currentFrame === 2) {
                categoriesNav.classList.add('is-ready');
              }
            }, 1800);
          }
        }

        // Posicionar la línea activa de inmediato y ajustar suavemente cuando Sobre mi termine de entrar
        if (this.categoriesController) {
          this.categoriesController.updateActiveLine(false);
          if (!reduced) {
            this.lineTimer = setTimeout(() => {
              if (this.currentFrame === 2) {
                this.categoriesController.updateActiveLine(true);
              }
            }, 700);
          }

          // Al entrar al Frame 2, abrir el panel lateral de descripción sincronizado con la entrada del menú
          if (reduced) {
            this.categoriesController.triggerPanelSequence(this.categoriesController.activeCategory, true);
          } else {
            this.panelInitTimer = setTimeout(() => {
              if (this.currentFrame === 2) {
                this.categoriesController.triggerPanelSequence(this.categoriesController.activeCategory, true);
              }
            }, 420);
          }
        }
      } else {
        if (categoriesNav) {
          categoriesNav.classList.remove('is-ready');
        }
        // Al regresar a Frame 1, cerrar el panel derecho y restablecer el logo blanco
        if (this.categoriesController) {
          this.categoriesController.closeDescPanel();

          const firstBtn = this.categoriesController.items[0];
          if (firstBtn) {
            this.categoriesController.selectCategory(firstBtn.dataset.category, firstBtn, true);
          }
        }
      }
    }

    bindEvents() {
      const descPanel = document.getElementById('categoryDescPanel');

      // 1. Navegación por rueda del ratón / trackpad (wheel)
      window.addEventListener('wheel', (e) => {
        if (this.isThrottled) return;
        if (document.getElementById('cvDialog')?.open) return;

        // Zona activa de Flyers: en Frame 2 y categoría "flyers", toda la zona derecha
        // de la pantalla (feed de flyers + panel de descripción blanco) scrollea la cinta continua de flyers.
        const flyersFeed = document.getElementById('flyersScrollContainer');
        const isRightZone = (
          (flyersFeed && (flyersFeed.contains(e.target) || e.target.closest('#panel-flyers'))) ||
          (descPanel && descPanel.contains(e.target)) ||
          e.clientX >= window.innerWidth * 0.22
        );

        if (this.currentFrame === 2 && this.categoriesController?.activeCategory === 'flyers' && isRightZone) {
          // Si el scroll ocurrió fuera del contenedor nativo de flyers (ej. en el panel de texto blanco a la derecha),
          // redirigir el desplazamiento directamente al feed de flyers
          if (flyersFeed && !flyersFeed.contains(e.target)) {
            let dy = e.deltaY;
            if (e.deltaMode === 1) { // Modo líneas (Firefox / Windows)
              dy *= 32;
            } else if (e.deltaMode === 2) { // Modo páginas
              dy *= window.innerHeight;
            }
            flyersFeed.scrollTop += dy;
          }
          return; // Permitir que la cinta de flyers scrollee libremente sin interferir con el cambio de categorías
        }

        // Zona activa de Multimediales: cuando una carpeta está abierta, la rueda recorre el proyecto completo de Behance
        const mmManager = this.categoriesController?.multimedialesManager;
        if (this.currentFrame === 2 && this.categoriesController?.activeCategory === 'multimediales' && mmManager?.hasOpenProject()) {
          const inMmZone = (
            Boolean(e.target.closest('#panel-multimediales')) ||
            Boolean(descPanel && descPanel.contains(e.target)) ||
            e.clientX >= window.innerWidth * 0.20
          );
          if (inMmZone) {
            const activeScroll = mmManager.getActiveScrollContainer();
            const panelScrollWrapper = document.getElementById('panelContentWrapper');
            const panelCanScroll = Boolean(
              panelScrollWrapper &&
              panelScrollWrapper.contains(e.target) &&
              panelScrollWrapper.scrollHeight > panelScrollWrapper.clientHeight + 2
            );
            if (activeScroll && !activeScroll.contains(e.target) && !panelCanScroll) {
              let dy = e.deltaY;
              if (e.deltaMode === 1) dy *= 32;
              else if (e.deltaMode === 2) dy *= window.innerHeight;
              activeScroll.scrollTop += dy;
            }
            return;
          }
        }

        // En mobile (<= 768px), en Frame 2 no se cambia de sección por scroll: la navegación es exclusivamente por tap
        if (window.innerWidth <= 768 && this.currentFrame === 2) {
          return;
        }

        // Scroll hacia abajo: avanzar de Frame 1 a Frame 2, o navegar a la siguiente categoría (desktop)
        if (e.deltaY > 25) {
          if (this.currentFrame === 1) {
            this.throttle(1300);
            this.setFrame(2);
          } else if (this.currentFrame === 2 && this.categoriesController && window.innerWidth > 768) {
            const advanced = this.categoriesController.nextCategory();
            if (advanced) {
              this.throttle(550);
            }
          }
        }
        // Scroll hacia arriba: retroceder de categoría, o volver a Frame 1 si estamos en la primera (desktop)
        else if (e.deltaY < -25) {
          if (this.currentFrame === 2 && this.categoriesController && window.innerWidth > 768) {
            const currentIndex = this.categoriesController.getCurrentIndex();
            if (currentIndex > 0) {
              this.categoriesController.prevCategory();
              this.throttle(550);
            } else {
              // Si estamos en la primera categoría (Sobre mi), volver a Frame 1
              this.throttle(800);
              this.setFrame(1);
            }
          }
        }
      }, { passive: true });

      // 2. Soporte táctil en panel lateral derecho para scrollear flyers (exclusivo para desktop táctil)
      if (descPanel) {
        let panelTouchY = null;
        descPanel.addEventListener('touchstart', (e) => {
          if (window.innerWidth <= 768) return; // En mobile el panel tiene su propio scroll de contenido
          if (e.touches.length > 0) {
            panelTouchY = e.touches[0].clientY;
          }
        }, { passive: true });

        descPanel.addEventListener('touchmove', (e) => {
          if (window.innerWidth <= 768) return; // En mobile el panel tiene su propio scroll de contenido
          if (this.categoriesController?.activeCategory === 'flyers' && e.touches.length > 0 && panelTouchY !== null) {
            const currentY = e.touches[0].clientY;
            const deltaY = panelTouchY - currentY;
            panelTouchY = currentY;
            const flyersFeed = document.getElementById('flyersScrollContainer');
            if (flyersFeed) {
              flyersFeed.scrollTop += deltaY;
            }
          }
        }, { passive: true });

        descPanel.addEventListener('touchend', () => {
          panelTouchY = null;
        }, { passive: true });
        descPanel.addEventListener('touchcancel', () => {
          panelTouchY = null;
        }, { passive: true });
      }

      // 3. Navegación táctil global (swipe)
      let touchStartX = 0;
      window.addEventListener('touchstart', (e) => {
        if (e.touches.length > 0) {
          touchStartX = e.touches[0].clientX;
          this.touchStartY = e.touches[0].clientY;
        }
      }, { passive: true });

      window.addEventListener('touchend', (e) => {
        if (this.isThrottled || e.changedTouches.length === 0) return;
        if (document.getElementById('cvDialog')?.open) return;

        // En mobile (<= 768px), en Frame 2 se desactiva totalmente el paso de sección por swipe/scroll.
        // La navegación entre categorías en mobile es 100% por tap en el menú horizontal.
        if (window.innerWidth <= 768 && this.currentFrame === 2) {
          return;
        }

        const touchEndX = e.changedTouches[0].clientX;
        const touchEndY = e.changedTouches[0].clientY;
        const deltaY = this.touchStartY - touchEndY;

        const flyersFeed = document.getElementById('flyersScrollContainer');
        const isRightZone = (
          (flyersFeed && (flyersFeed.contains(e.target) || e.target.closest('#panel-flyers'))) ||
          (descPanel && descPanel.contains(e.target)) ||
          touchStartX >= window.innerWidth * 0.22 ||
          touchEndX >= window.innerWidth * 0.22
        );

        if (this.currentFrame === 2 && this.categoriesController?.activeCategory === 'flyers' && isRightZone) {
          return;
        }

        if (
          this.currentFrame === 2 &&
          this.categoriesController?.activeCategory === 'multimediales' &&
          this.categoriesController?.multimedialesManager?.hasOpenProject() &&
          (e.target.closest('#panel-multimediales') || (descPanel && descPanel.contains(e.target)) || touchStartX >= window.innerWidth * 0.20)
        ) {
          return;
        }

        // Swipe arriba (desplazar hacia abajo / avanzar)
        if (deltaY > 50) {
          if (this.currentFrame === 1) {
            this.throttle(1300);
            this.setFrame(2);
          } else if (this.currentFrame === 2 && this.categoriesController && window.innerWidth > 768) {
            const advanced = this.categoriesController.nextCategory();
            if (advanced) {
              this.throttle(550);
            }
          }
        }
        // Swipe abajo (desplazar hacia arriba / retroceder en desktop)
        else if (deltaY < -50) {
          if (this.currentFrame === 2 && this.categoriesController && window.innerWidth > 768) {
            const currentIndex = this.categoriesController.getCurrentIndex();
            if (currentIndex > 0) {
              this.categoriesController.prevCategory();
              this.throttle(550);
            } else {
              this.throttle(800);
              this.setFrame(1);
            }
          }
        }
      }, { passive: true });

      // 3. Clic en el título "PORTFOLIO"
      if (this.titleBtn) {
        this.titleBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          // Si estamos en Frame 2, actúa como botón de Home (vuelve al Frame 1)
          if (this.currentFrame === 2) {
            this.setFrame(1);
          } else {
            // Si estamos en Frame 1, un clic también permite avanzar al Frame 2
            this.setFrame(2);
          }
        });
      }

      // 4. Clic en el área de Frame 1 para avanzar
      if (this.heroContainer) {
        this.heroContainer.addEventListener('click', () => {
          if (this.currentFrame === 1) {
            this.setFrame(2);
          }
        });
      }

      // 5. Teclado accesible (Flechas, Espacio, PageUp/PageDown, Escape) — siempre interruptible, sin bloqueo por throttle
      window.addEventListener('keydown', (e) => {
        if (document.getElementById('cvDialog')?.open) return;
        if (e.target && ['INPUT', 'TEXTAREA', 'SELECT'].includes(e.target.tagName)) return;

        const mmManager = this.categoriesController?.multimedialesManager;
        const mmOpen = (
          this.currentFrame === 2 &&
          this.categoriesController?.activeCategory === 'multimediales' &&
          mmManager?.hasOpenProject()
        );

        if (e.key === 'Escape' && mmOpen) {
          e.preventDefault();
          mmManager.closeProject({ restoreFocus: true });
          return;
        }

        if (mmOpen && ['ArrowDown', 'PageDown', ' ', 'ArrowUp', 'PageUp'].includes(e.key)) {
          if (e.key === ' ' && e.target && e.target.closest('button, a, [role="button"]')) return;
          const scroller = mmManager.getActiveScrollContainer();
          if (scroller) {
            e.preventDefault();
            const step = (e.key === 'PageDown' || e.key === 'PageUp' || e.key === ' ')
              ? Math.round(scroller.clientHeight * 0.78)
              : 110;
            const dir = (e.key === 'ArrowUp' || e.key === 'PageUp') ? -1 : 1;
            scroller.scrollBy({ top: dir * step, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
          }
          return;
        }

        if (['ArrowDown', 'PageDown', ' '].includes(e.key)) {
          // Si el foco está en un botón o enlace interactivo y se presiona Espacio, dejar que el botón lo maneje
          if (e.key === ' ' && e.target && e.target.closest('button, a, [role="button"]')) return;

          if (this.currentFrame === 1) {
            e.preventDefault();
            this.setFrame(2);
          } else if (this.currentFrame === 2 && this.categoriesController) {
            e.preventDefault();
            this.categoriesController.nextCategory();
          }
        } else if (['ArrowUp', 'PageUp'].includes(e.key)) {
          if (this.currentFrame === 2 && this.categoriesController) {
            e.preventDefault();
            const currentIndex = this.categoriesController.getCurrentIndex();
            if (currentIndex > 0) {
              this.categoriesController.prevCategory();
            } else {
              this.setFrame(1);
            }
          }
        }
      });
    }

    throttle(duration = 600) {
      this.isThrottled = true;
      clearTimeout(this.throttleTimer);
      this.throttleTimer = setTimeout(() => {
        this.isThrottled = false;
      }, duration);
    }
  }

  /* --------------------------------------------------------------------------
   * 5. DATOS Y CONTROLADOR DEL MENÚ DE CATEGORÍAS & PANEL DE DESCRIPCIÓN
   * -------------------------------------------------------------------------- */
  const getTextoSobreMi = () => {
    const edad = calcularEdad();
    const copy = t().sobreMi;

    return `
      <p>${copy.p1(edad)}</p>
      <p>${copy.p2}</p>
      <p>${copy.p3}</p>
      <p>${copy.p4}</p>
      <button type="button" class="panel-btn-cv" data-open-cv aria-haspopup="dialog" aria-controls="cvDialog">
        <span class="btn-cv-icon-box" aria-hidden="true">
          <svg class="btn-cv-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
            <polyline points="14 2 14 8 20 8"></polyline>
            <line x1="16" y1="13" x2="8" y2="13"></line>
            <line x1="16" y1="17" x2="8" y2="17"></line>
            <line x1="10" y1="9" x2="8" y2="9"></line>
          </svg>
        </span>
        <span class="btn-cv-text">${copy.cvBtn}</span>
      </button>
      <div class="apps-section">
        <p class="apps-title">${copy.appsTitle}</p>
        <ul class="software-list">
          <li class="software-item" data-software="resolume">
            <span class="software-name">Resolume Arena</span>
          </li>
          <li class="software-item" data-software="touchdesigner">
            <span class="software-name">TouchDesigner</span>
          </li>
          <li class="software-item" data-software="figma">
            <span class="software-name">Figma</span>
          </li>
          <li class="software-item" data-software="illustrator">
            <span class="software-name">Adobe Illustrator</span>
          </li>
          <li class="software-item" data-software="premiere">
            <span class="software-name">Adobe Premiere Pro</span>
          </li>
          <li class="software-item" data-software="audition">
            <span class="software-name">Adobe Audition</span>
          </li>
          <li class="software-item" data-software="antigravity">
            <span class="software-name">Google Antigravity</span>
          </li>
        </ul>
      </div>
    `;
  };

  const getTextoContacto = () => {
    const copy = t().contacto;
    const itemsHtml = CANALES_CONTACTO.map((canal) => {
      const icon = CONTACTO_ICONS[canal.id] || SVG_ICON_EXTERNAL;
      const inner = `
        <span class="contacto-icon">${icon}</span>
        <span class="contacto-meta">
          <span class="contacto-label">${canal.label}</span>
          <span class="contacto-value">${canal.value}</span>
        </span>
      `;
      if (canal.href) {
        const isDirect = canal.href.startsWith('mailto:') || canal.href.startsWith('tel:');
        const attrs = isDirect ? '' : ' target="_blank" rel="noopener noreferrer"';
        return `<li class="contacto-item"><a class="contacto-link" href="${canal.href}"${attrs}>${inner}</a></li>`;
      }
      return `<li class="contacto-item"><div class="contacto-link is-placeholder" aria-disabled="true">${inner}</div></li>`;
    }).join('');

    return `
      <p>${copy.intro}</p>
      <ul class="contacto-list" aria-label="${copy.channelsAria}">
        ${itemsHtml}
      </ul>
      <p class="contacto-thanks">${copy.thanks}</p>
    `;
  };

  const CATEGORY_DATA = {
    'sobre-mi': {
      title: () => t().sobreMi.title,
      desc: getTextoSobreMi
    },
    'multimediales': {
      title: () => t().multimediales.title,
      desc: () => t().multimediales.intro
    },
    'flyers': {
      title: () => t().flyers.title,
      desc: ''
    },
    'contacto': {
      title: () => t().contacto.title,
      desc: getTextoContacto
    }
  };

  /**
   * Lee dinámicamente la variable CSS --panel-delay definida en :root
   * para mantener sincronizados el CSS y JavaScript sin duplicar configuraciones
   */
  const getPanelDelayMs = () => {
    const raw = getComputedStyle(document.documentElement).getPropertyValue('--panel-delay').trim();
    if (raw.endsWith('ms')) return parseFloat(raw);
    if (raw.endsWith('s')) return parseFloat(raw) * 1000;
    return 600; // Valor de respaldo: 0.6s
  };

  class CategoriesMenuController {
    constructor() {
      this.nav = document.getElementById('categoriesNav');
      this.list = document.getElementById('categoriesList');
      this.activeLine = document.getElementById('categoryActiveLine');
      this.items = Array.from(document.querySelectorAll('.category-item'));
      this.display = document.getElementById('categoryDisplay');

      // Elementos del panel lateral de descripción
      this.panel = document.getElementById('categoryDescPanel') || document.getElementById('descriptionPanel');
      this.panelTitle = document.getElementById('panelCategoryTitle') || document.getElementById('descTitle');
      this.panelLine = document.getElementById('panelCategoryLine') || document.getElementById('descLine');
      this.panelDesc = document.getElementById('panelCategoryDesc') || document.getElementById('descParagraph');
      this.panelTextContainer = document.getElementById('panelTextContainer') || document.getElementById('descriptionTextInner');
      this.panelTimer = null;
      this.descTextTimer = null;
      this.flyersManager = null;
      this.multimedialesManager = null;

      this.activeCategory = 'sobre-mi';

      if (!this.list || !this.activeLine || this.items.length === 0) return;

      this.init();
    }

    init() {
      this.bindCategoryClicks();
      this.bindMobileInteractions();
      this.bindResize();
      document.body.setAttribute('data-category', 'sobre-mi');
      // Inicializar posición de la línea indicadora
      this.updateActiveLine(false);
      // Inicializar texto de la categoría inicial
      this.updateDescContent('sobre-mi');
    }

    bindMobileInteractions() {
      const dragHandle = document.getElementById('panelDragHandle');
      const panel = this.panel;
      if (!panel) return;

      const PEEK_HEIGHT = 74;

      const getCollapsedOffset = () => {
        const panelHeight = panel.offsetHeight || Math.round(window.innerHeight * 0.44);
        const safeBottom = parseFloat(getComputedStyle(panel).paddingBottom) || 0;
        return Math.max(80, panelHeight - PEEK_HEIGHT - safeBottom);
      };

      const isExpanded = () => !document.body.classList.contains('panel-mobile-collapsed');

      const setExpanded = (expand) => {
        panel.style.transform = '';
        delete panel.dataset.dragging;
        if (expand) {
          document.body.classList.remove('panel-mobile-collapsed');
        } else {
          const contentWrapper = document.getElementById('panelContentWrapper');
          if (contentWrapper) contentWrapper.scrollTop = 0;
          document.body.classList.add('panel-mobile-collapsed');
        }
        if (dragHandle) {
          dragHandle.setAttribute('aria-expanded', expand ? 'true' : 'false');
        }
      };

      const toggleExpanded = () => setExpanded(!isExpanded());

      // 1. Arrastre 1:1 del Bottom Sheet (track phase sin transición + release por distancia o velocidad)
      let startY = 0;
      let startX = 0;
      let startTime = 0;
      let lastY = 0;
      let lastTime = 0;
      let velocityY = 0; // px/s
      let baseOffset = 0;
      let collapsedOffset = 0;
      let currentY = 0;
      let isTracking = false;
      let hasMoved = false;
      let suppressNextClick = false;

      const applyRubberBand = (y, min, max) => {
        if (y < min) return min + (y - min) * 0.2;
        if (y > max) return max + (y - max) * 0.2;
        return y;
      };

      const beginDrag = (e) => {
        if (window.innerWidth > 768) return;
        if (document.body.classList.contains('flyer-selected')) return;
        if (e.touches.length !== 1) return;

        const touch = e.touches[0];
        // Permitir iniciar arrastre desde el handle o desde cualquier punto si está colapsado
        const fromHandle = Boolean(dragHandle && dragHandle.contains(e.target));
        const collapsed = !isExpanded();
        if (!fromHandle && !collapsed) return;

        collapsedOffset = getCollapsedOffset();
        // Leer la posición visual actual (interruptible si el usuario atrapa el sheet a mitad de movimiento)
        const matrix = new DOMMatrixReadOnly(getComputedStyle(panel).transform);
        baseOffset = Number.isFinite(matrix.m42) ? matrix.m42 : (collapsed ? collapsedOffset : 0);

        startY = touch.clientY;
        startX = touch.clientX;
        lastY = startY;
        startTime = performance.now();
        lastTime = startTime;
        velocityY = 0;
        currentY = baseOffset;
        isTracking = true;
        hasMoved = false;

        panel.dataset.dragging = 'true';
        panel.style.transform = `translate3d(0, ${Math.round(currentY)}px, 0)`;
      };

      const moveDrag = (e) => {
        if (!isTracking || window.innerWidth > 768 || e.touches.length === 0) return;

        const touch = e.touches[0];
        const dy = touch.clientY - startY;
        const dx = touch.clientX - startX;

        if (!hasMoved && Math.abs(dx) > Math.abs(dy) && Math.abs(dx) > 10) {
          // Gesto predominantemente horizontal: soltar el sheet sin moverlo
          isTracking = false;
          delete panel.dataset.dragging;
          panel.style.transform = '';
          return;
        }

        if (Math.abs(dy) > 4) {
          hasMoved = true;
        }

        const now = performance.now();
        const dt = Math.max(now - lastTime, 1);
        const instantV = ((touch.clientY - lastY) / dt) * 1000;
        velocityY = velocityY * 0.65 + instantV * 0.35;
        lastY = touch.clientY;
        lastTime = now;

        currentY = applyRubberBand(baseOffset + dy, 0, collapsedOffset);
        panel.style.transform = `translate3d(0, ${currentY.toFixed(1)}px, 0)`;
      };

      const endDrag = (e) => {
        if (!isTracking || window.innerWidth > 768) return;
        isTracking = false;

        const duration = performance.now() - startTime;
        const totalMoveY = Math.abs(currentY - baseOffset);

        delete panel.dataset.dragging;
        panel.style.transform = '';

        // Tap corto sobre handle o cabecera colapsada
        if (!hasMoved && totalMoveY < 10 && duration < 350) {
          if (!e.target.closest('a')) {
            suppressNextClick = true;
            setTimeout(() => { suppressNextClick = false; }, 350);
            toggleExpanded();
          }
          return;
        }

        suppressNextClick = true;
        setTimeout(() => { suppressNextClick = false; }, 350);

        // Decidir por velocidad (flick) O por distancia (>35% del recorrido)
        const VELOCITY_THRESHOLD = 450; // px/s
        if (velocityY > VELOCITY_THRESHOLD) {
          setExpanded(false);
        } else if (velocityY < -VELOCITY_THRESHOLD) {
          setExpanded(true);
        } else {
          const progress = collapsedOffset > 0 ? currentY / collapsedOffset : 0;
          const wasExpanded = isExpanded();
          if (wasExpanded) {
            setExpanded(progress < 0.35);
          } else {
            setExpanded(progress < 0.65);
          }
        }
      };

      panel.addEventListener('touchstart', beginDrag, { passive: true });
      panel.addEventListener('touchmove', moveDrag, { passive: true });
      panel.addEventListener('touchend', endDrag, { passive: true });
      panel.addEventListener('touchcancel', endDrag, { passive: true });

      // Click / teclado accesible en la barra (mouse, teclado o emulador)
      if (dragHandle) {
        dragHandle.addEventListener('click', (e) => {
          if (window.innerWidth <= 768) {
            if (suppressNextClick || document.body.classList.contains('flyer-selected')) return;
            e.stopPropagation();
            toggleExpanded();
          }
        });

        dragHandle.addEventListener('keydown', (e) => {
          if (window.innerWidth <= 768 && (e.key === 'Enter' || e.key === ' ')) {
            e.preventDefault();
            if (!document.body.classList.contains('flyer-selected')) {
              toggleExpanded();
            }
          }
        });
      }

      // Si el panel está colapsado y se toca con mouse en su cabecera, expandir
      panel.addEventListener('click', (e) => {
        if (window.innerWidth <= 768) {
          if (suppressNextClick || document.body.classList.contains('flyer-selected')) return;
          if (document.body.classList.contains('panel-mobile-collapsed')) {
            e.stopPropagation();
            setExpanded(true);
          }
        }
      });

      // Click o tap fuera del panel colapsa el panel hasta el título en mobile
      document.addEventListener('click', (e) => {
        if (window.innerWidth <= 768) {
          if (document.body.classList.contains('flyer-selected')) return;
          if (!document.body.classList.contains('panel-mobile-collapsed')) {
            if (!e.target.closest('#categoryDescPanel') && !e.target.closest('#categoriesNav') && !e.target.closest('#titleHomeBtn')) {
              setExpanded(false);
            }
          }
        }
      });

      // 3. Durante el swipe táctil horizontal de las categorías, sincronizar la línea activa
      if (this.list) {
        this.list.addEventListener('scroll', () => {
          if (window.innerWidth <= 768) {
            this._renderMobileActiveLine(false);
          }
        }, { passive: true });
      }
    }

    bindCategoryClicks() {
      this.items.forEach((btn) => {
        btn.addEventListener('click', () => {
          const category = btn.dataset.category;
          this.selectCategory(category, btn);
        });
      });
    }

    getCurrentIndex() {
      return this.items.findIndex(btn => btn.classList.contains('is-active'));
    }

    nextCategory() {
      const currentIndex = this.getCurrentIndex();
      if (currentIndex >= 0 && currentIndex < this.items.length - 1) {
        const nextBtn = this.items[currentIndex + 1];
        this.selectCategory(nextBtn.dataset.category, nextBtn);
        return true;
      }
      return false;
    }

    prevCategory() {
      const currentIndex = this.getCurrentIndex();
      if (currentIndex > 0) {
        const prevBtn = this.items[currentIndex - 1];
        this.selectCategory(prevBtn.dataset.category, prevBtn);
        return true;
      }
      return false;
    }

    /**
     * Muestra el texto introductorio de Flyers en el panel derecho:
     * Con título, línea divisoria, párrafos descriptivos y el botón de Instagram
     */
    showFlyersIntro() {
      clearTimeout(this.descTextTimer);

      const render = () => {
        const copy = t().flyers;
        if (this.panelTitle) {
          this.panelTitle.textContent = copy.title;
          this.panelTitle.classList.remove('is-hidden', 'is-intro-hidden');
        }
        if (this.panelLine) {
          this.panelLine.classList.remove('is-hidden');
        }
        if (this.panelDesc) {
          this.panelDesc.innerHTML = `
            <p>${copy.intro}</p>
            <p>${copy.instagramDesc}</p>
            <a href="${URL_INSTAGRAM}" target="_blank" rel="noopener noreferrer" class="panel-btn-instagram" aria-label="${copy.instagramAria}">
              <span class="btn-ig-icon-box" aria-hidden="true">
                <svg class="btn-ig-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                </svg>
              </span>
              <span class="btn-ig-text">${copy.instagramBtn}</span>
            </a>
          `;
        }
        if (this.panelTextContainer) {
          this.panelTextContainer.classList.remove('is-changing');
        }
      };

      if (prefersReducedMotion()) {
        render();
        return;
      }

      if (this.panelTextContainer) {
        this.panelTextContainer.classList.add('is-changing');
      }
      this.descTextTimer = setTimeout(render, 120);
    }

    /**
     * Muestra el título y descripción del flyer específico seleccionado en el feed
     */
    showFlyerDetail(flyer) {
      clearTimeout(this.descTextTimer);

      const render = () => {
        if (this.panelTitle) {
          this.panelTitle.textContent = getFlyerTitle(flyer);
          this.panelTitle.classList.remove('is-hidden', 'is-intro-hidden');
        }
        if (this.panelLine) {
          this.panelLine.classList.remove('is-hidden');
        }
        if (this.panelDesc) {
          this.panelDesc.innerHTML = `<p>${getFlyerDesc(flyer)}</p>`;
        }
        if (this.panelTextContainer) {
          this.panelTextContainer.classList.remove('is-changing');
        }
      };

      if (prefersReducedMotion()) {
        render();
        return;
      }

      if (this.panelTextContainer) {
        this.panelTextContainer.classList.add('is-changing');
      }
      this.descTextTimer = setTimeout(render, 120);
    }

    /**
     * Muestra el estado introductorio de Multimediales en el panel derecho
     * con el título «Proyectos» visible tanto en Desktop como en Mobile.
     */
    showMultimedialesIntro() {
      clearTimeout(this.descTextTimer);

      const render = () => {
        const copy = t().multimediales;
        if (this.panelTitle) {
          this.panelTitle.textContent = copy.title;
          this.panelTitle.classList.remove('is-hidden', 'is-intro-hidden');
        }
        if (this.panelLine) {
          this.panelLine.classList.remove('is-hidden');
        }
        if (this.panelDesc) {
          this.panelDesc.innerHTML = `
            <p>${copy.intro}</p>
            <p>${copy.behanceDesc}</p>
            <a href="${URL_BEHANCE}" target="_blank" rel="noopener noreferrer" class="panel-btn-behance" aria-label="${copy.profileAria}">
              ${SVG_ICON_EXTERNAL}
              <span>${copy.profileBtn}</span>
            </a>
          `;
        }
        if (this.panelTextContainer) {
          this.panelTextContainer.classList.remove('is-changing');
        }
      };

      if (prefersReducedMotion()) {
        render();
        return;
      }

      if (this.panelTextContainer) {
        this.panelTextContainer.classList.add('is-changing');
      }
      this.descTextTimer = setTimeout(render, 120);
    }

    /**
     * Muestra la ficha completa del proyecto de Behance cuya carpeta está abierta
     */
    showMultimedialesDetail(project) {
      clearTimeout(this.descTextTimer);

      const escapeHtml = (str = '') => String(str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');

      const render = () => {
        const locProject = getLocalizedProject(project);
        const copy = t().multimediales;
        if (this.panelTitle) {
          this.panelTitle.textContent = locProject.title;
          this.panelTitle.classList.remove('is-hidden', 'is-intro-hidden');
        }
        if (this.panelLine) {
          this.panelLine.classList.remove('is-hidden');
        }
        if (this.panelDesc) {
          const chips = [
            ...(locProject.categories || []),
            ...(locProject.tools || []),
            locProject.publishedLabel
          ].filter(Boolean);

          const chipsHtml = chips.length > 0
            ? `<div class="mm-panel-meta">${chips.map((c) => `<span class="mm-meta-chip">${escapeHtml(c)}</span>`).join('')}</div>`
            : '';

          const paragraphs = String(locProject.description || '')
            .split(/\n{2,}/)
            .map((p) => p.trim())
            .filter(Boolean)
            .map((p) => `<p>${escapeHtml(p).replace(/\n/g, '<br>')}</p>`)
            .join('');

          const safeProjectUrl = sanitizeSafeUrl(locProject.url, BEHANCE_ALLOWED_HOSTS) || URL_BEHANCE;
          this.panelDesc.innerHTML = `
            ${chipsHtml}
            ${paragraphs}
            <a href="${escapeHtml(safeProjectUrl)}" target="_blank" rel="noopener noreferrer" class="panel-btn-behance" aria-label="${escapeHtml(copy.projectAria(locProject.title))}">
              ${SVG_ICON_EXTERNAL}
              <span>${copy.projectBtn}</span>
            </a>
          `;
        }
        if (this.panelTextContainer) {
          this.panelTextContainer.classList.remove('is-changing');
        }
      };

      if (prefersReducedMotion()) {
        render();
        return;
      }

      if (this.panelTextContainer) {
        this.panelTextContainer.classList.add('is-changing');
      }
      this.descTextTimer = setTimeout(render, 120);
    }

    updateDescContent(categoryName) {
      clearTimeout(this.descTextTimer);

      const contentWrapper = document.getElementById('panelContentWrapper');
      if (contentWrapper) contentWrapper.scrollTop = 0;

      if (this.panel) {
        this.panel.setAttribute('data-panel-category', categoryName);
      }

      if (categoryName === 'flyers') {
        if (this.flyersManager?.lightboxFlyer) {
          this.showFlyerDetail(this.flyersManager.lightboxFlyer);
          return;
        }
        this.showFlyersIntro();
        return;
      }

      if (categoryName === 'multimediales') {
        if (this.multimedialesManager?.hasOpenProject()) {
          const proj = this.multimedialesManager.getOpenProject();
          if (proj) {
            this.showMultimedialesDetail(proj);
            return;
          }
        }
        this.showMultimedialesIntro();
        return;
      }

      // Otras categorías:
      // - "Sobre mi" ("Agustin Tabbita") y "Contacto" ("Laburemos juntos") muestran título en Desktop
      const hideRedundantDesktopTitle = (categoryName !== 'sobre-mi' && categoryName !== 'contacto');
      if (this.panelTitle) {
        this.panelTitle.classList.remove('is-hidden');
        this.panelTitle.classList.toggle('is-intro-hidden', hideRedundantDesktopTitle);
      }
      if (this.panelLine) {
        this.panelLine.classList.remove('is-hidden');
      }

      const data = CATEGORY_DATA[categoryName];
      if (!data) return;

      if (this.panelTitle) {
        this.panelTitle.textContent = typeof data.title === 'function' ? data.title() : data.title;
      }
      if (this.panelDesc) {
        const content = typeof data.desc === 'function' ? data.desc() : data.desc;
        if (typeof content === 'string' && content.includes('<')) {
          this.panelDesc.innerHTML = content;
        } else {
          this.panelDesc.textContent = content;
        }
      }
      if (this.panelTextContainer) {
        this.panelTextContainer.classList.remove('is-changing');
      }
    }

    /**
     * Coreografía del Panel Lateral Derecho:
     * 1. Si ya estaba abierto, resetea rápidamente hacia la derecha
     * 2. Espera el tiempo configurable (--panel-delay: 0.6s)
     * 3. Se desliza suavemente hacia la izquierda con cubic-bezier(0.16, 1, 0.3, 1) y 0.8s
     */
    triggerPanelSequence(categoryName, immediate = false) {
      if (!this.panel) return;

      // Mobile: en galerías (Multimediales y Flyers) el cajón arranca plegado para que se vea primero la obra
      if (window.innerWidth <= 768) {
        const startsCollapsed = (categoryName === 'multimediales' || categoryName === 'flyers');
        if (startsCollapsed) {
          const contentWrapper = document.getElementById('panelContentWrapper');
          if (contentWrapper) contentWrapper.scrollTop = 0;
        }
        document.body.classList.toggle('panel-mobile-collapsed', startsCollapsed);
        const handle = document.getElementById('panelDragHandle');
        if (handle) handle.setAttribute('aria-expanded', startsCollapsed ? 'false' : 'true');
      }

      clearTimeout(this.panelTimer);
      clearTimeout(this.descTextTimer);

      const useImmediate = immediate || prefersReducedMotion();
      const wasOpen = document.body.classList.contains('panel-open');

      if (wasOpen && !useImmediate) {
        // 1. Instante 0s: reset rápido si ya estaba abierto (280ms en desktop, 220ms en mobile)
        this.panel.classList.add('is-resetting');
        document.body.classList.remove('panel-open');
        if (this.panelTextContainer) {
          this.panelTextContainer.classList.add('is-changing');
        }

        // 2. Re-entrada ágil con el nuevo contenido (sin doble delay CSS+JS)
        const resetWaitMs = window.innerWidth <= 768 ? 220 : 280;
        this.panelTimer = setTimeout(() => {
          this.updateDescContent(categoryName);
          this.panel.classList.remove('is-resetting');
          document.body.classList.add('panel-open');
          if (this.panelTextContainer) {
            this.panelTextContainer.classList.remove('is-changing');
          }
        }, resetWaitMs);
      } else {
        // Panel estaba cerrado: preparar contenido y abrir
        this.updateDescContent(categoryName);
        this.panel.classList.remove('is-resetting');

        if (useImmediate) {
          document.body.classList.add('panel-open');
        } else {
          const delayMs = Math.min(getPanelDelayMs(), 260);
          this.panelTimer = setTimeout(() => {
            document.body.classList.add('panel-open');
          }, delayMs);
        }
      }
    }

    closeDescPanel() {
      clearTimeout(this.panelTimer);
      clearTimeout(this.descTextTimer);
      if (this.panel) {
        this.panel.classList.remove('is-resetting');
        this.panel.style.transform = '';
        delete this.panel.dataset.dragging;
      }
      if (this.panelTextContainer) {
        this.panelTextContainer.classList.remove('is-changing');
      }
      document.body.classList.remove('panel-open', 'panel-mobile-collapsed');
      if (this.flyersManager) {
        this.flyersManager.onLeaveCategory();
      }
      if (this.multimedialesManager) {
        this.multimedialesManager.onLeaveCategory();
      }
    }

    selectCategory(categoryName, clickedBtn, immediate = false) {
      if (!clickedBtn) {
        clickedBtn = this.items.find(btn => btn.dataset.category === categoryName);
      }
      if (!clickedBtn) return;

      const isSame = (this.activeCategory === categoryName && clickedBtn.classList.contains('is-active'));
      if (isSame && document.body.classList.contains('panel-open')) {
        if (categoryName === 'flyers' && this.flyersManager?.selectedCard) {
          this.flyersManager.deselectAll(true);
        } else if (categoryName === 'multimediales' && this.multimedialesManager?.hasOpenProject()) {
          this.multimedialesManager.closeProject({ restoreFocus: false });
        }
        return;
      }

      this.activeCategory = categoryName;
      document.body.setAttribute('data-category', categoryName);
      document.body.classList.remove('panel-mobile-expanded', 'panel-mobile-collapsed', 'flyer-selected');

      // 1. Instante 0s: Actualizar estados de botones inmediatamente
      this.items.forEach((btn) => {
        const isCurrent = (btn === clickedBtn);
        btn.classList.toggle('is-active', isCurrent);
        btn.setAttribute('aria-selected', isCurrent ? 'true' : 'false');
      });

      // 2. Deslizar fluidamente la barra indicadora
      this.updateActiveLine(true);

      // 3. Notificar y alternar visibilidad de los paneles del stage central
      this.updateDisplayPanel(categoryName);

      // 4. Iniciar o pausar galería de flyers y carpetas multimediales
      if (categoryName === 'flyers') {
        if (this.flyersManager) {
          this.flyersManager.onEnterCategory();
        }
      } else {
        if (this.flyersManager) {
          this.flyersManager.onLeaveCategory();
        }
      }

      if (categoryName === 'multimediales' && this.multimedialesManager) {
        this.multimedialesManager.onEnterCategory();
      } else if (this.multimedialesManager) {
        this.multimedialesManager.onLeaveCategory();
      }

      // 5. Coreografía del Panel Lateral Derecho de Descripción (solo en Frame 2)
      if (document.body.getAttribute('data-frame') === '2') {
        this.triggerPanelSequence(categoryName, immediate);
      }
    }

    _renderMobileActiveLine(smooth = true) {
      const activeBtn = this.items.find(btn => btn.classList.contains('is-active'));
      if (!activeBtn || !this.activeLine || !this.list || !this.nav) return;

      const navRect = this.nav.getBoundingClientRect();
      const labelEl = activeBtn.querySelector('.category-label') || activeBtn;
      const labelRect = labelEl.getBoundingClientRect();

      const leftOffset = labelRect.left - navRect.left;
      const topOffset = labelRect.bottom - navRect.top + 3;
      const baseWidth = this.activeLine.offsetWidth || 32;
      const scaleX = Math.max(0.7, labelRect.width / baseWidth);

      if (!smooth || prefersReducedMotion()) {
        this.activeLine.style.transition = 'none';
      } else {
        this.activeLine.style.transition = 'transform 0.45s cubic-bezier(0.16, 1, 0.3, 1)';
      }

      // Solo transform (translate3d + scaleX): composite-only sin animar width
      this.activeLine.style.width = '';
      this.activeLine.style.transform = `translate3d(${Math.round(leftOffset)}px, ${Math.round(topOffset)}px, 0) scaleX(${scaleX.toFixed(3)})`;

      if (!smooth) {
        requestAnimationFrame(() => {
          this.activeLine.style.transition = 'transform 0.45s cubic-bezier(0.16, 1, 0.3, 1)';
        });
      }
    }

    updateActiveLine(smooth = true) {
      const activeBtn = this.items.find(btn => btn.classList.contains('is-active'));
      if (!activeBtn || !this.activeLine || !this.list) return;

      // Soporte Mobile (<= 768px): Navegación horizontal swipeable con auto-scroll centrado
      if (window.innerWidth <= 768) {
        // Auto-scroll horizontal para centrar el botón elegido
        const listWidth = this.list.clientWidth;
        const btnLeft = activeBtn.offsetLeft;
        const btnWidth = activeBtn.offsetWidth;
        const targetScroll = Math.max(0, btnLeft - (listWidth / 2) + (btnWidth / 2));

        this.list.scrollTo({
          left: targetScroll,
          behavior: smooth ? 'smooth' : 'auto'
        });

        // Posicionamiento de la barra deslizante debajo del texto activo
        this._renderMobileActiveLine(smooth);
        return;
      }

      // Modo Desktop: Posicionamiento vertical matemáticamente estable sin saltos de escala
      this.activeLine.style.width = '';
      const wrapper = activeBtn.closest('.category-wrapper');
      if (!wrapper) return;

      const topOffset = wrapper.offsetTop + activeBtn.offsetHeight - 2;

      if (!smooth) {
        this.activeLine.style.transition = 'none';
      } else {
        this.activeLine.style.transition = 'transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)';
      }

      this.activeLine.style.transform = `translate3d(0, ${Math.round(topOffset)}px, 0)`;

      if (!smooth) {
        requestAnimationFrame(() => {
          this.activeLine.style.transition = 'transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)';
        });
      }
    }

    updateDisplayPanel(categoryName) {
      if (!this.display) return;

      // Alternar clases is-active en cada panel según la categoría activa
      const panels = this.display.querySelectorAll('.category-panel');
      panels.forEach((panel) => {
        const isActive = (panel.id === `panel-${categoryName}`);
        panel.classList.toggle('is-active', isActive);
      });

      // Evento personalizado para que futuros módulos escuchen el cambio de categoría
      const event = new CustomEvent('categorychange', {
        detail: { category: categoryName }
      });
      document.dispatchEvent(event);
    }

    bindResize() {
      window.addEventListener('resize', () => {
        this.updateActiveLine(false);
      });

      window.addEventListener('orientationchange', () => {
        setTimeout(() => this.updateActiveLine(false), 200);
      });
    }
  }

  /* --------------------------------------------------------------------------
   * 6. GESTOR DE GALERÍA, CINTA DE EMPAQUE Y ROTACIONES DE FLYERS
   * -------------------------------------------------------------------------- */
  class FlyersGalleryManager {
    constructor(categoriesController) {
      this.categoriesController = categoriesController;
      this.scrollContainer = document.getElementById('flyersScrollContainer');
      this.grid = document.getElementById('flyersColumnsGrid');
      this.col1 = document.getElementById('flyersCol1');
      this.col2 = document.getElementById('flyersCol2');
      this.col3 = document.getElementById('flyersCol3');

      this.cards = [];
      this.intervals = [];
      this.shuffledList = [];
      this.selectedFlyerIndex = null;
      this.selectedCard = null;
      this.currentNumCols = window.innerWidth <= 768 ? 2 : 3;

      // Parámetros de la cinta de empaque (auto-scroll continuo)
      this.isAutoScrolling = false;
      this.autoScrollSpeed = (typeof VELOCIDAD_CINTA_FLYERS !== 'undefined') ? VELOCIDAD_CINTA_FLYERS : 95;
      this.accumulatedScroll = 0;
      this.lastFrameTime = 0;
      this.rafId = null;
      this.batchHeight = 0;
      this.entranceDelayTimer = null;
      this.selectionTimestamp = 0;
      this.lightbox = null;
      this.lightboxFrame = null;
      this.lightboxImg = null;
      this.lightboxSeriesUi = null;
      this.lightboxCounter = null;
      this.lightboxFlipTimer = null;
      this.lightboxFlyer = null;
      this.lightboxFileIdx = 0;
      this.lightboxManualSeries = false;

      this.col1Batch1 = null;
      this.col2Batch1 = null;
      this.col3Batch1 = null;
      this.col1Batch2 = null;
      this.col2Batch2 = null;
      this.col3Batch2 = null;

      this.init();
    }

    init() {
      this._ensureLightbox();
      this.shuffleAndRender();
      this.bindEvents();
    }

    _ensureLightbox() {
      if (this.lightbox) return;
      const root = document.getElementById('portfolioApp') || document.body;

      const overlay = document.createElement('div');
      overlay.id = 'flyerLightbox';
      overlay.className = 'flyer-lightbox';
      overlay.setAttribute('role', 'dialog');
      overlay.setAttribute('aria-modal', 'false');
      overlay.setAttribute('aria-hidden', 'true');

      const frame = document.createElement('div');
      frame.className = 'flyer-lightbox-frame';

      const media = document.createElement('div');
      media.className = 'flyer-lightbox-media';

      const img = document.createElement('img');
      img.className = 'flyer-lightbox-img';
      img.alt = '';
      img.draggable = false;
      img.decoding = 'async';
      media.appendChild(img);

      const counter = document.createElement('div');
      counter.className = 'flyer-lightbox-counter';
      counter.hidden = true;

      const seriesUi = document.createElement('div');
      seriesUi.className = 'flyer-lightbox-series-ui';
      seriesUi.hidden = true;

      const prevBtn = document.createElement('button');
      prevBtn.type = 'button';
      prevBtn.className = 'flyer-lightbox-nav flyer-lightbox-prev';
      prevBtn.setAttribute('aria-label', 'Variación anterior');
      prevBtn.innerHTML = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="15 18 9 12 15 6"></polyline></svg>';

      const nextBtn = document.createElement('button');
      nextBtn.type = 'button';
      nextBtn.className = 'flyer-lightbox-nav flyer-lightbox-next';
      nextBtn.setAttribute('aria-label', 'Variación siguiente');
      nextBtn.innerHTML = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="9 18 15 12 9 6"></polyline></svg>';

      prevBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        this.stepLightboxSeries(-1);
      });
      nextBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        this.stepLightboxSeries(1);
      });

      seriesUi.appendChild(prevBtn);
      seriesUi.appendChild(nextBtn);

      frame.appendChild(media);
      frame.appendChild(counter);
      frame.appendChild(seriesUi);

      // Botón de cierre explícito (visible en desktop y mobile)
      const closeBtn = document.createElement('button');
      closeBtn.type = 'button';
      closeBtn.className = 'flyer-lightbox-close';
      closeBtn.setAttribute('aria-label', 'Cerrar flyer');
      closeBtn.innerHTML = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>';
      closeBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        this.deselectAll();
      });
      frame.appendChild(closeBtn);
      overlay.appendChild(frame);
      root.appendChild(overlay);

      // Clic en el flyer abierto (fuera de flechas) cierra y reanuda la cinta
      frame.addEventListener('click', (e) => {
        if (e.target.closest('.flyer-lightbox-nav')) return;
        e.stopPropagation();
        this.deselectAll();
      });

      // Clic en el espacio vacío del overlay también cierra
      overlay.addEventListener('click', (e) => {
        if (e.target === overlay) {
          e.stopPropagation();
          this.deselectAll();
        }
      });

      this.lightbox = overlay;
      this.lightboxFrame = frame;
      this.lightboxImg = img;
      this.lightboxSeriesUi = seriesUi;
      this.lightboxCounter = counter;
    }

    _updateLightboxImage(flyer, fileIdx) {
      if (!this.lightboxImg || !flyer) return;
      const total = flyer.archivos.length;
      const safeIdx = ((fileIdx % total) + total) % total;
      this.lightboxFileIdx = safeIdx;

      const basePath = CARPETA_FLYERS.endsWith('/') ? CARPETA_FLYERS : `${CARPETA_FLYERS}/`;
      const src = `${basePath}${encodeURI(flyer.archivos[safeIdx])}`;
      if (this.lightboxImg.src !== src) {
        this.lightboxImg.src = src;
      }
      this.lightboxImg.alt = total > 1
        ? `${flyer.titulo} (${safeIdx + 1} de ${total})`
        : flyer.titulo;

      if (this.lightboxCounter && this.lightboxSeriesUi) {
        const isSeries = total > 1;
        this.lightboxCounter.hidden = !isSeries;
        this.lightboxSeriesUi.hidden = !isSeries;
        if (isSeries) {
          this.lightboxCounter.textContent = `${safeIdx + 1}/${total}`;
        }
      }
    }

    stepLightboxSeries(delta) {
      if (!this.lightboxFlyer || this.lightboxFlyer.archivos.length <= 1) return;
      this.lightboxManualSeries = true;
      this._updateLightboxImage(this.lightboxFlyer, this.lightboxFileIdx + delta);
    }

    /**
     * Baraja aleatoriamente los flyers y crea dos lotes idénticos en cada columna
     * para lograr un bucle infinito matemáticamente continuo ("cinta de empaque").
     * En mobile (<= 768px): 2 columnas amplias legibles. En desktop (> 768px): 3 columnas asimétricas.
     */
    shuffleAndRender() {
      const isMobile = window.innerWidth <= 768;
      const numCols = isMobile ? 2 : 3;
      this.currentNumCols = numCols;

      if (!this.col1 || !this.col2 || (!isMobile && !this.col3)) return;

      this.stopAutoScroll();
      this.stopRotations();
      this.selectedFlyerIndex = null;
      this.selectedCard = null;

      this.col1.innerHTML = '';
      this.col2.innerHTML = '';
      if (this.col3) this.col3.innerHTML = '';
      this.cards = [];

      // En mobile ocultamos visualmente la 3ra columna para que las otras 2 se expandan al 100%
      if (isMobile) {
        if (this.col3) this.col3.style.display = 'none';
      } else {
        if (this.col3) this.col3.style.display = '';
      }

      // 1. Barajar aleatoriamente la lista de flyers (Fisher-Yates Shuffle)
      const list = [...LISTA_FLYERS];
      for (let i = list.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [list[i], list[j]] = [list[j], list[i]];
      }
      this.shuffledList = list;

      // 2. Crear contenedores de lotes (Batch 1 y Batch 2 para el loop infinito)
      this.col1Batch1 = document.createElement('div');
      this.col1Batch1.className = 'flyers-batch flyers-batch-1';
      this.col1Batch2 = document.createElement('div');
      this.col1Batch2.className = 'flyers-batch flyers-batch-2';

      this.col2Batch1 = document.createElement('div');
      this.col2Batch1.className = 'flyers-batch flyers-batch-1';
      this.col2Batch2 = document.createElement('div');
      this.col2Batch2.className = 'flyers-batch flyers-batch-2';

      if (!isMobile && this.col3) {
        this.col3Batch1 = document.createElement('div');
        this.col3Batch1.className = 'flyers-batch flyers-batch-1';
        this.col3Batch2 = document.createElement('div');
        this.col3Batch2.className = 'flyers-batch flyers-batch-2';
      } else {
        this.col3Batch1 = null;
        this.col3Batch2 = null;
      }

      // 3. Distribuir de forma alternada en numCols columnas (2 en mobile, 3 en desktop)
      // Lote 1 (Principal):
      list.forEach((item, index) => {
        const colMod = index % numCols;
        const cardObj = this.createCardElement(item, index, false);
        if (colMod === 0) {
          this.col1Batch1.appendChild(cardObj.card);
        } else if (colMod === 1) {
          this.col2Batch1.appendChild(cardObj.card);
        } else if (this.col3Batch1) {
          this.col3Batch1.appendChild(cardObj.card);
        }
        this.cards.push(cardObj);
      });

      // Lote 2 (Duplicado exacto para bucle infinito sin salto visual):
      list.forEach((item, index) => {
        const colMod = index % numCols;
        const cloneObj = this.createCardElement(item, index, true);
        if (colMod === 0) {
          this.col1Batch2.appendChild(cloneObj.card);
        } else if (colMod === 1) {
          this.col2Batch2.appendChild(cloneObj.card);
        } else if (this.col3Batch2) {
          this.col3Batch2.appendChild(cloneObj.card);
        }
        this.cards.push(cloneObj);
      });

      this.col1.appendChild(this.col1Batch1);
      this.col1.appendChild(this.col1Batch2);
      this.col2.appendChild(this.col2Batch1);
      this.col2.appendChild(this.col2Batch2);
      if (!isMobile && this.col3 && this.col3Batch1 && this.col3Batch2) {
        this.col3.appendChild(this.col3Batch1);
        this.col3.appendChild(this.col3Batch2);
      }

      this.equalizeBatchHeights();
    }

    createCardElement(item, index, isClone = false) {
      const card = document.createElement('article');
      card.className = 'flyer-card';
      card.setAttribute('role', 'button');
      card.setAttribute('tabindex', '0');
      card.setAttribute('aria-label', item.titulo);
      card.dataset.index = index;
      if (isClone) card.dataset.clone = 'true';

      const mediaWrap = document.createElement('div');
      mediaWrap.className = 'flyer-media-wrap';

      if (item.bg) {
        mediaWrap.style.backgroundColor = item.bg;
        card.style.backgroundColor = item.bg;
      }
      if (item.fit) {
        card.classList.add(`is-fit-${item.fit}`);
      }
      if (item.scale) {
        card.style.setProperty('--card-selected-scale', item.scale);
      }

      const basePath = CARPETA_FLYERS.endsWith('/') ? CARPETA_FLYERS : `${CARPETA_FLYERS}/`;
      const firstFile = item.archivos[0];
      const baseImg = document.createElement('img');
      baseImg.className = 'flyer-img-base';
      baseImg.src = `${basePath}${encodeURI(firstFile)}`;
      baseImg.alt = item.titulo;
      baseImg.draggable = false;
      baseImg.decoding = 'async';
      baseImg.loading = (!isClone && index < 6) ? 'eager' : 'lazy';
      mediaWrap.appendChild(baseImg);

      const rotatingLayers = [];
      if (item.archivos.length > 1) {
        card.classList.add('has-series');
        item.archivos.forEach((file, fileIdx) => {
          const layerImg = document.createElement('img');
          layerImg.className = `flyer-img-layer ${fileIdx === 0 ? 'is-active' : ''}`;
          layerImg.src = `${basePath}${encodeURI(file)}`;
          layerImg.alt = `${item.titulo} - variación ${fileIdx + 1}`;
          layerImg.draggable = false;
          layerImg.decoding = 'async';
          layerImg.loading = (!isClone && index < 6 && fileIdx === 0) ? 'eager' : 'lazy';
          mediaWrap.appendChild(layerImg);
          rotatingLayers.push(layerImg);
        });

        // Badge indicador de variaciones (Star Wars y PS1)
        const badge = document.createElement('div');
        badge.className = 'flyer-series-badge';
        badge.innerHTML = `<span class="badge-curr">1</span>/<span class="badge-total">${item.archivos.length}</span>`;
        card.appendChild(badge);
      }

      card.appendChild(mediaWrap);

      // Selección al clickear
      card.addEventListener('click', (e) => {
        e.stopPropagation();
        this.toggleSelect(index, card);
      });

      // Selección accesible por teclado
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          this.toggleSelect(index, card);
        }
      });

      // Recalcular balance de alturas cuando las imágenes cargan
      baseImg.addEventListener('load', () => {
        this.equalizeBatchHeights();
      });

      return {
        card,
        item,
        index,
        isClone,
        rotatingLayers,
        currentFileIdx: 0,
        intervalMs: item.intervalo || 3000
      };
    }

    /**
     * Sincroniza las alturas de los lotes entre las columnas activas (2 en mobile, 3 en desktop)
     * para que la cinta de empaque repita su ciclo en el píxel exacto sin saltos.
     */
    equalizeBatchHeights() {
      if (!this.col1Batch1 || !this.col2Batch1) return;
      const isMobile = window.innerWidth <= 768;

      this.col1Batch1.style.minHeight = '0px';
      this.col2Batch1.style.minHeight = '0px';
      if (this.col1Batch2) this.col1Batch2.style.minHeight = '0px';
      if (this.col2Batch2) this.col2Batch2.style.minHeight = '0px';

      let maxH = Math.max(this.col1Batch1.offsetHeight, this.col2Batch1.offsetHeight);

      if (!isMobile && this.col3Batch1) {
        this.col3Batch1.style.minHeight = '0px';
        if (this.col3Batch2) this.col3Batch2.style.minHeight = '0px';
        maxH = Math.max(maxH, this.col3Batch1.offsetHeight);
      }

      if (maxH > 100) {
        this.batchHeight = maxH;
        this.col1Batch1.style.minHeight = `${maxH}px`;
        this.col2Batch1.style.minHeight = `${maxH}px`;
        if (this.col1Batch2) this.col1Batch2.style.minHeight = `${maxH}px`;
        if (this.col2Batch2) this.col2Batch2.style.minHeight = `${maxH}px`;

        if (!isMobile && this.col3Batch1) {
          this.col3Batch1.style.minHeight = `${maxH}px`;
          if (this.col3Batch2) this.col3Batch2.style.minHeight = `${maxH}px`;
        }
      }
    }

    bindEvents() {
      // 1. Clic fuera de cualquier tarjeta / lightbox / panel cierra y reanuda la cinta
      document.addEventListener('click', (e) => {
        if (this.selectedCard &&
            !e.target.closest('.flyer-card') &&
            !e.target.closest('#flyerLightbox') &&
            !e.target.closest('#categoryDescPanel')) {
          this.deselectAll();
        }
      });

      // 2. Al scrollear (rueda del mouse o gesto táctil) con un flyer marcado:
      // se desmarca automáticamente y la cinta vuelve a rodar
      const handleScrollWhileSelected = (e) => {
        if (this.categoriesController?.activeCategory === 'flyers' && this.selectedCard) {
          if (e.target && e.target.closest && e.target.closest('#categoryDescPanel')) return;
          if (performance.now() - this.selectionTimestamp < 220) return;
          this.deselectAll(true);
        }
      };

      window.addEventListener('wheel', handleScrollWhileSelected, { passive: true });
      window.addEventListener('touchmove', handleScrollWhileSelected, { passive: true });

      // 3. Teclado accesible en lightbox: Escape cierra, flechas izquierda/derecha recorren series
      window.addEventListener('keydown', (e) => {
        if (!this.selectedCard) return;
        if (e.key === 'Escape') {
          this.deselectAll();
        } else if (e.key === 'ArrowRight' && this.lightboxFlyer?.archivos.length > 1) {
          e.preventDefault();
          this.stepLightboxSeries(1);
        } else if (e.key === 'ArrowLeft' && this.lightboxFlyer?.archivos.length > 1) {
          e.preventDefault();
          this.stepLightboxSeries(-1);
        }
      });

      // 4. Ajuste responsivo de columnas (2 en mobile, 3 en desktop) y altura de lotes
      window.addEventListener('resize', () => {
        const isMobile = window.innerWidth <= 768;
        const targetCols = isMobile ? 2 : 3;
        if (targetCols !== this.currentNumCols) {
          this.shuffleAndRender();
        } else {
          this.equalizeBatchHeights();
        }
      });

      // 5. Garantizar envoltura instantánea del bucle continuo al scrollear manualmente
      if (this.scrollContainer) {
        this.scrollContainer.addEventListener('scroll', () => {
          if (this.batchHeight > 200) {
            if (this.scrollContainer.scrollTop >= this.batchHeight) {
              this.scrollContainer.scrollTop -= this.batchHeight;
            } else if (this.scrollContainer.scrollTop < 0) {
              this.scrollContainer.scrollTop += this.batchHeight;
            }
          }
        }, { passive: true });
      }

      // 6. Reaccionar a cambios en prefers-reduced-motion
      reducedMotionQuery.addEventListener('change', () => {
        if (prefersReducedMotion()) {
          this.stopAutoScroll();
          this.stopRotations();
        } else if (this.categoriesController?.activeCategory === 'flyers' &&
                   document.body.getAttribute('data-frame') === '2') {
          this.startRotations();
          if (!this.selectedCard) this.startAutoScroll();
        }
      });
    }

    /**
     * Bucle continuo de la Cinta de Empaque con requestAnimationFrame
     * No se detiene al scrollear manualmente; solo se pausa al clickear un flyer o con reduced-motion.
     */
    startAutoScroll() {
      this.stopAutoScroll();
      if (prefersReducedMotion()) return;
      this.isAutoScrolling = true;
      this.lastFrameTime = performance.now();
      this.accumulatedScroll = 0;

      const step = () => {
        if (!this.isAutoScrolling) return;

        const now = performance.now();
        const dt = Math.min((now - this.lastFrameTime) / 1000, 0.1);
        this.lastFrameTime = now;

        // Solo se detiene si hay un flyer seleccionado
        if (this.selectedFlyerIndex === null && this.scrollContainer) {
          this.accumulatedScroll += this.autoScrollSpeed * dt;
          if (this.accumulatedScroll >= 0.75) {
            this.scrollContainer.scrollTop += this.accumulatedScroll;
            this.accumulatedScroll = 0;
          }
        }

        // Bucle continuo: cuando el scroll supera el primer lote, resta exactamente su altura
        if (this.batchHeight > 200 && this.scrollContainer) {
          if (this.scrollContainer.scrollTop >= this.batchHeight) {
            this.scrollContainer.scrollTop -= this.batchHeight;
          } else if (this.scrollContainer.scrollTop < 0) {
            this.scrollContainer.scrollTop += this.batchHeight;
          }
        }

        this.rafId = requestAnimationFrame(step);
      };

      this.rafId = requestAnimationFrame(step);
    }

    stopAutoScroll() {
      this.isAutoScrolling = false;
      if (this.rafId) {
        cancelAnimationFrame(this.rafId);
        this.rafId = null;
      }
    }

    /**
     * Detiene la cinta, agranda el flyer con escala, aplica borde y lo centra
     */
    toggleSelect(index, cardEl) {
      if (this.selectedCard === cardEl) {
        this.deselectAll();
      } else {
        this.selectFlyer(index, cardEl);
      }
    }

    selectFlyer(index, cardEl) {
      this._ensureLightbox();
      clearTimeout(this.lightboxFlipTimer);

      const flyer = this.shuffledList[index];
      if (!flyer) return;

      // Medir rect de origen ANTES de ocultar la tarjeta
      const sourceRect = cardEl.getBoundingClientRect();

      this.selectedFlyerIndex = index;
      this.selectedCard = cardEl;
      this.selectionTimestamp = performance.now();
      this.lightboxFlyer = flyer;
      this.lightboxManualSeries = false;

      // 1. Detener inmediatamente la cinta de empaque
      this.stopAutoScroll();

      // 2. Atenuar el resto de la galería y ocultar tarjeta origen
      if (this.grid) {
        this.grid.classList.add('has-selected');
      }
      document.body.classList.add('flyer-selected');
      if (window.innerWidth <= 768) {
        const contentWrapper = document.getElementById('panelContentWrapper');
        if (contentWrapper) contentWrapper.scrollTop = 0;
        document.body.classList.add('panel-mobile-collapsed');
      }

      this.cards.forEach((c) => {
        c.card.classList.toggle('is-selected', c.card === cardEl);
      });

      // 3. Abrir Lightbox en resolución 1:1 nativa (cero blur por CSS scale)
      const matchedObj = this.cards.find(c => c.card === cardEl);
      const startFileIdx = matchedObj ? (matchedObj.currentFileIdx || 0) : 0;

      this.lightboxFrame.style.backgroundColor = flyer.bg || '#171717';
      this._updateLightboxImage(flyer, startFileIdx);
      this.lightbox.setAttribute('aria-label', flyer.titulo);
      this.lightbox.setAttribute('aria-hidden', 'false');
      this.lightbox.classList.add('is-open');

      // 4. Animación FLIP desde el rect exacto de la tarjeta hasta scale(1) nítido
      const runFlip = () => {
        if (this.selectedCard !== cardEl || !this.lightboxFrame) return;
        if (prefersReducedMotion()) {
          this.lightboxFrame.style.transition = '';
          this.lightboxFrame.style.transform = '';
          return;
        }

        this.lightboxFrame.style.transition = 'none';
        this.lightboxFrame.style.transform = '';
        const targetRect = this.lightboxFrame.getBoundingClientRect();
        if (!targetRect.width || !targetRect.height) return;

        const dx = (sourceRect.left + sourceRect.width / 2) - (targetRect.left + targetRect.width / 2);
        const dy = (sourceRect.top + sourceRect.height / 2) - (targetRect.top + targetRect.height / 2);
        const scale = Math.min(sourceRect.width / targetRect.width, sourceRect.height / targetRect.height);

        this.lightboxFrame.style.transform = `translate3d(${dx}px, ${dy}px, 0) scale(${scale})`;
        void this.lightboxFrame.offsetWidth;

        this.lightboxFrame.style.transition = 'transform 0.42s cubic-bezier(0.16, 1, 0.3, 1)';
        this.lightboxFrame.style.transform = 'translate3d(0, 0, 0) scale(1)';

        const clearTransform = () => {
          clearTimeout(this.lightboxFlipTimer);
          if (this.lightboxFrame) {
            // Al quedar sin transform, el navegador pinta 1:1 nativo sin reescalado GPU
            this.lightboxFrame.style.transition = '';
            this.lightboxFrame.style.transform = '';
          }
        };
        this.lightboxFrame.addEventListener('transitionend', clearTransform, { once: true });
        this.lightboxFlipTimer = setTimeout(clearTransform, 460);
      };

      if (this.lightboxImg.complete && this.lightboxImg.naturalWidth > 0) {
        runFlip();
      } else {
        this.lightboxImg.addEventListener('load', runFlip, { once: true });
      }

      // 5. Mostrar título y descripción en el panel derecho / bottom sheet
      if (this.categoriesController && flyer) {
        this.categoriesController.showFlyerDetail(flyer);
      }
    }

    centerCard() {
      return;
    }

    deselectAll(resumeAutoScroll = true) {
      if (this.selectedFlyerIndex === null && !this.selectedCard) return;

      clearTimeout(this.lightboxFlipTimer);

      this.selectedFlyerIndex = null;
      this.selectedCard = null;
      this.lightboxFlyer = null;
      this.lightboxManualSeries = false;

      if (this.lightbox) {
        this.lightbox.classList.remove('is-open');
        this.lightbox.setAttribute('aria-hidden', 'true');
      }
      if (this.lightboxFrame) {
        this.lightboxFrame.style.transition = '';
        this.lightboxFrame.style.transform = '';
      }

      // Quitar clase de flyer seleccionado y de expansión manual en body
      document.body.classList.remove('flyer-selected', 'panel-mobile-expanded');

      // En mobile (<= 768px): al salir del flyer, mantener el panel general colapsado (74px) para no tapar los flyers
      if (window.innerWidth <= 768) {
        const contentWrapper = document.getElementById('panelContentWrapper');
        if (contentWrapper) contentWrapper.scrollTop = 0;
        document.body.classList.add('panel-mobile-collapsed');
      }

      // Quitar clases de enfoque en la grilla
      if (this.grid) {
        this.grid.classList.remove('has-selected', 'has-selected-col1', 'has-selected-col2', 'has-selected-col3');
      }

      this.cards.forEach(c => c.card.classList.remove('is-selected'));

      // Restaurar texto introductorio en el panel derecho solo si seguimos en Flyers
      if (this.categoriesController && this.categoriesController.activeCategory === 'flyers') {
        this.categoriesController.showFlyersIntro();
      }

      // Reanudar la cinta de empaque solo si se solicita y estamos en Flyers
      if (resumeAutoScroll && this.categoriesController?.activeCategory === 'flyers') {
        this.startAutoScroll();
      }
    }

    /**
     * Rotación de variaciones para Star Wars y PS1
     * Sincroniza ambas apariciones (original y duplicada en el loop)
     */
    startRotations() {
      this.stopRotations();
      if (prefersReducedMotion()) return;

      const multiCards = this.cards.filter(c => c.rotatingLayers.length > 1);
      const groups = new Map();

      multiCards.forEach((cardObj) => {
        if (!groups.has(cardObj.item)) {
          groups.set(cardObj.item, []);
        }
        groups.get(cardObj.item).push(cardObj);
      });

      groups.forEach((groupCards, item) => {
        const intervalMs = item.intervalo || 3000;
        let currentIdx = 0;
        const total = item.archivos.length;

        const timer = setInterval(() => {
          const nextIdx = (currentIdx + 1) % total;
          groupCards.forEach((cardObj) => {
            cardObj.rotatingLayers[currentIdx]?.classList.remove('is-active');
            cardObj.rotatingLayers[nextIdx]?.classList.add('is-active');
            cardObj.currentFileIdx = nextIdx;
            const badgeCurr = cardObj.card.querySelector('.badge-curr');
            if (badgeCurr) badgeCurr.textContent = (nextIdx + 1).toString();
          });
          if (this.lightboxFlyer === item && !this.lightboxManualSeries) {
            this._updateLightboxImage(item, nextIdx);
          }
          currentIdx = nextIdx;
        }, intervalMs);

        this.intervals.push(timer);
      });
    }

    stopRotations() {
      this.intervals.forEach(id => clearInterval(id));
      this.intervals = [];
    }

    /**
     * Invocado al entrar a la categoría "Flyers"
     */
    onEnterCategory() {
      clearTimeout(this.entranceDelayTimer);

      // 1. Cada vez que entra, baraja aleatoriamente los flyers
      this.shuffleAndRender();

      // 2. Resetea el scroll al inicio
      if (this.scrollContainer) {
        this.scrollContainer.scrollTop = 0;
      }

      // 3. Inicia las rotaciones de Star Wars y PS1
      this.startRotations();

      // 4. Inicia la cinta de empaque una vez concluida la entrada de guillotina (~900ms)
      this.entranceDelayTimer = setTimeout(() => {
        this.equalizeBatchHeights();
        this.startAutoScroll();
      }, 920);
    }

    /**
     * Invocado al salir de la categoría "Flyers"
     */
    onLeaveCategory() {
      clearTimeout(this.entranceDelayTimer);
      this.deselectAll(false);
      this.stopAutoScroll();
      this.stopRotations();
      // Nota: no resetear scrollTop aquí para permitir que la animación de salida por guillotina sea fluida
    }
  }

  /* --------------------------------------------------------------------------
   * 6b. POLAROIDS MANAGER (Categoría "Sobre mí")
   * Tirada de polaroids interruptible con arrastre 1:1, inercia física y WebP liviano
   * -------------------------------------------------------------------------- */
  class PolaroidsManager {
    constructor() {
      this.stage = document.getElementById('polaroidsStage');
      this.moodboard = document.getElementById('polaroidsMoodboard');
      this.files = [
        { src: 'assets/polaroids/polaroid-01.webp', w: 700, h: 974 },
        { src: 'assets/polaroids/polaroid-02.webp', w: 700, h: 974 },
        { src: 'assets/polaroids/polaroid-03.webp', w: 700, h: 974 },
        { src: 'assets/polaroids/polaroid-04.webp', w: 700, h: 974 },
        { src: 'assets/polaroids/polaroid-05.webp', w: 700, h: 974 },
        { src: 'assets/polaroids/polaroid-06.webp', w: 700, h: 974 },
        { src: 'assets/polaroids/polaroid-07.webp', w: 700, h: 974 },
        { src: 'assets/polaroids/polaroid-08.webp', w: 700, h: 974 },
        { src: 'assets/polaroids/polaroid-09.webp', w: 700, h: 510 },
        { src: 'assets/polaroids/polaroid-10.webp', w: 700, h: 769 }
      ];
      this.items = [];
      this.topZIndex = 10;
      this.isMoodboardFront = false;
      this.throwTimers = [];
      this.pendingThrowTimer = null;
      this.momentumFrames = new WeakMap();

      if (!this.stage) return;
      this._build();
      this._bindMoodboardHover();
      this._bindMoodboardToggle();
      this._bindCategoryChange();
      this._bindResize();
    }

    _cancelMomentum(el) {
      const rafId = this.momentumFrames.get(el);
      if (rafId) {
        cancelAnimationFrame(rafId);
        this.momentumFrames.delete(el);
        el.classList.remove('is-animating');
      }
    }

    _clearThrowTimers() {
      clearTimeout(this.pendingThrowTimer);
      this.pendingThrowTimer = null;
      this.throwTimers.forEach(t => clearTimeout(t));
      this.throwTimers = [];
    }

    /* --- Construir los elementos polaroid en el DOM --- */
    _build() {
      this.stage.innerHTML = '';
      this.items = [];

      this.files.forEach((file, i) => {
        const el = document.createElement('div');
        el.className = 'polaroid-item';
        el.setAttribute('aria-label', `Polaroid ${i + 1}`);
        el.style.zIndex = i + 1;
        el.dataset.ratio = (file.h / file.w).toFixed(4);

        const img = document.createElement('img');
        img.src = file.src;
        img.width = file.w;
        img.height = file.h;
        img.alt = '';
        img.decoding = 'async';
        img.loading = i < 4 ? 'eager' : 'lazy';
        img.draggable = false;
        el.appendChild(img);

        // Estado inicial arriba fuera de pantalla (sin escala ni zoom)
        el.style.left = '0px';
        el.style.top = '0px';
        el.style.transform = `translate3d(0px, -125vh, 0) rotate(0deg)`;
        el.style.opacity = '0';

        this.stage.appendChild(el);
        this.items.push(el);

        this._bindDrag(el, i);
        this._bindCardHover(el, i);
      });

      this._applyLayouts();
    }

    /* --- Calcular posiciones orgánicas sobre la mesa --- */
    _calculateLayouts() {
      const isMobile = window.innerWidth <= 768;
      const stageRect = this.stage.getBoundingClientRect();
      const stageW = stageRect.width || this.stage.offsetWidth || (window.innerWidth * (isMobile ? 0.92 : 0.55));
      let stageH = stageRect.height || this.stage.offsetHeight || (window.innerHeight * (isMobile ? 0.84 : 1.0));

      // En mobile (<= 768px): el alto de tirada aprovecha el espacio disponible del stage sobre la mesa
      if (isMobile) {
        stageH = Math.max(380, window.innerHeight * 0.54);
      }

      const sample = this.items[0];
      const baseCardW = isMobile
        ? Math.min(255, Math.max(205, window.innerWidth * 0.60))
        : ((sample && sample.offsetWidth > 40)
            ? sample.offsetWidth
            : Math.min(350, Math.max(245, stageW * 0.22)));

      const padX = isMobile ? 12 : 18;
      const padY = isMobile ? 14 : 34;

      // 10 posiciones armónicas y variadas para que aterricen orgánicamente sobre la mesa
      const baseConfig = [
        { ox: -0.44, oy: -0.42, rot: -8.0 },  // 1. Arriba izquierda
        { ox:  0.38, oy: -0.38, rot:  9.5 },  // 2. Arriba derecha
        { ox: -0.04, oy: -0.44, rot: -3.0 },  // 3. Arriba centro
        { ox: -0.38, oy: -0.08, rot:  6.0 },  // 4. Centro izquierda
        { ox: -0.08, oy: -0.04, rot: -7.5 },  // 5. Centro ligeramente izq
        { ox:  0.28, oy: -0.06, rot:  4.5 },  // 6. Centro derecha
        { ox: -0.42, oy:  0.38, rot: -9.0 },  // 7. Abajo izquierda
        { ox: -0.08, oy:  0.36, rot:  3.5 },  // 8. Abajo centro
        { ox:  0.34, oy:  0.35, rot: -5.0 },  // 9. Abajo derecha
        { ox:  0.12, oy:  0.15, rot:  7.5 }   // 10. Centro-bajo
      ];

      const layouts = [];
      const count = this.items.length;

      for (let i = 0; i < count; i++) {
        const ratio = parseFloat(this.items[i].dataset.ratio) || 1.3913;
        const cardW = baseCardW;
        const cardH = cardW * ratio;

        const minX = padX;
        const maxX = Math.max(minX, stageW - cardW - padX);
        const minY = padY;
        const maxY = Math.max(minY, stageH - cardH - padY);

        const cx = (minX + maxX) / 2;
        const cy = (minY + maxY) / 2;
        const spreadX = (maxX - minX) * (isMobile ? 0.36 : 0.40);
        const spreadY = (maxY - minY) * (isMobile ? 0.36 : 0.38);

        const c = baseConfig[i % baseConfig.length];
        const rawX = cx + c.ox * spreadX;
        const rawY = cy + c.oy * spreadY;

        const x = Math.max(minX, Math.min(maxX, Math.round(rawX)));
        const y = Math.max(minY, Math.min(maxY, Math.round(rawY)));
        const rot = isMobile ? +(c.rot * 0.65).toFixed(1) : c.rot;

        layouts.push({ x, y, rot, minX, maxX, minY, maxY });
      }

      return layouts;
    }

    _applyLayouts() {
      const layouts = this._calculateLayouts();
      this.items.forEach((el, i) => {
        const l = layouts[i];
        el.dataset.posX = l.x;
        el.dataset.posY = l.y;
        el.dataset.rot = l.rot;
        el.dataset.minX = l.minX;
        el.dataset.maxX = l.maxX;
        el.dataset.minY = l.minY;
        el.dataset.maxY = l.maxY;
      });
    }

    /* --- Lanzar la tirada desde arriba (siempre interruptible, respeta reduced-motion) --- */
    throw() {
      this._clearThrowTimers();
      this._applyLayouts();

      const reduced = prefersReducedMotion();

      if (this.moodboard) {
        this.moodboard.classList.remove('is-landed', 'is-animating');
        this.moodboard.classList.add('is-instant');
        if (reduced) {
          this.moodboard.classList.add('is-landed');
        }
      }

      this.items.forEach((el) => {
        this._cancelMomentum(el);
        const posX = parseFloat(el.dataset.posX);
        const posY = parseFloat(el.dataset.posY);
        const rot = parseFloat(el.dataset.rot);

        el.style.transition = 'none';
        el.classList.remove('is-dragging', 'is-animating');

        if (reduced) {
          el.style.opacity = '1';
          el.style.transform = `translate3d(${posX}px, ${posY}px, 0) rotate(${rot}deg)`;
          el.classList.add('is-landed');
        } else {
          el.style.opacity = '0';
          el.style.transform = `translate3d(${posX}px, ${posY}px, 0) rotate(${rot}deg) translateY(-125vh)`;
          el.classList.remove('is-landed');
        }
      });

      if (reduced) return;

      // El moodboard entra junto con la tirada inicial usando la misma curva y duración
      if (this.moodboard) {
        void this.moodboard.offsetWidth;
        const tMood = setTimeout(() => {
          this.moodboard.classList.remove('is-instant');
          this.moodboard.classList.add('is-animating', 'is-landed');
          const clearMoodPromote = setTimeout(() => {
            this.moodboard.classList.remove('is-animating');
          }, 880);
          this.throwTimers.push(clearMoodPromote);
        }, 0);
        this.throwTimers.push(tMood);
      }

      // Stagger de caída: caen en la mesa
      this.items.forEach((el, i) => {
        const t = setTimeout(() => {
          if (el.classList.contains('is-dragging')) return;
          const posX = parseFloat(el.dataset.posX);
          const posY = parseFloat(el.dataset.posY);
          const rot = parseFloat(el.dataset.rot);

          el.classList.add('is-animating', 'is-landed');
          el.style.transition = 'transform 0.85s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.15s ease';
          el.style.opacity = '1';
          el.style.transform = `translate3d(${posX}px, ${posY}px, 0) rotate(${rot}deg)`;

          const clearPromote = setTimeout(() => {
            el.classList.remove('is-animating');
          }, 880);
          this.throwTimers.push(clearPromote);
        }, i * 95);
        this.throwTimers.push(t);
      });
    }

    /* --- Resetear al estado inicial (fuera de pantalla arriba) --- */
    reset() {
      this._clearThrowTimers();

      if (this.moodboard) {
        this._setMoodboardFront(false);
        this.moodboard.classList.remove('is-landed', 'is-animating');
        this.moodboard.classList.add('is-instant');
        this._setMoodboardHover(0, 0, 1);
      }
      this.stage.classList.remove('is-moodboard-hover');

      this.items.forEach(el => {
        this._cancelMomentum(el);
        const posX = parseFloat(el.dataset.posX || 0);
        const posY = parseFloat(el.dataset.posY || 0);
        const rot = parseFloat(el.dataset.rot || 0);

        el.style.transition = 'none';
        el.style.opacity = '0';
        el.style.transform = `translate3d(${posX}px, ${posY}px, 0) rotate(${rot}deg) translateY(-125vh)`;
        el.classList.remove('is-landed', 'is-dragging', 'is-animating');
      });
    }

    /* --- Despejar suavemente las polaroids vecinas que se tapan con la foto activa (hover desktop / tap mobile) --- */
    _repelNeighbors(el) {
      if (!el || el.classList.contains('is-dragging')) return;

      // Prioridad visual: traer la foto al frente
      this.topZIndex++;
      el.style.zIndex = this.topZIndex;

      const curX = parseFloat(el.dataset.posX);
      const curY = parseFloat(el.dataset.posY);

      const cardW = el.offsetWidth || 260;
      const cardH = el.offsetHeight || (cardW * (parseFloat(el.dataset.ratio) || 1.3913));
      const hcx = curX + cardW / 2;
      const hcy = curY + cardH / 2;

      const isMobile = window.innerWidth <= 768;
      const stageRect = isMobile ? this.stage.getBoundingClientRect() : null;
      const mobileStageH = isMobile ? Math.max(380, window.innerHeight * 0.56) : 0;

      // Despejar suavemente las fotos contiguas que se estén tapando
      this.items.forEach((other, oIdx) => {
        if (other === el || other.classList.contains('is-dragging')) return;

        const ox = parseFloat(other.dataset.posX);
        const oy = parseFloat(other.dataset.posY);
        const oRot = parseFloat(other.dataset.rot);
        const oW = other.offsetWidth || cardW;
        const oH = other.offsetHeight || (oW * (parseFloat(other.dataset.ratio) || 1.3913));

        let oMinX = parseFloat(other.dataset.minX);
        let oMaxX = parseFloat(other.dataset.maxX);
        let oMinY = parseFloat(other.dataset.minY);
        let oMaxY = parseFloat(other.dataset.maxY);

        // En mobile, ampliar límites laterales e inferiores sin invadir el menú superior de categorías
        if (isMobile && stageRect) {
          const mb = this._getDragBounds(stageRect.width, mobileStageH, oW, oH);
          oMinX = mb.minX;
          oMaxX = mb.maxX;
          oMinY = 8;
          oMaxY = mb.maxY;
        }

        const ocx = ox + oW / 2;
        const ocy = oy + oH / 2;

        let dx = ocx - hcx;
        let dy = ocy - hcy;
        let dist = Math.sqrt(dx * dx + dy * dy);

        // Si están próximas y se tapan (distancia menor al ancho de la tarjeta)
        if (dist < cardW * 0.90) {
          if (dist < 10) {
            const angle = (oIdx * (Math.PI * 2 / this.items.length));
            dx = Math.cos(angle);
            dy = Math.sin(angle);
            dist = 1;
          }

          // Despeje moderado (30px a 50px de apartamiento para ver lo de abajo, no se van a los bordes)
          const push = Math.max(30, Math.min(50, (cardW * 0.90 - dist) * 0.35));
          const nx = (dx / dist) * push;
          const ny = (dy / dist) * push;

          const newX = Math.max(oMinX, Math.min(oMaxX, Math.round(ox + nx)));
          const newY = Math.max(oMinY, Math.min(oMaxY, Math.round(oy + ny)));

          other.style.transition = prefersReducedMotion()
            ? 'none'
            : 'transform 0.45s cubic-bezier(0.16, 1, 0.3, 1)';
          other.style.transform = `translate3d(${newX}px, ${newY}px, 0) rotate(${oRot}deg)`;

          // PERSISTENCIA: Se quedan despejadas donde se movieron, ¡NO SE VUELVEN A REUNIR!
          other.dataset.posX = newX;
          other.dataset.posY = newY;
        }
      });
    }

    /* --- Hover por foto (solo en puntero fino): resalta frente y despeja suavemente vecinas --- */
    _bindCardHover(el, _idx) {
      el.addEventListener('mouseenter', () => {
        if (!hasFineHover() || el.classList.contains('is-dragging')) return;
        this._repelNeighbors(el);
      });
    }

    /* --- Hover sobre el moodboard (solo puntero fino): las polaroids cercanas al cursor se apartan de a poco --- */
    _bindMoodboardHover() {
      if (!this.moodboard) return;
      let rafId = 0;
      let lastEvent = null;

      const process = () => {
        rafId = 0;
        const e = lastEvent;
        if (!e || !hasFineHover() || !this.moodboard.classList.contains('is-landed') || this.isMoodboardFront) return;

        const moodRect = this.moodboard.getBoundingClientRect();
        const inside = e.clientX >= moodRect.left && e.clientX <= moodRect.right &&
            e.clientY >= moodRect.top && e.clientY <= moodRect.bottom;
        const anyDragging = this.items.some((el) => el.classList.contains('is-dragging'));

        this.stage.classList.toggle('is-moodboard-hover', inside && e.target === this.stage && !anyDragging);

        // Movimiento mínimo del moodboard al hover: solo un leve agrandado, sin seguir al cursor
        if (inside && !anyDragging && !prefersReducedMotion()) {
          this._setMoodboardHover(0, 0, 1.012);
        } else {
          this._setMoodboardHover(0, 0, 1);
        }

        // La dispersión solo ocurre sobre la parte visible del moodboard (no sobre una polaroid)
        if (!inside || e.target !== this.stage) return;

        const stageRect = this.stage.getBoundingClientRect();
        const px = e.clientX - stageRect.left;
        const py = e.clientY - stageRect.top;
        const reduced = prefersReducedMotion();

        this.items.forEach((el) => {
          if (el.classList.contains('is-dragging') ||
              el.classList.contains('is-animating') ||
              !el.classList.contains('is-landed')) return;

          const cardW = el.offsetWidth || 260;
          const cardH = el.offsetHeight || (cardW * (parseFloat(el.dataset.ratio) || 1.3913));
          const ox = parseFloat(el.dataset.posX);
          const oy = parseFloat(el.dataset.posY);
          const rot = parseFloat(el.dataset.rot);

          let dx = (ox + cardW / 2) - px;
          let dy = (oy + cardH / 2) - py;
          let dist = Math.hypot(dx, dy);
          const radius = Math.max(cardW, cardH) * 0.85;
          if (dist >= radius) return;
          if (dist < 1) { dx = 0; dy = -1; dist = 1; }

          // Paso chico por movimiento: el moodboard se descubre de a poco mientras se recorre con el cursor
          const step = Math.max(6, (radius - dist) * 0.12);
          const b = this._getDragBounds(stageRect.width, stageRect.height, cardW, cardH);
          const newX = Math.max(b.minX, Math.min(b.maxX, Math.round(ox + (dx / dist) * step)));
          const newY = Math.max(b.minY, Math.min(b.maxY, Math.round(oy + (dy / dist) * step)));
          if (newX === ox && newY === oy) return;

          el.style.transition = reduced ? 'none' : 'transform 0.45s cubic-bezier(0.16, 1, 0.3, 1)';
          el.style.transform = `translate3d(${newX}px, ${newY}px, 0) rotate(${rot}deg)`;
          // PERSISTENCIA: quedan despejadas donde se movieron
          el.dataset.posX = newX;
          el.dataset.posY = newY;
        });
      };

      this.stage.addEventListener('pointermove', (e) => {
        lastEvent = e;
        if (!rafId) rafId = requestAnimationFrame(process);
      });

      this.stage.addEventListener('pointerleave', () => {
        lastEvent = null;
        this.stage.classList.remove('is-moodboard-hover');
        if (!this.isMoodboardFront) {
          this._setMoodboardHover(0, 0, 1);
        }
      });
    }

    /* --- Click/Tap en el moodboard: traer adelante y devolver atrás (desktop y mobile) --- */
    _setMoodboardFront(front) {
      if (!this.moodboard) return;
      this.isMoodboardFront = Boolean(front);
      this.moodboard.classList.toggle('is-front', this.isMoodboardFront);
      if (this.isMoodboardFront) {
        this.stage.classList.remove('is-moodboard-hover');
        this._setMoodboardHover(0, 0, prefersReducedMotion() ? 1 : 1.025);
      } else {
        this._setMoodboardHover(0, 0, 1);
      }
    }

    _bindMoodboardToggle() {
      if (!this.moodboard) return;

      const isInsideMoodboard = (e) => {
        const rect = this.moodboard.getBoundingClientRect();
        return e.clientX >= rect.left && e.clientX <= rect.right &&
          e.clientY >= rect.top && e.clientY <= rect.bottom;
      };

      let stageDown = null;
      this.stage.addEventListener('pointerdown', (e) => {
        if (this.isMoodboardFront || e.target !== this.stage || !this.moodboard.classList.contains('is-landed')) {
          stageDown = null;
          return;
        }
        if (isInsideMoodboard(e)) {
          stageDown = { x: e.clientX, y: e.clientY };
        } else {
          stageDown = null;
        }
      });

      this.stage.addEventListener('pointerup', (e) => {
        if (!stageDown || this.isMoodboardFront) {
          stageDown = null;
          return;
        }
        const moved = Math.hypot(e.clientX - stageDown.x, e.clientY - stageDown.y);
        stageDown = null;
        if (moved < 12 && e.target === this.stage && isInsideMoodboard(e)) {
          this._setMoodboardFront(true);
        }
      });

      this.stage.addEventListener('pointercancel', () => {
        stageDown = null;
      });

      let moodDown = null;
      this.moodboard.addEventListener('pointerdown', (e) => {
        if (!this.isMoodboardFront) return;
        moodDown = { x: e.clientX, y: e.clientY };
      });

      this.moodboard.addEventListener('pointerup', (e) => {
        if (!moodDown || !this.isMoodboardFront) {
          moodDown = null;
          return;
        }
        const moved = Math.hypot(e.clientX - moodDown.x, e.clientY - moodDown.y);
        moodDown = null;
        if (moved < 12) {
          this._setMoodboardFront(false);
        }
      });

      this.moodboard.addEventListener('pointercancel', () => {
        moodDown = null;
      });
    }

    _setMoodboardHover(x, y, scale) {
      if (!this.moodboard) return;
      this.moodboard.style.setProperty('--mb-hover-x', `${x.toFixed(2)}px`);
      this.moodboard.style.setProperty('--mb-hover-y', `${y.toFixed(2)}px`);
      this.moodboard.style.setProperty('--mb-hover-scale', scale.toString());
    }

    /* --- Límites de arrastre: permiten despejar el moodboard central manteniendo cada polaroid alcanzable --- */
    _getDragBounds(stageW, stageH, cardW, cardH) {
      const overhangX = Math.round(cardW * 0.45);
      const overhangY = Math.round(cardH * 0.32);
      const minX = -overhangX;
      const maxX = Math.max(minX, stageW - cardW + overhangX);
      const minY = -overhangY;
      const maxY = Math.max(minY, stageH - cardH + overhangY);
      return { minX, maxX, minY, maxY };
    }

    /* --- Drag & Drop: seguimiento 1:1 con límites cacheados, rubber-band e inercia interruptible --- */
    _bindDrag(el, _idx) {
      let startPX = 0, startPY = 0;
      let startEX = 0, startEY = 0;
      let lastPX = 0, lastPY = 0, lastTime = 0;
      let vx = 0, vy = 0;
      let minX = 8, maxX = 400, minY = 8, maxY = 400;
      let dragging = false;
      let maxMove = 0;

      const rubberBand = (val, min, max) => {
        if (val < min) return min + (val - min) * 0.22;
        if (val > max) return max + (val - max) * 0.22;
        return val;
      };

      el.addEventListener('pointerdown', (e) => {
        e.preventDefault();
        this._cancelMomentum(el);

        this.topZIndex++;
        el.style.zIndex = this.topZIndex;

        // Cachear dimensiones una sola vez al agarrar (cero getBoundingClientRect en pointermove)
        const stageRect = this.stage.getBoundingClientRect();
        const cardW = el.offsetWidth || 260;
        const cardH = el.offsetHeight || (cardW * (parseFloat(el.dataset.ratio) || 1.3913));
        const bounds = this._getDragBounds(stageRect.width, stageRect.height, cardW, cardH);
        minX = bounds.minX;
        maxX = bounds.maxX;
        minY = bounds.minY;
        maxY = bounds.maxY;

        // Si se atrapó a mitad de caída o transición, tomar su posición visual actual
        const matrix = new DOMMatrixReadOnly(getComputedStyle(el).transform);
        startEX = Number.isFinite(matrix.m41) ? matrix.m41 : parseFloat(el.dataset.posX);
        startEY = Number.isFinite(matrix.m42) ? matrix.m42 : parseFloat(el.dataset.posY);
        el.dataset.posX = startEX;
        el.dataset.posY = startEY;

        startPX = e.clientX;
        startPY = e.clientY;
        lastPX = startPX;
        lastPY = startPY;
        lastTime = performance.now();
        vx = 0;
        vy = 0;
        maxMove = 0;

        const curRot = parseFloat(el.dataset.rot);
        dragging = true;
        el.classList.add('is-dragging', 'is-landed');
        el.style.opacity = '1';
        el.setPointerCapture(e.pointerId);

        el.style.transition = 'none';
        el.style.transform = `translate3d(${startEX}px, ${startEY}px, 0) rotate(${curRot}deg)`;
      });

      el.addEventListener('pointermove', (e) => {
        if (!dragging) return;
        const now = performance.now();
        const dt = Math.max(now - lastTime, 1);
        const ivx = ((e.clientX - lastPX) / dt) * 1000;
        const ivy = ((e.clientY - lastPY) / dt) * 1000;
        vx = vx * 0.6 + ivx * 0.4;
        vy = vy * 0.6 + ivy * 0.4;
        lastPX = e.clientX;
        lastPY = e.clientY;
        lastTime = now;

        const rawX = startEX + (e.clientX - startPX);
        const rawY = startEY + (e.clientY - startPY);
        maxMove = Math.max(maxMove, Math.hypot(e.clientX - startPX, e.clientY - startPY));
        const newX = rubberBand(rawX, minX, maxX);
        const newY = rubberBand(rawY, minY, maxY);

        const baseRot = parseFloat(el.dataset.rot);
        const dynamicTilt = prefersReducedMotion() ? 0 : Math.max(-6, Math.min(6, vx * 0.004));

        el.style.transform = `translate3d(${newX.toFixed(1)}px, ${newY.toFixed(1)}px, 0) rotate(${(baseRot + dynamicTilt).toFixed(2)}deg)`;
        el.dataset.posX = newX;
        el.dataset.posY = newY;
      });

      const endDrag = (e, cancelled = false) => {
        if (!dragging) return;
        dragging = false;
        el.classList.remove('is-dragging');

        let x = parseFloat(el.dataset.posX);
        let y = parseFloat(el.dataset.posY);
        const curRot = parseFloat(el.dataset.rot);

        // Si se quedó quieto antes de soltar, descartar velocidad residual vieja
        if (performance.now() - lastTime > 80) {
          vx = 0;
          vy = 0;
        }

        const speed = Math.hypot(vx, vy);
        const outOfBounds = x < minX || x > maxX || y < minY || y > maxY;
        const isTap = !cancelled && maxMove < 10;
        const isTouchOrMobile = (e && e.pointerType === 'touch') || !hasFineHover() || window.innerWidth <= 768;

        if (prefersReducedMotion() || (speed < 120 && !outOfBounds)) {
          const clampedX = Math.max(minX, Math.min(maxX, Math.round(x)));
          const clampedY = Math.max(minY, Math.min(maxY, Math.round(y)));
          el.dataset.posX = clampedX;
          el.dataset.posY = clampedY;
          el.style.transition = prefersReducedMotion()
            ? 'none'
            : 'transform 0.3s cubic-bezier(0.22, 1, 0.36, 1), filter 0.25s ease';
          el.style.transform = `translate3d(${clampedX}px, ${clampedY}px, 0) rotate(${curRot}deg)`;
          if (isTap && isTouchOrMobile) {
            this._repelNeighbors(el);
          }
          return;
        }

        // Deslizamiento físico por inercia (interruptible si el usuario vuelve a agarrar la foto)
        let prevTime = performance.now();
        el.classList.add('is-animating');
        el.style.transition = 'none';

        const glide = (now) => {
          const dt = Math.min((now - prevTime) / 1000, 0.05);
          prevTime = now;

          // Amortiguación exponencial independiente del refresh rate (60Hz / 120Hz)
          const decay = Math.exp(-7.5 * dt);
          x += vx * dt;
          y += vy * dt;
          vx *= decay;
          vy *= decay;

          // Rebote suave al tocar bordes del stage
          if (x < minX) { x = minX; vx = -vx * 0.25; }
          else if (x > maxX) { x = maxX; vx = -vx * 0.25; }
          if (y < minY) { y = minY; vy = -vy * 0.25; }
          else if (y > maxY) { y = maxY; vy = -vy * 0.25; }

          el.dataset.posX = x;
          el.dataset.posY = y;
          el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) rotate(${curRot}deg)`;

          if (Math.hypot(vx, vy) > 14) {
            this.momentumFrames.set(el, requestAnimationFrame(glide));
          } else {
            this.momentumFrames.delete(el);
            el.classList.remove('is-animating');
            const finalX = Math.round(x);
            const finalY = Math.round(y);
            el.dataset.posX = finalX;
            el.dataset.posY = finalY;
            el.style.transform = `translate3d(${finalX}px, ${finalY}px, 0) rotate(${curRot}deg)`;
          }
        };

        this.momentumFrames.set(el, requestAnimationFrame(glide));
      };

      el.addEventListener('pointerup', (e) => endDrag(e, false));
      el.addEventListener('pointercancel', (e) => endDrag(e, true));
    }

    /* --- Recalcular dinámicamente si cambia el tamaño de la ventana --- */
    _bindResize() {
      let resizeTimer = null;
      window.addEventListener('resize', () => {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(() => {
          if (document.body.getAttribute('data-category') === 'sobre-mi' &&
              document.body.getAttribute('data-frame') === '2') {
            const layouts = this._calculateLayouts();
            const stageRect = this.stage.getBoundingClientRect();
            this.items.forEach((el, i) => {
              const l = layouts[i];
              el.dataset.minX = l.minX;
              el.dataset.maxX = l.maxX;
              el.dataset.minY = l.minY;
              el.dataset.maxY = l.maxY;

              const cardW = el.offsetWidth || 260;
              const cardH = el.offsetHeight || (cardW * (parseFloat(el.dataset.ratio) || 1.3913));
              const dragBounds = this._getDragBounds(stageRect.width, stageRect.height, cardW, cardH);

              const curX = parseFloat(el.dataset.posX || l.x);
              const curY = parseFloat(el.dataset.posY || l.y);
              const newX = Math.max(dragBounds.minX, Math.min(dragBounds.maxX, curX));
              const newY = Math.max(dragBounds.minY, Math.min(dragBounds.maxY, curY));
              el.dataset.posX = newX;
              el.dataset.posY = newY;

              if (el.classList.contains('is-landed') && !el.classList.contains('is-dragging')) {
                el.style.transition = prefersReducedMotion()
                  ? 'none'
                  : 'transform 0.45s cubic-bezier(0.16, 1, 0.3, 1)';
                el.style.transform = `translate3d(${newX}px, ${newY}px, 0) rotate(${el.dataset.rot}deg)`;
              }
            });
          }
        }, 150);
      });
    }

    /* --- Escuchar cambios de categoría para tirar/resetear (cancelando timers pendientes) --- */
    _bindCategoryChange() {
      document.addEventListener('categorychange', (e) => {
        this._clearThrowTimers();
        if (e.detail.category === 'sobre-mi' && document.body.getAttribute('data-frame') === '2') {
          const delay = prefersReducedMotion() ? 0 : 180;
          this.pendingThrowTimer = setTimeout(() => this.throw(), delay);
        } else {
          this.reset();
        }
      });

      // Transición de frame (Frame 1 → Frame 2 con sobre-mi activo)
      document.addEventListener('framechange', (e) => {
        this._clearThrowTimers();
        if (e.detail.frame === 2) {
          const active = document.body.getAttribute('data-category');
          if (active === 'sobre-mi') {
            const delay = prefersReducedMotion() ? 0 : 350;
            this.pendingThrowTimer = setTimeout(() => this.throw(), delay);
          }
        } else {
          this.reset();
        }
      });
    }
  }

  /* --------------------------------------------------------------------------
   * 6B. GESTOR DE MULTIMEDIALES: FICHERO DE CARPETAS MARFIL + SCROLL BEHANCE
   * -------------------------------------------------------------------------- */
  class MultimedialesManager {
    constructor(categoriesController) {
      this.categoriesController = categoriesController;
      this.stage = document.getElementById('multimedialesStage');
      this.stackEl = null;
      this.projects = FALLBACK_BEHANCE_PROJECTS.slice(); // Más reciente primero
      this.renderList = []; // De atrás (más antiguo) hacia adelante (más reciente)
      this.folderNodes = [];
      this.openSheetEl = null;
      this.openFlapEl = null;
      this.dockEl = null;
      this.dockTrackEl = null;
      this.closeBtnEl = null;
      this.scrollTopBtnEl = null;
      this.openIndex = null;
      this.lastWidth = 0;
      this.lastHeight = 0;
      this.entranceTimers = [];
      this.pendingThrowTimer = null;
      this.revealRafId = null;
      this.closeTimer = null;
      this.switchTimer = null;

      if (!this.stage) return;
      this.init();
    }

    init() {
      this.stackEl = document.createElement('div');
      this.stackEl.className = 'mm-folders-stack';
      this.stage.innerHTML = '';
      this.stage.appendChild(this.stackEl);

      // Clic fuera de la hoja abierta y de las solapas (en el fondo oscuro) cierra y vuelve a la intro
      document.addEventListener('click', (e) => {
        if (!this.hasOpenProject()) return;
        if (this.categoriesController?.activeCategory !== 'multimediales') return;
        if (
          e.target.closest('.mm-open-sheet') ||
          e.target.closest('.mm-folder-trigger') ||
          e.target.closest('#categoryDescPanel') ||
          e.target.closest('#categoriesNav') ||
          e.target.closest('#titleHomeBtn')
        ) {
          return;
        }
        this.closeProject({ restoreFocus: false });
      });

      // Transición de frame (Frame 1 → Frame 2 con Multimediales activo, idéntico a PolaroidsManager)
      document.addEventListener('framechange', (e) => {
        if (e.detail?.frame === 2) {
          if (this.categoriesController?.activeCategory === 'multimediales') {
            this.onEnterCategory({ fromFrameTransition: true });
          }
        } else {
          this.reset();
        }
      });

      this._buildFolders();
      this._observeSize();
      this._syncBehanceData();
    }

    hasOpenProject() {
      return this.openIndex !== null;
    }

    getOpenProject() {
      if (this.openIndex === null) return null;
      return this.renderList[this.openIndex] || null;
    }

    getActiveScrollContainer() {
      if (this.openIndex === null) return null;
      const node = this.folderNodes[this.openIndex];
      return node ? node.scroller : null;
    }

    async _syncBehanceData() {
      let currentProjects = this.projects;

      // 1. Cargar assets/data/behance.json (actualizado automáticamente por GitHub Actions)
      try {
        const res = await fetch(BEHANCE_DATA_URL, { cache: 'no-cache' });
        if (res.ok) {
          const payload = await res.json();
          if (Array.isArray(payload?.projects) && payload.projects.length > 0) {
            currentProjects = payload.projects;
          }
        }
      } catch {
        // Entorno local file:// o sin red: utiliza FALLBACK_BEHANCE_PROJECTS sin errores
      }

      // 2. Detección complementaria en segundo plano por si un proyecto fue publicado hace minutos
      try {
        const cacheKey = `behance_live_rss_${BEHANCE_USER}`;
        let rssJson = null;
        const cached = sessionStorage.getItem(cacheKey);
        if (cached) {
          rssJson = JSON.parse(cached);
        } else if (location.protocol.startsWith('http')) {
          const rssEndpoint = `https://api.rss2json.com/v1/api.json?rss_url=${encodeURIComponent(`https://www.behance.net/feeds/user?username=${BEHANCE_USER}`)}`;
          const liveRes = await fetch(rssEndpoint);
          if (liveRes.ok) {
            const parsed = await liveRes.json();
            if (parsed?.status === 'ok' && Array.isArray(parsed.items)) {
              rssJson = parsed;
              sessionStorage.setItem(cacheKey, JSON.stringify(parsed));
            }
          }
        }

        if (rssJson?.items?.length) {
          const knownIds = new Set(currentProjects.map((p) => String(p.id)));
          const newLiveItems = [];

          rssJson.items.forEach((item) => {
            const link = sanitizeSafeUrl(item.link || item.guid || '', BEHANCE_ALLOWED_HOSTS);
            const idMatch = link.match(/\/gallery\/(\d+)\//);
            const id = idMatch ? idMatch[1] : '';
            if (!id || !link || knownIds.has(String(id))) return;

            const imgMatch = String(item.description || '').match(/<img[^>]+src=['"]([^'"]+)['"]/i);
            const rawCover = sanitizeSafeUrl(item.thumbnail || (imgMatch ? imgMatch[1] : ''), BEHANCE_CDN_HOSTS);
            const coverHd = rawCover.replace('/projects/404/', '/projects/808/');
            const cleanText = String(item.description || '')
              .replace(/<img[^>]*>/gi, '')
              .replace(/<br\s*\/?>/gi, '\n')
              .replace(/<[^>]+>/g, '')
              .trim();

            newLiveItems.push({
              id: String(id),
              title: item.title || 'Proyecto Behance',
              tabTitle: (item.title || 'Proyecto Behance').replace(/["“”]/g, ''),
              url: link,
              publishedLabel: '',
              description: cleanText,
              tools: [],
              categories: ['Behance'],
              canvasBg: '#1B1B1B',
              coverUrl: coverHd,
              previewImages: coverHd ? [coverHd] : [],
              modules: coverHd
                ? [{ type: 'image', src: coverHd, hdSrc: coverHd, width: 808, height: 632, alt: item.title || '' }]
                : []
            });
          });

          if (newLiveItems.length > 0) {
            currentProjects = [...newLiveItems, ...currentProjects];
          }
        }
      } catch {
        // Silencioso: nunca bloquea la carga
      }

      const prevSig = JSON.stringify(this.projects.map((p) => `${p.id}:${p.modules?.length || 0}:${p.folderTheme?.front || ''}`));
      const nextSig = JSON.stringify(currentProjects.map((p) => `${p.id}:${p.modules?.length || 0}:${p.folderTheme?.front || ''}`));

      if (prevSig !== nextSig) {
        this.projects = currentProjects;
        if (!this.hasOpenProject()) {
          this._buildFolders();
        }
      }
    }

    _resolveFolderTheme(proj) {
      if (proj?.folderTheme?.front && proj?.folderTheme?.back) {
        return {
          front: proj.folderTheme.front,
          back: proj.folderTheme.back,
          text: proj.folderTheme.text || '#FFFEF6',
          isDark: proj.folderTheme.isDark !== false
        };
      }
      return {
        front: '#FAF6E8',
        back: '#D8D0B8',
        text: '#212121',
        isDark: false
      };
    }

    _buildFolders() {
      if (!this.stackEl) return;

      // Invertir para apilar los proyectos anteriores atrás y el más reciente al frente
      this.renderList = this.projects.slice().reverse();
      this.folderNodes = [];
      this.openIndex = null;
      this.stackEl.classList.remove('has-open-project');
      this.stackEl.innerHTML = '';

      const total = this.renderList.length;

      // Hoja abierta compartida a ancho completo + barra inferior fija de carpetas
      const openSheet = document.createElement('div');
      openSheet.className = 'mm-open-sheet';
      openSheet.setAttribute('aria-hidden', 'true');

      const openFlap = document.createElement('div');
      openFlap.className = 'mm-open-flap';
      openFlap.setAttribute('aria-hidden', 'true');

      const header = document.createElement('div');
      header.className = 'mm-folder-header';

      const closeBtn = document.createElement('button');
      closeBtn.type = 'button';
      closeBtn.className = 'mm-close-btn';
      closeBtn.setAttribute('aria-label', 'Cerrar proyecto');
      closeBtn.innerHTML = SVG_ICON_CLOSE;
      closeBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        const viaKeyboard = e.detail === 0;
        this.closeProject({ restoreFocus: viaKeyboard });
      });

      header.appendChild(closeBtn);

      const viewer = document.createElement('div');
      viewer.className = 'mm-folder-viewer';

      const scrollTopBtn = document.createElement('button');
      scrollTopBtn.type = 'button';
      scrollTopBtn.className = 'mm-scroll-top-btn';
      scrollTopBtn.setAttribute('aria-label', 'Volver al inicio del proyecto');
      scrollTopBtn.innerHTML = SVG_ICON_ARROW_UP;
      scrollTopBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        const activeScroller = this.getActiveScrollContainer();
        if (activeScroller) {
          activeScroller.scrollTo({
            top: 0,
            behavior: prefersReducedMotion() ? 'auto' : 'smooth'
          });
        }
      });

      // Barra inferior persistente durante todo el scroll: muestra las demás carpetas (oculta la activa)
      const bottomDock = document.createElement('nav');
      bottomDock.className = 'mm-bottom-dock';
      bottomDock.setAttribute('aria-label', 'Otros proyectos de Multimediales');

      const dockTrack = document.createElement('div');
      dockTrack.className = 'mm-dock-track';
      bottomDock.appendChild(dockTrack);

      this.renderList.forEach((proj, idx) => {
        const isFront = (idx === total - 1);
        const theme = this._resolveFolderTheme(proj);
        const strokeCol = theme.isDark ? 'rgba(255,254,246,0.18)' : 'rgba(33,33,33,0.17)';
        const scoreCol = theme.isDark ? 'rgba(255,254,246,0.12)' : 'rgba(33,33,33,0.08)';

        const article = document.createElement('article');
        article.className = 'mm-folder' + (isFront ? ' is-front' : '') + (theme.isDark ? ' is-dark-folder' : '');
        article.style.zIndex = String(10 + idx);

        const inner = document.createElement('div');
        inner.className = 'mm-folder-inner';

        // Carcasa SVG aislada para el drop-shadow (evita re-filtrar el área de scroll a 120Hz)
        const shell = document.createElement('div');
        shell.className = 'mm-folder-shell';

        const svgBack = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
        svgBack.setAttribute('class', 'mm-folder-svg-back');
        svgBack.setAttribute('aria-hidden', 'true');
        const pathBack = document.createElementNS('http://www.w3.org/2000/svg', 'path');
        pathBack.setAttribute('fill', theme.back);
        pathBack.setAttribute('stroke', strokeCol);
        pathBack.setAttribute('stroke-width', '1');
        svgBack.appendChild(pathBack);

        const svgFront = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
        svgFront.setAttribute('class', 'mm-folder-svg-front');
        svgFront.setAttribute('aria-hidden', 'true');
        const pathFront = document.createElementNS('http://www.w3.org/2000/svg', 'path');
        pathFront.setAttribute('fill', theme.front);
        pathFront.setAttribute('stroke', strokeCol);
        pathFront.setAttribute('stroke-width', '1');
        const scoreLine = document.createElementNS('http://www.w3.org/2000/svg', 'line');
        scoreLine.setAttribute('stroke', scoreCol);
        scoreLine.setAttribute('stroke-width', '1');
        svgFront.appendChild(pathFront);
        svgFront.appendChild(scoreLine);

        // Láminas a tamaño original dentro de la carpeta, apenas asomando del bolsillo (como carpeta física)
        const printsWrap = document.createElement('div');
        printsWrap.className = 'mm-folder-prints';
        printsWrap.setAttribute('aria-hidden', 'true');

        const rawSlides = (Array.isArray(proj.previewImages) && proj.previewImages.length > 0)
          ? proj.previewImages.slice(0, 2)
          : (proj.coverUrl ? [proj.coverUrl] : []);

        // Renderizar la lámina secundaria atrás y la portada principal adelante
        const orderedSheets = rawSlides.length > 1 ? [rawSlides[1], rawSlides[0]] : rawSlides;

        orderedSheets.forEach((src) => {
          const sheet = document.createElement('div');
          sheet.className = 'mm-print-sheet';
          const img = document.createElement('img');
          img.src = src;
          img.alt = '';
          img.width = 1400;
          img.height = 788;
          img.decoding = 'async';
          img.draggable = false;
          sheet.appendChild(img);
          printsWrap.appendChild(sheet);
        });

        shell.appendChild(svgBack);
        shell.appendChild(printsWrap);

        const flap = document.createElement('div');
        flap.className = 'mm-folder-flap';

        const flapTabWrap = document.createElement('div');
        flapTabWrap.className = 'mm-flap-tab-wrap';

        const tabLabel = document.createElement('span');
        tabLabel.className = 'mm-tab-label';
        tabLabel.textContent = proj.tabTitle || proj.title;
        flapTabWrap.appendChild(tabLabel);

        flap.appendChild(svgFront);
        flap.appendChild(flapTabWrap);

        // Botón semántico accesible para abrir la carpeta cerrada
        const triggerBtn = document.createElement('button');
        triggerBtn.type = 'button';
        triggerBtn.className = 'mm-folder-trigger';
        triggerBtn.setAttribute('aria-label', `Abrir proyecto ${proj.title}`);
        triggerBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          this.openProject(idx);
        });

        inner.appendChild(shell);
        inner.appendChild(flap);
        inner.appendChild(triggerBtn);
        article.appendChild(inner);
        this.stackEl.appendChild(article);

        // Mini-carpeta Silueta C en la barra inferior persistente (desaparece cuando este proyecto está activo)
        const dockBtn = document.createElement('button');
        dockBtn.type = 'button';
        dockBtn.className = 'mm-dock-folder';
        dockBtn.setAttribute('aria-label', `Cambiar al proyecto ${proj.title}`);
        dockBtn.style.setProperty('--dock-text', theme.text);

        const dockInner = document.createElement('span');
        dockInner.className = 'mm-dock-folder-inner';

        const dockSvg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
        dockSvg.setAttribute('class', 'mm-dock-svg');
        dockSvg.setAttribute('viewBox', '0 0 220 104');
        dockSvg.setAttribute('preserveAspectRatio', 'none');
        dockSvg.setAttribute('aria-hidden', 'true');

        const dockBack = document.createElementNS('http://www.w3.org/2000/svg', 'path');
        dockBack.setAttribute('d', 'M 1,11 Q 1,1 11,1 L 209,1 Q 219,1 219,11 L 219,104 L 1,104 Z');
        dockBack.setAttribute('fill', theme.back);
        dockBack.setAttribute('stroke', strokeCol);
        dockBack.setAttribute('stroke-width', '1');

        const dockFront = document.createElementNS('http://www.w3.org/2000/svg', 'path');
        dockFront.setAttribute('d', 'M 1,15 Q 1,5 11,5 L 154,5 C 166,5 168,24 180,24 L 209,24 Q 219,24 219,34 L 219,104 L 1,104 Z');
        dockFront.setAttribute('fill', theme.front);
        dockFront.setAttribute('stroke', strokeCol);
        dockFront.setAttribute('stroke-width', '1');

        dockSvg.append(dockBack, dockFront);

        const dockLabel = document.createElement('span');
        dockLabel.className = 'mm-dock-label';
        dockLabel.textContent = proj.tabTitle || proj.title;

        dockInner.append(dockSvg, dockLabel);
        dockBtn.appendChild(dockInner);
        dockBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          this.openProject(idx);
        });
        dockTrack.appendChild(dockBtn);

        // Contenedor de scroll completo de Behance montado una sola vez para cambio instantáneo entre proyectos
        const scroller = document.createElement('div');
        scroller.className = 'mm-project-scroll';
        scroller.style.backgroundColor = proj.canvasBg || '#1B1B1B';
        scroller.tabIndex = -1;

        const modulesList = document.createElement('div');
        modulesList.className = 'mm-modules-list';

        const modules = Array.isArray(proj.modules) && proj.modules.length > 0
          ? proj.modules
          : (proj.coverUrl ? [{ type: 'image', src: proj.coverUrl, hdSrc: proj.coverUrl, width: 808, height: 632, alt: proj.title }] : []);

        // Proporción de diapositiva de referencia del proyecto (descarta separadores angostos como 1400×108)
        const refSlide = modules.find(
          (m) => m.type === 'image' && m.width > 0 && m.height > 0 && (m.height / m.width) >= 0.25
        );
        const slideW = refSlide ? refSlide.width : 1400;
        const slideH = refSlide ? refSlide.height : 788;
        const slideRatio = slideW / slideH;

        modules.forEach((mod, mIdx) => {
          if (mod.type === 'image' && mod.src) {
            const w = mod.width || 1400;
            const h = mod.height || 788;
            const mImg = document.createElement('img');
            mImg.className = 'mm-module-img';
            mImg.src = mod.src;
            if (mod.hdSrc && mod.hdSrc !== mod.src) {
              mImg.srcset = `${mod.src} 1x, ${mod.hdSrc} 2x`;
            }
            mImg.alt = mod.alt || '';
            mImg.width = w;
            mImg.height = h;
            mImg.style.aspectRatio = `${w} / ${h}`;
            mImg.decoding = 'async';
            if (mIdx >= 2) {
              mImg.loading = 'lazy';
            }
            mImg.draggable = false;
            modulesList.appendChild(mImg);
          } else if (mod.type === 'embed' && mod.src) {
            const safeEmbedUrl = sanitizeSafeUrl(mod.src, EMBED_ALLOWED_HOSTS);
            if (!safeEmbedUrl) return;
            const w = mod.width || 16;
            const h = mod.height || 9;
            const videoRatio = w / h;

            const stage = document.createElement('div');
            stage.className = 'mm-module-embed-stage';
            stage.style.aspectRatio = `${slideW} / ${slideH}`;

            const wrap = document.createElement('div');
            wrap.className = 'mm-module-embed';
            wrap.style.aspectRatio = `${w} / ${h}`;
            if (videoRatio < slideRatio) {
              wrap.classList.add('is-fit-height');
            } else {
              wrap.classList.add('is-fit-width');
            }

            const iframe = document.createElement('iframe');
            iframe.src = safeEmbedUrl;
            iframe.title = mod.title || `${proj.title} — Video ${mIdx + 1}`;
            iframe.loading = 'lazy';
            iframe.allow = 'autoplay; fullscreen; picture-in-picture';
            iframe.allowFullscreen = true;
            iframe.sandbox = 'allow-scripts allow-same-origin allow-presentation';
            iframe.referrerPolicy = 'no-referrer-when-downgrade';
            wrap.appendChild(iframe);
            stage.appendChild(wrap);
            modulesList.appendChild(stage);
          }
        });

        const scrollFooter = document.createElement('div');
        scrollFooter.className = 'mm-scroll-footer';
        const footerLabel = document.createElement('span');
        footerLabel.dataset.i18n = 'mm.footerNote';
        footerLabel.textContent = t().multimediales.footerNote;
        const footerLink = document.createElement('a');
        footerLink.dataset.i18n = 'mm.footerLink';
        footerLink.href = sanitizeSafeUrl(proj.url, BEHANCE_ALLOWED_HOSTS) || URL_BEHANCE;
        footerLink.target = '_blank';
        footerLink.rel = 'noopener noreferrer';
        footerLink.textContent = t().multimediales.footerLink;
        scrollFooter.append(footerLabel, footerLink);

        scroller.appendChild(modulesList);
        scroller.appendChild(scrollFooter);

        scroller.addEventListener('scroll', () => {
          if (this.openIndex === idx && this.scrollTopBtnEl) {
            this.scrollTopBtnEl.classList.toggle('is-visible', scroller.scrollTop >= 260);
          }
        }, { passive: true });

        viewer.appendChild(scroller);

        this.folderNodes.push({
          idx,
          proj,
          theme,
          strokeCol,
          article,
          svgBack,
          pathBack,
          svgFront,
          pathFront,
          scoreLine,
          printsWrap,
          tabLabel,
          scroller,
          triggerBtn,
          dockBtn,
          restY: 0
        });
      });

      viewer.appendChild(scrollTopBtn);
      openSheet.appendChild(viewer);
      openSheet.appendChild(header);
      openSheet.appendChild(bottomDock);
      openSheet.appendChild(openFlap);
      this.stackEl.appendChild(openSheet);

      this.openSheetEl = openSheet;
      this.openFlapEl = openFlap;
      this.dockEl = bottomDock;
      this.dockTrackEl = dockTrack;
      this.closeBtnEl = closeBtn;
      this.scrollTopBtnEl = scrollTopBtn;

      this._updateGeometry(true);

      const isActiveNow = (
        this.categoriesController?.activeCategory === 'multimediales' &&
        document.body.getAttribute('data-frame') === '2'
      );
      if (!isActiveNow) {
        this.reset();
      }
    }

    _observeSize() {
      if (!this.stackEl || typeof ResizeObserver === 'undefined') {
        window.addEventListener('resize', () => this._updateGeometry(false));
        return;
      }

      const ro = new ResizeObserver(() => {
        const w = Math.round(this.stackEl.clientWidth);
        const h = Math.round(this.stackEl.clientHeight);
        if (w > 0 && h > 0 && (Math.abs(w - this.lastWidth) > 1 || Math.abs(h - this.lastHeight) > 1)) {
          this._updateGeometry(false);
        }
      });
      ro.observe(this.stackEl);
    }

    _computeFolderPaths(W, H, isMobile) {
      const tabEnd = isMobile
        ? Math.min(Math.round(W * 0.74), Math.max(195, W - 76))
        : Math.min(450, Math.max(338, Math.round(W * 0.42)));

      // Boca sobria tipo carpeta física real: solo deja asomar una franja sutil de las láminas interiores
      const shoulderY = isMobile
        ? 46
        : Math.round(Math.min(62, Math.max(52, H * 0.06)));

      let backD;
      let frontD;

      if (isMobile) {
        // En Mobile el panel crema está abajo (Bottom Sheet), por lo que ambos lados tienen radio arquitectónico R=10
        backD = `M 0,10 Q 0,0 10,0 L ${W - 10},0 Q ${W},0 ${W},10 L ${W},${H - 10} Q ${W},${H} ${W - 10},${H} L 10,${H} Q 0,${H} 0,${H - 10} Z`;
        frontD = `M 0,15 Q 0,5 10,5 L ${tabEnd},5 C ${tabEnd + 14},5 ${tabEnd + 16},${shoulderY} ${tabEnd + 30},${shoulderY} L ${W - 10},${shoulderY} Q ${W},${shoulderY} ${W},${shoulderY + 10} L ${W},${H - 10} Q ${W},${H} ${W - 10},${H} L 10,${H} Q 0,${H} 0,${H - 10} Z`;
      } else {
        // En Desktop y Tablet: borde derecho recto (R=0) acoplado exactamente a ras con el panel #FFFEF6
        backD = `M 0,12 Q 0,0 12,0 L ${W},0 L ${W},${H} L 0,${H} Z`;
        frontD = `M 0,18 Q 0,6 12,6 L ${tabEnd},6 C ${tabEnd + 18},6 ${tabEnd + 22},${shoulderY} ${tabEnd + 42},${shoulderY} L ${W},${shoulderY} L ${W},${H} L 0,${H} Z`;
      }

      return { tabEnd, shoulderY, backD, frontD };
    }

    _updateGeometry(forceImmediate = false) {
      if (!this.stackEl || this.folderNodes.length === 0) return;

      // Lectura única de layout (evita layout thrashing)
      const W = Math.max(240, Math.round(this.stackEl.clientWidth || 720));
      const H = Math.max(260, Math.round(this.stackEl.clientHeight || 620));
      const isMobile = window.innerWidth <= 768;
      const stackTop = isMobile ? Math.round(this.stackEl.getBoundingClientRect().top) : 0;

      this.lastWidth = W;
      this.lastHeight = H;

      const count = this.folderNodes.length;
      const stepY = isMobile
        ? Math.min(96, Math.max(58, Math.round((H * 0.40) / Math.max(1, count))))
        : Math.min(182, Math.max(104, Math.round((H * 0.44) / Math.max(1, count))));

      // Carpetas grandes con presencia protagonista desde el reposo
      const startY = count <= 2
        ? Math.round(H * (isMobile ? 0.04 : 0.07))
        : (count <= 4 ? Math.round(H * (isMobile ? 0.02 : 0.04)) : Math.round(H * 0.02));

      // Asegurar cero offset residual en contenedores
      this.stage.scrollTop = 0;
      this.stackEl.scrollTop = 0;

      // Escrituras DOM agrupadas
      this.folderNodes.forEach((node, idx) => {
        const isFront = (idx === count - 1);
        const restY = startY + idx * stepY;
        node.restY = restY;

        const { tabEnd, shoulderY, backD, frontD } = this._computeFolderPaths(W, H, isMobile);

        node.svgBack.setAttribute('viewBox', `0 0 ${W} ${H}`);
        node.svgFront.setAttribute('viewBox', `0 0 ${W} ${H}`);
        node.pathBack.setAttribute('d', backD);
        node.pathFront.setAttribute('d', frontD);
        node.pathBack.setAttribute('fill', node.theme.back);
        node.pathFront.setAttribute('fill', node.theme.front);

        node.scoreLine.setAttribute('x1', '22');
        node.scoreLine.setAttribute('y1', String(shoulderY + 14));
        node.scoreLine.setAttribute('x2', String(W - 22));
        node.scoreLine.setAttribute('y2', String(shoulderY + 14));

        node.tabLabel.style.maxWidth = `${Math.max(140, tabEnd - 22)}px`;

        // Hit-box exacto a la franja expuesta (en carpetas traseras y en Mobile sobre el Bottom Sheet)
        if (!isFront) {
          node.triggerBtn.style.height = `${stepY + 10}px`;
        } else if (isMobile) {
          const sheetClearH = Math.max(120, Math.round(window.innerHeight * 0.56 - (stackTop + restY)));
          node.triggerBtn.style.height = `${sheetClearH}px`;
        } else {
          node.triggerBtn.style.height = '100%';
        }

        const isParkedOffscreen = node.article.classList.contains('is-entering');
        const isThrowing = node.article.classList.contains('is-animating');

        if (isParkedOffscreen) {
          const throwPose = this._computeThrowStartPose(idx, W, isMobile);
          node.article.style.transition = 'none';
          node.article.style.opacity = '0';
          node.article.style.transformOrigin = throwPose.origin;
          node.article.style.transform = `translate3d(${throwPose.x}px, ${restY + throwPose.offsetY}px, 0) rotate(${throwPose.rot}deg)`;
          return;
        }

        if (forceImmediate && !isThrowing) {
          node.article.style.transition = 'none';
        }

        if (isThrowing) {
          node.article.style.transform = `translate3d(0px, ${restY}px, 0) rotate(0deg)`;
        } else {
          node.article.style.transformOrigin = '';
          node.article.style.opacity = '1';
          node.article.style.transform = `translate3d(0, ${restY}px, 0)`;
        }

        if (forceImmediate && !isThrowing) {
          requestAnimationFrame(() => {
            if (!node.article.classList.contains('is-animating') && !node.article.classList.contains('is-entering')) {
              node.article.style.transition = '';
            }
          });
        }
      });
    }

    /**
     * Calcula la pose inicial fuera de pantalla sobre el costado derecho para cada carpeta:
     * - Parte justo detrás del borde físico derecho del viewport para que el impulso inicial
     *   de cubic-bezier(0.22, 1, 0.36, 1) sea 100% visible cruzando la mesa (como el -125vh de Polaroids).
     * - Alterna ángulos orgánicos sutiles y arcos diagonales que se cuadran a 0deg al acoplarse a ras con el panel crema.
     */
    _computeThrowStartPose(idx, stackWidth, isMobile) {
      const tiltPattern = [2.8, -2.4, 2.1, -2.6, 2.5, -2.0];
      const offsetYPattern = [-34, 28, -22, 26, -28, 22];

      const rawRot = tiltPattern[idx % tiltPattern.length];
      const rot = isMobile ? +(rawRot * 0.65).toFixed(2) : rawRot;
      const offsetY = Math.round(offsetYPattern[idx % offsetYPattern.length] * (isMobile ? 0.58 : 1));

      // Pivote derecho superior/inferior según el signo del giro: garantiza que el borde derecho
      // nunca se separe hacia la izquierda dejando una cuña oscura junto al panel #FFFEF6
      const origin = rot >= 0 ? '100% 100%' : '100% 0%';

      let stackLeft = 0;
      if (this.stackEl) {
        const rect = this.stackEl.getBoundingClientRect();
        stackLeft = rect.left > 0 ? rect.left : 0;
      }
      const fallbackLeft = isMobile ? Math.round(window.innerWidth * 0.04) : Math.round(window.innerWidth * 0.26);
      const effectiveLeft = stackLeft || fallbackLeft;
      const toViewportRight = Math.max(stackWidth + 80, Math.round(window.innerWidth - effectiveLeft + 44));
      const x = toViewportRight + idx * (isMobile ? 24 : 42);

      return { x, offsetY, rot, origin };
    }

    _clearEntranceTimers({ normalizeStyles = false } = {}) {
      if (this.pendingThrowTimer) {
        clearTimeout(this.pendingThrowTimer);
        this.pendingThrowTimer = null;
      }
      this.entranceTimers.forEach((id) => clearTimeout(id));
      this.entranceTimers = [];

      if (normalizeStyles) {
        this.folderNodes.forEach((node) => {
          node.article.classList.remove('is-entering', 'is-animating');
          node.article.classList.add('is-landed');
          node.article.style.transition = '';
          node.article.style.transitionDelay = '';
          node.article.style.transformOrigin = '';
          node.article.style.opacity = '1';
          if (node.printsWrap) {
            node.printsWrap.style.transitionDelay = '';
          }
        });
      }
    }

    /**
     * Resetea las carpetas fuera de pantalla en el costado derecho (homólogo a PolaroidsManager.reset),
     * evitando cualquier destello previo antes de lanzar la tirada al entrar a Multimediales.
     */
    reset() {
      this._clearEntranceTimers({ normalizeStyles: false });
      if (this.revealRafId) {
        cancelAnimationFrame(this.revealRafId);
        this.revealRafId = null;
      }
      if (this.closeTimer) {
        clearTimeout(this.closeTimer);
        this.closeTimer = null;
      }
      if (this.switchTimer) {
        clearTimeout(this.switchTimer);
        this.switchTimer = null;
      }
      if (!this.stackEl || this.folderNodes.length === 0) return;

      this.stackEl.classList.remove('has-open-project');
      if (this.openSheetEl) {
        this.openSheetEl.classList.remove('is-open', 'is-revealed', 'is-closing', 'is-switching');
        this.openSheetEl.setAttribute('aria-hidden', 'true');
      }

      const W = Math.max(240, Math.round(this.stackEl.clientWidth || this.lastWidth || 720));
      const isMobile = window.innerWidth <= 768;

      this.folderNodes.forEach((node, idx) => {
        const throwPose = this._computeThrowStartPose(idx, W, isMobile);
        node.article.style.transition = 'none';
        node.article.style.opacity = '0';
        node.article.style.transformOrigin = throwPose.origin;
        node.article.style.transform = `translate3d(${throwPose.x}px, ${node.restY + throwPose.offsetY}px, 0) rotate(${throwPose.rot}deg)`;
        node.article.classList.remove('is-landed', 'is-animating', 'is-active-tab');
        node.article.classList.add('is-entering');
        if (node.printsWrap) {
          node.printsWrap.style.transitionDelay = '0ms';
        }
      });
    }

    /**
     * Lanza la tirada de carpetas sobre la mesa desde el costado derecho
     * (homólogo directo a PolaroidsManager.throw: misma curva 0.85s cubic-bezier(0.22, 1, 0.36, 1),
     * opacidad rápida 0.15s, stagger rítmico y física orgánica programada en compositor).
     */
    throw({ baseDelayMs = 0 } = {}) {
      this._clearEntranceTimers({ normalizeStyles: false });
      this._updateGeometry(true);

      if (this.folderNodes.length === 0) return;

      const reduced = prefersReducedMotion();
      const W = Math.max(240, Math.round(this.stackEl.clientWidth || this.lastWidth || 720));
      const isMobile = window.innerWidth <= 768;

      this.folderNodes.forEach((node, idx) => {
        node.article.style.transition = 'none';
        node.article.classList.remove('is-animating');

        if (reduced) {
          node.article.classList.remove('is-entering');
          node.article.classList.add('is-landed');
          node.article.style.transformOrigin = '';
          node.article.style.opacity = '1';
          node.article.style.transform = `translate3d(0, ${node.restY}px, 0)`;
          if (node.printsWrap) {
            node.printsWrap.style.transitionDelay = '';
          }
        } else {
          const throwPose = this._computeThrowStartPose(idx, W, isMobile);
          node.article.classList.add('is-entering');
          node.article.classList.remove('is-landed');
          node.article.style.transformOrigin = throwPose.origin;
          node.article.style.opacity = '0';
          node.article.style.transform = `translate3d(${throwPose.x}px, ${node.restY + throwPose.offsetY}px, 0) rotate(${throwPose.rot}deg)`;
          if (node.printsWrap) {
            node.printsWrap.style.transitionDelay = '0ms';
          }
        }
      });

      if (reduced) return;

      // Flush único de layout para fijar la pose inicial en el borde derecho antes de lanzar en el compositor
      void this.stackEl.offsetWidth;

      const count = this.folderNodes.length;
      const stepDelay = Math.min(105, Math.max(65, Math.round(420 / Math.max(1, count - 1))));

      this.folderNodes.forEach((node, i) => {
        const delayMs = baseDelayMs + i * stepDelay;
        node.article.classList.add('is-animating', 'is-landed');
        node.article.classList.remove('is-entering');
        node.article.style.transition = `transform 0.85s cubic-bezier(0.22, 1, 0.36, 1) ${delayMs}ms, opacity 0.15s ease ${delayMs}ms`;
        node.article.style.opacity = '1';
        node.article.style.transform = `translate3d(0px, ${node.restY}px, 0) rotate(0deg)`;
        if (node.printsWrap) {
          node.printsWrap.style.transitionDelay = `${delayMs + 45}ms`;
        }
      });

      const totalSettleMs = baseDelayMs + (count - 1) * stepDelay + 900;
      const cleanId = setTimeout(() => {
        this.folderNodes.forEach((node) => {
          node.article.classList.remove('is-animating');
          if (node.printsWrap) {
            node.printsWrap.style.transitionDelay = '';
          }
          if (this.openIndex === null && !node.article.classList.contains('is-entering')) {
            node.article.style.transition = '';
            node.article.style.transformOrigin = '';
            node.article.style.transform = `translate3d(0, ${node.restY}px, 0)`;
          }
        });
      }, totalSettleMs);
      this.entranceTimers.push(cleanId);
    }

    /**
     * Entrada estilo Polaroids desde el costado derecho al activar la categoría Multimediales:
     * programa en el compositor la tirada escalonada desde el borde derecho (160ms en cambio de categoría,
     * 340ms desde Frame 1), 100% interruptible.
     */
    onEnterCategory({ fromFrameTransition = false } = {}) {
      this._clearEntranceTimers({ normalizeStyles: false });

      if (this.folderNodes.length === 0) return;

      if (prefersReducedMotion()) {
        this.throw({ baseDelayMs: 0 });
        return;
      }

      if (document.body.getAttribute('data-frame') !== '2') {
        this.reset();
        return;
      }

      const baseDelayMs = fromFrameTransition ? 340 : 160;
      this.throw({ baseDelayMs });
    }

    openProject(idx) {
      if (idx < 0 || idx >= this.folderNodes.length) return;
      if (this.openIndex === idx) return;

      // Interruptibilidad inmediata si el usuario abre una carpeta durante la entrada o el cierre
      this._clearEntranceTimers({ normalizeStyles: true });
      if (this.revealRafId) {
        cancelAnimationFrame(this.revealRafId);
        this.revealRafId = null;
      }
      if (this.closeTimer) {
        clearTimeout(this.closeTimer);
        this.closeTimer = null;
      }
      if (this.switchTimer) {
        clearTimeout(this.switchTimer);
        this.switchTimer = null;
      }

      const prevOpenIdx = this.openIndex;
      const wasOpen = this.hasOpenProject();
      const targetNode = this.folderNodes[idx];

      const applyTargetProject = () => {
        this.openIndex = idx;

        if (this.stackEl) {
          this.stackEl.classList.add('has-open-project');
        }

        // Actualizar barra inferior persistente (oculta el proyecto activo y asigna orden de stagger) y panel de scroll visible
        let visibleOrder = 0;
        this.folderNodes.forEach((node, i) => {
          const isSelected = (i === idx);
          if (node.dockBtn) {
            node.dockBtn.hidden = isSelected;
            node.dockBtn.classList.remove('is-returning');
            if (!isSelected) {
              node.dockBtn.style.setProperty('--dock-order', String(visibleOrder));
              visibleOrder++;
              if (wasOpen && i === prevOpenIdx && !prefersReducedMotion()) {
                void node.dockBtn.offsetWidth;
                node.dockBtn.classList.add('is-returning');
              }
            }
          }
          if (node.scroller) {
            node.scroller.classList.toggle('is-current', isSelected);
          }
        });

        // Resetear scroll al tope después de mostrar el panel activo
        if (targetNode.scroller) {
          targetNode.scroller.scrollTop = 0;
        }
        if (this.scrollTopBtnEl) {
          this.scrollTopBtnEl.classList.remove('is-visible');
        }

        if (this.dockTrackEl) {
          this.dockTrackEl.scrollLeft = 0;
        }

        // Pintar la hoja abierta con el color característico del proyecto activo
        if (this.openSheetEl) {
          this.openSheetEl.classList.remove('is-closing', 'is-switching');
          this.openSheetEl.style.setProperty('--mm-sheet-back', targetNode.theme.back);
          this.openSheetEl.style.setProperty('--mm-sheet-front', targetNode.theme.front);
          this.openSheetEl.style.setProperty('--mm-sheet-stroke', targetNode.strokeCol);
          this.openSheetEl.classList.toggle('is-dark-sheet', targetNode.theme.isDark);
          this.openSheetEl.setAttribute('aria-hidden', 'false');

          if (this.closeBtnEl) {
            this.closeBtnEl.setAttribute('aria-label', `Cerrar proyecto ${targetNode.proj.title}`);
          }

          this.openSheetEl.classList.add('is-open');
          if (prefersReducedMotion()) {
            this.openSheetEl.classList.add('is-revealed');
          } else {
            this.openSheetEl.classList.remove('is-revealed');
            // Un frame después de montar/cambiar el proyecto, la tapa 2D de la nueva carpeta se desliza hacia abajo
            this.revealRafId = requestAnimationFrame(() => {
              this.revealRafId = requestAnimationFrame(() => {
                this.revealRafId = null;
                if (this.openIndex === idx && this.openSheetEl) {
                  this.openSheetEl.classList.add('is-revealed');
                }
              });
            });
          }
        }

        this._updateGeometry(false);

        // En mobile: plegar suavemente el Bottom Sheet a su barra de título de 74px para dejar máximo alto al scroll del proyecto
        if (window.innerWidth <= 768) {
          const contentWrapper = document.getElementById('panelContentWrapper');
          if (contentWrapper) contentWrapper.scrollTop = 0;
          document.body.classList.add('panel-mobile-collapsed');
          const dragHandle = document.getElementById('panelDragHandle');
          if (dragHandle) dragHandle.setAttribute('aria-expanded', 'false');
        }

        if (this.categoriesController?.activeCategory === 'multimediales') {
          this.categoriesController.showMultimedialesDetail(targetNode.proj);
        }
      };

      // Al cambiar de una carpeta abierta a otra: primero cierra la tapa de la saliente y luego abre la tapa de la entrante
      if (wasOpen && !prefersReducedMotion() && this.openSheetEl) {
        this.openSheetEl.classList.add('is-switching');
        this.openSheetEl.classList.remove('is-revealed');
        this.switchTimer = setTimeout(() => {
          this.switchTimer = null;
          applyTargetProject();
        }, 240);
        return;
      }

      applyTargetProject();
    }

    closeProject({ restoreFocus = false, silentPanel = false } = {}) {
      if (this.openIndex === null) return;

      if (this.revealRafId) {
        cancelAnimationFrame(this.revealRafId);
        this.revealRafId = null;
      }
      if (this.closeTimer) {
        clearTimeout(this.closeTimer);
        this.closeTimer = null;
      }

      const prevIdx = this.openIndex;
      const prevNode = this.folderNodes[prevIdx];
      this.openIndex = null;

      if (this.switchTimer) {
        clearTimeout(this.switchTimer);
        this.switchTimer = null;
      }

      if (this.scrollTopBtnEl) {
        this.scrollTopBtnEl.classList.remove('is-visible');
      }

      const finishClose = () => {
        this.closeTimer = null;
        if (this.openIndex !== null) return;

        if (this.stackEl) {
          this.stackEl.classList.remove('has-open-project');
        }
        if (this.openSheetEl) {
          this.openSheetEl.classList.remove('is-open', 'is-revealed', 'is-closing', 'is-switching');
          this.openSheetEl.setAttribute('aria-hidden', 'true');
        }
        this.folderNodes.forEach((node) => {
          if (node.dockBtn) {
            node.dockBtn.hidden = false;
            node.dockBtn.classList.remove('is-returning');
          }
        });

        this._updateGeometry(false);

        if (restoreFocus && prevNode?.triggerBtn) {
          prevNode.triggerBtn.focus({ preventScroll: true });
        }
      };

      if (!silentPanel && this.categoriesController?.activeCategory === 'multimediales') {
        this.categoriesController.showMultimedialesIntro();
      }

      if (prefersReducedMotion() || silentPanel || !this.openSheetEl) {
        finishClose();
        return;
      }

      // Animación de salida en 2 tiempos:
      // 1) la barra inferior baja y la tapa 2D sube cubriendo el proyecto;
      // 2) la hoja se retira dejando las carpetas cerradas visibles otra vez.
      this.openSheetEl.classList.add('is-closing');
      this.openSheetEl.classList.remove('is-revealed');
      this.closeTimer = setTimeout(finishClose, 310);
    }

    onLeaveCategory() {
      this._clearEntranceTimers({ normalizeStyles: false });
      if (this.hasOpenProject()) {
        this.closeProject({ restoreFocus: false, silentPanel: true });
      }
      this.reset();
    }
  }

  /* --------------------------------------------------------------------------
   * 6B. CONTROLADOR DE MODAL NATIVO PARA CURRICULUM VITAE
   * -------------------------------------------------------------------------- */
  const initCvDialog = () => {
    const dialog = document.getElementById('cvDialog');
    if (!dialog || typeof dialog.showModal !== 'function') return;

    const bodyEl = dialog.querySelector('.cv-dialog-body');

    document.addEventListener('click', (e) => {
      const trigger = e.target.closest('[data-open-cv]');
      if (!trigger || dialog.open) return;
      if (bodyEl) bodyEl.scrollTop = 0;
      dialog.showModal();
    });

    dialog.addEventListener('close', () => {
      dialog.returnValue = '';
    });

    // Fallback de light-dismiss para navegadores sin soporte de closedby (ej. Safari)
    if (!('closedBy' in HTMLDialogElement.prototype)) {
      const isOutside = (e) => {
        const rect = dialog.getBoundingClientRect();
        return (
          e.clientX < rect.left ||
          e.clientX > rect.right ||
          e.clientY < rect.top ||
          e.clientY > rect.bottom
        );
      };
      let pressedOutside = false;
      dialog.addEventListener('pointerdown', (e) => {
        pressedOutside = isOutside(e);
      });
      dialog.addEventListener('pointerup', (e) => {
        if (pressedOutside && isOutside(e)) {
          dialog.close();
        }
        pressedOutside = false;
      });
    }
  };

  /* --------------------------------------------------------------------------
   * 6C. CONTROLADOR DE IDIOMA ES / EN (Switch Superior Derecho)
   * -------------------------------------------------------------------------- */
  const initLanguageSwitch = (categoriesController, flyersManager, multimedialesManager) => {
    const switchEl = document.getElementById('langSwitch');
    const buttons = switchEl ? Array.from(switchEl.querySelectorAll('.lang-btn')) : [];

    const applyLanguage = (lang, { refreshPanel = true } = {}) => {
      currentLang = lang === 'en' ? 'en' : 'es';
      try {
        localStorage.setItem('portfolio_lang', currentLang);
      } catch {
        // Ignorar si el navegador bloquea storage
      }

      const copy = t();
      document.documentElement.lang = currentLang;
      document.body.dataset.lang = currentLang;
      document.title = copy.pageTitle;

      const metaDesc = document.querySelector('meta[name="description"]');
      if (metaDesc) metaDesc.setAttribute('content', copy.metaDescription);

      // Estado visual del switch
      if (switchEl) switchEl.setAttribute('aria-label', copy.langSwitchAria);
      buttons.forEach((btn) => {
        const isActive = btn.dataset.lang === currentLang;
        btn.classList.toggle('is-active', isActive);
        btn.setAttribute('aria-pressed', String(isActive));
      });

      // Etiquetas del menú de categorías
      Object.entries(copy.nav).forEach(([cat, label]) => {
        const tabLabel = document.querySelector(`#tab-${cat} .category-label`);
        if (tabLabel) tabLabel.textContent = label;
      });

      // Textos y aria-labels estáticos de la interfaz
      const setAttr = (id, attr, val) => {
        const el = document.getElementById(id);
        if (el) el.setAttribute(attr, val);
      };
      setAttr('titleHomeBtn', 'aria-label', copy.goHome);
      setAttr('heroScrollHint', 'aria-label', copy.viewPortfolio);
      setAttr('categoriesNav', 'aria-label', copy.navAria);
      setAttr('categoryDescPanel', 'aria-label', copy.panelAria);
      setAttr('panelDragHandle', 'aria-label', copy.dragHandleAria);

      // Modal de CV
      const cvTitle = document.getElementById('cvDialogTitle');
      if (cvTitle) cvTitle.textContent = copy.sobreMi.cvDialogTitle;
      const cvDownloadSpan = document.querySelector('.cv-dialog-download span');
      if (cvDownloadSpan) cvDownloadSpan.textContent = copy.sobreMi.cvDownload;
      const cvCloseBtn = document.querySelector('.cv-dialog-close');
      if (cvCloseBtn) cvCloseBtn.setAttribute('aria-label', copy.sobreMi.cvClose);

      // Footers ya montados en carpetas de Multimediales
      document.querySelectorAll('[data-i18n="mm.footerNote"]').forEach((el) => {
        el.textContent = copy.multimediales.footerNote;
      });
      document.querySelectorAll('[data-i18n="mm.footerLink"]').forEach((el) => {
        el.textContent = copy.multimediales.footerLink;
      });

      // Controles del lightbox de Flyers si existen
      const prevBtn = document.querySelector('#flyerLightbox .flyer-nav-prev');
      if (prevBtn) prevBtn.setAttribute('aria-label', copy.flyers.prevVariation);
      const nextBtn = document.querySelector('#flyerLightbox .flyer-nav-next');
      if (nextBtn) nextBtn.setAttribute('aria-label', copy.flyers.nextVariation);
      const closeFlyerBtn = document.querySelector('#flyerLightbox .flyer-close-btn');
      if (closeFlyerBtn) closeFlyerBtn.setAttribute('aria-label', copy.flyers.closeFlyer);

      // Re-renderizar el panel derecho activo con el nuevo idioma
      if (refreshPanel && categoriesController) {
        categoriesController.updateDescContent(categoriesController.activeCategory);
      }

      // Recalibrar la línea activa del menú lateral tras el cambio de ancho de texto
      if (categoriesController) {
        requestAnimationFrame(() => categoriesController.updateActiveLine(false));
      }
    };

    buttons.forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const targetLang = btn.dataset.lang;
        if (targetLang && targetLang !== currentLang) {
          applyLanguage(targetLang, { refreshPanel: true });
        }
      });
    });

    // Aplicar idioma guardado al iniciar (si es EN, re-renderiza el panel inicial)
    applyLanguage(currentLang, { refreshPanel: currentLang !== 'es' });
    return { applyLanguage };
  };

  /* --------------------------------------------------------------------------
   * 7. BOOTSTRAP DE LA APLICACIÓN
   * -------------------------------------------------------------------------- */  const init = () => {
    initLoadAnimation();
    initCvDialog();
    new TechGrid('techGridCanvas');
    new ContinuousInkAnimation();

    const categoriesController = new CategoriesMenuController();
    const flyersManager = new FlyersGalleryManager(categoriesController);
    const multimedialesManager = new MultimedialesManager(categoriesController);
    categoriesController.flyersManager = flyersManager;
    categoriesController.multimedialesManager = multimedialesManager;

    const frameController = new FrameTransitionController(categoriesController);
    const polaroidsManager = new PolaroidsManager();
    const languageController = initLanguageSwitch(categoriesController, flyersManager, multimedialesManager);

    // Exponer globalmente para depuración o llamadas desde consola si se requiere
    window.portfolio = {
      frameController,
      categoriesController,
      flyersManager,
      multimedialesManager,
      polaroidsManager,
      languageController
    };
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
