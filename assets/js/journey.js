// Level map on the index: each level is one dragon winding off into the distance,
// head near the viewer at batch 1, body tapering away, tail flicking up at the shrine gate.
// Stops are small circles riding on the dragon's back; hovering one names the batch.
// Wide screens: it runs left to right and rises. Narrow screens: it winds downward.
(function () {
  const NS = "http://www.w3.org/2000/svg";
  const STEPS = 18; // curve samples per segment
  // Clearance envelope shared by the anatomy generators and by the label placer, so new
  // extremities can never grow outside the radius bodyPenalty() reserves for them.
  const BODY_ENVELOPE = Object.freeze({ dorsal: 3.18, ventral: 2.28 });
  const FORELEG = "M-.28 .68C-.12 1.05 .08 1.22 .37 1.32L.64 1.55L.51 1.84L.16 1.78L-.08 1.51L-.51 1.34L-.72 .96Z";
  const CLAW_RAYS = Object.freeze([
    [.5, 1.73, .88, 1.91],
    [.45, 1.68, .69, 2.04],
    [.32, 1.7, .36, 2.09]
  ]);

  function claws(seed) {
    return CLAW_RAYS.map(([x1, y1, x2, y2], i) => {
      const reach = .72 + rnd(seed + i * 7.19) * .24;
      const ex = x1 + (x2 - x1) * reach, ey = y1 + (y2 - y1) * reach;
      return `M${x1} ${y1}L${ex.toFixed(3)} ${ey.toFixed(3)}`;
    }).join("");
  }
  // Three nested, asymmetric envelopes create a white-hot jet with torn, dangerous edges.
  const FIRE_OUTER = "M.05 .37L-.46 .6L-.82 .4L-1.25 .82L-1.2 .35L-1.78 .62L-1.62 .14L-2.28 .42L-2.02-.08L-3.58-.02L-2.78-.42L-3.28-.9L-2.31-.73L-2.02-1.4L-1.58-.72L-1.2-1.02L-.88-.46L-.34-.56L.06-.29Q-.13 .03 .05 .37Z";
  const FIRE_MID = "M.06 .25L-.44 .43L-.77 .23L-1.17 .55L-1.16 .16L-1.72 .34L-1.5-.08L-2.76-.19L-1.91-.48L-1.82-.98L-1.4-.52L-.98-.72L-.69-.34L-.25-.4L.06-.18Q-.09 .03 .06 .25Z";
  const FIRE_CORE = "M.08 .13L-.36 .27L-.67 .08L-1.26 .17L-.93-.15L-1.62-.38L-.86-.44L-.72-.76L-.48-.36L-.17-.31L.08-.12Q-.04 .01 .08 .13Z";
  const TAIL = "M0 1C1.6 1.1 3 1.9 4.2 3.4C3.4 1.4 3.6 -.8 4.2 -3C2.6 -1.4 1.2 -1 0 -1Z";
  // Drawn dragon head: one illustration in head-local units (+x forward, +y the spiked side),
  // layered back to front as silhouette, then shading planes, then features.
  const HD_MANE = "M-1.5-.1C-1.74-.52-1.6-.92-1.24-1.14C-1.3-.72-1.14-.44-.96-.24ZM-.95-.22C-1.04-.62-.8-.94-.48-1.08C-.58-.68-.46-.42-.3-.22ZM-.4-.18C-.44-.56-.2-.82 .08-.92C-.02-.58 .04-.36 .14-.2Z";
  const HD_HORN = "M-1.78 1.92C-1.42 2.66-.98 3.36-.26 4.08C-.48 3.32-.78 2.5-.98 1.88ZM-.98 3.02C-1.28 3.34-1.64 3.56-2.06 3.68C-1.64 3.46-1.32 3.2-1.12 2.88ZM-2.62 1.76C-2.46 2.3-2.2 2.76-1.8 3.16C-1.92 2.6-2.06 2.14-2.16 1.74Z";
  const HD_WHISK = "M-5.98 .24C-6.9-.06-7.7-.58-8.68-.82C-7.8-.3-6.96 .16-5.86 .52ZM-6.04 .64C-7.04 .62-7.96 .34-8.96 .34C-7.96 .72-7.0 1.04-5.92 .96Z";
  const HD_JAW = "M-1.86 .04C-2.62-.54-3.9-1.06-5.2-1.18C-5.86-1.24-6.2-1.06-6.22-.78C-6.24-.56-6.0-.46-5.64-.44C-4.64-.36-3.42-.26-2.5-.12C-2.2-.08-1.96 0-1.86 .04Z";
  const HD_JAWDARK = "M-1.9 .02C-2.66-.52-3.94-1.02-5.22-1.14C-5.88-1.2-6.22-1.02-6.24-.76C-6.0-.92-5.6-1.0-5.1-.94C-3.9-.8-2.7-.4-1.9 .02Z";
  const HD_SKULL = "M0 1.6C-.2 1.86-.9 2.02-1.6 2.04C-2.22 2.02-2.62 1.82-2.96 1.52C-3.62 1.44-4.62 1.32-5.46 1.04C-5.92 .9-6.2 .74-6.28 .52C-6.32 .3-6.22 .12-6.02 .04C-5.34-.1-4.42-.2-3.62-.2C-2.92-.2-2.32-.1-1.92 .1C-1.22 .36-.52 .72 0 1.02Z";
  const HD_TOP = "M-.5 1.52C-1.3 1.78-2.1 1.8-2.86 1.48C-3.56 1.4-4.58 1.26-5.4 .98C-5.46 1.12-5.1 1.24-4.5 1.36C-3.5 1.56-2.1 1.7-1.2 1.64Z";
  const HD_SHADOW = "M-1.92 .1C-1.3 .34-.6 .7 0 1.02L0 1.3C-.66 .96-1.4 .6-2.06 .38C-2.5 .24-2.96 .18-3.4 .18C-2.9 .06-2.36-.02-1.92 .1Z";
  const HD_MOUTH = "M-6.0 .02C-5.3-.1-4.4-.2-3.6-.2C-2.9-.2-2.3-.1-1.9 .08C-2.6-.44-3.84-.92-5.1-1.02C-5.66-1.06-5.96-.92-6.0-.72Z";
  // Teeth vary in height, width, lean, and occasionally go missing. A row of identical
  // triangles was the loudest remaining cartoon cue on the head.
  function teeth(seed) {
    const rows = [
      { dir: -1, teeth: [[-5.66,-.09,.43,.16],[-5.18,-.145,.29,.13],[-4.68,-.18,.21,.11],[-4.14,-.195,.16,.09],[-3.54,-.195,.13,.08],[-2.94,-.175,.12,.07]] },
      { dir: 1, teeth: [[-5.38,-.455,.31,.14],[-4.8,-.51,.27,.12],[-4.16,-.53,.22,.11],[-3.4,-.51,.19,.1],[-2.66,-.43,.15,.09]] }
    ];
    return rows.flatMap((row, r) => row.teeth.map(([x, y, h, w], i) => {
      const key = seed + r * 103 + i * 13.7;
      if (i > 0 && rnd(key + .31) < .1) return "";
      const height = h * (.72 + rnd(key + 1.7) * .26), half = w * (.78 + rnd(key + 3.4) * .2);
      const lean = (rnd(key + 5.1) - .5) * half * .34;
      return `M${(x - half).toFixed(3)} ${y.toFixed(3)}L${(x + lean).toFixed(3)} ${(y + row.dir * height).toFixed(3)}L${(x + half).toFixed(3)} ${y.toFixed(3)}Z`;
    })).join("");
  }
  const HD_BROW = "M-3.46 1.34C-3.04 1.62-2.3 1.62-1.92 1.28C-2.26 1.8-3.06 1.82-3.46 1.34Z";
  const HD_EYE = "M-3.18 1.12C-2.98 1.4-2.46 1.4-2.26 1.12C-2.46 .88-2.98 .88-3.18 1.12Z";
  const HD_SCALES = "M-5.3 .68Q-5.0 .86-4.7 .7M-4.6 .86Q-4.26 1.04-3.92 .88M-3.8 1.0Q-3.48 1.16-3.16 1.0M-2.0 1.56Q-1.68 1.7-1.38 1.5M-1.9 .72Q-1.56 .9-1.24 .7M-1.3 .4Q-1.0 .58-.7 .4M-4.9 .34Q-4.6 .5-4.3 .36M-3.9 .28Q-3.58 .44-3.26 .3M-2.8 .3Q-2.5 .46-2.2 .32";
  const HD_NOSTRIL = "M-5.9 .62C-5.8 .78-5.6 .78-5.54 .62C-5.6 .5-5.8 .5-5.9 .62Z";
  let observers = [], seq = 0;

  // Geometry for one level: where the stops sit, how wide the body is at each end, how tall the shrine is.
  function level(n, W) {
    const last = Math.max(1, n - 1);
    if (W >= 1080) {
      // Start far enough in for the enlarged muzzle, whiskers and full fire plume. Below this
      // width the vertical layout leaves the horizontal dragon run long enough to stay legible.
      const H = 410, x0 = 540, x1 = W - 128, y0 = 290, y1 = 156;
      return { H, near: 72, far: 17, shrine: 86, pts: Array.from({ length: n }, (_, i) => {
        const u = i / last;
        return { x: x0 + u * (x1 - x0), y: y0 + u * (y1 - y0) + Math.sin(i * 1.15) * 44 * (1 - u * 0.78), u };
      }) };
    }
    const step = 88, startY = 440, A = Math.min(W * 0.26, 96);
    return { H: startY + last * step + 182, near: 60, far: 16, shrine: 76, pts: Array.from({ length: n }, (_, i) => {
      const u = i / last;
      return { x: W / 2 + Math.sin(i * 1.15) * A * (1 - u * 0.4), y: startY + i * step, u };
    }) };
  }

  // Points along a smooth curve through the stops (Catmull-Rom as cubic Bezier), STEPS per segment.
  function sample(p, uprightStart = false) {
    const out = [p[0]];
    for (let i = 0; i < p.length - 1; i++) {
      const a = p[i - 1] || p[i], b = p[i], c = p[i + 1], e = p[i + 2] || c;
      // On narrow maps the enlarged head enters from below the available top edge. A vertical
      // first control handle contains its long muzzle/fire axis without moving either stop.
      const c1 = uprightStart && i === 0
        ? { x: b.x, y: b.y + (c.y - b.y) / 2 }
        : { x: b.x + (c.x - a.x) / 6, y: b.y + (c.y - a.y) / 6 };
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

  // Per sample: position, unit forward, unit normal towards the spiked side, half width (near .. far).
  function frames(s, near, far) {
    return s.map((p, i) => {
      const a = s[Math.max(0, i - 1)], b = s[Math.min(s.length - 1, i + 1)];
      const dx = b.x - a.x, dy = b.y - a.y, len = Math.hypot(dx, dy) || 1;
      return { x: p.x, y: p.y, u: p.u, dx: dx / len, dy: dy / len, nx: dy / len, ny: -dx / len, w: (near + (far - near) * p.u) / 2 };
    });
  }

  const at = (f, k) => ({ x: f.x + f.nx * f.w * k, y: f.y + f.ny * f.w * k }); // a point k half-widths off the spine
  const P = p => `${p.x.toFixed(1)} ${p.y.toFixed(1)}`;
  const deg = f => Math.atan2(f.dy, f.dx) * 180 / Math.PI;

  // A filled band between two offsets off the spine, along frames[from..to]. The dragon is
  // built from a few of these: the whole body, the darker scaled back, and the edge shading.
  function band(F, a, b, from, to) {
    const up = [], down = [];
    for (let i = from; i <= to; i++) { up.push(P(at(F[i], a))); down.push(P(at(F[i], b))); }
    return `M${up.join("L")}L${down.reverse().join("L")}Z`;
  }
  const ribbon = (F, from, to) => band(F, 1, -1, from, to);

  // Sample indices spaced by `mult` half-widths of arc length, so detail packs tighter into the distance.
  function picks(F, mult) {
    const out = [0];
    let acc = 0;
    for (let i = 1; i < F.length; i++) {
      acc += Math.hypot(F[i].x - F[i - 1].x, F[i].y - F[i - 1].y);
      if (acc >= F[i].w * mult) { acc = 0; out.push(i); }
    }
    return out;
  }

  // Dorsal spikes vary deterministically instead of repeating on a seven-item cycle, and
  // reserve .1 half-width inside the dorsal envelope so labels never collide with a tip.
  function spikes(F, seed) {
    const p = picks(F, .96), d = [];
    for (let k = 0; k < p.length - 1; k++) {
      const a = F[p[k]], b = F[p[k + 1]], key = seed + k * 19.37;
      const base = .91 + rnd(key + .7) * .05;
      const maxHeight = BODY_ENVELOPE.dorsal - base - .1;
      const height = 1.12 + rnd(key + 2.3) * (maxHeight - 1.12);
      const rake = .18 + rnd(key + 4.9) * .64;
      const A = at(a, base), B = at(b, base), h = Math.min(a.w, b.w) * height;
      const nx = (a.nx + b.nx) / 2, ny = (a.ny + b.ny) / 2;
      const px = A.x + (B.x - A.x) * rake + nx * h, py = A.y + (B.y - A.y) * rake + ny * h;
      d.push(`M${P(A)}L${px.toFixed(1)} ${py.toFixed(1)}L${P(B)}Z`);
    }
    return d.join("");
  }

  // Belly plates: thin lines across the back.
  const plates = F => picks(F, .55).map(i => `M${P(at(F[i], -.06))}L${P(at(F[i], -.88))}`).join("");

  // Scale seams vary in spacing, reach and bow, and some are skipped. Evenly spaced marks
  // of one curvature read as a printed pattern rather than as skin. Capped at .8 half-width.
  function scaleMarks(F, seed) {
    return picks(F, .82).slice(1, -1).map((i, k) => {
      const key = seed + k * 17.13;
      if (rnd(key + .4) < .14) return "";
      const f = F[i], inner = .12 + rnd(key + 2.1) * .12, outer = .62 + rnd(key + 4.7) * .18;
      const a = at(f, inner), b = at(f, outer);
      const bow = f.w * (.05 + rnd(key + 9.9) * .08) * (rnd(key + 7.3) < .5 ? -1 : 1);
      const mx = (a.x + b.x) / 2 + f.dx * bow, my = (a.y + b.y) / 2 + f.dy * bow;
      return `M${P(a)}Q${mx.toFixed(1)} ${my.toFixed(1)} ${P(b)}`;
    }).join("");
  }

  // Limbs sit at two depths; the body covers their roots so they feel attached rather than pasted on.
  // Each limb gets its own attachment point, size, twist and claw reach. All four being
  // the same path transformed was as readable as the repeating spikes. Scale caps at .96
  // so even the longest claw stays inside the ventral envelope after rotation.
  function limb(F, u, side, depth, phase, seed) {
    const attachU = Math.max(.04, Math.min(.96, u + (rnd(seed + .5) - .5) * .028));
    const f = F[Math.round((F.length - 1) * attachU)], s = Math.max(f.w, 4.5);
    const size = .86 + rnd(seed + 2.2) * .1, twist = (rnd(seed + 4.8) - .5) * 8;
    return `<g class="limb ${depth}" transform="translate(${f.x.toFixed(1)} ${f.y.toFixed(1)}) rotate(${deg(f).toFixed(1)}) scale(${s.toFixed(2)} ${(s * side).toFixed(2)})">
      <g class="paddle" style="--p:${phase}s">
        <g class="limb-anatomy" transform="rotate(${twist.toFixed(2)}) scale(${size.toFixed(3)})">
          <path class="limb-body" d="${FORELEG}"/>
          <path class="claws" d="${claws(seed + 11.3)}"/>
        </g>
      </g>
    </g>`;
  }

  // The head group is translate(head) rotate(deg) scale(hk,-hk). To light it from the
  // moon, the map-space vector head->moon has to come back into head-local units: undo
  // the rotation, then undo the mirrored scale. Every head gradient is then laid out
  // along this one axis, so the skull, jaw and muzzle share a single light field instead
  // of each path restarting its own.
  function headLight(head, moon, hk) {
    const a = -Math.atan2(head.dy, head.dx), mx = moon.x - head.x, my = moon.y - head.y;
    const lx = (mx * Math.cos(a) - my * Math.sin(a)) / hk;
    const ly = -(mx * Math.sin(a) + my * Math.cos(a)) / hk;
    const len = Math.hypot(lx, ly) || 1;
    return { x: lx / len, y: ly / len };
  }

  // Head bounding box in local units, used to span the gradients across it.
  const HD_CX = -3.1, HD_CY = .55, HD_R = 5.4;
  const lightAxis = (L, sign = 1) =>
    `x1="${(HD_CX + L.x * HD_R * sign).toFixed(2)}" y1="${(HD_CY + L.y * HD_R * sign).toFixed(2)}" ` +
    `x2="${(HD_CX - L.x * HD_R * sign).toFixed(2)}" y2="${(HD_CY - L.y * HD_R * sign).toFixed(2)}"`;

  function dragonDefs(id, L) {
    return `<defs>
      <linearGradient id="${id}-hd-key" gradientUnits="userSpaceOnUse" ${lightAxis(L)}>
        <stop class="hd-key-lit" offset="0"/><stop class="hd-key-lit" offset=".3"/><stop class="hd-key-mid" offset=".3"/><stop class="hd-key-mid" offset=".62"/><stop class="hd-key-deep" offset=".62"/><stop class="hd-key-deep" offset="1"/>
      </linearGradient>
      <linearGradient id="${id}-hd-sheen" gradientUnits="userSpaceOnUse" ${lightAxis(L)}>
        <stop class="hd-sheen-hot" offset="0"/><stop class="hd-sheen-mid" offset=".38"/><stop class="hd-sheen-out" offset=".8"/>
      </linearGradient>
      <radialGradient id="${id}-hd-form" gradientUnits="userSpaceOnUse" cx="${(HD_CX + L.x * 2).toFixed(2)}" cy="${(HD_CY + L.y * 1.4).toFixed(2)}" r="2.9">
        <stop class="hd-form-hot" offset="0"/><stop class="hd-form-mid" offset=".44"/><stop class="hd-form-out" offset="1"/>
      </radialGradient>
      <radialGradient id="${id}-hd-core" gradientUnits="userSpaceOnUse" cx="${(HD_CX - L.x * 2.6).toFixed(2)}" cy="${(HD_CY - L.y * 1.9).toFixed(2)}" r="4.1">
        <stop class="hd-core-deep" offset="0"/><stop class="hd-core-mid" offset=".5"/><stop class="hd-core-out" offset="1"/>
      </radialGradient>
      <radialGradient id="${id}-ao">
        <stop class="ao-deep" offset="0"/><stop class="ao-mid" offset=".52"/><stop class="ao-out" offset="1"/>
      </radialGradient>
      <radialGradient id="${id}-iris" gradientUnits="userSpaceOnUse" cx="-2.82" cy="1.2" r=".58">
        <stop class="iris-hot" offset="0"/><stop class="iris-mid" offset=".45"/><stop class="iris-rim" offset="1"/>
      </radialGradient>
      <linearGradient id="${id}-hd-occl" gradientUnits="userSpaceOnUse" ${lightAxis(L, -1)}>
        <stop class="hd-occl-deep" offset="0"/><stop class="hd-occl-mid" offset=".42"/><stop class="hd-occl-out" offset=".9"/>
      </linearGradient>
      <linearGradient id="${id}-body" x1="0" y1="0" x2="0" y2="1">
        <stop class="body-lit" offset="0"/><stop class="body-lit" offset=".34"/><stop class="body-mid" offset=".34"/><stop class="body-mid" offset=".68"/><stop class="body-deep" offset=".68"/><stop class="body-deep" offset="1"/>
      </linearGradient>
      <linearGradient id="${id}-back" x1="0" y1="0" x2="1" y2="1">
        <stop class="back-lit" offset="0"/><stop class="back-lit" offset=".5"/><stop class="back-deep" offset=".5"/><stop class="back-deep" offset="1"/>
      </linearGradient>
      <linearGradient id="${id}-head" x1="0" y1="0" x2="0" y2="1">
        <stop class="body-lit" offset="0"/><stop class="body-mid" offset=".44"/><stop class="body-deep" offset="1"/>
      </linearGradient>
      <linearGradient id="${id}-fire-outer" x1="0" y1="0" x2="1" y2="0">
        <stop class="fire-red" offset="0"/><stop class="fire-red" offset=".42"/><stop class="fire-orange" offset=".42"/><stop class="fire-orange" offset=".78"/><stop class="fire-gold" offset=".78"/><stop class="fire-gold" offset="1"/>
      </linearGradient>
      <linearGradient id="${id}-fire-mid" x1="0" y1="0" x2="1" y2="0">
        <stop class="fire-orange" offset="0"/><stop class="fire-orange" offset=".38"/><stop class="fire-gold" offset=".38"/><stop class="fire-gold" offset=".74"/><stop class="fire-white" offset=".74"/><stop class="fire-white" offset="1"/>
      </linearGradient>
      <radialGradient id="${id}-shrine-aura">
        <stop class="shrine-glow-core" offset="0"/><stop class="shrine-glow-mid" offset=".46"/><stop class="shrine-glow-edge" offset="1"/>
      </radialGradient>
      <linearGradient id="${id}-shrine-light" x1="0" y1="0" x2="0" y2="1">
        <stop class="shrine-light-hot" offset="0"/><stop class="shrine-light-warm" offset="1"/>
      </linearGradient>
      <filter id="${id}-body-shadow" x="-35%" y="-45%" width="170%" height="205%" color-interpolation-filters="sRGB">
        <feDropShadow dx="0" dy="6" stdDeviation="5" flood-color="#020805" flood-opacity=".62"/>
        <feDropShadow dx="0" dy="1" stdDeviation="1.3" flood-color="#000" flood-opacity=".48"/>
      </filter>
      <linearGradient id="${id}-sky" x1="0" y1="0" x2="0" y2="1">
        <stop class="sky-high" offset="0"/><stop class="sky-mid" offset=".55"/><stop class="sky-low" offset="1"/>
      </linearGradient>
      <radialGradient id="${id}-moon">
        <stop class="moon-core" offset="0"/><stop class="moon-face" offset=".7"/><stop class="moon-rim" offset="1"/>
      </radialGradient>
      <radialGradient id="${id}-moon-glow">
        <stop class="moon-glow-in" offset="0"/><stop class="moon-glow-mid" offset=".38"/><stop class="moon-glow-out" offset="1"/>
      </radialGradient>
      <filter id="${id}-cloud" x="-25%" y="-90%" width="150%" height="280%" color-interpolation-filters="sRGB">
        <feGaussianBlur stdDeviation="9"/>
      </filter>
      <filter id="${id}-cloud-soft" x="-25%" y="-90%" width="150%" height="280%" color-interpolation-filters="sRGB">
        <feGaussianBlur stdDeviation="15"/>
      </filter>
      <filter id="${id}-fire-glow" x="-65%" y="-130%" width="230%" height="360%" color-interpolation-filters="sRGB">
        <feGaussianBlur in="SourceAlpha" stdDeviation=".16" result="blur-wide"/>
        <feFlood flood-color="#d31300" flood-opacity=".4" result="heat-wide"/>
        <feComposite in="heat-wide" in2="blur-wide" operator="in" result="glow-wide"/>
        <feGaussianBlur in="SourceAlpha" stdDeviation=".06" result="blur-hot"/>
        <feFlood flood-color="#ff8a00" flood-opacity=".6" result="heat-hot"/>
        <feComposite in="heat-hot" in2="blur-hot" operator="in" result="glow-hot"/>
        <feMerge><feMergeNode in="glow-wide"/><feMergeNode in="glow-hot"/><feMergeNode in="SourceGraphic"/></feMerge>
      </filter>
    </defs>`;
  }

  const boxAt = (x, y, w, h) => ({ left: x - w / 2, right: x + w / 2, top: y - h / 2, bottom: y + h / 2 });
  const overlapArea = (a, b) => Math.max(0, Math.min(a.right, b.right) - Math.max(a.left, b.left)) * Math.max(0, Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top));
  const pointBoxDistance = (p, b) => Math.hypot(Math.max(b.left - p.x, 0, p.x - b.right), Math.max(b.top - p.y, 0, p.y - b.bottom));

  // Convert a local head-space rectangle to a conservative map-space box. The head's flipped
  // local y axis is the same direction as the sampled body's normal.
  function transformedBox(f, scale, local, pad) {
    const corners = [[local.left, local.top], [local.right, local.top], [local.right, local.bottom], [local.left, local.bottom]]
      .map(([x, y]) => ({ x: f.x + (f.dx * x + f.nx * y) * scale, y: f.y + (f.dy * x + f.ny * y) * scale }));
    return {
      left: Math.min(...corners.map(p => p.x)) - pad,
      right: Math.max(...corners.map(p => p.x)) + pad,
      top: Math.min(...corners.map(p => p.y)) - pad,
      bottom: Math.max(...corners.map(p => p.y)) + pad
    };
  }

  function outsidePenalty(rect, W, H, pad = 4) {
    return Math.max(0, pad - rect.left) + Math.max(0, rect.right - W + pad) + Math.max(0, pad - rect.top) + Math.max(0, rect.bottom - H + pad);
  }

  // Penalize contact with every part of the serpentine body, not just the segment under the
  // stop. The positive-normal side includes the taller dorsal spikes.
  function bodyPenalty(rect, center, F, gap) {
    let penalty = 0;
    for (let i = 0; i < F.length; i += 2) {
      const f = F[i], side = (center.x - f.x) * f.nx + (center.y - f.y) * f.ny;
      const radius = f.w * (side >= 0 ? BODY_ENVELOPE.dorsal : BODY_ENVELOPE.ventral) + gap;
      const miss = radius - pointBoxDistance(f, rect);
      if (miss > 0) penalty += miss * miss;
    }
    return penalty;
  }

  // Try both sides of the body and small tangent offsets. This lets a label move diagonally
  // when a pure left/right or above/below placement would run into the map edge or the head.
  function annotationPlacement(f, size, W, H, F, artBoxes, gap, avoid = null, preferSide = 0) {
    const candidates = [], maxExtra = Math.min(240, Math.max(W, H) * .34);
    for (const side of [-1, 1]) {
      for (const tangentBias of [-.55, 0, .55]) {
        const vx = f.nx * side + f.dx * tangentBias, vy = f.ny * side + f.dy * tangentBias;
        const vl = Math.hypot(vx, vy), ux = vx / vl, uy = vy / vl;
        const normalShare = Math.max(.55, Math.abs(ux * f.nx + uy * f.ny));
        const radius = f.w * (side > 0 ? BODY_ENVELOPE.dorsal : BODY_ENVELOPE.ventral);
        const projectedHalf = Math.abs(f.nx) * size.w / 2 + Math.abs(f.ny) * size.h / 2;
        const base = (radius + projectedHalf + gap) / normalShare;
        for (let extra = 0; extra <= maxExtra; extra += 8) {
          const center = { x: f.x + ux * (base + extra), y: f.y + uy * (base + extra) };
          const rect = boxAt(center.x, center.y, size.w, size.h);
          const edge = outsidePenalty(rect, W, H), body = bodyPenalty(rect, center, F, gap);
          const art = artBoxes.reduce((sum, box) => sum + overlapArea(rect, box), 0), obstacle = avoid ? overlapArea(rect, avoid) : 0;
          const clear = edge === 0 && body === 0 && art === 0 && obstacle === 0;
          const preference = preferSide && side !== preferSide ? 12 : 0;
          const score = (clear ? 0 : 1e7) + edge * 1e5 + body * 1e3 + art * 1e3 + obstacle * 500 + extra + preference + Math.abs(tangentBias) * 2;
          candidates.push({ center, rect, side, score });
          if (clear) break;
        }
      }
    }
    return candidates.reduce((best, item) => !best || item.score < best.score ? item : best, null);
  }

  function placeAnnotations(items, pts, F, W, H, head, headScale, flameScale) {
    const flameLeft = -5.68 - 3.62 * flameScale, flameTop = -.32 - 1.46 * flameScale;
    const artBoxes = [
      transformedBox(head, headScale, { left: -10.85, right: .9, top: -1.75, bottom: 3.05 }, 8),
      transformedBox(head, headScale, { left: -3, right: .9, top: 1.3, bottom: 4.9 }, 8),
      transformedBox(head, headScale, { left: flameLeft, right: -5.38, top: flameTop, bottom: -.32 + .86 * flameScale }, 8)
    ];

    items.forEach((stop, i) => {
      const f = F[Math.min(i * STEPS, F.length - 1)], tip = stop.querySelector(".stop-tip");
      const tipSize = { w: tip.offsetWidth || 140, h: tip.offsetHeight || 48 };
      const tipPlace = annotationPlacement(f, tipSize, W, H, F, artBoxes, 8);
      const anchor = pts[i];

      stop.style.setProperty("--tip-x", `${(tipPlace.center.x - anchor.x).toFixed(1)}px`);
      stop.style.setProperty("--tip-y", `${(tipPlace.center.y - anchor.y).toFixed(1)}px`);
      const tipDx = tipPlace.center.x - anchor.x, tipDy = tipPlace.center.y - anchor.y;
      stop.style.setProperty("--tip-align", Math.abs(tipDx) > Math.abs(tipDy) ? tipDx > 0 ? "left" : "right" : "center");
      // The enlarged body leaves no reliable exterior pocket near every stop. Keep the batch
      // number in its own circle: its distance to its stop is zero and therefore always less
      // than its distance to either neighbouring stop.
      stop.style.setProperty("--num-x", "0px");
      stop.style.setProperty("--num-y", "0px");
    });
  }

  // A rustic Shinto shrine, drawn one unit tall with the torii opening on the ground line.
  function shrine(id) {
    const lantern = x => `<g class="shrine-lantern" transform="translate(${x} 0)">
      <circle class="shrine-lantern-glow" cx="0" cy="-.3" r=".145" fill="url(#${id}-shrine-aura)"/>
      <path class="shrine-lantern-post" d="M-.018-.23H.018V-.035H-.018Z"/>
      <path class="shrine-lantern-cap" d="M-.075-.37H.075L.098-.34H-.098ZM-.09-.255H.09L.068-.225H-.068Z"/>
      <path class="shrine-lantern-light" d="M-.064-.34H.064V-.265H-.064Z" fill="url(#${id}-shrine-light)"/>
    </g>`;
    return `<ellipse class="shrine-aura" cx="0" cy="-.4" rx=".72" ry=".59" fill="url(#${id}-shrine-aura)"/>
      <ellipse class="shrine-ground" cx="0" cy=".005" rx=".62" ry=".075"/>
      <path class="shrine-wall" d="M-.43-.6H.43V-.12H-.43Z"/>
      <path class="shrine-sanctum" d="M-.145-.48H.145V-.13H-.145Z" fill="url(#${id}-shrine-light)"/>
      <path class="shrine-screen" d="M-.105-.45V-.15M0-.47V-.14M.105-.45V-.15M-.14-.35H.14M-.14-.24H.14"/>
      <path class="shrine-timber" d="M-.45-.62H-.36V-.12H-.45ZM.36-.62H.45V-.12H.36ZM-.205-.54H-.15V-.12H-.205ZM.15-.54H.205V-.12H.15ZM-.45-.58H.45V-.515H-.45ZM-.4-.2H.4V-.15H-.4Z"/>
      <path class="shrine-roof-shadow" d="M-.63-.57Q-.31-.64 0-.63Q.31-.64 .63-.57L.57-.48Q0-.55-.57-.48Z"/>
      <path class="shrine-roof" d="M-.69-.565Q-.565-.625-.49-.755Q-.25-.92 0-.91Q.25-.92 .49-.755Q.565-.625 .69-.565L.595-.49Q.3-.59 0-.575Q-.3-.59-.595-.49Z"/>
      <path class="shrine-ridge" d="M-.2-.89Q0-1.01 .2-.89M-.63-.57Q-.68-.56-.72-.59M.63-.57Q.68-.56 .72-.59"/>
      <path class="shrine-step" d="M-.39-.13H.39L.46-.07H-.46ZM-.47-.07H.47L.57 0H-.57Z"/>
      <g class="shrine-torii">
        <path class="shrine-torii-post" d="M-.315-.43H-.245L-.215-.035H-.33ZM.245-.43H.315L.33-.035H.215Z"/>
        <path class="shrine-torii-beam" d="M-.49-.51Q0-.565 .49-.51L.455-.43Q0-.475-.455-.43ZM-.39-.405H.39V-.35H-.39Z"/>
      </g>
      ${lantern(-.5)}${lantern(.5)}`;
  }

  // --- night sky -----------------------------------------------------------
  // The mood in a moonlit dragon painting comes from where the light sits, not
  // from the brush strokes: a moon low behind the head, torn cloud bands
  // drifting across it, the body reading as a silhouette against the glow.
  // That staging is cheap here. The painted texture is not, so we do not fake it.

  // Deterministic hash-noise: the same map must redraw identically on resize.
  const rnd = n => { const x = Math.sin(n * 12.9898) * 43758.5453; return x - Math.floor(x); };

  // A torn horizontal band. It runs well past both edges so drifting never
  // exposes an end, and it is heavily blurred, so the polygon reads as vapour.
  function cloudBand(W, y, h, seed) {
    const n = 11, x0 = -W * .32, step = W * 1.64 / n, top = [], bot = [];
    for (let i = 0; i <= n; i++) {
      const x = x0 + step * i;
      top.push([x, y + (rnd(seed + i) - .5) * h * .95 + Math.sin(i * .8 + seed) * h * .42]);
      bot.push([x, y + h + (rnd(seed + 40 + i) - .5) * h * 1.15 + Math.sin(i * .62 + seed * 2) * h * .38]);
    }
    // Smooth the outline through quadratic midpoints. A straight-segment polygon
    // survives the blur as visible facets, which is glaring against a light page.
    const ring = top.concat(bot.reverse());
    let d = `M${ring[0][0].toFixed(1)} ${ring[0][1].toFixed(1)}`;
    for (let i = 1; i < ring.length; i++) {
      const [px, py] = ring[i - 1], [cx2, cy2] = ring[i];
      d += `Q${px.toFixed(1)} ${py.toFixed(1)} ${((px + cx2) / 2).toFixed(1)} ${((py + cy2) / 2).toFixed(1)}`;
    }
    return d + "Z";
  }

  const starField = (W, H, n) => Array.from({ length: n }, (_, i) =>
    `<circle cx="${(rnd(i * 3.1) * W).toFixed(1)}" cy="${(rnd(i * 7.7 + 1) * H * .6).toFixed(1)}" r="${(.5 + rnd(i * 11.3) * .85).toFixed(2)}" style="--tw:${(2.4 + rnd(i * 5.5) * 4.2).toFixed(1)}s;--td:${(rnd(i * 2.3) * 5).toFixed(1)}s"/>`
  ).join("");

  // The moon sits just behind and above the head, so the muzzle and the flame
  // break its edge the way the reference does. Clamped to stay fully on the map.
  function moonAt(W, H, head, narrow) {
    const r = Math.max(46, Math.min(W, H) * (narrow ? .17 : .145));
    // Wide: the head runs left, so the moon sits above and behind it. Narrow: the
    // head points straight up and the flame would sit right on top of the moon,
    // so it moves to whichever side of the head has room instead.
    const side = head.x < W / 2 ? 1 : -1;
    const x = narrow ? head.x + side * r * 1.25 : head.x - r * .5;
    const y = narrow ? head.y + r * .35 : head.y - r * 1.45;
    return {
      r,
      x: Math.min(Math.max(x, r * 1.1), W - r * 1.1),
      y: Math.min(Math.max(y, r * 1.05), H * .62)
    };
  }

  // The map is a band inside a wider section, so an unfaded wash reads as a
  // rectangle pasted onto the page. Everything in the sky is masked to fade out
  // towards the edges instead.
  const fadeMask = (id, W, H) => `<defs>
      <radialGradient id="${id}-fade" cx="50%" cy="54%" r="64%">
        <stop offset="0" stop-color="#fff"/><stop offset=".46" stop-color="#fff"/><stop offset="1" stop-color="#000"/>
      </radialGradient>
      <mask id="${id}-fade-mask" maskUnits="userSpaceOnUse" x="0" y="0" width="${W}" height="${H}">
        <rect x="0" y="0" width="${W}" height="${H}" fill="url(#${id}-fade)"/>
      </mask>
    </defs>`;

  function sky(id, W, H, moon) {
    return `${fadeMask(id, W, H)}<g class="sky" mask="url(#${id}-fade-mask)">
      <rect class="sky-wash" x="0" y="0" width="${W}" height="${H}" fill="url(#${id}-sky)"/>
      <g class="stars">${starField(W, H, 34)}</g>
      <circle class="moon-halo" cx="${moon.x.toFixed(1)}" cy="${moon.y.toFixed(1)}" r="${(moon.r * 1.95).toFixed(1)}" fill="url(#${id}-moon-glow)"/>
      <circle class="moon" cx="${moon.x.toFixed(1)}" cy="${moon.y.toFixed(1)}" r="${moon.r.toFixed(1)}" fill="url(#${id}-moon)"/>
      <g class="clouds" filter="url(#${id}-cloud)">
        <path class="cloud cloud-a" d="${cloudBand(W, H * .14, H * .085, 2.3)}"/>
        <path class="cloud cloud-b" d="${cloudBand(W, moon.y - moon.r * .22, H * .07, 5.1)}"/>
        <path class="cloud cloud-c" d="${cloudBand(W, moon.y + moon.r * .62, H * .055, 8.7)}"/>
        <path class="cloud cloud-d" d="${cloudBand(W, H * .52, H * .1, 11.4)}"/>
      </g>
    </g>`;
  }

  // One wisp passes in front of the body, which is what sells the dragon as
  // being inside the weather rather than pasted on top of it.
  const skyFront = (id, W, H) => `<g class="sky-front" mask="url(#${id}-fade-mask)" filter="url(#${id}-cloud-soft)">
      <path class="cloud cloud-e" d="${cloudBand(W, H * .74, H * .075, 14.2)}"/>
      <path class="cloud cloud-f" d="${cloudBand(W, H * .93, H * .06, 17.9)}"/>
    </g>`;

  function layout(map) {
    const items = [...map.querySelectorAll(".stop")];
    if (!items.length) return;
    const W = map.clientWidth, { pts, H, near, far, shrine: shrineSize } = level(items.length, W), narrow = W < 1080;
    map.style.height = H + "px";
    items.forEach((s, i) => {
      s.style.left = pts[i].x + "px";
      s.style.top = pts[i].y + "px";
      s.style.setProperty("--s", (1 - pts[i].u * 0.45).toFixed(2));
    });
    // The dragon's fire grows as the level is worked through: a wisp at the start, a plume at the gate.
    const p = items.filter(s => s.dataset.state === "done").length / items.length, fl = 1.72 + 1.38 * p;
    const here = items.findIndex(s => s.dataset.state === "current");
    const finished = items.findIndex(s => s.dataset.state !== "done");
    const upto = here >= 0 ? here : finished < 0 ? items.length - 1 : finished - 1;

    // The body runs on past the last stop to the shrine gate. On narrow screens the shrine
    // stands at the foot of the level, so the last leg swings sideways to reach its torii.
    const end = pts[pts.length - 1], before = pts[pts.length - 2] || end;
    const ex = end.x - before.x, ey = end.y - before.y, el = Math.hypot(ex, ey) || 1, run = shrineSize * .5;
    const gate = narrow
      ? { x: end.x + (end.x < W / 2 ? 1 : -1) * shrineSize * .42, y: end.y + run * 1.4, u: 1 }
      : { x: end.x + ex / el * run, y: end.y + ey / el * run, u: 1 };
    const F = frames(sample(pts.concat([gate]), narrow), near, far), head = F[0], tail = F[F.length - 1];
    // Body width grows independently: retain the proven head footprint at both breakpoints so
    // the thicker neck does not push the muzzle, antlers or full flame beyond the map band.
    const hk = narrow ? 22.9 : 28.1, tk = far / 3;
    placeAnnotations(items, pts, F, W, H, head, hk, fl);
    // The shrine stands upright just past the tail, on the ground the body has been climbing towards.
    const cx = tail.x + tail.dx * tk * 3.2, cy = tail.y + tail.dy * tk * 3.2 + far * .45;

    const body = ribbon(F, 0, F.length - 1);
    const spine = "M" + F.map(f => `${f.x.toFixed(1)} ${f.y.toFixed(1)}`).join("L");
    const clip = map.dataset.uid || (map.dataset.uid = "dragon" + ++seq);
    // data-uid persists across rebuilds, so returning to a width reproduces the same
    // creature rather than reshuffling its anatomy on every resize.
    const anatomySeed = Array.from(clip).reduce((h, ch) => (h * 33 + ch.charCodeAt(0)) % 104729, 5381);

    let svg = map.querySelector("svg");
    if (!svg) {
      svg = document.createElementNS(NS, "svg");
      svg.setAttribute("aria-hidden", "true");
      map.prepend(svg);
    }
    svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
    // Wide: the body runs up to the torii in front of the shrine. Narrow: it drops in from
    // above, so the shrine is drawn over it and the body simply disappears behind the steps.
    const shrineMarkup = `<g class="shrine" transform="translate(${cx.toFixed(1)} ${cy.toFixed(1)}) scale(${shrineSize})">${shrine(clip)}</g>`;
    const moon = moonAt(W, H, head, narrow), L = headLight(head, moon, hk);
    svg.innerHTML = `
      ${dragonDefs(clip, L)}
      ${sky(clip, W, H, moon)}
      ${narrow ? "" : shrineMarkup}
      ${limb(F, .18, -1, "limb-far", -0.4, anatomySeed + 101)}${limb(F, .52, -1, "limb-far", -3.1, anatomySeed + 211)}
      <path class="spikes" d="${spikes(F, anatomySeed + 307)}"/>
      <path class="road" d="${body}" style="fill:url(#${clip}-body)" filter="url(#${clip}-body-shadow)"/>
      <path class="belly" d="${band(F, -.06, -1, 0, F.length - 1)}"/>
      <path class="back" d="${band(F, 1, -.06, 0, F.length - 1)}" style="fill:url(#${clip}-back)"/>
      <path class="sheen sheen-wide" d="${band(F, .74, .22, 0, F.length - 1)}"/>
      <path class="sheen sheen-mid" d="${band(F, .66, .30, 0, F.length - 1)}"/>
      <path class="sheen sheen-core" d="${band(F, .58, .38, 0, F.length - 1)}"/>
      <path class="shade shade-soft" d="${band(F, 1, .80, 0, F.length - 1)}${band(F, -.78, -1, 0, F.length - 1)}"/>
      <path class="shade shade-core" d="${band(F, 1, .90, 0, F.length - 1)}${band(F, -.89, -1, 0, F.length - 1)}"/>
      <path class="done" d="${upto > 0 ? ribbon(F, 0, Math.min(upto * STEPS, F.length - 1)) : ""}"/>
      <path class="plate" d="${plates(F)}"/>
      <path class="scale-marks" d="${scaleMarks(F, anatomySeed + 401)}"/>
      <clipPath id="${clip}"><path d="${body}"/></clipPath>
      <defs><linearGradient id="${clip}-flow" gradientUnits="userSpaceOnUse" x1="${head.x.toFixed(1)}" y1="${head.y.toFixed(1)}" x2="${tail.x.toFixed(1)}" y2="${tail.y.toFixed(1)}">
        <stop class="flow-near" offset="0"/><stop class="flow-mid" offset=".42"/><stop class="flow-far" offset="1"/>
      </linearGradient></defs>
      <g clip-path="url(#${clip})"><path class="flow" d="${spine}" stroke-dasharray="80 300" style="--d:380px;stroke:url(#${clip}-flow)"/></g>
      ${limb(F, .18, 1, "limb-near", -1.7, anatomySeed + 503)}${limb(F, .52, 1, "limb-near", -4.3, anatomySeed + 601)}
      ${narrow ? shrineMarkup : ""}
      <g class="tail" transform="translate(${tail.x.toFixed(1)} ${tail.y.toFixed(1)}) rotate(${deg(tail).toFixed(1)}) scale(${tk} ${-tk})">
        <g class="flick"><path d="${TAIL}"/></g>
      </g>
      <g class="head" transform="translate(${head.x.toFixed(1)} ${head.y.toFixed(1)}) rotate(${deg(head).toFixed(1)}) scale(${hk} ${-hk})" filter="url(#${clip}-body-shadow)">
        <g class="sway">
          <path class="hd-mane" d="${HD_MANE}"/>
          <path class="hd-horn" d="${HD_HORN}"/>
          <path class="hd-whisk" d="${HD_WHISK}"/>
          <path class="hd-jaw" d="${HD_JAW}" style="fill:url(#${clip}-hd-key)"/>
          <path class="hd-jawdark" d="${HD_JAWDARK}" style="fill:url(#${clip}-hd-occl)"/>
          <path class="hd-mouth" d="${HD_MOUTH}"/>
          <path class="hd-skull" d="${HD_SKULL}" style="fill:url(#${clip}-hd-key)"/>
          <path class="hd-form" d="${HD_SKULL}" style="fill:url(#${clip}-hd-form)"/>
          <path class="hd-form" d="${HD_JAW}" style="fill:url(#${clip}-hd-form)"/>
          <path class="hd-core" d="${HD_SKULL}" style="fill:url(#${clip}-hd-core)"/>
          <path class="hd-core" d="${HD_JAW}" style="fill:url(#${clip}-hd-core)"/>
          <path class="hd-top" d="${HD_TOP}" style="fill:url(#${clip}-hd-sheen)"/>
          <path class="hd-shadow" d="${HD_SHADOW}" style="fill:url(#${clip}-hd-occl)"/>
          <g class="hd-ao">
            <ellipse cx="-1.55" cy=".42" rx=".92" ry=".5" transform="rotate(-14 -1.55 .42)" fill="url(#${clip}-ao)"/>
            <ellipse cx=".12" cy=".72" rx=".78" ry="1.05" fill="url(#${clip}-ao)"/>
            <ellipse cx="-1.82" cy="1.78" rx=".52" ry=".38" fill="url(#${clip}-ao)"/>
            <ellipse cx="-2.52" cy="1.62" rx=".44" ry=".32" fill="url(#${clip}-ao)"/>
            <ellipse cx="-5.72" cy=".2" rx=".58" ry=".32" fill="url(#${clip}-ao)"/>
          </g>
          <path class="hd-tooth" d="${teeth(anatomySeed + 701)}"/>
          <path class="hd-scale" d="${HD_SCALES}"/>
          <path class="hd-brow" d="${HD_BROW}"/>
          <ellipse class="hd-socket" cx="-2.74" cy="1.14" rx=".64" ry=".44" fill="url(#${clip}-ao)"/>
          <path class="hd-eye" d="${HD_EYE}" style="fill:url(#${clip}-iris)"/>
          <ellipse class="hd-pupil" cx="-2.72" cy="1.12" rx=".05" ry=".17"/>
          <path class="hd-lid" d="M-3.18 1.12C-2.98 1.4-2.46 1.4-2.26 1.12C-2.5 1.31-2.94 1.31-3.18 1.12Z"/>
          <circle class="hd-spec" cx="${(-2.72 + L.x * .17).toFixed(2)}" cy="${(1.14 + L.y * .17).toFixed(2)}" r=".055"/>
          <path class="hd-nostril" d="${HD_NOSTRIL}"/>
          <g class="fire" transform="translate(-5.68 -.32) rotate(-3) scale(${fl.toFixed(2)})" filter="url(#${clip}-fire-glow)">
            <path class="flame-outer" d="${FIRE_OUTER}" style="fill:url(#${clip}-fire-outer)"/>
            <path class="flame-mid" d="${FIRE_MID}" style="fill:url(#${clip}-fire-mid)"/>
            <path class="flame-core" d="${FIRE_CORE}"/>
            <path class="flame-tongue flame-tongue-a" d="M-1.04-.25C-1.42-.64-1.4-1.08-1.05-1.48C-1.13-.84-.87-.5-.5-.34Z"/>
            <path class="flame-tongue flame-tongue-b" d="M-1.64 .2C-2.08 .56-2.5 .52-2.88 .17C-2.31 .31-2.02 .05-1.82-.2Z"/>
            <g class="embers">
              <circle cx="-1.82" cy="-.68" r=".075"/><circle cx="-2.18" cy=".48" r=".055"/>
              <circle cx="-2.51" cy="-.24" r=".04"/>
            </g>
          </g>
        </g>
      </g>
      ${skyFront(clip, W, H)}`;
  }

  function start(root) {
    stop();
    root.querySelectorAll(".map").forEach(map => {
      // layout() rewrites the map's entire SVG, gradients and filters included. A drag-resize
      // fires the observer on every frame, so coalesce to one rebuild per frame and skip
      // entirely when the width has not actually changed (height-only reflows, scrollbars).
      let queued = 0, lastW = -1;
      const ro = new ResizeObserver(() => {
        if (queued) return;
        queued = requestAnimationFrame(() => {
          queued = 0;
          const w = map.clientWidth;
          if (w === lastW) return;
          lastW = w;
          layout(map);
        });
      });
      ro.observe(map);
      observers.push(ro);
      lastW = map.clientWidth;
      layout(map);
    });
  }

  function stop() {
    observers.forEach(o => o.disconnect());
    observers = [];
  }

  window.Journey = { start, stop };
})();
