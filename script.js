// Moves the glasses in the hero. They follow the pointer, and drift slowly when nobody is steering.
{
  const stage = document.getElementById('stage');
  const name = stage.querySelector('h1');
  const still = matchMedia('(prefers-reduced-motion: reduce)');
  const canHover = matchMedia('(hover: hover)');
  let x = null, y = null, pointer = null, visible = true, frame = 0;

  const place = (time) => {
    const W = stage.clientWidth, H = name.offsetHeight;
    const phone = W <= 760;
    const w = phone ? W * 1.12 : Math.min(W * 0.5, 1000);
    const h = w * 0.434;
    // On desktop the lenses stay clear of the photo.
    // Resting spot: over the second line of the name on phones, right of centre on desktop.
    const drift = still.matches ? 0 : 1;
    let tx = (phone ? -W * 0.04 : W * 0.15) + Math.sin(time / 1900) * W * 0.025 * drift;
    let ty = (phone ? H * 0.34 : (H - h) * 0.55) + Math.cos(time / 2500) * H * 0.03 * drift;
    if (pointer) {
      tx = Math.max(-w * 0.1, Math.min(phone ? 0 : W * 0.24, pointer.x - w * 0.38));
      ty = Math.max(-h * 0.1, Math.min(H - h * 0.95, pointer.y - h * 0.5));
    }
    if (x === null || still.matches) { x = tx; y = ty; }
    x += (tx - x) * 0.07;
    y += (ty - y) * 0.07;
    stage.style.setProperty('--x', x.toFixed(1) + 'px');
    stage.style.setProperty('--y', y.toFixed(1) + 'px');
  };

  const loop = (time) => {
    place(time);
    frame = visible && !still.matches ? requestAnimationFrame(loop) : 0;
  };
  const start = () => { if (!frame) frame = requestAnimationFrame(loop); };

  if (canHover.matches) {
    stage.addEventListener('pointermove', (e) => {
      if (still.matches) return;
      const r = stage.getBoundingClientRect();
      pointer = { x: e.clientX - r.left, y: e.clientY - r.top };
    });
    stage.addEventListener('pointerleave', () => { pointer = null; });
  }
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) start(); }).observe(stage);
  addEventListener('resize', () => { x = null; start(); });
  still.addEventListener('change', start);
  start();
}
