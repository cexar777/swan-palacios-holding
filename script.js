/* =========================================================
   SWAN PALACIOS GROUP HOLDING — script.js
   ========================================================= */

document.addEventListener('DOMContentLoaded', () => {

  /* ---------- footer year ---------- */
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------- header scroll state ---------- */
  const header = document.getElementById('siteHeader');
  const onScrollHeader = () => {
    header.classList.toggle('is-scrolled', window.scrollY > 40);
  };
  onScrollHeader();
  window.addEventListener('scroll', onScrollHeader, { passive: true });

  /* ---------- mobile nav toggle ---------- */
  const navToggle = document.getElementById('navToggle');
  const mainNav = document.getElementById('mainNav');
  navToggle.addEventListener('click', () => {
    const isOpen = mainNav.classList.toggle('is-open');
    navToggle.setAttribute('aria-expanded', String(isOpen));
  });
  mainNav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      mainNav.classList.remove('is-open');
      navToggle.setAttribute('aria-expanded', 'false');
    });
  });

  /* ---------- active nav link tracking ---------- */
  const navLinks = Array.from(document.querySelectorAll('[data-nav]'));
  const sections = navLinks
    .map(link => document.querySelector(link.getAttribute('href')))
    .filter(Boolean);

  const setActiveLink = () => {
    const scrollPos = window.scrollY + window.innerHeight * 0.35;
    let currentId = sections[0] ? sections[0].id : null;
    sections.forEach(sec => {
      if (sec.offsetTop <= scrollPos) currentId = sec.id;
    });
    navLinks.forEach(link => {
      link.classList.toggle('is-active', link.getAttribute('href') === `#${currentId}`);
    });
  };
  setActiveLink();
  window.addEventListener('scroll', setActiveLink, { passive: true });

  /* ---------- swan progress rail ---------- */
  const railFill = document.getElementById('railFill');
  const updateRail = () => {
    const doc = document.documentElement;
    const scrollable = doc.scrollHeight - doc.clientHeight;
    const pct = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;
    if (railFill) railFill.style.height = `${Math.min(100, Math.max(0, pct))}%`;
  };
  updateRail();
  window.addEventListener('scroll', updateRail, { passive: true });

  /* ---------- scroll reveal ---------- */
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -60px 0px' });
    revealEls.forEach(el => io.observe(el));
  } else {
    revealEls.forEach(el => el.classList.add('is-visible'));
  }

  /* ---------- division tabs ---------- */
  const tabs = document.querySelectorAll('.division-tab');
  const groups = document.querySelectorAll('.division-group');
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => { t.classList.remove('is-active'); t.setAttribute('aria-selected', 'false'); });
      tab.classList.add('is-active');
      tab.setAttribute('aria-selected', 'true');
      const targetId = tab.dataset.target;
      groups.forEach(g => g.classList.toggle('is-active', g.id === targetId));
      // reveal newly shown cards
      document.querySelectorAll(`#${targetId} .reveal`).forEach(el => el.classList.add('is-visible'));
    });
  });

  /* ---------- brand "sub-página" detail overlay ---------- */
  const brandData = {
    'swan-moda': {
      eyebrow: 'Estilo y Tendencias',
      title: 'Swan Moda',
      text: 'Diseño y comercialización de prendas con estilo propio. Colecciones pensadas para acompañar el día a día de nuestros clientes con identidad, calidad de confección y una estética que representa el espíritu del holding.',
      mono: 'SM'
    },
    'swan-joyeria': {
      eyebrow: 'Estilo y Tendencias',
      title: 'Swan Joyería',
      text: 'Piezas de elegancia y distinción para momentos especiales. Cada diseño busca acompañar los instantes que merecen ser recordados, con materiales cuidadosamente seleccionados y acabados de detalle.',
      mono: 'SJ'
    },
    'bazar-keyla': {
      eyebrow: 'Estilo y Tendencias',
      title: 'Bazar Novedades Keyla',
      text: 'Bazar, papelería y puntos de pago. Variedad y artículos de uso cotidiano con la calidad que nos caracteriza, pensados para estar cerca de las necesidades diarias de la comunidad.',
      img: 'images/bazar-keyla.jpg'
    },
    'fatima': {
      eyebrow: 'Estilo y Tendencias',
      title: 'Fátima — Enciende con propósito',
      text: 'Línea artesanal de bienestar que incluye velas aromáticas y aceites esenciales de alta pureza, hechos a mano con dedicación. Cada pieza está creada para transformar espacios y momentos en experiencias de calma.',
      img: 'images/fatima.jpg'
    },
    'leokey': {
      eyebrow: 'Estilo y Tendencias',
      title: 'Leokey',
      text: 'Fajas terapéuticas, indumentaria y accesorios diseñados para el bienestar y la comodidad, combinando funcionalidad con un acabado cuidado en cada prenda.',
      img: 'images/leokey.jpg'
    },
    'swan-marketing': {
      eyebrow: 'Soluciones Corporativas y Logística',
      title: 'Swan Marketing y Ventas',
      text: 'Estrategias creativas para potenciar la visibilidad y el crecimiento de marcas, combinando análisis de mercado con ejecución comercial orientada a resultados.',
      mono: 'SMV'
    },
    'swan-imprenta': {
      eyebrow: 'Soluciones Corporativas y Logística',
      title: 'Swan Imprenta y Publicidad',
      text: 'Soluciones gráficas y de comunicación visual para destacar en cualquier mercado: desde identidad de marca hasta material publicitario impreso de alta calidad.',
      mono: 'SIP'
    },
    'swan-transporte': {
      eyebrow: 'Soluciones Corporativas y Logística',
      title: 'Swan Transporte',
      text: 'Logística eficiente para asegurar que tus productos lleguen a tiempo y en óptimas condiciones, con rutas y procesos pensados para la confiabilidad del holding.',
      mono: 'ST'
    },
    'zappservcont': {
      eyebrow: 'Asesoría y Capacitación',
      title: 'Zappservcont',
      text: 'Capacitación, asesoría contable, legal y tributaria. Zambrano · Palacios · Ponce & Asociados acompañan a empresas y emprendedores con soporte integral para su éxito y cumplimiento normativo.',
      img: 'images/zappservcont.jpg'
    }
  };

  const overlay = document.getElementById('detailOverlay');
  const overlayMedia = document.getElementById('detailMedia');
  const overlayEyebrow = document.getElementById('detailEyebrow');
  const overlayTitle = document.getElementById('detailTitle');
  const overlayText = document.getElementById('detailText');
  const overlayClose = document.getElementById('detailClose');
  let lastFocused = null;

  const openOverlay = (key) => {
    const data = brandData[key];
    if (!data) return;
    overlayEyebrow.textContent = data.eyebrow;
    overlayTitle.textContent = data.title;
    overlayText.textContent = data.text;
    overlayMedia.innerHTML = data.img
      ? `<img src="${data.img}" alt="${data.title}">`
      : `<span class="mono-badge">${data.mono}</span>`;
    overlay.classList.add('is-open');
    overlay.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    lastFocused = document.activeElement;
    overlayClose.focus();
  };

  const closeOverlay = () => {
    overlay.classList.remove('is-open');
    overlay.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (lastFocused) lastFocused.focus();
  };

  document.querySelectorAll('.brand-card').forEach(card => {
    card.addEventListener('click', () => openOverlay(card.dataset.brand));
  });

  overlayClose.addEventListener('click', closeOverlay);
  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) closeOverlay();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && overlay.classList.contains('is-open')) closeOverlay();
  });

});
