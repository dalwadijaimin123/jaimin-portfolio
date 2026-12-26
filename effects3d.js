(() => {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;

  // Eased mouse-wheel scrolling. Touch, keyboard and scrollbar stay native.
  let target = 0, current = 0, frame = 0;
  const stop = () => { cancelAnimationFrame(frame); frame = 0; };
  const step = () => {
    current += (target - current) * .12;
    if (Math.abs(target - current) < .6) current = target;
    window.scrollTo({top: current, behavior: 'instant'});
    frame = current === target ? 0 : requestAnimationFrame(step);
  };
  const scrollsItself = el => {
    for (; el && el !== document.body; el = el.parentElement)
      if (el.scrollHeight > el.clientHeight && /auto|scroll/.test(getComputedStyle(el).overflowY)) return true;
    return false;
  };
  if (fine) window.addEventListener('wheel', e => {
    // Trackpads send small deltas and are already smooth.
    if (e.ctrlKey || e.shiftKey || e.defaultPrevented || document.querySelector('dialog[open]') || scrollsItself(e.target)) return;
    const delta = e.deltaMode === 1 ? e.deltaY * 40 : e.deltaY;
    if (Math.abs(delta) < 40) { stop(); return; }
    e.preventDefault();
    if (!frame) current = target = scrollY;
    const max = document.documentElement.scrollHeight - innerHeight;
    target = Math.max(0, Math.min(max, target + delta));
    if (!frame) frame = requestAnimationFrame(step);
  }, {passive: false});
  ['mousedown', 'keydown', 'touchstart'].forEach(t => addEventListener(t, stop, {passive: true}));

  // Cards tilt towards the pointer.
  if (fine) document.querySelectorAll('.work-card, .tool-card, .contact-card, .about-layout > :first-child').forEach(card => {
    const max = card.offsetWidth > 700 ? 4 : 9;
    card.classList.add('tilt');
    card.addEventListener('pointermove', e => {
      const b = card.getBoundingClientRect(), x = (e.clientX - b.left) / b.width, y = (e.clientY - b.top) / b.height;
      card.classList.add('tilting');
      card.style.transform = `perspective(1100px) rotateX(${(.5 - y) * max}deg) rotateY(${(x - .5) * max}deg) translateY(-4px)`;
      card.style.setProperty('--mx', x * 100 + '%'); card.style.setProperty('--my', y * 100 + '%');
    });
    card.addEventListener('pointerleave', () => { card.classList.remove('tilting'); card.style.transform = ''; });
  });

  // A rotating 3D field of dots around the hero orb, with depth parallax.
  const stage = document.querySelector('.hero-stage');
  if (!stage) return;
  const canvas = document.createElement('canvas');
  canvas.className = 'stars3d'; canvas.setAttribute('aria-hidden', 'true');
  stage.prepend(canvas);
  const ctx = canvas.getContext('2d');
  const dots = Array.from({length: 260}, (_, i) => {
    const y = 1 - (i / 259) * 2, r = Math.sqrt(1 - y * y), a = i * 2.39996;
    return [Math.cos(a) * r, y, Math.sin(a) * r];
  });
  let px = 0, py = 0, visible = true, running = false;
  const layers = [...stage.querySelectorAll(':scope > .stage-orb, :scope > .float-panel')];
  if (fine) addEventListener('pointermove', e => {
    px = e.clientX / innerWidth - .5; py = e.clientY / innerHeight - .5;
    layers.forEach((el, i) => el.style.translate = `${px * (i + 1) * 16}px ${py * (i + 1) * 16}px`);
  }, {passive: true});
  const draw = time => {
    running = visible;
    if (!visible) return;
    const w = canvas.clientWidth, h = canvas.clientHeight, d = Math.min(devicePixelRatio, 2);
    if (canvas.width !== Math.round(w * d)) { canvas.width = Math.round(w * d); canvas.height = Math.round(h * d); }
    ctx.setTransform(d, 0, 0, d, 0, 0); ctx.clearRect(0, 0, w, h);
    const spin = time * .00018 + px, lean = .35 + py * .6, R = Math.min(w, h) * .42;
    ctx.fillStyle = getComputedStyle(document.documentElement).getPropertyValue('--accent');
    dots.forEach(([x, y, z]) => {
      const x1 = x * Math.cos(spin) - z * Math.sin(spin), z1 = x * Math.sin(spin) + z * Math.cos(spin);
      const y1 = y * Math.cos(lean) - z1 * Math.sin(lean), z2 = y * Math.sin(lean) + z1 * Math.cos(lean);
      const s = 3 / (3 - z2);
      ctx.globalAlpha = .12 + (z2 + 1) * .3;
      ctx.beginPath(); ctx.arc(w / 2 + x1 * R * s, h / 2 + y1 * R * s, 1.3 * s, 0, 7); ctx.fill();
    });
    requestAnimationFrame(draw);
  };
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible && !running) { running = true; requestAnimationFrame(draw); }
  }).observe(stage);
})();

// Background colour glows and slowly turning glass cubes.
(() => {
  const scene = document.createElement('div');
  scene.className = 'scene3d'; scene.setAttribute('aria-hidden', 'true');
  const glows = [['#ff6ec7','-12%','-10%'], ['#7c3aed','65%','25%'], ['#a855f7','10%','65%']]
    .map(([c, x, y]) => `<div class="glow" style="--c:${c};left:${x};top:${y}"></div>`);
  const faces = ['rotateY(0deg)','rotateY(90deg)','rotateY(180deg)','rotateY(-90deg)','rotateX(90deg)','rotateX(-90deg)']
    .map(f => `<i style="--f:${f}"></i>`).join('');
  const cubes = [[70,'4%','22%',22], [44,'91%','16%',17], [96,'88%','70%',30], [36,'7%','80%',15], [28,'48%','11%',19]]
    .map(([s, x, y, t]) => `<div class="cube" style="--s:${s}px;--t:${t}s;left:${x};top:${y}">${faces}</div>`);
  scene.innerHTML = glows.join('') + cubes.join('');
  document.body.prepend(scene);
})();
