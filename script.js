document.addEventListener('DOMContentLoaded', function () {

  // --- TEMA (aplicado o quanto antes, com preferência salva) ---
  const themeToggle = document.querySelector('#checkbox');
  const savedTheme = localStorage.getItem('theme');
  const prefersLight = window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches;

  if (savedTheme === 'light' || (!savedTheme && prefersLight)) {
    document.body.classList.add('light-mode');
    themeToggle.checked = true;
  }

  themeToggle.addEventListener('change', function () {
    document.body.classList.toggle('light-mode');
    localStorage.setItem('theme', document.body.classList.contains('light-mode') ? 'light' : 'dark');
  });

  // --- TELA DE INTRODUÇÃO ---
  const intro = document.getElementById('intro');
  const main = document.getElementById('main-content');
  const textToType = 'Hasten Coubath';
  const typingElement = document.getElementById('typing-text');

  function showMain() {
    intro.style.display = 'none';
    main.classList.remove('hidden');
    document.body.style.overflow = 'auto';
  }

  function typeWriter() {
    let i = 0;
    (function step() {
      if (i < textToType.length) {
        typingElement.innerHTML += textToType.charAt(i);
        i++;
        setTimeout(step, 80);
      }
    })();
  }

  if (sessionStorage.getItem('introShown')) {
    intro.style.display = 'none';
    main.classList.remove('hidden');
  } else {
    typeWriter();
    document.getElementById('start-btn').addEventListener('click', () => {
      sessionStorage.setItem('introShown', '1');
      intro.classList.add('fade-out');
      setTimeout(showMain, 1000);
    });
  }

  // --- ROLAGEM SUAVE E FECHAMENTO DO MENU MOBILE ---
  const navLinks = document.querySelectorAll('.nav-links a[href^="#"]');
  const hamburger = document.querySelector('.hamburger-menu');
  const navMenu = document.querySelector('.nav-links');

  navLinks.forEach(link => {
    link.addEventListener('click', function (event) {
      event.preventDefault();
      const targetSection = document.querySelector(this.getAttribute('href'));
      if (targetSection) {
        targetSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
      hamburger.classList.remove('active');
      navMenu.classList.remove('active');
    });
  });

  // --- MENU HAMBÚRGUER RESPONSIVO ---
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
  });

  // --- DESTAQUE DO LINK ATIVO NA NAVEGAÇÃO (SCROLLSPY) ---
  const sections = document.querySelectorAll('.content-section[id]');

  const spyObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navLinks.forEach(link => {
          link.classList.toggle('active-link', link.getAttribute('href') === `#${id}`);
        });
      }
    });
  }, { rootMargin: '-45% 0px -50% 0px', threshold: 0 });

  sections.forEach(section => spyObserver.observe(section));

  // --- ANIMAÇÃO DE ENTRADA AO ROLAR (REVEAL) ---
  const revealElements = document.querySelectorAll('.reveal');

  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  revealElements.forEach(el => revealObserver.observe(el));

  // --- MODAL DE VISUALIZAÇÃO DOS MAPAS DE REDE ---
  const mapModal = document.getElementById('map-modal');
  const mapFrame = document.getElementById('map-modal-frame');
  const mapTitle = document.getElementById('map-modal-title');
  const mapOpenLink = document.getElementById('map-modal-open');
  const mapTriggers = document.querySelectorAll('.map-trigger');

  function openMapModal(src, label) {
    mapFrame.src = src;
    mapTitle.textContent = label;
    mapOpenLink.href = src;
    mapModal.classList.add('open');
    mapModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeMapModal() {
    mapModal.classList.remove('open');
    mapModal.setAttribute('aria-hidden', 'true');
    mapFrame.src = '';
    document.body.style.overflow = 'auto';
  }

  mapTriggers.forEach(btn => {
    btn.addEventListener('click', () => {
      openMapModal(btn.dataset.src, btn.dataset.label);
    });
  });

  mapModal.querySelectorAll('[data-close-map]').forEach(el => {
    el.addEventListener('click', closeMapModal);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && mapModal.classList.contains('open')) {
      closeMapModal();
    }
  });

  // --- ANO ATUAL NO RODAPÉ ---
  const yearEl = document.getElementById('year');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

});
