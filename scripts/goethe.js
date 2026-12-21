#!/usr/bin/env node
// Rebuilds data/goethe.js from the published Goethe-Institut examination word
// lists. Run: node scripts/goethe.js
//
// Needs `pdftohtml` (poppler: brew install poppler). The lists are PDFs laid out
// in columns, so the headwords are taken by their position on the page: the
// headword column, never the example column beside it. Nothing is hand-edited.
const fs = require("fs");
const os = require("os");
const path = require("path");
const { execFileSync } = require("child_process");

const root = path.join(__dirname, "..");
const UA = "deutsch-lernen-build/1.0";

// level -> [url, the x ranges on the page that hold headwords]
// Only the B1 list. It is cumulative over A1 to B1, so it is the one that says
// what the B1 examination draws on. The separate A1 and A2 lists are laid out
// differently on their thematic pages, and reading them by column position lost
// entries as basic as Abend, blau and rot, so no level is claimed from them.
const URL = "https://www.goethe.de/pro/relaunch/prf/de/Goethe-Zertifikat_B1_Wortliste.pdf";
const COLUMNS = [[30, 190], [450, 595]];   // the two headword columns
const PAGES = [16, 102];                   // the alphabetical list
// Before the alphabetical list the Goethe foreword says that "frequent thematic
// groups such as numbers, currencies, countries etc." are set out ahead of it as
// a Wortgruppenliste. Those pages are laid out as labelled groups and "1 = eins"
// tables rather than two headword columns, so they are read by their own rules;
// skipping them lost every numeral, weekday, month, colour and country.
const GROUP_PAGES = [8, 15];
// If the layout ever shifts, these must still come out, or the run fails rather
// than quietly writing a thinner list.
const CANARIES = ["abend", "blau", "rot", "arbeit", "zwingen", "heutig", "wetter", "trinken",
                  "fahrrad", "obst", "schrank", "treppe", "urlaub", "kaufen", "schlafen", "ärztin",
                  // from the thematic group pages, which have their own layout
                  "eins", "zwölf", "hundert", "montag", "januar", "euro", "deutschland", "winter"];
const MIN_WORDS = 3400;
// Canaries alone do not notice a page going missing: dropping one page costs
// about thirty words and leaves every canary in place. So every page in the
// range must be there and must carry its share.
const PAGE_COUNT = 87;
const MIN_PER_PAGE = 15;
// Per page is not enough either: one column can vanish and the other still carry
// the page past a pooled count. Each column of each page must hold its own.
const MIN_PER_COLUMN = 5;
// The thematic pages need the same treatment: an aggregate floor lets a whole
// page go missing, which costs about twenty words out of three thousand.
const GROUP_PAGE_COUNT = 8;
const MIN_PER_GROUP_PAGE = 20;

const SPAN = /<text top="(\d+)" left="(\d+)" width="\d+" height="\d+" font="\d+">([\s\S]*?)<\/text>/g;
const PAGE = /<page number="(\d+)"[^>]*>([\s\S]*?)<\/page>/g;
// Unicode-aware: the list holds Café and other borrowed spellings.
const ART = /^(?:der|die|das)(?:\/(?:der|die|das))?\s+(\p{Lu}[\p{L}\p{M}\-\/]*)/u;

function column(left) {
  for (let i = 0; i < COLUMNS.length; i++) if (left >= COLUMNS[i][0] && left <= COLUMNS[i][1]) return i;
  return -1;
}

