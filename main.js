// ==========================================================
// Marea – practice site scripts
// Libraries: GSAP + ScrollTrigger (animations), Lenis (smooth scroll).
// Everything still works if they fail to load or if the visitor prefers reduced motion.
// ==========================================================

const root = document.documentElement;
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
let lenis = null;

/* ---------- 1. Header background after scrolling ---------- */
const header = document.querySelector('.site-header');
const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 20);
onScroll();
window.addEventListener('scroll', onScroll, { passive: true });

/* ---------- 2. Mobile menu ---------- */
const toggle = document.getElementById('menuToggle');
const nav = document.getElementById('nav');

function setMenu(open) {
  document.body.classList.toggle('menu-open', open);
  toggle.setAttribute('aria-expanded', String(open));
  toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  if (lenis) open ? lenis.stop() : lenis.start();
}
toggle.addEventListener('click', () => setMenu(!document.body.classList.contains('menu-open')));
nav.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => setMenu(false)));
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setMenu(false); });

/* ---------- 3. Contact form (demo: checks fields, sends nothing) ---------- */
const form = document.getElementById('contactForm');
const status = document.getElementById('formStatus');

form.addEventListener('submit', (e) => {
  e.preventDefault();
  let ok = true;
  form.querySelectorAll('[required]').forEach((field) => {
    const valid = field.value.trim() !== '' && field.checkValidity();
    field.classList.toggle('invalid', !valid);
    if (!valid) ok = false;
  });
  if (!ok) {
    status.textContent = 'Please add your name and a valid email.';
    status.classList.add('error');
    return;
  }
  status.classList.remove('error');
  status.textContent = '¡Gracias! This is a demo form, so nothing was sent – but it works.';
  form.reset();
});
form.addEventListener('input', (e) => e.target.classList.remove('invalid'));

/* ---------- 4. Footer year ---------- */
document.getElementById('year').textContent = new Date().getFullYear();

/* ---------- 5. Animations ---------- */
if (window.gsap && window.ScrollTrigger && !reduceMotion) {
  initMotion();
} else {
  root.classList.remove('anim');
}

