// Thème clair / sombre
const root = document.documentElement;
const themeToggle = document.getElementById('themeToggle');
const themeColorMeta = document.querySelector('meta[name="theme-color"]');

const applyTheme = (theme, save = false) => {
  root.setAttribute('data-theme', theme);
  const dark = theme === 'dark';
  themeToggle.setAttribute('aria-pressed', dark);
  themeToggle.setAttribute('aria-label', dark ? 'Passer en thème clair' : 'Passer en thème sombre');
  if (themeColorMeta) themeColorMeta.setAttribute('content', dark ? '#121915' : '#fbf9f4');
  if (save) {
    try { localStorage.setItem('theme', theme); } catch (e) { /* stockage indisponible */ }
  }
};

applyTheme(root.getAttribute('data-theme') || 'light');
themeToggle.addEventListener('click', () => {
  applyTheme(root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark', true);
});

// Suit le réglage du système tant que le visiteur n'a pas choisi lui-même
const systemDark = window.matchMedia('(prefers-color-scheme: dark)');
systemDark.addEventListener?.('change', e => {
  let saved = null;
  try { saved = localStorage.getItem('theme'); } catch (err) {}
  if (!saved) applyTheme(e.matches ? 'dark' : 'light');
});

// Menu mobile
const burger = document.getElementById('burger');
const nav = document.getElementById('nav');
burger.addEventListener('click', () => {
  const open = nav.classList.toggle('is-open');
  burger.setAttribute('aria-expanded', open);
});
nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  nav.classList.remove('is-open');
  burger.setAttribute('aria-expanded', 'false');
}));

// Bordure du header au scroll
const header = document.getElementById('header');
const onScroll = () => header.classList.toggle('is-scrolled', window.scrollY > 10);
onScroll();
window.addEventListener('scroll', onScroll, { passive: true });

// Lien actif selon la section visible
const links = [...nav.querySelectorAll('a:not(.btn)')];
const sections = links.map(l => document.querySelector(l.getAttribute('href'))).filter(Boolean);
const io = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      links.forEach(l => l.classList.toggle('is-active', l.getAttribute('href') === '#' + e.target.id));
    }
  });
}, { rootMargin: '-45% 0px -50% 0px' });
sections.forEach(s => io.observe(s));

// Carrousels photos des niveaux
const carouselPhotos = {
  rdc: [
    'fichiers/RDC/motion_photo_2430955821971338109.jpg',
    'fichiers/RDC/motion_photo_4376513630613324498.jpg',
    'fichiers/RDC/motion_photo_4689536208750561198.jpg',
    'fichiers/RDC/motion_photo_4819060812520592425.jpg',
    'fichiers/RDC/motion_photo_6024652570552552325.jpg',
    'fichiers/RDC/motion_photo_7341128366876518186.jpg',
    'fichiers/RDC/motion_photo_8580264376582609980.jpg',
    'fichiers/RDC/IMG-20261206-WA0015.jpg',
    'fichiers/RDC/IMG-20261206-WA0016.jpg',
    'fichiers/RDC/IMG-20261206-WA0017.jpg',
    'fichiers/RDC/IMG-20261206-WA0022.jpg',
  ],
  'niveau-1': [
    
    'fichiers/1er%20etage/IMG-20261207-WA0238.jpg',
    'fichiers/1er%20etage/IMG-20261207-WA0241.jpg',
    'fichiers/1er%20etage/IMG-20261207-WA0181.jpg',
    'fichiers/1er%20etage/IMG-20261208-WA0002.jpg',
    'fichiers/1er%20etage/IMG-20261208-WA0003.jpg',
    'fichiers/1er%20etage/IMG-20261208-WA0004.jpg',
    'fichiers/1er%20etage/IMG-20261208-WA0005.jpg',
    'fichiers/1er%20etage/IMG-20261208-WA0007.jpg',
    'fichiers/1er%20etage/IMG-20261208-WA0015.jpg',
    'fichiers/1er%20etage/IMG-20261208-WA0016.jpg',
    'fichiers/1er%20etage/IMG-20261208-WA0021.jpg'
  ],
  'niveau-2': [
    'fichiers/2e%20etage/IMG-20261206-WA0036.jpg',
    'fichiers/2e%20etage/IMG-20261206-WA0037.jpg',
    'fichiers/2e%20etage/IMG-20261206-WA0038.jpg',
    'fichiers/2e%20etage/IMG-20261206-WA0039.jpg',
    'fichiers/2e%20etage/IMG-20261206-WA0040.jpg',
    'fichiers/2e%20etage/IMG-20261206-WA0042.jpg',
    'fichiers/2e%20etage/IMG-20261206-WA0043.jpg',
    'fichiers/2e%20etage/IMG-20261206-WA0044.jpg',
    'fichiers/2e%20etage/motion_photo_2977200094750819791.jpg',
    'fichiers/2e%20etage/motion_photo_5542082529664870522.jpg',
    'fichiers/2e%20etage/motion_photo_660163871373150509.jpg',
    'fichiers/2e%20etage/motion_photo_9107723018678997006.jpg'
  ],
  'niveau-3': [
    'fichiers/3e%20etage/IMG-20261207-WA0280.jpg',
    'fichiers/3e%20etage/IMG-20261207-WA0283.jpg',
    'fichiers/3e%20etage/IMG-20261207-WA0292.jpg',
    'fichiers/3e%20etage/IMG-20261207-WA0293.jpg',
    'fichiers/3e%20etage/IMG-20261207-WA0305.jpg',
    'fichiers/3e%20etage/IMG-20261207-WA0307.jpg',
    'fichiers/3e%20etage/IMG-20261207-WA0311.jpg',
    'fichiers/3e%20etage/IMG-20261208-WA0023.jpg',
    'fichiers/3e%20etage/IMG-20261208-WA0025.jpg',
    'fichiers/3e%20etage/IMG-20261208-WA0027.jpg',
    'fichiers/3e%20etage/IMG-20261208-WA0030.jpg',
    'fichiers/3e%20etage/IMG-20261208-WA0031.jpg'
  ]
};

