// Reads page: builds each shelf from window.READS (reads-data.js).
// The 3D book is adapted from github.com/mawise/bookshelf (MIT): a box with a cover, back, spine and page edges.
(function () {
  const root = document.documentElement;
  const host = document.getElementById('shelves');
  if (!host || !window.READS) return;

  // Cloth colours from the site palette: [cover, ink]
  const CLOTH = [['#1f2a44', '#f6f3ea'], ['#1c3a2a', '#f1ebdc'], ['#a8431f', '#fdf3e6'], ['#b8893a', '#1b2130'], ['#4c6a94', '#f6f3ea'], ['#5b3b4b', '#f6e9ee'], ['#e9dfc8', '#1b2130'], ['#2f4a52', '#eaf2f0']];
  const hash = s => { let h = 7; for (const c of s) h = (h * 31 + c.charCodeAt(0)) >>> 0; return h; };
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  function bookEl(b, i) {
    const h = hash(b.title);
    const [c, ink] = CLOTH[((h >>> 4) + i * 3) % CLOTH.length];
    const thick = Math.round(Math.max(34, Math.min(60, 26 + (b.pages || 12) * 0.85)));
    const tall = 262 + (h % 5) * 14;
    const slot = document.createElement('div');
    slot.className = 'slot';
    slot.style.cssText = `--t:${thick}px;--h:${tall}px;--c:${c};--ink-b:${ink}`;
    const surname = b.by.split(',')[0].trim();
    slot.innerHTML = `
      <div class="book" role="button" tabindex="0" aria-label="${esc(b.title)}, by ${esc(b.by)}">
        <div class="face cover"><span class="src">${esc(b.src || '')}</span><span class="ttl">${esc(b.title)}</span><span class="by">${esc(b.by)}</span></div>
        <div class="face back"><p>${esc(b.note || '')}</p><div class="meta"><span>${b.pages ? b.pages + (b.minutes ? ' min' : ' pages') : ''}</span>${b.url ? `<a href="${esc(b.url)}" target="_blank" rel="noopener">Read ›</a>` : ''}</div></div>
        <div class="face spine"><span class="st">${esc(b.title.split(':')[0])}</span><span class="sa">${esc(surname)}</span></div>
        <div class="face edge"></div>
        <div class="face top"></div>
      </div>`;
    return slot;
  }

  const shelves = window.READS.map(s => {
    const el = document.createElement('section');
    el.className = 'shelf'; el.id = 'shelf-' + s.id;
    el.innerHTML = `<div class="shelf-head"><h2>${esc(s.name)}</h2><p>${esc(s.note || '')}</p></div><div class="shelf-row"></div>`;
    const row = el.querySelector('.shelf-row');
    if (s.books.length) s.books.forEach((b, i) => row.appendChild(bookEl(b, i)));
    else row.innerHTML = '<p class="shelf-empty">Nothing on this shelf yet.</p>';
    host.appendChild(el);
    return el;
  });


  // One book out at a time: shelf -> cover -> back cover -> shelf.
  const STATES = ['is-out', 'is-back', 'is-away-f', 'is-away-b'];
  const state = b => STATES.find(s => b.classList.contains(s)) || '';
  const set = (b, s) => { b.classList.remove(...STATES); if (s) b.classList.add(s); };
  function putAway(except) {
    host.querySelectorAll('.book').forEach(b => {
      if (b === except) return;
      const s = state(b);
      if (s === 'is-out') set(b, 'is-away-f'); else if (s === 'is-back') set(b, 'is-away-b');
    });
  }
  function advance(b) {
    putAway(b);
    const s = state(b);
    set(b, s === 'is-out' ? 'is-back' : s === 'is-back' ? 'is-away-b' : 'is-out');
    if (!s) b.closest('.shelf').scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  }
  host.addEventListener('click', e => {
    if (e.target.closest('a')) return;
    const b = e.target.closest('.book');
    if (b) advance(b);
  });
  host.addEventListener('keydown', e => {
    const b = e.target.closest('.book');
    if (b && (e.key === 'Enter' || e.key === ' ') && !e.target.closest('a')) { e.preventDefault(); advance(b); }
    if (e.key === 'Escape') putAway();
  });
  host.addEventListener('animationend', e => { const b = e.target; if (b.classList?.contains('book') && /is-away/.test(state(b))) set(b, ''); });
  document.addEventListener('click', e => { if (!e.target.closest('.book')) putAway(); });
})();