function initMotion() {
  gsap.registerPlugin(ScrollTrigger);

  // 5a. Smooth scroll (Lenis) driven by GSAP's clock so ScrollTrigger stays in sync
  if (window.Lenis) {
    lenis = new Lenis({ lerp: 0.1 });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add((time) => lenis.raf(time * 1000));
    gsap.ticker.lagSmoothing(0);

    document.querySelectorAll('a[href^="#"]').forEach((link) => {
      link.addEventListener('click', (e) => {
        const target = document.querySelector(link.getAttribute('href'));
        if (!target) return;
        e.preventDefault();
        lenis.scrollTo(target, { offset: link.getAttribute('href') === '#top' ? 0 : -80 });
      });
    });
  }

  // 5b. Hero headline: each line slides up out of a mask
  gsap.to('.hero-title .line > span', { y: 0, duration: 1.3, ease: 'expo.out', stagger: 0.12, delay: 0.15 });

  // 5c. Fade-and-rise for every .reveal, in small staggered groups
  ScrollTrigger.batch('.reveal', {
    start: 'top 88%',
    once: true,
    onEnter: (batch) => gsap.to(batch, { opacity: 1, y: 0, duration: 0.9, ease: 'power3.out', stagger: 0.08, overwrite: true }),
  });

  // 5d. Hero video card grows from 90% to full size as you scroll
  gsap.fromTo('#heroMedia', { scale: 0.9 }, {
    scale: 1,
    ease: 'none',
    scrollTrigger: { trigger: '#heroMedia', start: 'top bottom', end: 'top 15%', scrub: true },
  });

  // 5e. Marquee leans in the direction you scroll, harder when you scroll faster
  const skewTo = gsap.quickTo('#marqueeSkew', 'skewX', { duration: 0.5, ease: 'power3' });
  let skewReset;
  ScrollTrigger.create({
    onUpdate: (self) => {
      skewTo(gsap.utils.clamp(-10, 10, self.getVelocity() / -250));
      clearTimeout(skewReset);
      skewReset = setTimeout(() => skewTo(0), 120);
    },
  });

  // 5f. Manifesto: split into words, light them up one by one while scrolling
  const manifesto = document.getElementById('manifestoText');
  manifesto.setAttribute('aria-label', manifesto.textContent.trim().replace(/\s+/g, ' '));
  manifesto.innerHTML = manifesto.textContent.trim().split(/\s+/)
    .map((word) => `<span class="word" aria-hidden="true">${word}</span>`).join(' ');
  gsap.fromTo('#manifestoText .word', { opacity: 0.15 }, {
    opacity: 1,
    ease: 'none',
    stagger: 0.1,
    scrollTrigger: { trigger: manifesto, start: 'top 80%', end: 'bottom 45%', scrub: true },
  });

  // 5g. Services: sticky left column follows the card in view, images drift (parallax)
  const serviceNow = document.getElementById('serviceNow');
  const indexItems = document.querySelectorAll('#servicesIndex li');
  document.querySelectorAll('.service-card').forEach((card, i) => {
    ScrollTrigger.create({
      trigger: card,
      start: 'top 55%',
      end: 'bottom 55%',
      onToggle: (self) => {
        if (!self.isActive) return;
        serviceNow.textContent = String(i + 1).padStart(2, '0');
        indexItems.forEach((li, j) => li.classList.toggle('active', j === i));
      },
    });
    gsap.fromTo(card.querySelector('img'), { yPercent: -8 }, {
      yPercent: 0,
      ease: 'none',
      scrollTrigger: { trigger: card, start: 'top bottom', end: 'bottom top', scrub: true },
    });
  });

  // 5h. Work: pinned horizontal scroll on wide screens (phones keep the swipe row)
  const mm = gsap.matchMedia();
  mm.add('(min-width: 900px)', () => {
    root.classList.add('has-hscroll');
    const track = document.getElementById('workTrack');
    const progress = document.getElementById('workProgress');
    const distance = () => track.scrollWidth - window.innerWidth;

    const slide = gsap.to(track, {
      x: () => -distance(),
      ease: 'none',
      scrollTrigger: {
        trigger: '#work',
        pin: true,
        start: 'top top',
        end: () => '+=' + distance(),
        scrub: 1,
        invalidateOnRefresh: true,
        onUpdate: (self) => gsap.set(progress, { scaleX: self.progress }),
      },
    });

    // each photo drifts inside its card while the row slides
    track.querySelectorAll('.work-card img').forEach((img) => {
      gsap.fromTo(img, { xPercent: -15 }, {
        xPercent: 0,
        ease: 'none',
        scrollTrigger: { trigger: img.closest('.work-card'), containerAnimation: slide, start: 'left right', end: 'right left', scrub: true },
      });
    });

    return () => root.classList.remove('has-hscroll');
  });

  // 5i. Background colour changes per chapter (Process → mint, Impact → peach, then back)
  const defaultBg = getComputedStyle(root).getPropertyValue('--bg').trim();
  const bgSections = document.querySelectorAll('[data-bg]');
  bgSections.forEach((section, i) => {
    const previous = i === 0 ? defaultBg : bgSections[i - 1].dataset.bg;
    ScrollTrigger.create({
      trigger: section,
      start: 'top 60%',
      onEnter: () => { document.body.style.backgroundColor = section.dataset.bg; },
      onLeaveBack: () => { document.body.style.backgroundColor = previous; },
    });
  });

  // 5j. Impact numbers count up once
  document.querySelectorAll('.count').forEach((el) => {
    const to = parseFloat(el.dataset.to);
    const decimals = parseInt(el.dataset.decimals || '0', 10);
    const counter = { value: 0 };
    el.textContent = (0).toFixed(decimals);
    ScrollTrigger.create({
      trigger: el,
      start: 'top 85%',
      once: true,
      onEnter: () => gsap.to(counter, {
        value: to,
        duration: 2,
        ease: 'power2.out',
        onUpdate: () => { el.textContent = counter.value.toFixed(decimals); },
      }),
    });
  });

  // 5k. Footer wordmark slides up
  gsap.from('#footerWordmark', {
    yPercent: 100,
    duration: 1.4,
    ease: 'expo.out',
    scrollTrigger: { trigger: '.site-footer', start: 'top 75%' },
  });

  // 5l. Magnetic buttons (mouse only)
  if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    document.querySelectorAll('[data-magnetic]').forEach((btn) => {
      const xTo = gsap.quickTo(btn, 'x', { duration: 0.6, ease: 'elastic.out(1, 0.4)' });
      const yTo = gsap.quickTo(btn, 'y', { duration: 0.6, ease: 'elastic.out(1, 0.4)' });
      btn.addEventListener('mousemove', (e) => {
        const r = btn.getBoundingClientRect();
        xTo((e.clientX - (r.left + r.width / 2)) * 0.2);
        yTo((e.clientY - (r.top + r.height / 2)) * 0.3);
      });
      btn.addEventListener('mouseleave', () => { xTo(0); yTo(0); });
    });
  }

  // Recalculate positions once all images have loaded
  window.addEventListener('load', () => ScrollTrigger.refresh());
}
