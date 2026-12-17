// ---------- Experience carousel ----------
(function () {
  const slides = document.querySelectorAll('.slide');
  const tabs = document.querySelectorAll('.tabs button');
  const numEl = document.getElementById('slideNum');
  const totalEl = document.getElementById('slideTotal');
  if (!slides.length) return;

  const pad = n => String(n).padStart(2, '0');
  let current = 0;
  let timer;

  totalEl.textContent = pad(slides.length);

  function go(i) {
    current = (i + slides.length) % slides.length;
    slides.forEach((s, idx) => s.classList.toggle('is-active', idx === current));
    tabs.forEach((t, idx) => {
      t.classList.toggle('is-active', idx === current);
      t.setAttribute('aria-selected', idx === current);
    });
    numEl.textContent = pad(current + 1);
  }

  function restart() {
    clearInterval(timer);
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      timer = setInterval(() => go(current + 1), 7000);
    }
  }

  document.getElementById('prev').addEventListener('click', () => { go(current - 1); restart(); });
  document.getElementById('next').addEventListener('click', () => { go(current + 1); restart(); });
  tabs.forEach(t => t.addEventListener('click', () => { go(+t.dataset.go); restart(); }));

  const hero = document.querySelector('.experience');
  hero.addEventListener('mouseenter', () => clearInterval(timer));
  hero.addEventListener('mouseleave', restart);
  hero.addEventListener('keydown', e => {
    if (e.key === 'ArrowLeft') { go(current - 1); restart(); }
    if (e.key === 'ArrowRight') { go(current + 1); restart(); }
  });

  go(0);
  restart();
})();

// ---------- Skill filters ----------
(function () {
  const buttons = document.querySelectorAll('.filters button');
  const cards = document.querySelectorAll('.card');
  const countEl = document.getElementById('skillCount');

  buttons.forEach(btn => btn.addEventListener('click', () => {
    const f = btn.dataset.filter;
    buttons.forEach(b => b.classList.toggle('is-active', b === btn));
    let shown = 0;
    cards.forEach(c => {
      const match = f === 'all' || c.dataset.cat === f;
      c.classList.toggle('is-hidden', !match);
      if (match) shown++;
    });
    countEl.textContent = shown;
  }));
})();

// ---------- Mobile menu ----------
(function () {
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.getElementById('nav');
  const set = open => {
    document.body.classList.toggle('menu-open', open);
    toggle.setAttribute('aria-expanded', open);
  };
  toggle.addEventListener('click', () => set(!document.body.classList.contains('menu-open')));
  nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => set(false)));
})();

// ---------- Reveal on scroll ----------
(function () {
  const els = document.querySelectorAll('.section .container > *, .banner, .card');
  if (!('IntersectionObserver' in window)) return;
  els.forEach(el => el.classList.add('reveal'));
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('is-visible'); io.unobserve(e.target); }
    });
  }, { threshold: 0.12 });
  els.forEach(el => io.observe(el));
})();

// ---------- Scroll-to-top button ----------
(function () {
  const btn = document.querySelector('.to-top');
  if (!btn) return;
  const update = () => btn.classList.toggle('is-visible', window.scrollY > 600);
  window.addEventListener('scroll', update, { passive: true });
  update();
})();

// Links to #top point at the sticky header, which the browser treats as
// already in view — so scroll the window itself.
document.querySelectorAll('a[href="#top"]').forEach(a => a.addEventListener('click', e => {
  e.preventDefault();
  const smooth = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  window.scrollTo({ top: 0, behavior: smooth ? 'smooth' : 'auto' });
  history.replaceState(null, '', location.pathname + location.search);
}));

// ---------- Footer year ----------
(function () {
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();
})();
