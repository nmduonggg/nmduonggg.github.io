/* Interactive galaxy background: twinkling stars plus drifting dots that link to
   their neighbours and to the mouse. Drawn on a fixed canvas behind the cards.
   Loaded from _quarto.yml (include-after-body); styled by .galaxy-bg in custom.css. */
(function () {
  const canvas = document.createElement("canvas");
  canvas.className = "galaxy-bg";
  canvas.setAttribute("aria-hidden", "true");
  document.body.prepend(canvas);
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  const LINK_DIST = 130;    // max distance for dot-to-dot lines
  const MOUSE_DIST = 200;   // max distance for dot-to-mouse lines
  const MOUSE_PULL = 0.012; // how strongly nearby dots drift toward the mouse
  const DOT_RGB = "200, 220, 255";
  const LINE_RGB = "140, 180, 255";

  let w = 0, h = 0, stars = [], dots = [], raf = 0, last = 0;
  const mouse = { x: -1e4, y: -1e4 };

  const rand = (a, b) => a + Math.random() * (b - a);

  function seed() {
    const area = w * h;
    stars = Array.from({ length: Math.round(area / 2600) }, () => ({
      x: rand(0, w), y: rand(0, h), r: rand(0.2, 1.1),
      a: rand(0.25, 0.8), phase: rand(0, Math.PI * 2), speed: rand(0.6, 1.6),
    }));
    dots = Array.from({ length: Math.min(150, Math.round(area / 10000)) }, () => ({
      x: rand(0, w), y: rand(0, h), vx: rand(-0.18, 0.18), vy: rand(-0.18, 0.18), r: rand(0.9, 1.9),
    }));
  }

  function resize(force) {
    const nw = window.innerWidth, nh = window.innerHeight;
    // Ignore small height changes (mobile URL bar) so the field does not reshuffle.
    if (!force && nw === w && Math.abs(nh - h) < 140) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = nw; h = nh;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    canvas.style.width = w + "px";
    canvas.style.height = h + "px";
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    seed();
    if (reduceMotion.matches) draw(0);
  }

  function draw(t) {
    ctx.clearRect(0, 0, w, h);

    for (const s of stars) {
      const tw = reduceMotion.matches ? 1 : 0.7 + 0.3 * Math.sin(t * 0.001 * s.speed + s.phase);
      ctx.fillStyle = `rgba(255, 255, 255, ${s.a * tw})`;
      ctx.fillRect(s.x, s.y, s.r, s.r);
    }

    ctx.lineWidth = 1;
    for (let i = 0; i < dots.length; i++) {
      const a = dots[i];
      for (let j = i + 1; j < dots.length; j++) {
        const b = dots[j];
        const dx = a.x - b.x, dy = a.y - b.y;
        const d2 = dx * dx + dy * dy;
        if (d2 < LINK_DIST * LINK_DIST) {
          const alpha = (1 - Math.sqrt(d2) / LINK_DIST) * 0.28;
          ctx.strokeStyle = `rgba(${LINE_RGB}, ${alpha})`;
          ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
        }
      }
      const mx = a.x - mouse.x, my = a.y - mouse.y;
      const md = Math.sqrt(mx * mx + my * my);
      if (md < MOUSE_DIST) {
        ctx.strokeStyle = `rgba(${LINE_RGB}, ${(1 - md / MOUSE_DIST) * 0.75})`;
        ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(mouse.x, mouse.y); ctx.stroke();
      }
    }

    for (const d of dots) {
      ctx.fillStyle = `rgba(${DOT_RGB}, 0.85)`;
      ctx.beginPath(); ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2); ctx.fill();
    }
  }

  function step(t) {
    const dt = Math.min((t - last) / 16.7, 3) || 1;
    last = t;
    for (const d of dots) {
      const mx = mouse.x - d.x, my = mouse.y - d.y;
      if (mx * mx + my * my < MOUSE_DIST * MOUSE_DIST) {
        d.vx += mx * MOUSE_PULL * 0.01 * dt;
        d.vy += my * MOUSE_PULL * 0.01 * dt;
      }
      // gentle damping keeps speeds near the initial drift
      d.vx *= 0.995; d.vy *= 0.995;
      if (Math.abs(d.vx) < 0.05) d.vx += rand(-0.02, 0.02);
      if (Math.abs(d.vy) < 0.05) d.vy += rand(-0.02, 0.02);
      d.x += d.vx * dt; d.y += d.vy * dt;
      if (d.x < -10) d.x = w + 10; else if (d.x > w + 10) d.x = -10;
      if (d.y < -10) d.y = h + 10; else if (d.y > h + 10) d.y = -10;
    }
    draw(t);
    raf = requestAnimationFrame(step);
  }

  function start() {
    cancelAnimationFrame(raf);
    if (reduceMotion.matches || document.hidden) { draw(0); return; }
    last = performance.now();
    raf = requestAnimationFrame(step);
  }

  window.addEventListener("pointermove", (e) => {
    mouse.x = e.clientX; mouse.y = e.clientY;
    if (reduceMotion.matches) draw(0);
  }, { passive: true });
  const away = () => { mouse.x = mouse.y = -1e4; if (reduceMotion.matches) draw(0); };
  document.documentElement.addEventListener("mouseleave", away);
  window.addEventListener("pointerup", (e) => { if (e.pointerType === "touch") away(); });
  window.addEventListener("blur", away);
  window.addEventListener("resize", () => resize(false));
  document.addEventListener("visibilitychange", start);
  if (reduceMotion.addEventListener) reduceMotion.addEventListener("change", start);

  resize(true);
  start();
})();
