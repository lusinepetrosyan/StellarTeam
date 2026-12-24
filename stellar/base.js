// Shared by all ten pages: navigation, brand mark, animation loop.
const RM = matchMedia('(prefers-reduced-motion:reduce)').matches;
const starPts = (R, r, cx = 0, cy = 0) => Array.from({ length: 10 }, (_, i) => {
  const a = -Math.PI / 2 + i * Math.PI / 5, d = i % 2 ? r : R;
  return [cx + Math.cos(a) * d, cy + Math.sin(a) * d];
});
const MARK = `<svg viewBox="0 0 100 100" aria-hidden="true"><path fill="currentColor" stroke="currentColor" stroke-width="7" stroke-linejoin="round" d="M${starPts(44, 24, 50, 53).map(p => p.map(n => n.toFixed(1)).join(' ')).join('L')}Z"/><rect x="27" y="43" width="46" height="17" rx="8.5" fill="var(--bg)"/><circle cx="41" cy="51.500" r="5" fill="currentColor"/><circle cx="59" cy="51.500" r="5" fill="currentColor"/></svg>`;
const nav = document.querySelector('nav');
nav.innerHTML = `<a class="logo" href="#">${MARK}Stellar Team</a>
<button class="menu" aria-label="Menu" aria-expanded="false"><i></i><i></i><i></i></button>
<div class="links">${['Team', 'Games', 'Studio', 'Careers'].map(t => `<a href="#">${t}</a>`).join('')}</div>
<a class="go" href="#">Contact us</a>`;
nav.querySelector('.menu').onclick = e => e.currentTarget.setAttribute('aria-expanded', nav.classList.toggle('open'));
let toastT;
document.addEventListener('click', e => {
  if (!e.target.closest('a[href="#"]')) return;
  e.preventDefault();
  let t = document.querySelector('.toast');
  if (!t) { t = document.createElement('div'); t.className = 'toast'; t.setAttribute('role', 'status'); document.body.append(t); }
  t.textContent = 'This link is ready for your next page'; t.hidden = false;
  clearTimeout(toastT); toastT = setTimeout(() => t.hidden = true, 1800);
});
// Pointer in -1..1, eased in m.x / m.y
const m = { x: 0, y: 0, tx: 0, ty: 0, px: -999, py: -999 };
addEventListener('pointermove', e => { m.px = e.clientX; m.py = e.clientY; m.tx = e.clientX / innerWidth * 2 - 1; m.ty = e.clientY / innerHeight * 2 - 1; });
function loop(fn) {
  let last = 0;
  const step = now => { const dt = Math.min(.05, (now - last) / 1000 || .016); last = now; m.x += (m.tx - m.x) * .07; m.y += (m.ty - m.y) * .07; fn(RM ? 2 : now / 1000, dt); };
  if (!RM) { const f = n => { step(n); requestAnimationFrame(f); }; requestAnimationFrame(f); return; }
  // Reduced motion: draw still frames, only after something changes
  const d = () => requestAnimationFrame(step); d(); setTimeout(d, 400);
  for (const x of ['pointermove', 'pointerdown', 'pointerup', 'click', 'resize']) addEventListener(x, d);
}
function fit(c, max = 2) {
  const d = Math.min(devicePixelRatio || 1, max), w = c.clientWidth, h = c.clientHeight;
  if (c.width !== Math.round(w * d) || c.height !== Math.round(h * d)) { c.width = Math.round(w * d); c.height = Math.round(h * d); c._new = true; }
  return { d, w, h };
}
