// Bud wanders the yard like the app's pet: idle 3–8 s, run 2–5 s, turn at the edges.
(() => {
  const bud = document.querySelector('.bud');
  if (!bud) return;
  const yard = bud.parentElement;
  const bubble = bud.querySelector('.bud__bubble');
  const compliments = ['Good job!', 'Nice saving!', 'Budget master!', 'Way to go!', 'Keep it up!'];
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const rand = (min, max) => min + Math.random() * (max - min);

  let x = 24;
  let dir = 1;
  let running = false;
  let switchAt = performance.now() + rand(1500, 3000);
  let last = performance.now();
  let bubbleTimer;
  let lastCompliment = -1;

  const maxX = () => Math.max(0, yard.clientWidth - bud.offsetWidth);
  const place = () => {
    bud.style.transform = `translateX(${x}px)`;
    if (bubble.textContent) { // centre the bubble over Bud, but keep it inside the yard
      const bw = bubble.offsetWidth;
      const centred = (bud.offsetWidth - bw) / 2;
      bubble.style.left = `${Math.max(-x, Math.min(centred, yard.clientWidth - x - bw))}px`;
    }
  };

  function tick(now) {
    const dt = Math.min(now - last, 50);
    last = now;
    if (!reduceMotion.matches) {
      if (now >= switchAt) {
        running = !running;
        switchAt = now + (running ? rand(2000, 5000) : rand(3000, 8000));
        if (running && Math.random() < 0.4) dir = -dir;
      }
      if (running) {
        x += dir * 0.09 * dt; // ~90 px/s
        if (x <= 0) { x = 0; dir = 1; }
        if (x >= maxX()) { x = maxX(); dir = -1; }
      }
    } else {
      running = false;
    }
    x = Math.min(x, maxX());
    bud.classList.toggle('is-running', running);
    bud.classList.toggle('is-left', dir < 0);
    place();
    requestAnimationFrame(tick);
  }

  bud.addEventListener('click', () => {
    let i;
    do { i = Math.floor(Math.random() * compliments.length); } while (i === lastCompliment);
    lastCompliment = i;
    bubble.textContent = `${compliments[i]} 🐶`;
    place();
    requestAnimationFrame(() => bubble.classList.add('is-shown'));
    clearTimeout(bubbleTimer);
    bubbleTimer = setTimeout(() => bubble.classList.remove('is-shown'), 4000);
  });

  place();
  requestAnimationFrame(tick);
})();