// One entry can run over several lines: the principal parts of a verb, or a
// compound broken across a line as "Anruf-" / "beantworter". A gap alone cannot
// tell those from two separate one-line entries -- "der Arzt, ¨-e" and
// "die Ärztin, -nen" sit exactly as close together as "atmen, atmet, atmete,"
// and "hat geatmet". So a line only joins the one above when that line is
// visibly unfinished: it broke off on a comma or a hyphen, or it left a
// bracket open.
// "finden, findet, fand, hat" / "gefunden" wraps after the auxiliary, so a line
// that ends on one is unfinished too. The same goes for the impersonal "es" of
// "schneien, es schneit, es" / "schneite" and the reflexive "sich" of
// "zog sich um, hat sich" / "umgezogen".
const AUX = /\b(?:hat|hatte|ist|sind|haben|war|wird|habe|es|sich)$/;
// A line that opens with an article and a capitalised noun is always its own
// entry, however close it sits: the list puts "der Arzt, ¨-e" and
// "die Ärztin, -nen" on consecutive lines, one line height apart.
const HEAD = /^(?:der|die|das)(?:\/(?:der|die|das))?\s+\(?\p{Lu}/u;

function unfinished(t) {
  // A trailing arrow or colon introduces what follows: "parken, parkt, parkte, hat"
  // / "→" / "geparkt (D, A)" / "CH:" / "parkieren" is all one entry.
  if (/[,\-\u2013(\u2192:]$/.test(t) || AUX.test(t)) return true;
  let open = 0;
  for (const ch of t) { if (ch === "(") open++; else if (ch === ")") open--; }
  return open > 0;
}

// How many entries each page in the range gave up, so a page that vanished or
// shifted out of the columns can be caught by name, and the same per column.
const perPage = new Map();
const perColumn = new Map();

function entries(xml) {
  const out = [];
  let p;
  PAGE.lastIndex = 0;
  while ((p = PAGE.exec(xml))) {
    const num = +p[1];
    if (num < PAGES[0] || num > PAGES[1]) continue;
    const before = out.length;
    const rows = [];
    let m;
    SPAN.lastIndex = 0;
    while ((m = SPAN.exec(p[2]))) {
      const c = column(+m[2]);
      const txt = m[3].replace(/<[^>]+>/g, "").trim();
      if (c < 0 || !txt) continue;
      rows.push([c, +m[1], txt]);
    }
    rows.sort((a, b) => a[0] - b[0] || a[1] - b[1]);
    let pc = null, pt = null, cur = null;
    for (const [c, top, txt] of rows) {
      const same = pc === c && pt !== null && top - pt <= 20;
      // "irgend-" above "irgendein" is a standalone prefix entry followed by a
      // headword, not a word broken across a line like "Anruf-" / "beantworter".
      // What tells them apart is that the line below repeats the prefix.
      const prefixEntry = cur && cur.endsWith("-") &&
        txt.toLowerCase().startsWith(cur.slice(0, -1).toLowerCase()) &&
        txt.length > cur.length - 1;
      // "(herunter-)laden" is a headword with a bracketed component, so it starts
      // its own entry even under "herunter-, runter-" one line above.
      const component = /^\(\p{L}[\p{L}\p{M}]*-\)/u.test(txt);
      // spans on one line always belong together; a line below only joins an
      // unfinished one
      const join = same && (top === pt || (unfinished(cur) && !HEAD.test(txt) && !prefixEntry && !component));
      if (!join) {
        if (cur) out.push({ page: num, col: pc, text: cur });
        cur = txt;
      } else {
        cur += (cur.endsWith("-") ? "" : " ") + txt;
      }
      pc = c; pt = top;
    }
    if (cur) out.push({ page: num, col: pc, text: cur });
    perPage.set(num, out.length - before);
  }
  return out;
}

// A regional pointer line -- "D, A: Obst", "CH: Schrank" -- is not an entry. It
// points at a headword that the list carries in its own place.
const POINTER = /^(?:D|A|CH)(?:\s*,\s*(?:D|A|CH))*\s*:/;

// The thematic group pages. There are no columns to go by, so every span is
// read: an "X = Y" row gives both sides, a group written with slashes gives each
// member, and a label and its content separated by a run of spaces give both.
// Running text is left out -- more than three words, or a closing full stop.
const GROUP_FURNITURE = { WORTLISTE: 1, "ZERTIFIKAT B1": 1, WORTSCHATZ: 1, V: 1, S_0: 1 };

const perGroupPage = new Map();

function groupLemmas(xml) {
  const out = new Set();
  let p;
  PAGE.lastIndex = 0;
  while ((p = PAGE.exec(xml))) {
    const num = +p[1];
    if (num < GROUP_PAGES[0] || num > GROUP_PAGES[1]) continue;
    const before = out.size;
    let m;
    SPAN.lastIndex = 0;
    while ((m = SPAN.exec(p[2]))) {
      const t = m[3].replace(/<[^>]+>/g, "").replace(/&amp;/g, "&").trim();
      if (!t || GROUP_FURNITURE[t] || /^\d+\.\d/.test(t)) continue;
      if (t === t.toUpperCase() && t.length > 3) continue;      // a section heading
      for (const side of t.split("=")) {
        // "der Januar (D, CH); A: der Jänner" is two entries on one line
        // Empty fragments would otherwise push a real entry into second place and
        // get it rejected: "bzw.  =   beziehungsweise".
        const frags = side.split(/\s{3,}|;/).map(f => f.trim()).filter(Boolean);
        frags.forEach((frag, i) => {
          frag = frag.trim();
          if (!frag || frag.endsWith(".")) return;              // a sentence, not an entry
          for (let piece of frag.split("/")) {
            piece = piece.replace(/\([^)]*\)/g, "").trim()
              .replace(POINTER, "").trim()                     // "A: der Jänner"
              .replace(/^[^\p{L}]+/u, "").trim();
            // A verb row is "surfen, surft, surfte, ist/hat gesurft": judge the
            // length by what stands before the first comma, so the row is kept
            // while a sentence is not.
            if (!piece || piece.split(",")[0].trim().split(/\s+/).length > 3) return;
            // Prose is what has to be kept out, and length does that: a fragment
            // of more than three words with no comma in it is a sentence, not an
            // entry. Requiring a capital here instead would lose the lowercase
            // entries in the second column -- morgens, abends.
            if (i > 0 && piece.split(/\s+/).length > 3 && piece.indexOf(",") < 0) return;
            piece = piece.replace(/^(?:der|die|das|ein|eine)\s+/, "");   // "1 kg = ein Kilo"
            const w = piece.match(/^(\p{L}[\p{L}\p{M}\-]*)/u);
            if (!w || w[1].length < 2) continue;
            out.add(w[1].toLowerCase());
          }
        });
      }
    }
    perGroupPage.set(num, out.size - before);
  }
  return out;
}

function lemmas(xml) {
  const out = new Set();
  // Counting rows per column cannot tell a headword from a "hat gesagt"
  // continuation, so the tally is of entries that actually produced a lemma.
  for (const rec of entries(xml)) {
    let e = rec.text;
    const keep = () => {
      const k = perColumn.get(rec.page) || COLUMNS.map(() => 0);
      k[rec.col]++;
      perColumn.set(rec.page, k);
    };
    // The list marks its regional variants with an arrow. "→ das Fahrrad, ¨-er"
    // is the Fahrrad entry, so the arrow is stripped, not taken as a reason to
    // drop the line.
    e = e.replace(/^[\u2192>\s]+/, "").trim();
    // A headword line never ends on a colon: "geparkt (D, A) CH:" is the tail of
    // a cross-reference, not an entry for geparkt.
    if (!e || POINTER.test(e) || /:$/.test(e)) continue;
    // A leading bracket whose contents end in a hyphen is part of the word, not an
    // annotation: "(herunter-)laden" is herunterladen, and also laden on its own.
    const comp = e.replace(/^(?:der|die|das)(?:\/(?:der|die|das))?\s+/, "")
      .match(/^\((\p{L}[\p{L}\p{M}]*)-\)(\p{L}[\p{L}\p{M}-]*)/u);
    if (comp) { out.add((comp[1] + comp[2]).toLowerCase()); out.add(comp[2].toLowerCase()); }
    // Otherwise a leading bracket is an annotation, never the word: "(sich) zwingen",
    // "(sich etwas) kaufen", "(D, A) das Obst".
    for (let n = 0; n < 3; n++) {
      const t = e.replace(/^\([^)]*\)\s*/, "").trim();
      if (t === e) break;
      e = t;
    }
    if (POINTER.test(e)) continue;        // "(D, A) CH: Abwart" is a pointer as well
    e = e.replace(/^(?:sich|etwas|jemanden|jemandem)\s+/, "").trim();
    if (!e || e === e.toUpperCase() || /^\d+$/.test(e)) continue;
    // No headword on this list opens with an auxiliary: "hat abgeschrieben" is the
    // tail of a verb's principal parts that lost the line above it, and counting it
    // as an entry would let a column of nothing but such tails pass for a column.
    if (/^(?:hat|hatte|ist|sind|haben|war|wird)\s/.test(e)) continue;
    if (/^Alphabetischer Wortschatz$/.test(e)) continue;   // the running header
    const a = e.match(ART);
    const head = a ? a[1] : (e.match(/^(\p{L}[\p{L}\p{M}\-\/]*)/u) || [])[1];
    if (!head || head.length < 2) continue;
    const lem = head.toLowerCase();
    // "chic/schick" and "das Müesli/Müsli, -" publish two headwords at once. Each
    // alternative is normalised on its own, or "wieder/wieder-" would also yield
    // the slash expression "wieder/wieder".
    let took = false;
    for (const alt of lem.split("/")) {
      // "das Stück/-stück" offers a suffix, not a word, and "die Zahncreme/-pasta"
      // abbreviates a compound whose first element cannot be found by machine, so
      // neither is guessed at.
      if (!alt || alt.startsWith("-") || alt.length < 2) continue;
      out.add(alt);
      if (alt.endsWith("-")) out.add(alt.slice(0, -1));  // the list writes adjectives as heutig-
      took = true;
    }
    if (!took) continue;
    keep();
    // A headword can be more than one word: "als ob", "ein bisschen",
    // "Bescheid sagen", "wie viel(e)". A bracket inside such a phrase marks an
    // optional ending, so both forms are taken.
    // "der Arzt" is an article and a noun, not a phrase, so the article goes first.
    const phrase = e.split(",")[0].replace(/^(?:der|die|das)(?:\/(?:der|die|das))?\s+/, "").trim();
    if (!/[^\p{L}\p{M}\s()]/u.test(phrase)) {
      const bare = phrase.replace(/\([^)]*\)/g, "").replace(/\s+/g, " ").trim();
      const full = phrase.replace(/\(([^)]*)\)/g, "$1").replace(/\s+/g, " ").trim();
      // A bracket left open means the comma split cut a regional note in half --
      // "das Obst (D, A)" leaves "Obst (D" -- and a bare D, A or CH is that note
      // rather than a word. Neither is part of a published phrase.
      const clean = !/[()]/.test(bare) && !/[()]/.test(full) &&
        !bare.split(/\s+/).some(t => /^(?:D|A|CH)$/.test(t));
      const n = bare.split(/\s+/).length;
      if (clean && n > 1 && n <= 3) {
        for (const v of [bare.toLowerCase(), full.toLowerCase()]) if (v.includes(" ")) out.add(v);
      }
    }
    // An entry can publish two spellings of the same word -- "drin, drinnen",
    // "der Friede, Frieden, -". A second spelling shares its opening with the
    // first; a verb's principal parts do not ("einsteigen, steigt ein"), and
    // neither does plural notation ("der Arzt, ¨-e").
    const fields = e.split(",");
    // Principal parts always reach an auxiliary, so nothing in such a row is a
    // spelling: "sollen, soll, sollte, hat gesollt" must not yield soll. And for a
    // noun the field after the headword is the plural -- "der Bau, Bauten" -- unless
    // a third field follows, which is where the plural then sits:
    // "der Friede, Frieden, -".
    const principal = /\b(?:hat|ist|haben|sind)\b/.test(e);
    const room = a ? fields.length > 2 : fields.length === 2;
    if (!principal && room) {
      const v = (fields[1] || "").trim().match(/^(\p{L}[\p{L}\p{M}-]*)$/u);
      if (v && v[1].length >= 3) {
        const alt = v[1].toLowerCase();
        // a spelling of the same word opens the way the headword does
        if (alt !== lem && (alt.startsWith(lem) || lem.startsWith(alt))) out.add(alt);
      }
    }
  }
  return out;
}

