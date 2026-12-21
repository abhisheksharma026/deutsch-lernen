// Review mode: a finite spaced-repetition session built from the batch data.
// Four drills per word, chosen by how often you have seen it: gender, meaning,
// cloze from the example sentence, and production. Scheduling lives in srs.js.
(function (root) {
  const $ = s => document.querySelector(s);
  const CFG = "a1review:v1";
  const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
  const mark = s => s.replace(/\*(.+?)\*/g, "<mark>$1</mark>");
  const strip = s => String(s).replace(/\*(.+?)\*/g, "$1");
  const blank = s => s.replace(/\*(.+?)\*/g, (m, w) => `<span class="gap">${"&nbsp;".repeat(Math.min(14, Math.max(6, w.length)))}</span>`);
  // Local calendar day. toISOString() is UTC, which splits a Berlin evening in two.
  const dayKey = d => { const x = d || new Date(); return x.getFullYear() + "-" + String(x.getMonth() + 1).padStart(2, "0") + "-" + String(x.getDate()).padStart(2, "0"); };
  const today = () => dayKey();
  const yesterday = () => { const d = new Date(); d.setDate(d.getDate() - 1); return dayKey(d); };
  // 11: sort(() => Math.random() - 0.5) is not a shuffle; it strongly favours the front.
  const shuffle = a => { const r = a.slice(); for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; } return r; };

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

  const norm = s => String(s).trim().toLowerCase().replace(/^(der|die|das)\s+/, "").replace(/\s+/g, " ").replace(/ß/g, "ss").trim();
  // Two cards can differ only by case, and the site teaches that difference:
  // Sie against sie, Ihr against ihr. Where that happens, case has to match.
  let CASES = null;
  function caseMatters(target, card) {
    // A capitalised non-noun is marked in German: Sie, Ihr, Ski fahren. Nouns are
    // capitalised anyway, so there we stay forgiving.
    if (card && !card.a && /^[A-ZÄÖÜ]/.test(String(target))) return true;
    if (!CASES) {
      CASES = new Map();
      const B = (root.A1 && root.A1.batches) || {};
      for (const k of Object.keys(B)) for (const x of B[k].words || []) {
        const n = String(x.w).toLowerCase();
        if (!CASES.has(n)) CASES.set(n, new Set());
        CASES.get(n).add(String(x.w));
      }
    }
    const set = CASES.get(String(target).toLowerCase());
    return !!set && set.size > 1;
  }
  function correctTyped(word, typed) {
    const raw = String(typed).trim();
    const a = norm(raw);
    if (!a) return false;
    const targets = [];
    const push = t => { t = String(t).trim(); if (t && !t.includes(" ... ")) targets.push(t); };
    push(word.w);
    String(word.w).split(" / ").forEach(push);
    for (const v of word.v || []) String(v).split("|").forEach(push);   // v holds coverage patterns
    return targets.some(t => caseMatters(t, word) ? raw === t : norm(t) === a);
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
      <p class="sub">Everything you tick goes into the pool. Words you have never seen are added only when there is room left in the session, and words on the official Goethe exam list come first.</p>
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
      // A session holds 10 to 40 cards and the pool is far larger, so the order
      // decides what you actually revise. Words on the published Goethe B1 list
      // go first. But a strict preference would starve the rest: a card not on
      // the list, overdue by a month, would never come up while listed cards keep
      // falling due. So a quarter of the session is reserved for the rest of the
      // pool, oldest debt first, and the preference applies to what is left.
      const onList = x => !!(window.A1Goethe_ && A1Goethe_.has(x.w));
      const overdue = x => now - ((st[x.w.w] && st[x.w.w].due) || now);
      const examFirst = arr => shuffle(arr.filter(onList)).concat(shuffle(arr.filter(x => !onList(x))));

      const queue = [];
      const reserved = Math.max(1, Math.round(cur.size * 0.25));
      const others = due.filter(x => !onList(x)).sort((a, b) => overdue(b) - overdue(a));
      for (const x of others.slice(0, reserved)) queue.push(x);
      for (const x of examFirst(due)) { if (queue.length >= cur.size) break; if (!queue.includes(x)) queue.push(x); }
      for (const x of examFirst(fresh)) { if (queue.length >= cur.size) break; queue.push(x); }
      if (!queue.length) { $("#note").textContent = "Nothing is due in those levels. Come back tomorrow, or tick another level."; return; }
      run(shuffle(queue));
    };
  }

  function run(queue) {
    const st = SRS.load();
    const total = queue.length;
    let done = 0, right = 0, i = 0;
    const hist = [];                 // {key, prev, wasRight} so Back can undo a grade
    const tried = new Set();         // cards already attempted, so a retry is not "first time"
    const app = $("#app");

    function finish() {
      const cfg = cfgLoad(), day = today();
      if (cfg.last !== day) { cfg.streak = cfg.last === yesterday() ? (cfg.streak || 0) + 1 : 1; cfg.last = day; }
      cfgSave(cfg);
      document.onkeydown = null;
      app.innerHTML = `
      <header class="band"><div class="wrap">
        <a class="back" href="#review" id="rvagain2">&larr; Review</a>
        <h1>Done for now</h1>
        <p class="lead">${tried.size} cards, ${right} of them right first time. ${cfg.streak > 1 ? `That is day ${cfg.streak} in a row.` : "Come back tomorrow to start a streak."}</p>
        <p style="margin-top:18px"><button class="chip solid big" id="rvagain">Another session</button> <a class="chip" href="#">All batches</a></p>
      </div></header>
      ${root.A1Foot ? root.A1Foot() : ""}`;
      window.scrollTo(0, 0);
      const again = e => { e.preventDefault(); start(); };
      $("#rvagain").onclick = again;
      $("#rvagain2").onclick = again;
    }

    function grade(g, wasRight) {
      const item = queue[i];
      const key = item.w.w;
      const firstTry = !tried.has(key);
      const scored = firstTry && !!wasRight;
      hist.push({ type: "grade", key, prev: st[key] ? { ...st[key] } : null, scored, firstTry, requeued: g === 0 });
      tried.add(key);
      st[key] = SRS.schedule(st[key] ? { ...st[key] } : SRS.fresh(), g, Date.now());
      SRS.save(st);
      done++; if (scored) right++;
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
        if (h.scored) right = Math.max(0, right - 1);
        if (h.firstTry) tried.delete(h.key);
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

    // Pick n-1 wrong answers, preferring the same batch so the choice is a real one.
    function distract(item, n, pick) {
      const same = pool().filter(x => x.batch.id === item.batch.id && x.w.w !== item.w.w);
      const wider = pool().filter(x => x.track.id === item.track.id && x.w.w !== item.w.w);
      const seen = new Set([pick(item.w)]), out = [];
      for (const src of [same, wider]) {
        for (const c of shuffle(src)) {
          const v = pick(c.w);
          if (!v || seen.has(v)) continue;
          seen.add(v); out.push(v);
          if (out.length >= n - 1) return out;
        }
      }
      return out;
    }

    function card() {
      const item = queue[i], w = item.w;
      const rec = st[w.w];
      const kind = SRS.kind(w, rec);
      const left = queue.length - i;
      const pct = Math.round(done / Math.max(1, done + left) * 100);
      const art = w.a && !w.plOnly ? w.a : null;
      const col = art ? `var(--${art})` : "var(--oth)";
      const shown = kind === "gender" ? "var(--oth)" : col;
      const who = { der: "Superhero", die: "Queen", das: "Big Fat Baby" };
      const FIG = root.A1Fig || {};

      // One forward control at a time: Skip belongs to the question, Continue to the answer.
      const nav = asking => `<div class="rv-nav">
          <button class="rv-step" id="rvback"${hist.length ? "" : " disabled"}>&larr; Back</button>
          <span class="rv-keys">${asking ? (kind === "produce" ? "type it, then Enter" : "1 to 4 to choose") : "Enter to continue"}</span>
          ${asking ? `<button class="rv-step" id="rvskip">Skip &rarr;</button>` : `<span></span>`}
        </div>`;

      const head = `
      <div class="rv-bar"><i style="width:${pct}%"></i></div>
      <div class="rv-top"><span>${done} done &middot; ${left} to go</span><a class="rv-exit" href="#review" id="rvexit">End session</a></div>`;

      const opts = list => `<div class="rv-opts2">${list.map((o, n) =>
        `<button class="rv-opt" data-o="${esc(o.v)}"><span class="rv-num">${n + 1}</span><span>${o.label}</span></button>`).join("")}</div>`;

      const onControl = () => {
        const el = document.activeElement;
        return !!el && el !== document.body && /^(BUTTON|A|INPUT|SELECT|TEXTAREA)$/.test(el.tagName);
      };
      let front = "", answer = null;     // answer = the value that counts as right

      if (kind === "gender") {
        answer = art;
        front = `<p class="rv-ask">Which article?</p>
          <div class="rv-word" lang="de"><span class="rv-blank" aria-hidden="true"></span>${esc(w.w)}</div>
          <div class="rv-choices">${["der", "die", "das"].map(a =>
            `<button class="rv-fig c-${a}" data-o="${a}"><span>${FIG[a] || ""}</span><b lang="de">${a}</b><small>${who[a]}</small></button>`).join("")}</div>`;
      } else if (kind === "meaning") {
        answer = w.m;
        const list = shuffle([{ v: w.m, label: esc(w.m) }].concat(distract(item, 4, x => x.m).map(m => ({ v: m, label: esc(m) }))));
        front = `<p class="rv-ask">What does it mean?</p>
          <div class="rv-word" lang="de">${art ? `<span class="rv-art c-${art}">${art}</span> ` : ""}${esc(w.w)}</div>
          <p class="rv-ctx" lang="de">${esc(strip(w.de))}</p>
          ${opts(list)}`;
      } else if (kind === "cloze") {
        answer = w.w;
        const list = shuffle([{ v: w.w, label: esc(w.w) }].concat(distract(item, 4, x => x.w).map(m => ({ v: m, label: esc(m) }))));
        front = `<p class="rv-ask">Which word is missing?</p>
          <div class="rv-sent" lang="de">${blank(w.de)}</div>
          <p class="rv-hint">${esc(w.en)}</p>
          ${opts(list)}`;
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
        </article>${nav(true)}</div>`;
      window.scrollTo(0, 0);
      $("#rvback").onclick = back;
      $("#rvskip").onclick = skip;
      $("#rvexit").onclick = e => { e.preventDefault(); document.onkeydown = null; start(); };

      const answerBlock = () => `
        <div class="rv-answer">
          <div class="rv-word" lang="de">${art ? `<span class="rv-art c-${art}">${art}</span> ` : ""}${esc(w.w)}${w.pl ? ` <span class="rv-pl">${esc(w.pl)}</span>` : ""}</div>
          ${(() => { const s = window.A1Say && A1Say.say(w.w); return s ? `<div class="say" title="IPA ${esc(s.ipa)} — German Wiktionary">${s.say}</div>` : ""; })()}
          ${window.A1Goethe_ && A1Goethe_.has(w) ? `<p class="rv-exam">On the published Goethe B1 word list</p>` : ""}
          <p class="rv-mean">${esc(w.m)}</p>
          <div class="rv-ex"><div lang="de">${mark(w.de)}</div><div class="rv-hint">${esc(w.en)}</div></div>
          ${w.f ? `<p class="rv-forms" lang="de">${w.f}</p>` : ""}
          ${w.tip ? `<p class="rv-tip">${esc(w.tip)}</p>` : ""}
          ${window.Grammar && Grammar.notes(w).length ? `<div class="rv-gram">${Grammar.notes(w).map(o => `<p><b>${o.label}.</b> ${o.say}</p>`).join("")}</div>` : ""}
          <a class="rv-jump" href="#${item.batch.id}">Open the card in ${item.track.title} batch ${item.batch.n}</a>
        </div>`;

      // Everything is marked automatically: right counts as Good, wrong as Again.
      function settle(ok, extra) {
        const box = document.querySelector(".rv-card");
        if (box) box.style.setProperty("--k", col);
        $("#face").innerHTML =
          `<p class="rv-verdict ${ok ? "ok" : "no"}">${ok ? "Right" : "Not quite"}</p>` +
          (extra || "") + answerBlock() +
          `<button class="chip solid big" id="next">Continue</button>`;
        document.querySelector(".rv-nav").outerHTML = nav(false);
        $("#rvback").onclick = back;
        const go = () => grade(ok ? 2 : 0, ok);
        $("#next").onclick = go;
        document.onkeydown = e => {
          if (onControl()) return;                       // let a focused button do its own job
          if (e.key === "ArrowLeft") { e.preventDefault(); back(); return; }
          if (e.key === " " || e.key === "Enter") { e.preventDefault(); go(); }
        };
      }

      const navKeys = e => {
        if (onControl()) return true;
        if (e.key === "ArrowLeft") { e.preventDefault(); back(); return true; }
        if (e.key === "ArrowRight") { e.preventDefault(); skip(); return true; }
        return false;
      };

      document.onkeydown = null;
      if (kind === "produce") {
        const inp = $("#typed"); inp.focus();
        const check = () => {
          const ok = correctTyped(w, inp.value);
          settle(ok, ok ? "" : `<p class="rv-yours">You wrote: <b lang="de">${esc(inp.value || "nothing")}</b></p>`);
        };
        $("#check").onclick = check;
        inp.onkeydown = e => { if (e.key === "Enter") { e.preventDefault(); e.stopPropagation(); check(); } };
        document.onkeydown = e => { if (document.activeElement !== inp) navKeys(e); };
      } else {
        const btns = [...document.querySelectorAll("[data-o]")];
        btns.forEach(bn => bn.onclick = () => {
          const ok = bn.dataset.o === answer;
          btns.forEach(o => o.classList.add(o.dataset.o === answer ? "was-right" : "was-wrong"));
          settle(ok, ok || kind !== "gender" || !w.sc ? "" : `<div class="rv-scene">${w.sc}</div>`);
        });
        document.onkeydown = e => {
          if (navKeys(e)) return;
          const n = "1234".indexOf(e.key);
          if (n >= 0 && btns[n]) { e.preventDefault(); btns[n].click(); }
        };
      }
    }
    card();
  }

  root.Review = { start };
})(typeof window !== "undefined" ? window : globalThis);
