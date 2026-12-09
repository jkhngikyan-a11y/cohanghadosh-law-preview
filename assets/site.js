// Hero portrait: black and white, with a circle of colour wherever you point. A click or tap fills it all; again clears it.
document.querySelectorAll('[data-spot]').forEach(f => {
  const hero = f.closest('.hero') || f, still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let x = .5, y = .3, r = 0, tx = x, ty = y, tr = 0, full = false, moved = false, raf = 0;
  const big = () => Math.hypot(f.clientWidth, f.clientHeight) * 1.1, spot = () => Math.max(f.clientWidth, f.clientHeight) * .26;
  const tick = () => { const k = still ? 1 : .14; x += (tx - x) * k; y += (ty - y) * k; r += (tr - r) * k;
    f.style.setProperty('--mx', x * 100 + '%'); f.style.setProperty('--my', y * 100 + '%'); f.style.setProperty('--r', r.toFixed(1) + 'px');
    raf = Math.abs(tr - r) > .5 || Math.abs(tx - x) > .001 || Math.abs(ty - y) > .001 ? requestAnimationFrame(tick) : 0; };
  const go = () => { raf ||= requestAnimationFrame(tick); };
  const at = e => { const b = f.getBoundingClientRect(); tx = (e.clientX - b.left) / b.width; ty = (e.clientY - b.top) / b.height; };
  hero.addEventListener('pointermove', e => { if (e.pointerType !== 'mouse' || full) return; moved = true; at(e); tr = spot(); go(); });
  hero.addEventListener('pointerleave', () => { if (!full) { tr = 0; go(); } });
  f.addEventListener('click', e => { moved = true; full = !full; at(e); tr = full ? big() : (matchMedia('(hover: hover)').matches ? spot() : 0); go(); });
  // once, on arrival: the colour finds his face, so people know the photo responds
  if (!still) setTimeout(() => { if (moved) return; tx = .5; ty = .28; tr = spot(); go(); setTimeout(() => { if (!moved) { tr = 0; go(); } }, 1600); }, 700);
});
// Reviews: the buttons move one slide and wrap round; swiping works too.
document.querySelectorAll('[data-slides]').forEach(box => {
  const track = box.querySelector('.track'), slides = [...track.children], count = box.querySelector('.steps span'); let at = 0;
  const sync = () => { slides.forEach((s, k) => { s.inert = k !== at; }); count.textContent = `${at + 1} of ${slides.length}`; };
  box.querySelectorAll('[data-step]').forEach(b => b.addEventListener('click', () => track.scrollTo({ left: (at + +b.dataset.step + slides.length) % slides.length * track.clientWidth, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })));
  track.addEventListener('scroll', () => { const i = Math.round(track.scrollLeft / track.clientWidth); if (i !== at) { at = i; sync(); } }, { passive: true });
  addEventListener('resize', () => track.scrollTo({ left: at * track.clientWidth, behavior: 'instant' })); sync();
});
// The phone menu closes once a link in it is pressed.
document.querySelectorAll('.top__menu a').forEach(a => a.addEventListener('click', () => { a.closest('details').open = false; }));
// The form opens the visitor's email app with the answers filled in.
document.querySelectorAll('[data-mail]').forEach(f => f.addEventListener('submit', e => {
  e.preventDefault(); const body = [...new FormData(f)].map(([k, v]) => `${k}: ${v}`).join('\n');
  const say = f.querySelector('.form__say'); if (say) say.textContent = 'Your email app should open with your answers filled in. Press send there. If nothing opened, call (818) 206-7282.';
  location.href = `mailto:${f.dataset.mail}?subject=${encodeURIComponent('Request for a case review')}&body=${encodeURIComponent(body)}`;
}));
