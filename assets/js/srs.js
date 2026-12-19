// Spaced repetition for the review mode. SM-2, Anki-flavoured, one record per word.
// State lives in localStorage under a key of its own, so the per-batch ticks are untouched.
(function (root) {
  const KEY = "a1srs:v1";
  const DAY = 86400000, MIN = 60000;
  const MIN_EASE = 1.3, MAX_EASE = 3.0, MAX_DAYS = 365;

  // Learning steps for a card that is new or has just lapsed, then it graduates to days.
  const STEPS = [1 * MIN, 10 * MIN];

  const num = (v, d) => { const n = Number(v); return Number.isFinite(n) ? n : d; };
  // Anything in localStorage may be older, hand-edited or simply not an object.
  function sane(r) {
    if (!r || typeof r !== "object") return fresh();
    const c = fresh();
    c.ivl = Math.min(MAX_DAYS, Math.max(0, num(r.ivl, 0)));
    c.ease = Math.max(MIN_EASE, Math.min(MAX_EASE, num(r.ease, 2.5)));
    c.reps = Math.max(0, Math.round(num(r.reps, 0)));
    c.lapses = Math.max(0, Math.round(num(r.lapses, 0)));
    c.step = Math.max(0, Math.round(num(r.step, 0)));
    const due = num(r.due, 0);
    const far = Date.now() + (MAX_DAYS + 30) * DAY;
    c.due = due > far ? Date.now() : due;        // a wild future date would hide the card for ever
    return c;
  }
  const load = () => {
    let raw; try { raw = JSON.parse(localStorage.getItem(KEY) || "{}") } catch (e) { raw = null }
    if (!raw || typeof raw !== "object" || Array.isArray(raw)) return {};
    const out = {};
    for (const k of Object.keys(raw)) out[k] = sane(raw[k]);
    return out;
  };
  const save = s => { try { localStorage.setItem(KEY, JSON.stringify(s)) } catch (e) {} };

  const fresh = () => ({ due: 0, ivl: 0, ease: 2.5, reps: 0, lapses: 0, step: 0 });
  // Reviews are spread by a few percent so they do not all fall on one day. The
  // preview on the buttons is the unfuzzed figure, so what it promises is stable.
  let FUZZ = true;
  const fuzz = ms => FUZZ ? Math.round(ms * (0.95 + Math.random() * 0.1)) : Math.round(ms);
  const clamp = e => Math.max(MIN_EASE, Math.min(MAX_EASE, e));

  // What the four buttons will do, as text, before you press one.
  function preview(c) {
    const r = c || fresh();
    const now = Date.now();
    FUZZ = false;
    try { return [0, 1, 2, 3].map(g => human(schedule({ ...r }, g, now).due - now)); }
    finally { FUZZ = true; }
  }

  function human(ms) {
    if (ms < 45 * MIN) return Math.max(1, Math.round(ms / MIN)) + "m";
    if (ms < DAY) return Math.round(ms / (60 * MIN)) + "h";
    const d = Math.round(ms / DAY);
    if (d < 31) return d + "d";
    if (d < 365) return Math.round(d / 30) + "mo";
    return (Math.round(d / 36.5) / 10) + "y";
  }

  // grade: 0 again, 1 hard, 2 good, 3 easy.
  function schedule(c, grade, now) {
    now = now || Date.now();
    const learning = c.ivl === 0;
    if (grade === 0) {
      c.step = 0;
      if (!learning) { c.lapses++; c.ease = clamp(c.ease - 0.2); c.ivl = 0; }
      c.due = now + STEPS[0];
      return c;
    }
    if (learning) {
      if (grade === 3) { c.ivl = 4; c.reps++; c.due = now + fuzz(c.ivl * DAY); return c; }
      if (grade === 1) { c.due = now + fuzz(6 * MIN); return c; }
      c.step++;
      if (c.step < STEPS.length) { c.due = now + fuzz(STEPS[c.step]); return c; }
      c.ivl = 1; c.reps++; c.due = now + fuzz(DAY); return c;
    }
    const was = c.ivl;
    if (grade === 1) { c.ease = clamp(c.ease - 0.15); c.ivl = c.ivl * 1.2; }
    else if (grade === 2) { c.ivl = c.ivl * c.ease; }
    else { c.ease = clamp(c.ease + 0.15); c.ivl = c.ivl * c.ease * 1.3; }
    // A remembered card always waits longer than last time. Without this, a card
    // worn down to the minimum ease rounds 1 x 1.3 back to 1 and never escapes.
    c.ivl = Math.min(MAX_DAYS, Math.max(was + 1, Math.round(c.ivl)));
    c.reps++;
    c.due = now + Math.min(MAX_DAYS * DAY, fuzz(c.ivl * DAY));   // 12: the cap applies after the fuzz
    return c;
  }

  // Which of the four drills to use. A word climbs the ladder as it is repeated,
  // and a word with no article skips the gender card.
  // Some cards are grammar patterns rather than words: "ge- ... -t (regular)",
  // "haben + Partizip", "21 to 99: back to front". Nobody can type those, so they
  // never reach the writing drill.
  function typeable(word) {
    const w = String(word.w || "");
    if (/pattern/i.test(String(word.ty || ""))) return false;
    if (/\.\.\.|\+|:|\?|\d/.test(w)) return false;
    return /^[A-Za-zÄÖÜäöüß][A-Za-zÄÖÜäöüß\u00df\- \/]*$/.test(w) && w.split(" ").length <= 4;
  }

  function kind(word, c) {
    const hasGender = !!word.a && !word.plOnly;
    const last = typeable(word) ? "produce" : "cloze";
    const ladder = hasGender ? ["gender", "meaning", "cloze", last] : ["meaning", "meaning", "cloze", last];
    return ladder[Math.min((c && c.reps) || 0, 3)];
  }

  const isDue = (c, now) => !c || c.due <= (now || Date.now());

  root.SRS = { KEY, load, save, fresh, sane, schedule, preview, human, kind, isDue, typeable };
})(typeof window !== "undefined" ? window : globalThis);
