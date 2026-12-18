/* =====================================================
   PORTAFOLIO · IZASKUN MERINO · script.js (todas las páginas)
   Índice:
   1. Datos (categorías y proyectos)  ← aquí editas textos, años, etc.
   2. Utilidades
   3. Tarjetas
   4. Página de inicio: trabajos destacados
   5. Página de trabajos: pestañas
   6. Página de proyecto
   7. Menú hamburguesa
   8. Barra de progreso
   9. Formulario de contacto
   10. Arranque (qué se ejecuta en cada página)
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

  // Categorías (el orden es el de las pestañas)
  const CATEGORIES = [
    { id: 'ilustracion', label: 'Ilustración' },
    { id: 'diseno',      label: 'Diseño gráfico' },
    { id: 'motion',      label: 'Motion graphics' }
  ];

  // Programas: nombre que se muestra y logo (archivo de la carpeta principal).
  // En cada proyecto se escribe solo la clave, p. ej. software: ['procreate', 'photoshop']
  const SOFTWARE = {
    procreate:    { name: 'Procreate',      logo: 'logo-procreate.webp' },
    photoshop:    { name: 'Photoshop',      logo: 'logo-photoshop.webp' },
    premiere:     { name: 'Adobe Premiere', logo: 'logo-premiere.webp' },
    aftereffects: { name: 'After Effects',  logo: 'logo-aftereffects.webp' }
  };

  // Ayuda para definir una pieza: imagen final + boceto opcional (mismo proyecto)
  // + otras imágenes del proceso opcionales ("extras": [{ file, alt, caption }])
  const piece = (file, alt, sketchFile, sketchAlt, extras = []) => ({
    file,
    alt,
    process: [
      ...(sketchFile ? [{ file: sketchFile, alt: sketchAlt, caption: 'Boceto' }] : []),
      ...extras
    ]
  });

  /*
    Lista de proyectos.
    - category: 'ilustracion' | 'diseno' | 'motion'  (cámbiala para mover un proyecto de pestaña)
    - type: 'image' | 'video'
    - title / year: se ven en las tarjetas y en la página del proyecto
    - summary: descripción breve (solo en las tarjetas destacadas de la portada)
    - description / context / software: página del proyecto
    - pieces: una o varias piezas. Con varias (cómic, carteles) hay miniaturas y flechas.
    - poster: miniatura de los vídeos
    - Los archivos _sketch NUNCA son proyectos: solo se enlazan como boceto de su pieza.
  */
  const PROJECTS = [
    /* ---------- ILUSTRACIÓN ---------- */
    {
      id: 'instrucciones',
      category: 'ilustracion',
      type: 'image',
      title: 'Manual de instrucciones',
      year: '2026',
      summary: 'Trabajo realizado para la asignatura de diseño de infografías, donde tuvimos que realizar unas instrucciones “tipo Ikea”.',
      description: 'Esta imagen te muestra cómo realizar una de las patadas más usadas en Taekwondo, de forma sencilla y fácil de seguir.',
      context: 'Este fue un trabajo realizado para la clase de diseño de infografías. Investigué y en ningún lado encontré una guía fácil de entender y seguir, por ello busqué un vídeo donde se realizaba la patada, fui mirando Frame a Frame y dibujé los pasos más importantes. Las flechas rojas indican el movimiento a realizar.',
      software: ['procreate'],
      pieces: [
        piece('instrucciones_fin.webp',
          'Infografía ilustrada con el título «Patada tornado en taekwondo»: ocho pasos numerados muestran a un practicante con dobok gris y cinturón negro, con flechas rojas que marcan el giro del cuerpo y de la pierna.',
          'instrucciones_sketch.webp',
          'Boceto a lápiz de las poses del practicante de taekwondo que luego se convirtieron en los ocho pasos de la infografía.')
      ]
    },
    {
      id: 'comic',
      category: 'ilustracion',
      type: 'image',
      title: 'Cómic original',
      year: '2024',
      summary: 'Este proyecto fue el trabajo final de la asignatura de cómic. Consistíamos en realizar 5 páginas de una historia original.',
      description: 'Estas 5 imágenes corresponden a 5 páginas de un cómic con una historia original.',
      context: 'Este fue un trabajo de clase para la asignatura de cómic, ideé un guión de una historia que tenía en mente y lo llevé a cabo ilustrándolo.',
      software: ['procreate'],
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
      category: 'ilustracion',
      type: 'image',
      title: 'Portada The New Yorker',
      year: '2026',
      summary: 'Trabajo que consistía en ilustrar una portada para la revista, con el tema de “un conflicto de la actualidad”.',
      description: 'Como The New Yorker destaca por sus críticas, pensé en realizar la portada a modo de denuncia a la situación actual de las mujeres afganas. Quise hacer un contraste entre las mujeres hace 50 años y ahora. Primero dibujé a una mujer de los años 70, y alrededor una mujer en 2026. En un principio hice a la mujer central ensangrentada, dando a entender que ese tipo de mujer está “muerto”. Pero luego pensé que sería más acertado garabatear la figura central, mostrando una metáfora de que las están tachando, borrando.',
      context: 'Esto fue un trabajo para clase, nos pidieron hacer una portada para el periódico en cuestión, tratando un conflicto actual.',
      software: ['procreate', 'photoshop'],
      pieces: [
        // Imagen principal: la versión con la figura central garabateada.
        // Junto al boceto se muestra la otra versión (Thenewyorker_fin).
        piece('the-new-yorker-2_.webp',
          'Portada ilustrada de The New Yorker: una figura femenina central tachada con un garabato blanco, rodeada de una multitud de figuras cubiertas con burkas azules.',
          'Thenewyorker_sketch.webp',
          'Boceto lineal de la portada con la mujer en el centro rodeada de la multitud de figuras cubiertas.',
          [{ file: 'Thenewyorker_fin.webp',
             alt: 'Otra versión de la portada de The New Yorker: una mujer de pelo largo y chaqueta estampada destaca entre una multitud de figuras cubiertas con burkas azules.',
             caption: 'Otra versión' }])
      ]
    },
    {
      id: 'carta',
      category: 'ilustracion',
      type: 'image',
      title: 'Carta del pecado capital de la ira',
      year: '2025',
      description: 'Realicé una ilustración a modo de grabado antiguo, representando el pecado de la ira. Esta carta pertenece a un conjunto, a una colección de cartas de los 7 pecados capitales. Hice un ángel para explotar el concepto de “ángel caído”. Decidí dibujar una expresión de rabia, pero haciendo que el pelo parezca un fuego para resaltar aún más esta idea de ira y odio.',
      context: 'Fue un trabajo realizado en clase, tuvimos que representar los pecados capitales a nuestra forma, yo me fui por un formato de carta, imitando a los partos, pero acercándome al mundo del grabado antiguo.',
      software: ['procreate'],
      pieces: [
        piece('carta.webp',
          'Ilustración en blanco y negro con forma de carta de tarot y la palabra «Ira»: una figura alada rodeada de llamas dentro de un marco decorativo.',
          'carta_sketch.webp',
          'Boceto a lápiz de una figura que flota con el pelo al viento, base de la ilustración de la carta.')
      ]
    },

    /* ---------- DISEÑO GRÁFICO ---------- */
    {
      // Los dos carteles son UN solo proyecto: en la tarjeta se ve cartel1 y cartel2 aparece dentro
      id: 'carteles',
      category: 'diseno',
      type: 'image',
      title: 'Carteles contra la violencia de género',
      year: '2024',
      description: 'Realicé este trabajo para dar voz a la violencia de género en España, mostrando que a pesar de todos los avances sigue estando muy presente en nuestro día a día. Cogí de inspiración el movimiento punk y grunge, ya que el feminismo se ha nutrido mucho de estos movimientos.',
      context: 'Fue un trabajo realizado en clase, por grupos. Cada integrante realizó una ilustración sobre el tema elegido.',
      software: ['procreate'],
      pieces: [
        piece('cartel1.webp',
          'Cartel de fondo rosa con el texto «¿Te parece normal?»: dibujo en blanco y negro de una persona de espaldas agarrada por unas manos y el lema «La violencia de género deja marca».',
          'cartel_sketch.webp',
          'Boceto a lápiz del cartel con la composición de las figuras y la colocación de los textos.'),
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
      title: 'Cartel festival de música',
      year: '2023',
      description: 'Realicé un cartel promocional para la identidad de un festival de música inventado. Una vez ya tuve toda la identidad visual planeada, realicé las piezas físicas, en este caso el cartel. Me centré principalmente en el color y en el estilo ilustrativo para seguir toda la identidad y mantener la coherencia en toda la pieza.',
      context: 'Primer trabajo realizado en la Universidad de una identidad visual, fue un trabajo con total libertad creativa.',
      software: ['procreate', 'photoshop'],
      pieces: [
        piece('festival.webp',
          'Cartel del festival de música Fusion Fest sobre fondo morado con un marco verde lima: siluetas negras de músicos tocando saxofón y otros instrumentos.')
      ]
    },

    /* ---------- MOTION GRAPHICS ---------- */
    {
      id: 'campana',
      category: 'motion',
      type: 'video',
      title: 'Campaña contra la inercia',
      year: '2025',
      description: 'Tuve que realizar una campaña inventada para el Gobierno de España, usando locución creada con IA, y vídeos de stock.',
      context: 'Fue el primer trabajo para la asignatura de edición de vídeo, tuvimos que usar obligatoriamente cierta cantidad de efectos y transiciones.',
      software: ['premiere'],
      poster: 'miniatura_campana.webp',
      pieces: [ piece('campana.webm', 'Fotograma del vídeo «Campaña contra la inercia»: primer plano de unos ojos cerrados con una máscara de cadenas plateadas y el título de la campaña en la parte inferior.') ]
    },
    {
      id: 'creditos',
      category: 'motion',
      type: 'video',
      title: 'Créditos Black Clover',
      year: '2025',
      description: 'Para este trabajo tuve que realizar unos créditos de una serie, opté por Black Clover ya que al ser animado, me permitía explotar la profundidad de campo sin que quedase raro.',
      context: 'Último trabajo de la asignatura, usando el espacio 3D con cámara.',
      software: ['aftereffects'],
      poster: 'miniatura_creditos.webp',
      pieces: [ piece('creditos.webm', 'Fotograma de los créditos de Black Clover: el nombre de un estudio de animación en letras grandes junto a un personaje animado de pelo oscuro y una nube roja.') ]
    },
    {
      id: 'lyric-video',
      category: 'motion',
      type: 'video',
      title: 'Lyric video',
      year: '2025',
      description: 'Realicé un trabajo de kinetic typography para una sucesión de letras. Elegí una canción, animé unas capas de forma y metí la letra de la canción con bastantes animaciones para que quedase creativo, original y concorde a la música.',
      context: 'Tuvimos que realizar un vídeo de la letra de una canción, a nuestro gusto, pero que no se viese estático ni poco profesional.',
      software: ['aftereffects'],
      poster: 'miniatura_lyric-video.webp',
      pieces: [ piece('lyrick-video.webm', 'Fotograma del lyric video: una chica de pelo rojo y jersey con un león, bajo las palabras «Staying still», sobre un fondo degradado de rosa a naranja.') ]
    }
  ];

  // Los 3 proyectos destacados de la portada (por su id, en este orden)
  const FEATURED_IDS = ['instrucciones', 'comic', 'thenewyorker'];

  // Textos MARCADOR: se usan si a un proyecto le falta algún texto
  const PLACEHOLDER = {
    year: 'Año',
    summary: 'Descripción breve del proyecto.',
    description: 'Aquí irá la descripción del proyecto.',
    context: 'Aquí irá el contexto del proyecto.'
  };


  /* ---------------------------------------------------
     2. UTILIDADES
     --------------------------------------------------- */

  const $ = (selector, root = document) => root.querySelector(selector);

  // URL de un archivo multimedia. encodeURI convierte espacios y tildes de forma segura.
  const mediaUrl = (file) => encodeURI(MEDIA_PATH + file);

  // Dirección de la página de un proyecto
  const projectUrl = (id) => `proyecto.html?id=${encodeURIComponent(id)}`;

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
     3. TARJETAS
     --------------------------------------------------- */

  // Tarjeta de la rejilla de Trabajos: un enlace a la página del proyecto
  function createCard(project) {
    const cover = project.pieces[0];
    const isVideo = project.type === 'video';

    // Imagen de portada. En los vídeos se usa su miniatura (así no hay que cargar el vídeo)
    const media = el('img', {
      src: mediaUrl(isVideo ? project.poster : cover.file),
      alt: cover.alt,
      loading: 'lazy',
      decoding: 'async'
    });

    return el('a', {
      href: projectUrl(project.id),
      class: 'card' + (isVideo ? ' card--video' : ''),
      'aria-label': `${project.title}, ${projectYear(project)}. Explorar proyecto`
    },
      el('span', { class: 'card__media' }, media, el('span', { class: 'card__cta', 'aria-hidden': 'true' }, 'Explorar')),
      el('span', { class: 'card__info' },
        el('span', { class: 'card__title' }, project.title),
        el('span', { class: 'card__year' }, projectYear(project)))
    );
  }

  // Tarjeta grande de "Trabajos destacados" (se apila al hacer scroll)
  function createStackCard(project, index, total) {
    const cover = project.pieces[0];
    const num = String(index + 1).padStart(2, '0');
    const tot = String(total).padStart(2, '0');

    const card = el('article', { class: 'stack__card', style: `--i: ${index}` },
      el('div', { class: 'stack__text' },
        el('p', { class: 'stack__count' }, `${num} / ${tot}`),
        el('h3', { class: 'stack__title' }, project.title),
        el('p', { class: 'stack__year' }, projectYear(project)),
        el('p', { class: 'stack__desc' }, project.summary || PLACEHOLDER.summary),
        el('a', { class: 'btn', href: projectUrl(project.id) }, 'Ver proyecto',
          el('span', { class: 'visually-hidden' }, `: ${project.title}`))
      ),
      el('a', { class: 'stack__media', href: projectUrl(project.id), tabindex: '-1', 'aria-hidden': 'true' },
        el('img', { src: mediaUrl(cover.file), alt: cover.alt, loading: 'lazy', decoding: 'async' }))
    );
    return card;
  }


  /* ---------------------------------------------------
     4. PÁGINA DE INICIO: TRABAJOS DESTACADOS
     --------------------------------------------------- */

  function initHome() {
    const stack = $('#featuredStack');
    const items = FEATURED_IDS.map(findProject).filter(Boolean);
    stack.replaceChildren(...items.map((p, i) => createStackCard(p, i, items.length)));
  }


  /* ---------------------------------------------------
     5. PÁGINA DE TRABAJOS: PESTAÑAS
     --------------------------------------------------- */

  function initTrabajos() {
    const tabsEl = $('#tabs');
    const indicator = $('#tabsIndicator');
    const panel = $('#tabPanel');
    let tabButtons = [];

    // Crea una pestaña por categoría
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

      // Recuerda la pestaña en la dirección (trabajos.html?categoria=diseno),
      // así al volver desde un proyecto se mantiene la misma pestaña
      history.replaceState(null, '', `?categoria=${categoryId}`);

      // Pinta los proyectos de la categoría (o un aviso si aún no hay ninguno)
      const items = PROJECTS.filter((p) => p.category === categoryId);
      const label = CATEGORIES.find((c) => c.id === categoryId).label;
      const cards = items.length
        ? items.map(createCard)
        : [el('p', { class: 'empty' }, `Próximamente: aquí aparecerán mis trabajos de ${label.toLowerCase()}.`)];

      // Volver a crear la rejilla reinicia la animación de entrada
      panel.replaceChildren(el('div', { class: 'grid', id: 'workGrid' }, ...cards));
    }

    // Pestaña inicial: la de la dirección (?categoria=...) o la primera con proyectos
    const wanted = new URLSearchParams(location.search).get('categoria');
    const valid = CATEGORIES.some((c) => c.id === wanted);
    const first = CATEGORIES.find((c) => PROJECTS.some((p) => p.category === c.id)) || CATEGORIES[0];
    selectTab(valid ? wanted : first.id);

    // Recalcula la posición si cambia el tamaño de la ventana o cargan las fuentes
    window.addEventListener('resize', moveIndicator);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(moveIndicator);

    // El indicador aparece directamente en su sitio, sin deslizarse desde la izquierda
    indicator.style.transition = 'none';
    moveIndicator();
    requestAnimationFrame(() => requestAnimationFrame(() => { indicator.style.transition = ''; }));
  }


  /* ---------------------------------------------------
     6. PÁGINA DE PROYECTO (proyecto.html?id=...)
     --------------------------------------------------- */

  // Visor de imagen ampliada: fondo desenfocado, se cierra pulsando fuera de la imagen.
  // Si hay varias imágenes (cómic, carteles), muestra flechas para avanzar y retroceder.
  function initLightbox() {
    const box = $('#lightbox');
    const img = $('#lightboxImg');
    const prev = $('#lightboxPrev');
    const next = $('#lightboxNext');
    const count = $('#lightboxCount');
    let items = [];
    let index = 0;
    let onChange = null;

    function render() {
      const item = items[index];
      img.src = item.src;
      img.alt = item.alt;
      const several = items.length > 1;
      prev.hidden = next.hidden = count.hidden = !several;
      count.textContent = `${index + 1} / ${items.length}`;
    }

    function go(step) {
      index = (index + step + items.length) % items.length;
      render();
      if (onChange) onChange(index);   // mantiene sincronizada la página del proyecto
    }

    prev.addEventListener('click', () => go(-1));
    next.addEventListener('click', () => go(1));
    $('#lightboxClose').addEventListener('click', () => box.close());

    // Pulsar fuera de la imagen y de los botones cierra el visor
    box.addEventListener('click', (e) => {
      if (e.target.closest('.lightbox__img, .lightbox__btn')) return;
      box.close();
    });

    // Flechas del teclado (Esc cierra por defecto)
    box.addEventListener('keydown', (e) => {
      if (items.length < 2) return;
      if (e.key === 'ArrowLeft')  { e.preventDefault(); go(-1); }
      if (e.key === 'ArrowRight') { e.preventDefault(); go(1); }
    });

    box.addEventListener('close', () => img.removeAttribute('src'));

    // list: [{ src, alt }], start: posición inicial, cb: se llama al cambiar de imagen
    return function open(list, start = 0, cb = null) {
      items = list;
      index = start;
      onChange = cb;
      render();
      box.showModal();
    };
  }

  function initProyecto() {
    const id = new URLSearchParams(location.search).get('id');
    const project = findProject(id);

    // Si el proyecto no existe, mostramos un aviso
    if (!project) {
      $('#projectMissing').hidden = false;
      document.title = 'Proyecto no encontrado · Izaskun Merino';
      return;
    }

    const view = $('#projectView');
    const mainEl = $('#projectMain');
    const processEl = $('#projectProcess');
    const thumbsEl = $('#projectThumbs');
    const openLightbox = initLightbox();

    // Título de la pestaña del navegador y enlace "Volver" a la categoría correcta
    document.title = `${project.title} · Izaskun Merino`;
    $('#backLink').href = `trabajos.html?categoria=${project.category}`;

    // Textos (marcadores si el proyecto no tiene los suyos)
    $('#projectTitle').textContent = project.title;
    $('#projectYear').textContent = projectYear(project);
    $('#projectDescription').textContent = project.description || PLACEHOLDER.description;
    $('#projectContext').textContent = project.context || PLACEHOLDER.context;

    // Software: el logo y, debajo, su nombre
    $('#projectSoftware').replaceChildren(
      ...(project.software || []).map((key) => {
        const sw = SOFTWARE[key];
        if (!sw) return null;
        return el('li', {},
          el('img', { src: mediaUrl(sw.logo), alt: '', width: '56', height: '56' }),
          el('span', {}, sw.name));
      }).filter(Boolean)
    );

    // Los vídeos ocupan todo el ancho
    $('#projectLayout').classList.toggle('is-video', project.type === 'video');

    // Imagen que se amplía al pulsarla: botón + imagen
    function zoomable(src, alt, openFn) {
      const btn = el('button', { type: 'button', class: 'zoomable' },
        el('img', { src, alt, decoding: 'async' }),
        el('span', { class: 'visually-hidden' }, ' (pulsa para ampliar)'));
      btn.addEventListener('click', openFn);
      return btn;
    }

    // Muestra la pieza final y su boceto / otras versiones
    function showPiece(index) {
      const p = project.pieces[index];

      if (project.type === 'video') {
        mainEl.replaceChildren(el('video', {
          src: mediaUrl(p.file),
          poster: project.poster ? mediaUrl(project.poster) : false,   // miniatura antes de reproducir
          controls: true,
          playsinline: true,
          preload: 'metadata',
          'aria-label': p.alt
        }, 'Tu navegador no puede reproducir este vídeo.'));
      } else {
        // Al pulsar la imagen se abre ampliada; con varias piezas, con flechas
        const gallery = project.pieces.map((pc) => ({ src: mediaUrl(pc.file), alt: pc.alt }));
        mainEl.replaceChildren(zoomable(mediaUrl(p.file), p.alt, () => openLightbox(gallery, index, showPiece)));
      }

      // Regla del boceto: se muestra aquí, junto a la pieza final, nunca en las rejillas
      const extras = p.process || [];
      processEl.hidden = extras.length === 0;
      processEl.replaceChildren(...extras.map((item) =>
        el('figure', {},
          zoomable(mediaUrl(item.file), item.alt, () => openLightbox([{ src: mediaUrl(item.file), alt: item.alt }])),
          el('figcaption', {}, item.caption))
      ));

      // Marca la miniatura activa
      [...thumbsEl.children].forEach((btn, i) => btn.setAttribute('aria-current', String(i === index)));
    }

    // Miniaturas para proyectos con varias piezas (cómic, carteles)
    if (project.pieces.length > 1) {
      thumbsEl.hidden = false;
      project.pieces.forEach((p, i) => {
        const btn = el('button', { type: 'button', class: 'project__thumb', 'aria-label': `Ver imagen ${i + 1} de ${project.pieces.length}` },
          el('img', { src: mediaUrl(p.file), alt: '', loading: 'lazy' }));
        btn.addEventListener('click', () => showPiece(i));
        thumbsEl.append(btn);
      });
    }

    showPiece(0);

    // Proyecto anterior / siguiente de la misma categoría
    const siblings = PROJECTS.filter((p) => p.category === project.category);
    if (siblings.length > 1) {
      const i = siblings.indexOf(project);
      const prev = siblings[(i - 1 + siblings.length) % siblings.length];
      const next = siblings[(i + 1) % siblings.length];
      const prevLink = $('#pagerPrev');
      const nextLink = $('#pagerNext');
      prevLink.href = projectUrl(prev.id);
      nextLink.href = projectUrl(next.id);
      $('.pager__text', prevLink).textContent = `Anterior: ${prev.title}`;
      $('.pager__text', nextLink).textContent = `Siguiente: ${next.title}`;
      $('#projectPager').hidden = false;
    }

    view.hidden = false;
  }


  /* ---------------------------------------------------
     7. MENÚ HAMBURGUESA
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
     8. BARRA DE PROGRESO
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
    // Algunas páginas cambian de altura al cargar el contenido
    window.addEventListener('load', update);
    update();
  }


  /* ---------------------------------------------------
     9. FORMULARIO DE CONTACTO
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
     10. ARRANQUE
     --------------------------------------------------- */

  document.addEventListener('DOMContentLoaded', () => {
    // Común a todas las páginas
    $('#year').textContent = new Date().getFullYear();
    initNav();
    initScrollProgress();

    // Específico de cada página (se sabe por <body data-page="...">)
    const page = document.body.dataset.page;
    if (page === 'home')     initHome();
    if (page === 'trabajos') initTrabajos();
    if (page === 'proyecto') initProyecto();
    if (page === 'contacto') initContactForm();
  });
})();
