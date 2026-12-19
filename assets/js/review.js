// Review mode: a finite spaced-repetition session built from the batch data.
// Four drills per word, chosen by how often you have seen it: gender, meaning,
// cloze from the example sentence, and production. Scheduling lives in srs.js.
(function (root) {
  const $ = s => document.querySelector(s);
  const CFG = "a1review:v1";
  const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
  const mark = s => s.replace(/\*(.+?)\*/g, "<mark>$1</mark>");
  const blank = s => s.replace(/\*(.+?)\*/g, (m, w) => `<span class="gap">${"&nbsp;".repeat(Math.min(14, Math.max(6, w.length)))}</span>`);
  const today = () => new Date().toISOString().slice(0, 10);

  const cfgLoad = () => { try { return JSON.parse(localStorage.getItem(CFG) || "{}") } catch (e) { return {} } };
  const cfgSave = c => { try { localStorage.setItem(CFG, JSON.stringify(c)) } catch (e) {} };

  // Every word on the site, each tagged with the track and batch it came from.
  function pool() {
    const out = [];
    for (const t of A1.tracks) for (const b of t.batches) {
      const B = A1.batches[b.id];
      if (!B) continue;
      for (const w of B.words) out.push({ w, track: t, batch: b });
    }
    return out;
  }

  const norm = s => String(s).toLowerCase().replace(/^(der|die|das)\s+/, "").replace(/\s+/g, " ").replace(/ß/g, "ss").trim();
  function correctTyped(word, typed) {
    const a = norm(typed);
    if (!a) return false;
    const targets = [word.w, ...(word.v || []), ...String(word.w).split(" / ")];
    return targets.some(t => norm(t) === a);
  }

  function start() {
    const cfg = cfgLoad();
    const levels = cfg.levels || A1.tracks.filter(t => t.id !== "a1-1").map(t => t.id);
    const size = cfg.size || 20;
    const st = SRS.load();
    const all = pool();
    const now = Date.now();
    const picked = all.filter(x => levels.includes(x.track.id));
    const due = picked.filter(x => st[x.w.w] && SRS.isDue(st[x.w.w], now));
    const fresh = picked.filter(x => !st[x.w.w]);

    document.title = "Review | Deutsch lernen";
    const streak = cfg.streak || 0;
    const seen = Object.keys(st).length;
    const app = $("#app");
    app.innerHTML = `
    <header class="band"><div class="wrap">
      <a class="back" href="#">&larr; All batches</a>
      <h1>Review</h1>
      <p class="lead">A short session, built from words you have already met on this site. Each word comes back four different ways as you get better at it: the article, the meaning, the sentence with the word taken out, and finally writing it yourself.</p>
      <div class="rv-stats">
        <div><b>${due.length}</b><span>due now</span></div>
        <div><b>${fresh.length}</b><span>not started</span></div>
        <div><b>${seen}</b><span>in progress</span></div>
        <div><b>${streak}</b><span>day streak</span></div>
      </div>
    </div></header>
    <section class="band"><div class="wrap">
      <h2>Which levels</h2>
      <p class="sub">Everything you tick goes into the pool. Words you have never seen are added only when there is room left in the session.</p>
      <div class="rv-opts" id="lv">${A1.tracks.filter(t => A1.tracks.some(x => x === t) && t.batches.some(b => A1.batches[b.id])).map(t =>
        `<button class="chip" data-lv="${t.id}" aria-pressed="${levels.includes(t.id)}">${t.title}</button>`).join("")}</div>
      <h2 style="margin-top:22px">How long</h2>
      <div class="rv-opts" id="sz">${[10, 20, 40].map(n =>
        `<button class="chip" data-sz="${n}" aria-pressed="${size === n}">${n} cards</button>`).join("")}</div>
      <p style="margin-top:22px"><button class="chip solid big" id="go">Start the session</button></p>
      <p class="sub" id="note"></p>
    </div></section>
    ${root.A1Foot ? root.A1Foot() : ""}`;
    window.scrollTo(0, 0);

    const redraw = () => { cfgSave({ ...cfgLoad(), levels, size: cur.size }); start(); };
    const cur = { size };
    $("#lv").onclick = e => {
      const b = e.target.closest("[data-lv]"); if (!b) return;
      const id = b.dataset.lv, i = levels.indexOf(id);
      if (i < 0) levels.push(id); else if (levels.length > 1) levels.splice(i, 1);
      redraw();
    };
    $("#sz").onclick = e => {
      const b = e.target.closest("[data-sz]"); if (!b) return;
      cur.size = +b.dataset.sz; redraw();
    };
    $("#go").onclick = () => {
      const queue = due.sort(() => Math.random() - 0.5).slice(0, cur.size);
      for (const x of fresh.sort(() => Math.random() - 0.5)) { if (queue.length >= cur.size) break; queue.push(x); }
      if (!queue.length) { $("#note").textContent = "Nothing is due in those levels. Come back tomorrow, or tick another level."; return; }
      run(queue.sort(() => Math.random() - 0.5));
    };
  }

  function run(queue) {
    const st = SRS.load();
    const total = queue.length;
    let done = 0, right = 0, i = 0;
    const hist = [];                 // {key, prev, wasRight} so Back can undo a grade
    const app = $("#app");

    function finish() {
      const cfg = cfgLoad(), day = today();
      if (cfg.last !== day) { cfg.streak = (cfg.last === new Date(Date.now() - 86400000).toISOString().slice(0, 10)) ? (cfg.streak || 0) + 1 : 1; cfg.last = day; }
      cfgSave(cfg);
      document.onkeydown = null;
      app.innerHTML = `
      <header class="band"><div class="wrap">
        <a class="back" href="#review">&larr; Review</a>
        <h1>Done for now</h1>
        <p class="lead">${total} cards, ${right} of them right first time. ${cfg.streak > 1 ? `That is day ${cfg.streak} in a row.` : "Come back tomorrow to start a streak."}</p>
        <p style="margin-top:18px"><a class="chip solid big" href="#review">Another session</a> <a class="chip" href="#">All batches</a></p>
      </div></header>
      ${root.A1Foot ? root.A1Foot() : ""}`;
      window.scrollTo(0, 0);
    }

    function grade(g, wasRight) {
      const item = queue[i];
      const key = item.w.w;
      hist.push({ type: "grade", key, prev: st[key] ? { ...st[key] } : null, wasRight: !!wasRight, requeued: g === 0 });
      st[key] = SRS.schedule(st[key] ? { ...st[key] } : SRS.fresh(), g, Date.now());
      SRS.save(st);
      done++; if (wasRight) right++;
      if (g === 0) queue.push(item);           // a card you missed comes back before the end
      i++;
      if (i >= queue.length) return finish();
      card();
    }

    // Step back over the last answer and put the card's schedule back as it was.
    function back() {
      if (!hist.length || !i) return;
      const h = hist.pop();
      if (h.requeued) queue.pop();              // take back the copy we added
      if (h.type === "grade") {
        if (h.prev) st[h.key] = h.prev; else delete st[h.key];
        SRS.save(st);
        done = Math.max(0, done - 1);
        if (h.wasRight) right = Math.max(0, right - 1);
      }
      i--;
      card();
    }

    // Move on without answering: the card keeps its old schedule and comes back later.
    function skip() {
      if (i >= queue.length) return;
      const item = queue[i];
      const requeued = !queue.slice(i + 1).includes(item);        // never stack it up twice
      if (requeued) queue.push(item);
      hist.push({ type: "skip", requeued });
      i++;
      card();
    }

    function card() {
      const item = queue[i], w = item.w;
      const rec = st[w.w];
      const kind = SRS.kind(w, rec);
      const prev = SRS.preview(rec);
      const left = queue.length - i;
      const pct = Math.round(done / Math.max(1, done + left) * 100);
      const art = w.a && !w.plOnly ? w.a : null;
      const col = art ? `var(--${art})` : "var(--oth)";
      const shown = kind === "gender" ? "var(--oth)" : col;   // the stripe must not give the article away
      const who = { der: "Superhero", die: "Queen", das: "Big Fat Baby" };
      const FIG = root.A1Fig || {};

      const head = `
      <div class="rv-bar"><i style="width:${pct}%"></i></div>
      <div class="rv-top"><span>${done} done &middot; ${left} to go</span><a class="rv-exit" href="#review">End session</a></div>`;

      let front = "";

      if (kind === "gender") {
        front = `<p class="rv-ask">Which article?</p>
          <div class="rv-word" lang="de"><span class="rv-blank" aria-hidden="true"></span>${esc(w.w)}</div>
          <div class="rv-choices">${["der", "die", "das"].map(a =>
            `<button class="rv-fig c-${a}" data-a="${a}"><span>${FIG[a] || ""}</span><b lang="de">${a}</b><small>${who[a]}</small></button>`).join("")}</div>`;
      } else if (kind === "meaning") {
        front = `<p class="rv-ask">What does it mean?</p>
          <div class="rv-word" lang="de">${art ? `<span class="rv-art c-${art}">${art}</span> ` : ""}${esc(w.w)}</div>
          <button class="chip solid big" id="show">Show answer</button>`;
      } else if (kind === "cloze") {
        front = `<p class="rv-ask">Which word is missing?</p>
          <div class="rv-sent" lang="de">${blank(w.de)}</div>
          <p class="rv-hint">${esc(w.en)}</p>
          <button class="chip solid big" id="show">Show answer</button>`;
      } else {
        front = `<p class="rv-ask">Write it in German</p>
          <div class="rv-mean">${esc(w.m)}</div>
          <p class="rv-hint">${esc(w.ty)}</p>
          <input class="rv-input" id="typed" lang="de" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="type the word">
          <button class="chip solid big" id="check">Check</button>`;
      }

      app.innerHTML = `<div class="rv">${head}
        <article class="rv-card" style="--k:${shown}">
          <div class="rv-tag">${item.track.title} &middot; batch ${item.batch.n}${rec ? "" : " &middot; new"}</div>
          <div id="face">${front}</div>
        </article>
        <div class="rv-nav">
          <button class="rv-step" id="rvback"${hist.length ? "" : " disabled"}>&larr; Back</button>
          <span class="rv-keys">space to reveal &middot; 1 to 4 to grade</span>
          <button class="rv-step" id="rvskip">Skip &rarr;</button>
        </div></div>`;
      window.scrollTo(0, 0);
      $("#rvback").onclick = back;
      $("#rvskip").onclick = skip;

      const answerBlock = () => `
        <div class="rv-answer">
          <div class="rv-word" lang="de">${art ? `<span class="rv-art c-${art}">${art}</span> ` : ""}${esc(w.w)}${w.pl ? ` <span class="rv-pl">${esc(w.pl)}</span>` : ""}</div>
          <p class="rv-mean">${esc(w.m)}</p>
          <div class="rv-ex"><div lang="de">${mark(w.de)}</div><div class="rv-hint">${esc(w.en)}</div></div>
          ${w.f ? `<p class="rv-forms" lang="de">${w.f}</p>` : ""}
          ${w.tip ? `<p class="rv-tip">${esc(w.tip)}</p>` : ""}
          <a class="rv-jump" href="#${item.batch.id}">Open the card in ${item.track.title} batch ${item.batch.n}</a>
        </div>`;

      const grades = () => `<div class="rv-grades">${
        ["Again", "Hard", "Good", "Easy"].map((lab, g) =>
          `<button class="rv-g g${g}" data-g="${g}"><b>${lab}</b><small>${prev[g]}</small></button>`).join("")}</div>`;

      function reveal(wasRight) {
        const box = document.querySelector(".rv-card");
        if (box) box.style.setProperty("--k", col);
        $("#face").innerHTML = answerBlock() + grades();
        document.querySelectorAll("[data-g]").forEach(b => b.onclick = () => grade(+b.dataset.g, wasRight && +b.dataset.g > 0));
        document.onkeydown = e => {
          if (nav(e)) return;
          const n = "1234".indexOf(e.key);
          if (n >= 0) { e.preventDefault(); grade(n, wasRight && n > 0); }
        };
      }

      // Multiple choice and typing mark themselves: right counts as Good, wrong as Again.
      function settle(ok, extra) {
        const box = document.querySelector(".rv-card");
        if (box) box.style.setProperty("--k", col);
        $("#face").innerHTML =
          `<p class="rv-verdict ${ok ? "ok" : "no"}">${ok ? "Right" : "Not quite"}</p>` +
          (extra || "") + answerBlock() +
          `<button class="chip solid big" id="next">Continue</button>`;
        const go = () => grade(ok ? 2 : 0, ok);
        $("#next").onclick = go;
        document.onkeydown = e => { if (nav(e)) return; if (e.key === " " || e.key === "Enter") { e.preventDefault(); go(); } };
      }

      const nav = e => {
        if (e.key === "ArrowLeft") { e.preventDefault(); back(); return true; }
        if (e.key === "ArrowRight") { e.preventDefault(); skip(); return true; }
        return false;
      };
      document.onkeydown = null;
      if (kind === "gender") {
        document.querySelectorAll("[data-a]").forEach(b => b.onclick = () => {
          const ok = b.dataset.a === art;
          settle(ok, ok || !w.sc ? "" : `<div class="rv-scene">${w.sc}</div>`);
        });
        document.onkeydown = e => {
          if (nav(e)) return;
          const n = "123".indexOf(e.key);
          if (n >= 0) { e.preventDefault(); document.querySelectorAll("[data-a]")[n].click(); }
        };
      } else if (kind === "produce") {
        const inp = $("#typed"); inp.focus();
        const check = () => {
          const ok = correctTyped(w, inp.value);
          settle(ok, ok ? "" : `<p class="rv-yours">You wrote: <b lang="de">${esc(inp.value || "nothing")}</b></p>`);
        };
        $("#check").onclick = check;
        inp.onkeydown = e => { if (e.key === "Enter") { e.preventDefault(); check(); } };
      } else {
        $("#show").onclick = () => reveal(true);
        document.onkeydown = e => { if (nav(e)) return; if (e.key === " " || e.key === "Enter") { e.preventDefault(); reveal(true); } };
      }
    }

    card();
  }

  root.Review = { start };
})(typeof window !== "undefined" ? window : globalThis);
