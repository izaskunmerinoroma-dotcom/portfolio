/* =====================================================
   PORTAFOLIO · IZASKUN MERINO · script.js
   Índice:
   1. Datos (categorías y proyectos)  ← aquí editas textos, años, etc.
   2. Utilidades
   3. Tarjetas de proyecto
   4. Pestañas de la sección Trabajos
   5. Vista individual (modal)
   6. Menú hamburguesa
   7. Barra de progreso y enlace activo del menú
   8. Formulario de contacto
   9. Arranque
   ===================================================== */

(() => {
  'use strict';

  /* ---------------------------------------------------
     1. DATOS
     --------------------------------------------------- */

  // Carpeta donde están las imágenes y los vídeos.
  // Vacío = están en la misma carpeta que index.html (raíz del repositorio).
  // Si algún día las metes en una carpeta, escribe aquí su nombre, p. ej. 'imagenes/'
  const MEDIA_PATH = '';

  // Textos MARCADOR: se usan mientras un proyecto no tenga los suyos.
  // Para poner el texto real, añade title / year / description / context / software
  // al proyecto correspondiente en la lista PROJECTS.
  const PLACEHOLDER = {
    year: 'Año',
    description: 'Aquí irá la descripción del proyecto.',
    context: 'Aquí irá el contexto del proyecto.',
    software: ['Software 1', 'Software 2']
  };

  // Categorías (el orden es el de las pestañas)
  const CATEGORIES = [
    { id: 'ilustracion', label: 'Ilustración' },
    { id: 'diseno',      label: 'Diseño gráfico' },
    { id: 'motion',      label: 'Motion Graphics' }
  ];

  // Ayuda para definir una pieza: imagen final + boceto opcional (mismo proyecto)
  const piece = (file, alt, sketchFile, sketchAlt) => ({
    file,
    alt,
    sketch: sketchFile ? { file: sketchFile, alt: sketchAlt } : null
  });

  /*
    Lista de proyectos.
    - category: 'ilustracion' | 'diseno' | 'motion'  (cámbiala para mover un proyecto de pestaña)
    - type: 'image' | 'video'
    - pieces: una o varias piezas. Con varias (cómic) aparecen miniaturas en la vista individual.
    - Los archivos _sketch NUNCA son proyectos: solo se enlazan como "sketch" de su pieza.
  */
  const PROJECTS = [
    {
      id: 'instrucciones',
      category: 'diseno',
      type: 'image',
      title: 'Título del proyecto 1',
      pieces: [
        piece('instrucciones_fin.webp',
          'Infografía ilustrada con el título «Patada tornado en taekwondo»: ocho pasos numerados muestran a un practicante con dobok gris y cinturón negro, con flechas rojas que marcan el giro del cuerpo y de la pierna.',
          'instrucciones_sketch.webp',
          'Boceto a lápiz de las poses del practicante de taekwondo que luego se convirtieron en los ocho pasos de la infografía.')
      ]
    },
    {
      id: 'comic',
      category: 'diseno',
      type: 'image',
      title: 'Título del proyecto 2',
      pieces: [
        piece('comic1.webp',
          'Página 1 del cómic a color: un demonio de ojos rojos y alas negras y un ángel rubio con aureola dialogan en varias viñetas de tonos cálidos.',
          'comic_sketch1.webp', 'Boceto a lápiz de la página 1 del cómic con la distribución de viñetas y las poses.'),
        piece('comic2.webp',
          'Página 2 del cómic: un ángel rubio de alas blancas y un personaje de alas negras se enfrentan con espadas en una sala; un bocadillo exclama que ha sido un gran error.',
          'comic_sketch2.webp', 'Boceto a lápiz de la página 2 del cómic con el movimiento de los dos personajes alados.'),
        piece('comic3.webp',
          'Página 3 del cómic: varias viñetas de un combate con espadas entre personajes alados, con fondos de naranjas y rojos intensos.',
          'comic_sketch3.webp', 'Boceto a lápiz de la página 3 del cómic con la estructura de viñetas del combate.'),
        piece('comic4.webp',
          'Página 4 del cómic: a la izquierda una escalera de caracol y a la derecha un personaje de pelo oscuro y gesto asustado que grita un nombre.',
          'comic_sketch4.webp', 'Boceto a lápiz de la página 4 del cómic con la escalera y los dos personajes.'),
        piece('comic5.webp',
          'Página 5 del cómic: viñetas con un personaje cornudo y alado, gestos de sorpresa y bocadillos que piden huir y preguntan si eso es todo.',
          'comic_sketch5.webp', 'Boceto a lápiz de la página 5 del cómic con las viñetas y las poses de los personajes.')
      ]
    },
    {
      id: 'thenewyorker',
      category: 'diseno',
      type: 'image',
      title: 'Título del proyecto 3',
      pieces: [
        piece('Thenewyorker_fin.webp',
          'Portada ilustrada al estilo de The New Yorker: una mujer de pelo largo y chaqueta estampada destaca entre una multitud de figuras cubiertas con burkas azules.',
          'Thenewyorker_sketch.webp',
          'Boceto lineal de la portada con la mujer en el centro rodeada de la multitud de figuras cubiertas.')
      ]
    },
    {
      id: 'carta',
      category: 'diseno',
      type: 'image',
      title: 'Título del proyecto 4',
      pieces: [
        piece('carta.webp',
          'Ilustración en blanco y negro con forma de carta de tarot y la palabra «Ira»: una figura alada rodeada de llamas dentro de un marco decorativo.',
          'carta_sketch.webp',
          'Boceto a lápiz de una figura que flota con el pelo al viento, base de la ilustración de la carta.')
      ]
    },
    {
      id: 'cartel1',
      category: 'diseno',
      type: 'image',
      title: 'Título del proyecto 5',
      pieces: [
        piece('cartel1.webp',
          'Cartel de fondo rosa con el texto «¿Te parece normal?»: dibujo en blanco y negro de una persona de espaldas agarrada por unas manos y el lema «La violencia de género deja marca».',
          'cartel_sketch.webp',
          'Boceto a lápiz del cartel con la composición de las figuras y la colocación de los textos.')
      ]
    },
    {
      id: 'cartel2',
      category: 'diseno',
      type: 'image',
      title: 'Título del proyecto 6',
      pieces: [
        piece('cartel2.webp',
          'Cartel de fondo morado con el texto «¿Te parece normal?»: dibujo en blanco y negro de una persona de espaldas agarrada por unas manos y el lema «La violencia de género deja marca».',
          'cartel_sketch.webp',
          'Boceto a lápiz del cartel con la composición de las figuras y la colocación de los textos.')
      ]
    },
    {
      id: 'festival',
      category: 'diseno',
      type: 'image',
      title: 'Título del proyecto 7',
      pieces: [
        piece('festival.webp',
          'Cartel del festival de música Fusion Fest sobre fondo morado con un marco verde lima: siluetas negras de músicos tocando saxofón y otros instrumentos.')
      ]
    },
    {
      id: 'campana',
      category: 'motion',
      type: 'video',
      title: 'Título del proyecto 8',
      pieces: [ piece('campana.webm', 'Vídeo de motion graphics de una campaña.') ]
    },
    {
      id: 'creditos',
      category: 'motion',
      type: 'video',
      title: 'Título del proyecto 9',
      pieces: [ piece('creditos.webm', 'Vídeo de motion graphics con una secuencia de créditos.') ]
    },
    {
      id: 'lyric-video',
      category: 'motion',
      type: 'video',
      title: 'Título del proyecto 10',
      pieces: [ piece('lyrick-video.webm', 'Lyric video: un vídeo musical animado con una chica de pelo rojo y jersey con un león, sobre un fondo degradado de morado a naranja.') ]
    }
  ];

  // Los 3 proyectos destacados de la portada (por su id)
  const FEATURED_IDS = ['instrucciones', 'comic', 'thenewyorker'];


  /* ---------------------------------------------------
     2. UTILIDADES
     --------------------------------------------------- */

  const $ = (selector, root = document) => root.querySelector(selector);

  // URL de un archivo multimedia. encodeURI convierte espacios y tildes de forma segura.
  const mediaUrl = (file) => encodeURI(MEDIA_PATH + file);

  // Crea un elemento HTML: el('div', {class: 'x'}, hijo1, hijo2)
  function el(tag, attrs = {}, ...children) {
    const node = document.createElement(tag);
    for (const [name, value] of Object.entries(attrs)) {
      if (value === false || value == null) continue;
      node.setAttribute(name, value === true ? '' : value);
    }
    node.append(...children);
    return node;
  }

  // Texto de un proyecto, o el marcador si todavía no lo tiene
  const projectYear = (p) => p.year || PLACEHOLDER.year;

  const findProject = (id) => PROJECTS.find((p) => p.id === id);


  /* ---------------------------------------------------
     3. TARJETAS DE PROYECTO
     --------------------------------------------------- */

  function createCard(project) {
    const cover = project.pieces[0];
    const isVideo = project.type === 'video';

    // Imagen de portada o primer fotograma del vídeo (sin reproducirlo)
    let media;
    if (isVideo) {
      media = el('video', {
        src: mediaUrl(cover.file) + '#t=1',
        preload: 'metadata',
        playsinline: true,
        muted: true,
        'aria-hidden': 'true',
        tabindex: '-1'
      });
      media.muted = true;
    } else {
      media = el('img', { src: mediaUrl(cover.file), alt: cover.alt, loading: 'lazy', decoding: 'async' });
    }

    const card = el('button', {
      type: 'button',
      class: 'card' + (isVideo ? ' card--video' : ''),
      'data-project': project.id,
      'aria-label': `${project.title}, ${projectYear(project)}. Explorar proyecto`
    },
      el('span', { class: 'card__media' }, media, el('span', { class: 'card__cta', 'aria-hidden': 'true' }, 'Explorar')),
      el('span', { class: 'card__info' },
        el('span', { class: 'card__title' }, project.title),
        el('span', { class: 'card__year' }, projectYear(project)))
    );

    card.addEventListener('click', () => openProject(project.id, card));
    return card;
  }

  function renderFeatured() {
    const grid = $('#featuredGrid');
    grid.replaceChildren(...FEATURED_IDS.map(findProject).filter(Boolean).map(createCard));
  }


  /* ---------------------------------------------------
     4. PESTAÑAS DE LA SECCIÓN TRABAJOS
     --------------------------------------------------- */

  const tabsEl = $('#tabs');
  const indicator = $('#tabsIndicator');
  const panel = $('#tabPanel');
  let tabButtons = [];

  function buildTabs() {
    tabButtons = CATEGORIES.map((cat) => {
      const btn = el('button', {
        type: 'button',
        class: 'tab',
        role: 'tab',
        id: `tab-${cat.id}`,
        'aria-controls': 'tabPanel',
        'aria-selected': 'false',
        tabindex: '-1',
        'data-category': cat.id
      }, cat.label);
      btn.addEventListener('click', () => selectTab(cat.id));
      return btn;
    });
    tabsEl.append(...tabButtons);

    // Navegación con flechas, Inicio y Fin (patrón estándar de pestañas)
    tabsEl.addEventListener('keydown', (e) => {
      const i = tabButtons.indexOf(document.activeElement);
      if (i === -1) return;
      let next = null;
      if (e.key === 'ArrowRight') next = (i + 1) % tabButtons.length;
      if (e.key === 'ArrowLeft')  next = (i - 1 + tabButtons.length) % tabButtons.length;
      if (e.key === 'Home') next = 0;
      if (e.key === 'End')  next = tabButtons.length - 1;
      if (next !== null) {
        e.preventDefault();
        selectTab(tabButtons[next].dataset.category, true);
      }
    });
  }

  // Coloca el fondo azul debajo de la pestaña activa
  function moveIndicator() {
    const active = tabButtons.find((b) => b.getAttribute('aria-selected') === 'true');
    if (!active) return;
    indicator.style.width = `${active.offsetWidth}px`;
    indicator.style.transform = `translateX(${active.offsetLeft}px)`;
  }

  function selectTab(categoryId, moveFocus = false) {
    tabButtons.forEach((btn) => {
      const selected = btn.dataset.category === categoryId;
      btn.setAttribute('aria-selected', String(selected));
      btn.tabIndex = selected ? 0 : -1;
      if (selected && moveFocus) btn.focus();
    });
    panel.setAttribute('aria-labelledby', `tab-${categoryId}`);
    moveIndicator();

    // Pinta los proyectos de la categoría (o un aviso si aún no hay ninguno)
    const items = PROJECTS.filter((p) => p.category === categoryId);
    const label = CATEGORIES.find((c) => c.id === categoryId).label;
    const cards = items.length
      ? items.map(createCard)
      : [el('p', { class: 'empty' }, `Próximamente: aquí aparecerán mis trabajos de ${label.toLowerCase()}.`)];

    // Volver a crear la rejilla reinicia la animación de entrada
    const newGrid = el('div', { class: 'grid', id: 'workGrid' }, ...cards);
    panel.replaceChildren(newGrid);
  }

  function initTabs() {
    buildTabs();
    // Empieza en la primera categoría que tenga proyectos
    const first = CATEGORIES.find((c) => PROJECTS.some((p) => p.category === c.id)) || CATEGORIES[0];
    selectTab(first.id);

    // Recalcula la posición si cambia el tamaño de la ventana o cargan las fuentes
    window.addEventListener('resize', moveIndicator);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(moveIndicator);

    // El indicador aparece directamente en su sitio, sin deslizarse desde la izquierda
    indicator.style.transition = 'none';
    moveIndicator();
    requestAnimationFrame(() => requestAnimationFrame(() => { indicator.style.transition = ''; }));
  }


  /* ---------------------------------------------------
     5. VISTA INDIVIDUAL (MODAL)
     --------------------------------------------------- */

  const dialog = $('#projectDialog');
  const mainEl = $('#modalMain');
  const sketchFig = $('#modalSketch');
  const sketchImg = $('#modalSketchImg');
  const thumbsEl = $('#modalThumbs');

  let current = null;       // proyecto abierto
  let lastTrigger = null;   // elemento que lo abrió (para devolverle el foco)

  function openProject(id, trigger) {
    current = findProject(id);
    if (!current) return;
    lastTrigger = trigger || null;

    // Textos (marcadores si el proyecto no tiene los suyos)
    $('#modalTitle').textContent = current.title;
    $('#modalYear').textContent = projectYear(current);
    $('#modalDescription').textContent = current.description || PLACEHOLDER.description;
    $('#modalContext').textContent = current.context || PLACEHOLDER.context;
    $('#modalSoftware').replaceChildren(
      ...(current.software || PLACEHOLDER.software).map((s) => el('li', {}, s))
    );

    buildThumbs();
    showPiece(0);
    dialog.showModal();
    dialog.scrollTop = 0;
  }

  // Muestra la pieza final y, si tiene, su boceto
  function showPiece(index) {
    const p = current.pieces[index];

    if (current.type === 'video') {
      mainEl.replaceChildren(el('video', {
        src: mediaUrl(p.file),
        controls: true,
        playsinline: true,
        preload: 'metadata',
        'aria-label': p.alt
      }, 'Tu navegador no puede reproducir este vídeo.'));
    } else {
      mainEl.replaceChildren(el('img', { src: mediaUrl(p.file), alt: p.alt, decoding: 'async' }));
    }

    // Regla del boceto: se muestra aquí, dentro de la vista individual, nunca en las rejillas
    if (p.sketch) {
      sketchImg.src = mediaUrl(p.sketch.file);
      sketchImg.alt = p.sketch.alt;
      sketchFig.hidden = false;
    } else {
      sketchFig.hidden = true;
      sketchImg.removeAttribute('src');
      sketchImg.alt = '';
    }

    // Marca la miniatura activa
    [...thumbsEl.children].forEach((btn, i) => {
      btn.setAttribute('aria-current', String(i === index));
    });
  }

  // Miniaturas para proyectos con varias piezas (el cómic)
  function buildThumbs() {
    const many = current.pieces.length > 1;
    thumbsEl.hidden = !many;
    thumbsEl.replaceChildren();
    if (!many) return;

    current.pieces.forEach((p, i) => {
      const btn = el('button', { type: 'button', class: 'modal__thumb', 'aria-label': `Ver página ${i + 1}` },
        el('img', { src: mediaUrl(p.file), alt: '', loading: 'lazy' }));
      btn.addEventListener('click', () => showPiece(i));
      thumbsEl.append(btn);
    });
  }

  function initModal() {
    $('#modalClose').addEventListener('click', () => dialog.close());

    // Clic fuera del contenido (en el fondo oscuro) cierra el modal
    dialog.addEventListener('click', (e) => { if (e.target === dialog) dialog.close(); });

    // Al cerrar (botón, Esc o fondo): parar vídeo, limpiar y devolver el foco
    dialog.addEventListener('close', () => {
      mainEl.replaceChildren();
      if (lastTrigger) lastTrigger.focus();
      current = null;
    });
  }


  /* ---------------------------------------------------
     6. MENÚ HAMBURGUESA
     --------------------------------------------------- */

  function initNav() {
    const toggle = $('#navToggle');
    const nav = $('#mainNav');

    const setOpen = (open) => {
      nav.classList.toggle('is-open', open);
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Cerrar el menú' : 'Abrir el menú');
    };

    toggle.addEventListener('click', () => setOpen(!nav.classList.contains('is-open')));

    // Cierra el menú al elegir una sección
    nav.addEventListener('click', (e) => { if (e.target.closest('a')) setOpen(false); });

    // Esc cierra el menú y devuelve el foco al botón
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && nav.classList.contains('is-open')) {
        setOpen(false);
        toggle.focus();
      }
    });

    // Si se pasa a escritorio con el menú abierto, lo reiniciamos
    window.matchMedia('(min-width: 768px)').addEventListener('change', () => setOpen(false));
  }


  /* ---------------------------------------------------
     7. BARRA DE PROGRESO Y ENLACE ACTIVO
     --------------------------------------------------- */

  function initScrollProgress() {
    const bar = $('#progressBar');
    let ticking = false;

    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = max > 0 ? Math.min(window.scrollY / max, 1) : 0;
      bar.style.transform = `scaleX(${ratio})`;
      ticking = false;
    };

    // requestAnimationFrame evita recalcular más de una vez por fotograma
    window.addEventListener('scroll', () => {
      if (!ticking) { ticking = true; requestAnimationFrame(update); }
    }, { passive: true });
    window.addEventListener('resize', update);
    update();
  }

  // Subraya en el menú la sección que se está viendo
  function initActiveLink() {
    const links = [...document.querySelectorAll('.nav__link')];
    const sections = [...document.querySelectorAll('[data-nav]')];
    if (!('IntersectionObserver' in window)) return;

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const name = entry.target.dataset.nav;
        links.forEach((a) => {
          const active = a.dataset.section === name;
          a.classList.toggle('is-active', active);
          if (active) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
        });
      });
    }, { rootMargin: '-40% 0px -55% 0px' });   // franja fina en el centro de la pantalla

    sections.forEach((s) => observer.observe(s));
  }


  /* ---------------------------------------------------
     8. FORMULARIO DE CONTACTO
     --------------------------------------------------- */

  // Sin servidor: al enviar se abre el programa de correo con el mensaje preparado.
  // Si más adelante usas un servicio de formularios, aquí es donde se cambiaría.
  const CONTACT_EMAIL = 'izaskunmerinoroma@gmail.com';

  function initContactForm() {
    const form = $('#contactForm');
    const status = $('#formStatus');
    const fields = [...form.querySelectorAll('input, textarea')];

    form.addEventListener('submit', (e) => {
      e.preventDefault();

      // Validación sencilla con la API del navegador
      let firstInvalid = null;
      fields.forEach((f) => {
        const invalid = !f.checkValidity();
        f.setAttribute('aria-invalid', String(invalid));
        if (invalid && !firstInvalid) firstInvalid = f;
      });
      if (firstInvalid) {
        status.textContent = 'Revisa los campos marcados: todos son obligatorios y el correo debe ser válido.';
        firstInvalid.focus();
        return;
      }

      const name = form.nombre.value.trim();
      const email = form.correo.value.trim();
      const message = form.mensaje.value.trim();

      const subject = `Mensaje desde tu portafolio – ${name}`;
      const body = `${message}\n\n—\n${name}\n${email}`;
      window.location.href =
        `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

      status.textContent = 'Se abrirá tu programa de correo con el mensaje preparado. Solo tienes que pulsar enviar.';
    });
  }


  /* ---------------------------------------------------
     9. ARRANQUE
     --------------------------------------------------- */

  document.addEventListener('DOMContentLoaded', () => {
    $('#year').textContent = new Date().getFullYear();
    renderFeatured();
    initTabs();
    initModal();
    initNav();
    initScrollProgress();
    initActiveLink();
    initContactForm();
  });
})();
