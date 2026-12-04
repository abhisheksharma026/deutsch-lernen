// Level map on the index: each level is one dragon winding off into the distance,
// head near the viewer at batch 1, body tapering away, tail flicking up at the shrine gate.
// Stops are small circles riding on the dragon's back; hovering one names the batch.
// Wide screens: it runs left to right and rises. Narrow screens: it winds downward.
(function () {
  const NS = "http://www.w3.org/2000/svg";
  const STEPS = 18; // curve samples per segment
  // Head anatomy is drawn in body half-widths: +x points into the neck and the muzzle faces -x.
  // The head is a stack of anatomical planes rather than one mascot-like silhouette. Local
  // +y is the crown of the skull; the open mouth and weight-bearing jaw sit below zero.
  const SKULL = "M.3 .28C-.08 1.14-.78 1.78-1.72 1.93C-2.08 1.99-2.39 1.86-2.68 1.62C-3.18 1.53-3.7 1.43-4.16 1.2C-4.73 1.08-5.25 .86-5.7 .58C-6.03 .38-6.17 .15-6.03-.04C-5.92-.2-5.51-.26-5.08-.18C-4.52-.12-3.98-.02-3.49-.08C-2.96-.14-2.5 .08-2.02 .18C-1.36 .07-.71-.04-.14-.08Z";
  const TOP_PLANE = "M-6.02 .12C-5.57 .48-5.04 .76-4.42 .88C-3.82 1.19-3.16 1.27-2.63 1.44C-2.2 1.76-1.73 1.79-1.28 1.62C-1.7 1.32-2.2 1.12-2.75 1.01C-3.31 .86-3.87 .77-4.42 .59C-5.02 .49-5.52 .25-5.83-.02Z";
  const CHEEK = "M-2.47 .93C-1.88 1.24-1.18 1.28-.64 .89C-.36 .67-.29 .28-.47-.08C-.94-.19-1.45-.12-1.91 .09C-2.36 .28-2.65 .55-2.47 .93Z";
  const JAW = "M-5.8-.22C-5.69-.76-5.29-1.19-4.69-1.43C-4.08-1.67-3.39-1.7-2.72-1.57C-2.08-1.45-1.48-1.17-.96-.88C-.52-.64-.18-.34-.04-.03C.02 .1-.03 .23-.14 .32C-.34 .11-.49-.1-.57-.3C-1.02-.43-1.47-.56-1.94-.62C-2.61-.71-3.28-.7-3.92-.62C-4.61-.54-5.22-.39-5.8-.22Z";
  const JAW_SHADOW = "M-5.3-.85C-4.76-1.38-3.91-1.58-3.02-1.48C-2.1-1.37-1.35-1.02-.66-.62C-1.26-1.18-2.12-1.55-3.08-1.63C-4.02-1.71-4.87-1.43-5.3-.85Z";
  const JAW_HINGE = "M-.98-.72C-.68-.82-.34-.68-.15-.4C-.02-.2-.02 .04-.14 .25C-.26-.05-.48-.3-.76-.43C-.55-.24-.43-.04-.43 .18C-.69-.02-.89-.32-.98-.72Z";
  const MOUTH = "M-5.92-.08C-5.1-.25-4.35-.34-3.58-.38C-2.74-.43-1.92-.4-1.12-.25L-.38-.09C-.76-.55-1.52-.78-2.3-.87C-3.14-.97-4.06-.9-4.82-.69C-5.39-.54-5.78-.33-5.92-.08Z";
  const MANE = "M.22 .45C-.11 .88-.26 1.49-.42 2.08C-.62 1.8-.75 1.54-.87 1.28C-1.04 1.82-1.18 2.38-1.57 2.87C-1.65 2.39-1.79 1.99-1.98 1.65C-2.22 2.12-2.53 2.57-2.98 2.89C-2.91 2.39-3.02 1.98-3.18 1.61C-3.52 1.9-3.87 2.07-4.26 2.13C-4.03 1.71-3.88 1.31-3.91 .94C-3.31 .72-2.78 .76-2.3 1.03C-1.69 .92-1.12 .7-.63 .34ZM.08-.33C-.16-.73-.35-1.18-.48-1.67C-.7-1.42-.86-1.11-.96-.77C-1.23-1.17-1.55-1.52-1.94-1.82C-1.96-1.36-2.07-1-2.28-.7C-2.61-1-2.99-1.23-3.44-1.37C-3.29-.94-3.23-.56-3.3-.2C-2.56-.04-1.78-.04-.98 .04Z";
  // Filled horn silhouettes grow from broad skull roots, then taper through uneven tines.
  const HORN = "M-2.62 1.4C-2.61 2.22-2.27 3.1-1.53 3.86C-1.34 4.12-1.21 4.42-1.12 4.72C-1.08 4.82-.97 4.79-.98 4.68C-1.01 4.25-1.12 3.88-1.31 3.57C-1.82 2.86-2.01 2.15-1.93 1.45Z M-1.99 2.7C-2.27 3.06-2.66 3.43-3.04 3.7C-3.14 3.77-3.08 3.87-2.97 3.84C-2.48 3.65-2.07 3.37-1.75 3.02Z M-1.48 1.3C-1.16 2.2-.48 2.9 .46 3.29C.66 3.37 .85 3.27 .97 3.08C1.02 3 .93 2.91 .84 2.97C.71 3.05 .58 3.05 .43 2.98C-.16 2.57-.53 1.91-.72 1.26Z M-.43 2.38C-.53 2.85-.55 3.42-.49 3.9C-.47 4.02-.34 4.03-.28 3.92C-.22 3.42-.18 2.96-.14 2.55Z";
  const HORN_ROOT = "M-2.76 1.31C-2.62 1.1-2.22 1.08-1.91 1.3C-1.78 1.42-1.74 1.59-1.8 1.75C-2.11 1.56-2.42 1.48-2.72 1.55C-2.78 1.48-2.79 1.39-2.76 1.31Z M-1.62 1.22C-1.45 1.01-1.02 .98-.69 1.18C-.52 1.3-.45 1.46-.49 1.64C-.82 1.48-1.16 1.43-1.51 1.53C-1.61 1.45-1.65 1.33-1.62 1.22Z";
  const FACE_DETAIL = "M-5.48 .48C-5.07 .66-4.68 .69-4.26 .6M-4.18 .9C-3.74 1.04-3.34 1.04-2.96 .91M-2.28 1.48C-1.89 1.55-1.55 1.46-1.26 1.24M-2.7 .12C-2.22-.03-1.79-.01-1.43 .17";
  const JAW_RIDGE = "M-5.28-.82C-4.73-1.09-4.08-1.22-3.41-1.21C-2.71-1.2-2.05-1.01-1.46-.76";
  const TENDONS = "M-1.48-.59C-1.18-.81-.97-1.08-.91-1.38";
  // Gum is a pair of tapered tissue ribbons, not a constant-width line across the mouth.
  const UPPER_GUM = "M-5.76-.05C-5.03-.23-4.19-.33-3.39-.36C-2.63-.4-1.88-.35-1.2-.22C-1.26-.29-1.33-.34-1.43-.37C-2.08-.52-2.76-.56-3.43-.52C-4.24-.49-5.05-.38-5.69-.18C-5.75-.15-5.78-.1-5.76-.05Z";
  const LOWER_GUM = "M-5.39-.69C-4.64-.8-3.86-.84-3.05-.78C-2.37-.74-1.75-.62-1.18-.44C-1.25-.51-1.34-.58-1.47-.64C-2-.84-2.51-.93-3.08-.96C-3.87-1.01-4.65-.94-5.31-.81C-5.38-.79-5.42-.74-5.39-.69Z";
  // Broad, curved roots and off-axis tips make the teeth read as individual anatomy.
  const TEETH = "M-5.64-.1C-5.58-.31-5.51-.72-5.22-.95C-5.12-.61-5.1-.34-5.13-.12Z M-4.98-.25C-4.91-.4-4.82-.61-4.61-.71C-4.56-.5-4.59-.34-4.61-.22Z M-4.42-.34C-4.34-.52-4.18-.8-3.92-.88C-3.89-.6-3.94-.43-3.99-.31Z M-3.67-.38C-3.57-.49-3.45-.63-3.27-.68C-3.26-.5-3.31-.39-3.35-.33Z M-2.99-.38C-2.9-.58-2.73-.83-2.49-.9C-2.47-.65-2.54-.47-2.61-.35Z M-2.16-.31C-2.08-.43-1.96-.55-1.8-.58C-1.81-.44-1.86-.34-1.9-.27Z M-5.09-.73C-5.02-.52-4.86-.27-4.63-.14C-4.57-.4-4.62-.6-4.69-.77Z M-3.83-.84C-3.74-.58-3.55-.25-3.29-.11C-3.24-.45-3.31-.69-3.4-.87Z M-2.61-.76C-2.52-.58-2.35-.36-2.14-.26C-2.12-.5-2.2-.67-2.29-.8Z";
  const EYE_SOCKET = "M-4.06 1.18C-3.65 1.43-2.83 1.4-2.31 1.08C-2.07 .93-2.06 .67-2.28 .5C-2.76 .32-3.49 .39-3.91 .65C-4.13 .79-4.2 1.03-4.06 1.18Z";
  const EYE = "M-3.82 .95C-3.45 1.08-2.91 1.03-2.58 .82C-2.87 .65-3.36 .63-3.72 .76Z";
  const BROW = "M-4.16 1.38C-3.73 1.65-2.89 1.59-2.18 1.13C-2.34 1.32-2.68 1.43-3.08 1.45C-3.49 1.47-3.83 1.38-4.07 1.21C-4.15 1.24-4.19 1.31-4.16 1.38Z";
  const SKULL_SCALES = "M-5.45 .34Q-5.17 .57-4.86 .42M-4.85 .58Q-4.53 .83-4.18 .65M-4.15 .79Q-3.8 1.01-3.45 .82M-3.28 1.17Q-2.95 1.38-2.62 1.18M-2.1 1.58Q-1.78 1.74-1.48 1.49M-1.73 .43Q-1.4 .66-1.08 .43M-2.31 .18Q-1.99 .39-1.67 .19M-1.18 .07Q-.88 .29-.57 .08M-5.15 .12Q-4.89 .31-4.63 .18M-3.78 .15Q-3.48 .35-3.18 .17M-2.05-.02Q-1.77 .14-1.5-.01";
  const SNOUT_HIGHLIGHT = "M-5.9 .28C-5.38 .61-4.86 .78-4.3 .84C-3.77 1.05-3.24 1.14-2.78 1.25";
  // Two smooth ribbons curve away from the muzzle and converge to hair-fine tips.
  const WHISK = "M-5.52 .48C-6.3 .92-7.05 .72-7.82 1.16C-8.56 1.59-9.22 1.49-9.82 1.86C-9.24 1.43-8.58 1.44-7.88 1.02C-7.06 .54-6.31 .72-5.46 .34Z M-5.6 .02C-6.44-.38-7.2-.15-7.98-.56C-8.74-.97-9.4-.76-10.02-1.22C-9.41-.72-8.78-.9-8.05-.43C-7.25 .06-6.48-.18-5.56 .14Z";
  const FORELEG = "M-.28 .68C-.12 1.05 .08 1.22 .37 1.32L.64 1.55L.51 1.84L.16 1.78L-.08 1.51L-.51 1.34L-.72 .96Z";
  const CLAWS = "M.5 1.73L.88 1.91M.45 1.68L.69 2.04M.32 1.7L.36 2.09";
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
  const HD_TEETH = "M-5.82-.08L-5.66-.52L-5.5-.1ZM-5.3-.14L-5.18-.44L-5.04-.15ZM-4.78-.18L-4.68-.4L-4.56-.18ZM-4.22-.2L-4.14-.36L-4.04-.19ZM-3.62-.2L-3.55-.33L-3.46-.19ZM-3.0-.18L-2.94-.3L-2.86-.17ZM-5.52-.46L-5.38-.14L-5.24-.45ZM-4.92-.52L-4.8-.24L-4.68-.5ZM-4.26-.54L-4.16-.3L-4.04-.52ZM-3.5-.52L-3.4-.32L-3.3-.5ZM-2.74-.44L-2.66-.28L-2.56-.42Z";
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

  // Dorsal spikes: tall, irregular, forward-raked blades contained by the larger clearance envelope.
  function spikes(F) {
    const p = picks(F, .96), d = [];
    for (let k = 0; k < p.length - 1; k++) {
      const a = F[p[k]], b = F[p[k + 1]], A = at(a, .98), B = at(b, .98);
      const height = [1.78, 1.16, 1.58, 1.3, 1.92, 1.42, 2.04][k % 7];
      const rake = [.18, .7, .31, .82, .24, .61, .4][k % 7];
      const h = (a.w + b.w) / 2 * height, nx = (a.nx + b.nx) / 2, ny = (a.ny + b.ny) / 2;
      const px = A.x + (B.x - A.x) * rake + nx * h, py = A.y + (B.y - A.y) * rake + ny * h;
      d.push(`M${P(A)}L${px.toFixed(1)} ${py.toFixed(1)}L${P(B)}Z`);
    }
    return d.join("");
  }

  // Belly plates: thin lines across the back.
  const plates = F => picks(F, .55).map(i => `M${P(at(F[i], -.06))}L${P(at(F[i], -.88))}`).join("");

  // Curved scale seams catch the light without turning the body into a rigid road pattern.
  const scaleMarks = F => picks(F, .88).slice(1, -1).map((i, k) => {
    const f = F[i], a = at(f, .16), b = at(f, .78), bow = f.w * (k % 2 ? .11 : -.11);
    return `M${P(a)}Q${((a.x + b.x) / 2 + f.dx * bow).toFixed(1)} ${((a.y + b.y) / 2 + f.dy * bow).toFixed(1)} ${P(b)}`;
  }).join("");

  // Limbs sit at two depths; the body covers their roots so they feel attached rather than pasted on.
  function limb(F, u, side, depth) {
    const f = F[Math.round((F.length - 1) * u)], s = Math.max(f.w, 4.5);
    return `<g class="limb ${depth}" transform="translate(${f.x.toFixed(1)} ${f.y.toFixed(1)}) rotate(${deg(f).toFixed(1)}) scale(${s.toFixed(2)} ${(s * side).toFixed(2)})">
      <path class="limb-body" d="${FORELEG}"/>
      <path class="claws" d="${CLAWS}"/>
    </g>`;
  }

  function dragonDefs(id) {
    return `<defs>
      <linearGradient id="${id}-body" x1="0" y1="0" x2="0" y2="1">
        <stop class="body-lit" offset="0"/><stop class="body-mid" offset=".4"/><stop class="body-deep" offset="1"/>
      </linearGradient>
      <linearGradient id="${id}-back" x1="0" y1="0" x2="1" y2="1">
        <stop class="back-lit" offset="0"/><stop class="back-deep" offset="1"/>
      </linearGradient>
      <linearGradient id="${id}-head" x1="0" y1="0" x2="0" y2="1">
        <stop class="body-lit" offset="0"/><stop class="body-mid" offset=".44"/><stop class="body-deep" offset="1"/>
      </linearGradient>
      <linearGradient id="${id}-head-top" x1="0" y1="0" x2="0" y2="1">
        <stop class="head-top-hot" offset="0"/><stop class="head-top-mid" offset=".58"/><stop class="head-top-edge" offset="1"/>
      </linearGradient>
      <linearGradient id="${id}-jaw" x1="0" y1="0" x2="0" y2="1">
        <stop class="jaw-lit" offset="0"/><stop class="jaw-deep" offset="1"/>
      </linearGradient>
      <linearGradient id="${id}-horn" x1="0" y1="0" x2="1" y2="1">
        <stop class="horn-base" offset="0"/><stop class="horn-tip" offset="1"/>
      </linearGradient>
      <linearGradient id="${id}-brow" x1="0" y1="0" x2="0" y2="1">
        <stop class="brow-lit" offset="0"/><stop class="brow-deep" offset="1"/>
      </linearGradient>
      <radialGradient id="${id}-socket" cx="45%" cy="42%" r="68%">
        <stop class="socket-deep" offset="0"/><stop class="socket-edge" offset="1"/>
      </radialGradient>
      <linearGradient id="${id}-fire-outer" x1="0" y1="0" x2="1" y2="0">
        <stop class="fire-red" offset="0"/><stop class="fire-orange" offset=".58"/><stop class="fire-gold" offset="1"/>
      </linearGradient>
      <linearGradient id="${id}-fire-mid" x1="0" y1="0" x2="1" y2="0">
        <stop class="fire-orange" offset="0"/><stop class="fire-gold" offset=".46"/><stop class="fire-white" offset="1"/>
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
        <feGaussianBlur in="SourceAlpha" stdDeviation=".32" result="blur-wide"/>
        <feFlood flood-color="#d31300" flood-opacity=".72" result="heat-wide"/>
        <feComposite in="heat-wide" in2="blur-wide" operator="in" result="glow-wide"/>
        <feGaussianBlur in="SourceAlpha" stdDeviation=".12" result="blur-hot"/>
        <feFlood flood-color="#ff8a00" flood-opacity=".96" result="heat-hot"/>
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
      const radius = f.w * (side >= 0 ? 3.18 : 2.28) + gap, miss = radius - pointBoxDistance(f, rect);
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
        const radius = f.w * (side > 0 ? 3.18 : 2.28);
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
    const moon = moonAt(W, H, head, narrow);
    svg.innerHTML = `
      ${dragonDefs(clip)}
      ${sky(clip, W, H, moon)}
      ${narrow ? "" : shrineMarkup}
      ${limb(F, .18, -1, "limb-far")}${limb(F, .52, -1, "limb-far")}
      <path class="spikes" d="${spikes(F)}"/>
      <path class="road" d="${body}" style="fill:url(#${clip}-body)" filter="url(#${clip}-body-shadow)"/>
      <path class="belly" d="${band(F, -.06, -1, 0, F.length - 1)}"/>
      <path class="back" d="${band(F, 1, -.06, 0, F.length - 1)}" style="fill:url(#${clip}-back)"/>
      <path class="sheen" d="${band(F, .62, .34, 0, F.length - 1)}"/>
      <path class="shade" d="${band(F, 1, .88, 0, F.length - 1)}${band(F, -.86, -1, 0, F.length - 1)}"/>
      <path class="done" d="${upto > 0 ? ribbon(F, 0, Math.min(upto * STEPS, F.length - 1)) : ""}"/>
      <path class="plate" d="${plates(F)}"/>
      <path class="scale-marks" d="${scaleMarks(F)}"/>
      <clipPath id="${clip}"><path d="${body}"/></clipPath>
      <g clip-path="url(#${clip})"><path class="flow" d="${spine}" stroke-dasharray="80 300" style="--d:380px"/></g>
      ${limb(F, .18, 1, "limb-near")}${limb(F, .52, 1, "limb-near")}
      ${narrow ? shrineMarkup : ""}
      <g class="tail" transform="translate(${tail.x.toFixed(1)} ${tail.y.toFixed(1)}) rotate(${deg(tail).toFixed(1)}) scale(${tk} ${-tk})">
        <path d="${TAIL}"/>
      </g>
      <g class="head" transform="translate(${head.x.toFixed(1)} ${head.y.toFixed(1)}) rotate(${deg(head).toFixed(1)}) scale(${hk} ${-hk})" filter="url(#${clip}-body-shadow)">
        <g class="sway">
          <path class="hd-mane" d="${HD_MANE}"/>
          <path class="hd-horn" d="${HD_HORN}"/>
          <path class="hd-whisk" d="${HD_WHISK}"/>
          <path class="hd-jaw" d="${HD_JAW}" style="fill:url(#${clip}-head)"/>
          <path class="hd-jawdark" d="${HD_JAWDARK}"/>
          <path class="hd-mouth" d="${HD_MOUTH}"/>
          <path class="hd-skull" d="${HD_SKULL}" style="fill:url(#${clip}-head)"/>
          <path class="hd-top" d="${HD_TOP}"/>
          <path class="hd-shadow" d="${HD_SHADOW}"/>
          <path class="hd-tooth" d="${HD_TEETH}"/>
          <path class="hd-scale" d="${HD_SCALES}"/>
          <path class="hd-brow" d="${HD_BROW}"/>
          <path class="hd-eye" d="${HD_EYE}"/>
          <ellipse class="hd-pupil" cx="-2.72" cy="1.12" rx=".05" ry=".17"/>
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