(async () => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "goethe-"));
  try {
    const pdf = path.join(tmp, "b1.pdf"), xml = path.join(tmp, "b1.xml");
    const res = await fetch(URL, { headers: { "User-Agent": UA } });
    if (!res.ok) throw new Error(`${URL} returned ${res.status}`);
    fs.writeFileSync(pdf, Buffer.from(await res.arrayBuffer()));
    execFileSync("pdftohtml", ["-xml", "-i", "-nodrm", pdf, xml], { stdio: "ignore" });

    const raw = fs.readFileSync(xml, "utf8");
    const words = lemmas(raw);
    const grouped = groupLemmas(raw);
    if (grouped.size < 300) throw new Error(`the thematic group pages gave only ${grouped.size} words`);
    if (perGroupPage.size !== GROUP_PAGE_COUNT) {
      const gone = [];
      for (let n = GROUP_PAGES[0]; n <= GROUP_PAGES[1]; n++) if (!perGroupPage.has(n)) gone.push(n);
      throw new Error(`read ${perGroupPage.size} thematic pages, expected ${GROUP_PAGE_COUNT}` + (gone.length ? `: missing ${gone.join(", ")}` : ""));
    }
    const thinGroup = [...perGroupPage].filter(([, n]) => n < MIN_PER_GROUP_PAGE).map(([p, n]) => `${p} gave ${n}`);
    if (thinGroup.length) throw new Error(`a thematic page read almost nothing: ${thinGroup.join("; ")}`);
    for (const w of grouped) words.add(w);
    // Fail loudly rather than write a thinner or damaged list.
    const missing = CANARIES.filter(w => !words.has(w));
    if (missing.length) throw new Error(`layout has changed: these are not in the extraction: ${missing.join(", ")}`);
    if (words.size < MIN_WORDS) throw new Error(`only ${words.size} lemmas, expected at least ${MIN_WORDS}`);
    if (perPage.size !== PAGE_COUNT) {
      const gone = [];
      for (let n = PAGES[0]; n <= PAGES[1]; n++) if (!perPage.has(n)) gone.push(n);
      throw new Error(`read ${perPage.size} pages, expected ${PAGE_COUNT}` + (gone.length ? `: missing ${gone.join(", ")}` : ""));
    }
    const thin = [...perPage].filter(([, n]) => n < MIN_PER_PAGE).map(([p, n]) => `${p} gave ${n}`);
    if (thin.length) throw new Error(`a page read almost nothing, so the columns have moved: ${thin.join("; ")}`);
    const lost = [];
    for (const [pg, cols] of perColumn) {
      cols.forEach((n, i) => { if (n < MIN_PER_COLUMN) lost.push(`page ${pg} column ${i + 1} gave ${n} rows`); });
    }
    if (lost.length) throw new Error(`a headword column is missing or has moved: ${lost.join("; ")}`);

    const rows = [...words].sort();
    fs.writeFileSync(path.join(root, "data/goethe.js"),
      "// Generated by scripts/goethe.js. Do not edit by hand.\n//\n" +
      "// The headwords of the Goethe-Institut / OeSD examination word list for B1:\n" +
      `//   ${URL}\n//\n` +
      "// Membership only. The list is cumulative over A1 to B1 and does not mark which\n" +
      "// level a word enters at, and the separate A1 and A2 lists are laid out in a way\n" +
      "// this extraction could not read reliably, so no level is claimed here.\n//\n" +
      "// Membership of this list is not the same as \"examinable\". The Goethe\n" +
      "// introduction says plainly that examination texts also contain words that are\n" +
      "// not on it, and that some derivable vocabulary is left off on purpose. An entry\n" +
      "// here means the published list holds this spelling, nothing more.\n" +
      "window.A1Goethe = {\n  source: \"Goethe-Zertifikat B1 Wortliste\",\n  words: [\n" +
      rows.map(w => "    " + JSON.stringify(w)).join(",\n") +
      "\n  ]\n};\n");
    console.log(`${rows.length} lemmas written to data/goethe.js`);
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
})();
