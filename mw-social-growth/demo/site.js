// Shared behaviour for the sample sites: puts the visitor's business name in, fits it, fades sections in.
(() => {
  const $$ = (s, r = document) => [...r.querySelectorAll(s)], calm = matchMedia('(prefers-reduced-motion:reduce)').matches, D = window.SITE || { def: 'Your Business' };
  const orig = new Map(); let cur = null;
  function variant(n) { // same design, different trade: swaps the marked text, lists and photos
    const v = (D.variants || []).find(v => v.re.test(n)), key = v ? v.re.source : '';
    if (key === cur) return; cur = key;
    $$('[data-v]').forEach(e => { const k = e.dataset.v, img = e.tagName === 'IMG'; if (!orig.has(e)) orig.set(e, img ? [e.getAttribute('src'), e.alt] : e.innerHTML); const o = orig.get(e), x = v && v.set[k]; if (img) { e.src = x ? x[0] : o[0]; e.alt = x ? x[1] : o[1]; } else e.innerHTML = x || o; });
  }
  function fit() { $$('.fit').forEach(e => { const max = +getComputedStyle(e).getPropertyValue('--max'), lines = +getComputedStyle(e).getPropertyValue('--lines') || 3; let s = max; e.style.overflowWrap = 'normal'; const over = () => { e.style.fontSize = s + 'px'; const lh = parseFloat(getComputedStyle(e).lineHeight); return e.scrollWidth > e.clientWidth + 1 || e.scrollHeight > lh * lines + lh * .35; }; while (s > 22 && over()) s -= s > 60 ? 4 : 2; if (over()) e.style.overflowWrap = 'anywhere'; }); }
  window.setName = n => { n = (n || '').trim() || D.def; variant(n); $$('[data-n]').forEach(e => e.textContent = n); $$('[data-i]').forEach(e => e.textContent = n.replace(/^(the|a)\s+/i, '')[0].toUpperCase()); document.title = n + ' | sample site by MW Social Growth'; fit(); };
  setName(new URLSearchParams(location.search).get('n')); document.fonts.ready.then(fit); addEventListener('resize', fit);
  if (calm || !('IntersectionObserver' in window)) $$('.rv').forEach(e => e.classList.add('in')); else { const io = new IntersectionObserver(E => E.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' }); $$('.rv').forEach(e => io.observe(e)); }
  const day = (new Date().getDay() + 6) % 7, row = $$('.hours li')[day]; row && row.classList.add('now');
  let t; document.addEventListener('click', e => { const a = e.target.closest('a[href^="#"]'); if (a) { e.preventDefault(); const to = document.querySelector(a.getAttribute('href')); to && scrollTo({ top: to.getBoundingClientRect().top + scrollY - 70, behavior: calm ? 'auto' : 'smooth' }); } const b = e.target.closest('[data-say]'); if (b) { const o = document.querySelector('#say'); o.textContent = b.dataset.say; o.classList.add('on'); clearTimeout(t); t = setTimeout(() => o.classList.remove('on'), 3600); } });
  addEventListener('keydown', e => { if (e.key === 'Escape' && parent !== window) parent.postMessage('close', location.origin); });
  addEventListener('scroll', () => document.body.classList.toggle('sc', scrollY > 40), { passive: true });
})();
