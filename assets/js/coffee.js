// Coffee pour for batch pages: the page fills with coffee as you scroll.
// Scroll speed makes the surface slosh and splash; it settles when you stop.
// Decorative only. With reduced motion it is a calm, still level.
(function () {
  let raf = 0, cleanup = null;

  function start(root) {
    stop();
    const cv = document.createElement("canvas");
    const probe = document.createElement("i"); // reads the theme's coffee colours from CSS
    probe.className = "coffee-probe";
    root.append(cv, probe);
    const ctx = cv.getContext("2d");
    const still = matchMedia("(prefers-reduced-motion: reduce)");

    let W = 0, H = 0, colors = null, frame = 0, lastY = scrollY, drops = [];
    let level = 0, amp = 0, tilt = 0, tiltV = 0, phase = 0, pour = 0;

    const target = () => {
      const max = document.documentElement.scrollHeight - innerHeight;
      return max > 0 ? Math.min(1, Math.max(0, scrollY / max)) : 1;
    };
    const readColors = () => {
      const s = getComputedStyle(probe);
      colors = { crema: s.color, coffee: s.backgroundColor, stream: s.borderTopColor };
    };
    const resize = () => {
      const dpr = Math.min(2, devicePixelRatio || 1);
      W = innerWidth; H = innerHeight;
      cv.width = W * dpr; cv.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      draw();
    };
    const streamX = () => W - Math.max(28, W * 0.04);
    // Height of the coffee at x: the level, two waves that grow with scroll speed, and a slosh tilt.
    const surface = x => H * (1 - level)
      + Math.sin(x * 0.018 + phase) * (2 + amp)
      + Math.sin(x * 0.041 - phase * 1.3) * (1 + amp * 0.45)
      + tilt * (x - W / 2);
    const splash = (x, speed, n) => {
      for (let i = 0; i < n && drops.length < 80; i++) {
        drops.push({ x: x + (Math.random() - 0.5) * 30, y: surface(x), vx: (Math.random() - 0.5) * 3,
          vy: -(1.5 + Math.random() * speed), r: 1.2 + Math.random() * 2.8 });
      }
    };

    function draw() {
      if (!colors) readColors();
      ctx.clearRect(0, 0, W, H);
      if (level < 0.002 && !drops.length) return;
      const g = ctx.createLinearGradient(0, Math.max(0, H * (1 - level) - 40), 0, H);
      g.addColorStop(0, colors.crema);
      g.addColorStop(1, colors.coffee);
      ctx.beginPath();
      ctx.moveTo(0, H);
      for (let x = 0; x <= W + 8; x += 8) ctx.lineTo(x, surface(x));
      ctx.lineTo(W, H);
      ctx.closePath();
      ctx.fillStyle = g;
      ctx.fill();
      ctx.fillStyle = colors.coffee;
      for (const d of drops) { ctx.beginPath(); ctx.arc(d.x, d.y, d.r, 0, 7); ctx.fill(); }
      if (pour > 0 && level < 0.99) {
        const x = streamX(), w = 5 + Math.sin(phase * 4) * 1.2;
        ctx.globalAlpha = Math.min(1, pour) * 0.9;
        ctx.fillStyle = colors.stream;
        ctx.fillRect(x - w / 2, 0, w, surface(x));
        ctx.globalAlpha = 1;
      }
    }

    function step() {
      raf = 0;
      if (++frame % 30 === 1) readColors(); // follows a theme switch
      level += (target() - level) * 0.08;
      amp *= 0.955;                                  // waves calm down
      tiltV += -tilt * 0.06; tiltV *= 0.9; tilt += tiltV; // slosh wobbles back to level
      phase += 0.025 + amp * 0.004;
      pour = Math.max(0, pour - 0.025);
      for (const d of drops) { d.vy += 0.25; d.x += d.vx; d.y += d.vy; }
      drops = drops.filter(d => d.vy < 0 || d.y < surface(d.x) + 4);
      if (pour > 0.3 && Math.random() < 0.35) splash(streamX(), 2.5, 1); // the stream splashes where it lands
      draw();
      if (!document.hidden) raf = requestAnimationFrame(step);
    }
    const wake = () => { if (!raf && !still.matches) raf = requestAnimationFrame(step); };

    const onScroll = () => {
      const dy = scrollY - lastY;
      lastY = scrollY;
      if (still.matches) { level = target(); draw(); return; }
      const speed = Math.min(120, Math.abs(dy));
      amp = Math.min(34, amp + speed * 0.12);
      tiltV -= Math.max(-40, Math.min(40, dy)) * 0.0002;
      pour = 1;
      if (speed > 40) splash(Math.random() * W, speed * 0.09, Math.min(8, speed / 12));
      wake();
    };
    const onVisible = () => { if (!document.hidden) wake(); };

    level = target();
    resize();
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", resize);
    document.addEventListener("visibilitychange", onVisible);
    wake();
    cleanup = () => {
      removeEventListener("scroll", onScroll);
      removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", onVisible);
    };
  }

  function stop() {
    if (raf) cancelAnimationFrame(raf);
    raf = 0;
    if (cleanup) cleanup();
    cleanup = null;
  }

  window.Coffee = { start, stop };
})();