document.querySelectorAll('.carousel').forEach(carousel => {
  const photos = carouselPhotos[carousel.dataset.carousel];
  if (!photos?.length) return;

  const track = carousel.querySelector('.carousel__track');
  const count = carousel.querySelector('.carousel__count');
  let current = 0;

  photos.forEach((src, index) => {
    const image = document.createElement('img');
    image.src = src;
    image.alt = `Photo ${index + 1} sur ${photos.length}`;
    image.loading = index === 0 ? 'eager' : 'lazy';
    track.append(image);
  });

  const showPhoto = index => {
    current = (index + photos.length) % photos.length;
    track.style.transform = `translateX(-${current * 100}%)`;
    count.textContent = `${current + 1} / ${photos.length}`;
  };

  carousel.querySelector('.carousel__button--previous').addEventListener('click', () => showPhoto(current - 1));
  carousel.querySelector('.carousel__button--next').addEventListener('click', () => showPhoto(current + 1));
  showPhoto(current);
});

// Vidéos des niveaux
document.querySelectorAll('.video-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const src = btn.dataset.video;
    const player = document.getElementById(btn.getAttribute('aria-controls'));
    if (!src) {
      alert('Ajoutez le lien de la vidéo dans l\'attribut data-video du bouton.');
      return;
    }
    if (!player) {
      console.error(`Lecteur vidéo introuvable pour le bouton ${btn.textContent.trim()}.`);
      return;
    }

    if (btn.getAttribute('aria-expanded') === 'true') {
      player.querySelector('video')?.pause();
      player.hidden = true;
      const poster = btn.closest('.intro__media')?.querySelector('.intro__poster');
      if (poster) poster.hidden = false;
      btn.setAttribute('aria-expanded', 'false');
      btn.textContent = 'Voir la vidéo';
      return;
    }

    if (!player.querySelector('video')) {
      const video = document.createElement('video');
      video.controls = true;
      video.preload = 'metadata';
      video.playsInline = true;
      const levelTitle = btn.closest('.level')?.querySelector('.level__text h2')?.textContent;
      video.setAttribute('aria-label', `Vidéo — ${levelTitle || 'façade de la villa'}`);
      if (btn.dataset.poster) video.poster = btn.dataset.poster;

      const source = document.createElement('source');
      source.src = src;
      source.type = 'video/mp4';
      video.append(source, 'Votre navigateur ne prend pas en charge la lecture vidéo.');
      player.append(video);
    }

    player.hidden = false;
    const poster = btn.closest('.intro__media')?.querySelector('.intro__poster');
    if (poster) poster.hidden = true;
    btn.setAttribute('aria-expanded', 'true');
    btn.textContent = 'Masquer la vidéo';
  });
});

// Année du footer
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();