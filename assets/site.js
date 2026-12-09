// Three words: pointing at one (or tabbing to it) shows its photograph. A click opens its page.
document.querySelectorAll('[data-moves]').forEach(box => {
  const items = [...box.querySelectorAll('li')], pics = [...box.querySelectorAll('.moves__pics img')], notes = [...box.querySelectorAll('.moves__pics p')];
  const show = i => [items, pics, notes].forEach(set => set.forEach((el, k) => el.classList.toggle('is-on', k === i)));
  items.forEach((li, i) => { const a = li.querySelector('a'); a.addEventListener('pointerenter', () => show(i)); a.addEventListener('focus', () => show(i)); });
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
