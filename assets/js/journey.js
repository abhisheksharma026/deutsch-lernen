// Level map on the index: each level is one road that winds off into the distance.
// It starts wide (batch 1, near) and tapers towards the last batch (far). Stops shrink with it.
// Wide screens: the road runs left to right and rises. Narrow screens: it winds downward.
(function () {
  const NS = "http://www.w3.org/2000/svg";
  const NEAR = 14, FAR = 3, STEPS = 18; // road width at the start and the end; samples per segment
  let observers = [];

  function stops(n, W) {
    const last = Math.max(1, n - 1);
    if (W >= 640) {
      const H = 250;
      return { H, pts: Array.from({ length: n }, (_, i) => {
        const u = i / last;
        return { x: 40 + u * (W - 80), y: H - 72 - u * 96 + Math.sin(i * 1.15) * 40 * (1 - u * 0.5), u };
      }) };
    }
    const step = 88, A = Math.min(W * 0.3, 110);
    return { H: 70 + last * step + 60, pts: Array.from({ length: n }, (_, i) => {
      const u = i / last;
      return { x: W / 2 + Math.sin(i * 1.15) * A * (1 - u * 0.4), y: 56 + i * step, u };
    }) };
  }

  // Points along a smooth curve through the stops (Catmull-Rom as cubic Bezier), STEPS per segment.
  function sample(p) {
    const out = [p[0]];
    for (let i = 0; i < p.length - 1; i++) {
      const a = p[i - 1] || p[i], b = p[i], c = p[i + 1], e = p[i + 2] || c;
      const c1 = { x: b.x + (c.x - a.x) / 6, y: b.y + (c.y - a.y) / 6 };
      const c2 = { x: c.x - (e.x - b.x) / 6, y: c.y - (e.y - b.y) / 6 };
      for (let k = 1; k <= STEPS; k++) {
        const t = k / STEPS, m = 1 - t;
        out.push({
          x: m * m * m * b.x + 3 * m * m * t * c1.x + 3 * m * t * t * c2.x + t * t * t * c.x,
          y: m * m * m * b.y + 3 * m * m * t * c1.y + 3 * m * t * t * c2.y + t * t * t * c.y,
          u: b.u + (c.u - b.u) * t
        });
      }
    }
    return out;
  }

  // A filled ribbon along samples[from..to], NEAR wide at the start and FAR wide at the end.
  function ribbon(s, from, to) {
    const left = [], right = [];
    for (let i = from; i <= to; i++) {
      const a = s[Math.max(0, i - 1)], b = s[Math.min(s.length - 1, i + 1)];
      const dx = b.x - a.x, dy = b.y - a.y, len = Math.hypot(dx, dy) || 1;
      const w = (NEAR + (FAR - NEAR) * s[i].u) / 2, nx = -dy / len * w, ny = dx / len * w;
      left.push(`${(s[i].x + nx).toFixed(1)} ${(s[i].y + ny).toFixed(1)}`);
      right.push(`${(s[i].x - nx).toFixed(1)} ${(s[i].y - ny).toFixed(1)}`);
    }
    return `M${left.join("L")}L${right.reverse().join("L")}Z`;
  }

  function layout(map) {
    const items = [...map.querySelectorAll(".stop")];
    if (!items.length) return;
    const W = map.clientWidth, { pts, H } = stops(items.length, W), narrow = W < 640;
    map.style.height = H + "px";
    items.forEach((s, i) => {
      s.style.left = pts[i].x + "px";
      s.style.top = pts[i].y + "px";
      s.style.setProperty("--s", (1 - pts[i].u * 0.4).toFixed(2));
      s.classList.toggle("tip-left", !narrow && pts[i].x < 110);
      s.classList.toggle("tip-right", !narrow && pts[i].x > W - 110);
      s.classList.toggle("side-right", narrow && pts[i].x <= W / 2);
      s.classList.toggle("side-left", narrow && pts[i].x > W / 2);
    });
    const here = items.findIndex(s => s.dataset.state === "current");
    const finished = items.findIndex(s => s.dataset.state !== "done");
    const upto = here >= 0 ? here : finished < 0 ? items.length - 1 : finished - 1;
    const s = sample(pts);

    let svg = map.querySelector("svg");
    if (!svg) {
      svg = document.createElementNS(NS, "svg");
      svg.setAttribute("aria-hidden", "true");
      svg.innerHTML = '<path class="road"/><path class="done"/>';
      map.prepend(svg);
    }
    svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
    svg.querySelector(".road").setAttribute("d", ribbon(s, 0, s.length - 1));
    svg.querySelector(".done").setAttribute("d", upto > 0 ? ribbon(s, 0, upto * STEPS) : "");
  }

  function start(root) {
    stop();
    root.querySelectorAll(".map").forEach(map => {
      const ro = new ResizeObserver(() => layout(map));
      ro.observe(map);
      observers.push(ro);
      layout(map);
    });
  }

  function stop() {
    observers.forEach(o => o.disconnect());
    observers = [];
  }

  window.Journey = { start, stop };
})();
