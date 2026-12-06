(function () {
  const root = document.documentElement;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const opt = k => root.dataset[k];

  // Theme
  const toggle = document.querySelector('.theme-toggle');
  let stored = null;
  try { stored = localStorage.getItem('theme'); } catch (e) {}
  if (stored === 'dark' || stored === 'light') root.setAttribute('data-theme', stored);
  // Switching theme plays a short day: the sun crosses the sky and sets, then the moon rises (reversed for light).
  const SKY_MS = 1900;
  let sky = null;
  toggle?.addEventListener('click', () => {
    const next = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
    const flip = () => { root.setAttribute('data-theme', next); try { localStorage.setItem('theme', next); } catch (e) {} };
    if (reduced || sky) { flip(); return; }
    sky = document.createElement('div');
    sky.className = 'sky-fx ' + (next === 'dark' ? 'to-dark' : 'to-light');
    sky.setAttribute('aria-hidden', 'true');
    sky.style.setProperty('--sky-t', SKY_MS + 'ms');
    sky.innerHTML = '<div class="wash"></div><div class="arc sun"><div class="orb"></div></div><div class="arc moon"><div class="orb"></div></div>';
    document.body.appendChild(sky);
    root.classList.add('theming');
    setTimeout(flip, SKY_MS * 0.46);
    setTimeout(() => { sky.remove(); sky = null; root.classList.remove('theming'); }, SKY_MS + 80);
  });
  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  // Small-screen menu
  const nav = document.querySelector('.nav');
  const menu = document.querySelector('.menu-toggle');
  const setMenu = open => { nav.classList.toggle('open', open); menu.setAttribute('aria-expanded', String(open)); };
  menu?.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
  nav?.querySelectorAll('.nav-links a').forEach(a => a.addEventListener('click', () => setMenu(false)));
  document.addEventListener('click', e => { if (nav && !nav.contains(e.target)) setMenu(false); });

  // Clickable Mantis card
  document.querySelectorAll('.is-link').forEach(card => {
    const main = card.querySelector('a.stretched');
    if (!main) return;
    card.addEventListener('click', e => { if (e.target.closest('a')) return; window.open(main.href, '_blank', 'noopener'); });
  });

  // Section highlight in the header, home page only
  const links = [...document.querySelectorAll('.nav-links a')].filter(a => a.getAttribute('href').startsWith('#'));
  const sections = [...new Set(links.map(a => document.querySelector(a.getAttribute('href'))).filter(Boolean))];
  if ('IntersectionObserver' in window && sections.length) {
    const obs = new IntersectionObserver(entries => {
      entries.forEach(e => { if (!e.isIntersecting) return; links.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + e.target.id)); });
    }, { rootMargin: '-40% 0px -55% 0px' });
    sections.forEach(s => obs.observe(s));
  }

  // Scroll: one rAF publishes --sy for the hero planes and --p for the footer peaks; CSS does the rest.
  const hero = document.querySelector('.hero');
  const foot = document.querySelector('.foot');
  if (!reduced && (hero || foot)) {
    let queued = false, sy = -1, fp = -1;
    const apply = () => {
      queued = false;
      if (hero) { const y = Math.min(scrollY, innerHeight * 1.2); if (y !== sy) { sy = y; hero.style.setProperty('--sy', y.toFixed(1)); } }
      if (foot) {
        const r = foot.getBoundingClientRect();
        const p = Math.max(0, Math.min(1, (innerHeight - r.top) / r.height));
        if (p !== fp) { fp = p; foot.style.setProperty('--p', (1 - Math.pow(1 - p, 1.6)).toFixed(4)); }
      }
    };
    const schedule = () => { if (!queued) { queued = true; requestAnimationFrame(apply); } };
    addEventListener('scroll', schedule, { passive: true });
    addEventListener('resize', schedule);
    apply();
  }

  // Footer button
  const cta = document.querySelector('.foot-cta');
  if (cta) {
    const roll = cta.querySelector('.roll');
    const [first, alt] = roll.children;
    const show = on => {
      roll.style.width = on ? alt.offsetWidth + 'px' : first.offsetWidth + 'px';
      cta.classList.toggle('is-alt', on);
      if (!on) setTimeout(() => { if (!cta.classList.contains('is-alt')) roll.style.width = ''; }, 380);
    };
    if (opt('cta') === 'copy') {
      // The click copies the address; the mail app only opens if copying is not available.
      let timer;
      cta.addEventListener('click', e => {
        if (!navigator.clipboard) return;
        e.preventDefault();
        navigator.clipboard.writeText(cta.dataset.email).then(() => {
          alt.textContent = 'Copied ' + cta.dataset.email;
          show(true); clearTimeout(timer); timer = setTimeout(() => show(false), 2200);
        }, () => { location.href = cta.href; });
      });
    }
  }


  // Awards: filter by level
  const awards = document.querySelector('ul.awards');
  if (awards) {
    const items = [...awards.querySelectorAll('li')];
    if (opt('awards') === 'years') {
      // Regroup the one list into a block per year, with the year as a large sticky numeral.
      const groups = new Map();
      items.forEach(li => { const y = li.querySelector('.award-year').textContent.trim().slice(0, 4); if (!groups.has(y)) groups.set(y, []); groups.get(y).push(li); });
      const holder = document.createElement('div');
      holder.className = 'award-years';
      groups.forEach((lis, y) => {
        const sec = document.createElement('section'); sec.className = 'ay';
        const h = document.createElement('h2'); h.className = 'ay-year'; h.textContent = y;
        const ul = document.createElement('ul'); ul.className = 'awards'; lis.forEach(li => ul.appendChild(li));
        sec.append(h, ul); holder.appendChild(sec);
      });
      awards.replaceWith(holder);
    }
    const buttons = [...document.querySelectorAll('.legend button')];
    buttons.forEach(b => b.addEventListener('click', () => {
      const on = b.getAttribute('aria-pressed') !== 'true';
      buttons.forEach(x => x.setAttribute('aria-pressed', String(x === b && on)));
      items.forEach(li => { li.classList.toggle('off', on && li.dataset.level !== b.dataset.level); if (on) li.classList.add('in'); });
      document.querySelectorAll('.ay').forEach(s => s.classList.toggle('empty', !s.querySelector('li:not(.off)')));
    }));
  }

  // Stats count up once, digit by digit, when the strip scrolls in.
  if (opt('stats') === 'roll' && !reduced && 'IntersectionObserver' in window) {
    const strip = document.querySelector('.stats-inner');
    strip?.querySelectorAll('strong').forEach((el, n) => {
      const digits = el.textContent.trim();
      el.setAttribute('aria-label', digits);
      el.innerHTML = '<bdi class="odo" aria-hidden="true">' + [...digits].map((d, i) =>
        `<i data-d="${d}" style="--od:${(n * 0.12 + i * 0.08).toFixed(2)}s">${[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(k => `<b>${k}</b>`).join('')}</i>`).join('') + '</bdi>';
    });
    if (strip) new IntersectionObserver((es, o) => {
      if (!es[0].isIntersecting) return;
      strip.querySelectorAll('.odo i').forEach(i => { i.style.transform = `translateY(-${i.dataset.d}em)`; });
      o.disconnect();
    }, { threshold: 0.6 }).observe(strip);
  }

  // Reveal once on entry; siblings stagger via --d. Opacity/transform only, so it stays on the compositor.
  if (reduced || !('IntersectionObserver' in window)) return;
  const groups = ['.timeline li', '.pub', '.cards .card', '.awards li', '.facts div', '.stats-inner > *'];
  groups.forEach(sel => {
    document.querySelectorAll(sel).forEach((el, i) => { el.classList.add('reveal'); el.style.setProperty('--d', `${Math.min(i % 6, 5) * 0.06}s`); });
  });
  // Timeline entries re-arm when they leave the viewport, so each one slides in again as you scroll back.
  const ro = new IntersectionObserver(entries => {
    entries.forEach(e => {
      const sticky = !e.target.matches('.timeline li');
      if (e.isIntersecting) { e.target.classList.add('in'); if (sticky) ro.unobserve(e.target); }
      else if (!sticky && e.boundingClientRect.top > 0) e.target.classList.remove('in');
    });
  }, { rootMargin: '0px 0px -12% 0px' });
  document.querySelectorAll('.reveal').forEach(el => ro.observe(el));
})();
