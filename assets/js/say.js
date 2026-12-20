// Turns a German IPA transcription into a respelling an English speaker can read:
// syllables joined by hyphens, the stressed syllable in capitals. MOR-fel-den.
//
// Nothing here is invented word by word. The IPA in data/pron.js comes from
// German Wiktionary; this file is only a fixed table from IPA symbols to letters
// plus a syllable split, so every respelling can be checked against its source.
//
// It fails closed. A symbol this table does not know, a nasal vowel, or a
// non-syllabic mark on a sound that is not a listed glide all return null, and
// the site then shows no pronunciation at all rather than a wrong one.
(function (root) {
  "use strict";

  var LONG = "ː";      // length mark
  var NONSYL = "̯";    // non-syllabic (inverted breve below)
  var NASAL = "̃";     // nasal tilde
  var SYL = "̩";       // syllabic mark
  var PRIMARY = "ˈ", SECONDARY = "ˌ";

  // Diphthongs and the glides. Longest first: multi-character symbols must win.
  var GLIDE = [                       // non-syllabic: never a syllable of its own
    ["i̯", "y"], ["j̯", "y"], ["u̯", "w"], ["w̯", "w"],
    ["ɐ̯", "r"]             // vocalised r
  ];
  var DIPH = [
    ["aɪ̯", "y"], ["aʊ̯", "ow"], ["ɔʏ̯", "oy"],
    ["ɔɪ̯", "oy"], ["ɛɪ̯", "ay"], ["eɪ̯", "ay"],
    ["ɔʊ̯", "oh"], ["oʊ̯", "oh"]
  ];
  var VOWELS = [
    ["i" + LONG, "ee"], ["y" + LONG, "ü"], ["e" + LONG, "ay"], ["ɛ" + LONG, "eh"],
    ["ø" + LONG, "ö"], ["a" + LONG, "ah"], ["o" + LONG, "oh"], ["u" + LONG, "oo"],
    ["œ" + LONG, "ö"], ["ɪ" + LONG, "ee"], ["ʊ" + LONG, "oo"],
    ["ɪ", "i"], ["ʏ", "ü"], ["ɛ", "e"], ["œ", "ö"],
    ["ɔ", "o"], ["ʊ", "u"], ["ə", "e"], ["ɐ", "er"],
    ["a", "a"], ["e", "e"], ["i", "i"], ["o", "o"], ["u", "u"],
    ["y", "ü"], ["ø", "ö"], ["ɑ", "ah"]
  ];
  var CONS = [
    ["t͡ʃ", "tsh"], ["d͡ʒ", "dj"], ["t͡s", "ts"], ["p͡f", "pf"],
    ["tʃ", "tsh"], ["dʒ", "dj"], ["ʃ", "sh"], ["ʒ", "zh"],
    ["ç", "ch"], ["x", "kh"], ["ʁ", "r"], ["r", "r"], ["ŋ", "ng"],
    ["z", "z"], ["s", "s"], ["v", "v"], ["f", "f"], ["j", "y"], ["h", "h"],
    ["p", "p"], ["b", "b"], ["t", "t"], ["d", "d"], ["k", "k"],
    ["ɡ", "g"], ["g", "g"], ["m", "m"], ["n", "n"], ["l", "l"], ["w", "w"]
  ];
  // A syllabic consonant is a syllable of its own.
  var SYLLABIC = [
    ["n" + SYL, "en"], ["l" + SYL, "el"], ["m" + SYL, "em"], ["ʁ" + SYL, "er"],
    ["ŋ" + SYL, "en"], ["n̍", "en"], ["l̍", "el"], ["ŋ̍", "en"]
  ];
  // ng never starts a syllable in German: it always closes the one before.
  var NEVER_ONSET = { "ŋ": 1 };

  // Clusters that may begin a German syllable, written as IPA, longest first.
  // Keyed on the sounds themselves, never on the respelled letters, so that a
  // /ts/ followed by /h/ in Wirtshaus cannot be mistaken for /tʃ/.
  var ONSET = {};
  ("pl pʁ bl bʁ tʁ dʁ kl kʁ ɡl ɡʁ fl fʁ " +
   "ʃl ʃm ʃn ʃʁ ʃv ʃp ʃt kn kv ps pj bj vj mj " +
   "sk sp st sl sm sn vʁ ɡn t͡sv kw tv " +
   "ʃpʁ ʃtʁ ʃpl ʃpʁ").split(" ").forEach(function (c) { ONSET[c] = 1; });

  function match(table, s, i) {
    for (var k = 0; k < table.length; k++) if (s.lastIndexOf(table[k][0], i) === i) return table[k];
    return null;
  }

  // -> array of [kind, ipa, letters, stress, hardBreak] or null.
  // kind: "V" nucleus, "C" consonant that may move, "K" coda that may not.
  function tokens(ipa) {
    var out = [], stress = 0, brk = false, i = 0, hit, c;
    function push(kind, sym, letters) {
      out.push([kind, sym, letters, kind === "V" ? stress : 0, brk]);
      if (kind === "V") stress = 0;
      brk = false;
    }
    while (i < ipa.length) {
      c = ipa.charAt(i);
      // A stress mark or a word gap always starts a new syllable.
      if (c === PRIMARY) { stress = 2; brk = true; i++; continue; }
      if (c === SECONDARY) { stress = 1; brk = true; i++; continue; }
      if (c === " " || c === "." || c === "‿" || c === "-") { brk = true; i++; continue; }
      // a glottal stop marks a word or compound seam: keep it as a boundary
      if (c === "ʔ") { brk = true; i++; continue; }
      if (c === "͡" || c === "ʰ" ||
          c === "̥" || c === "̞" || c === "̆" || c === "(" || c === ")") { i++; continue; }
      if (c === NASAL) return null;                   // a nasal vowel: say nothing
      if ((hit = match(SYLLABIC, ipa, i))) { push("V", hit[0], hit[1]); i += hit[0].length; continue; }
      if ((hit = match(DIPH, ipa, i))) { push("V", hit[0], hit[1]); i += hit[0].length; continue; }
      if ((hit = match(GLIDE, ipa, i))) { push("K", hit[0], hit[1]); i += hit[0].length; continue; }
      if ((hit = match(VOWELS, ipa, i))) {
        // a non-syllabic mark on a vowel this table does not pair up is a sound
        // we cannot place, so refuse the whole word
        if (ipa.charAt(i + hit[0].length) === NONSYL) return null;
        if (ipa.charAt(i + hit[0].length) === NASAL) return null;
        push("V", hit[0], hit[1]); i += hit[0].length; continue;
      }
      if ((hit = match(CONS, ipa, i))) {
        push(NEVER_ONSET[hit[0]] ? "K" : "C", hit[0], hit[1]);
        i += hit[0].length; continue;
      }
      return null; // an unknown symbol: say nothing rather than guess
    }
    return out;
  }

  function legalOnset(t, from, to) {           // t[from..to-1] as one onset
    if (to - from <= 1) return true;
    var s = "";
    for (var i = from; i < to; i++) s += t[i][1];
    return !!ONSET[s];
  }

  function respell(ipa) {
    if (!ipa) return null;
    var t = tokens(String(ipa));
    if (!t) return null;
    var nuclei = [], i;
    for (i = 0; i < t.length; i++) if (t[i][0] === "V") nuclei.push(i);
    if (!nuclei.length) return null;

    var cuts = [];
    for (i = 0; i + 1 < nuclei.length; i++) {
      var a = nuclei[i], b = nuclei[i + 1], movable = [], j;
      for (j = a + 1; j < b; j++) if (t[j][0] === "C") movable.push(j);

      // A stress mark or a word gap between the two is a hard boundary.
      var hard = -1;
      for (j = a + 1; j <= b; j++) if (t[j][4]) { hard = j; break; }
      if (hard >= 0) { cuts.push(hard); continue; }

      if (!movable.length) { cuts.push(b); continue; }
      // maximal onset: the next syllable takes the longest legal cluster
      var cut = movable[movable.length - 1];
      for (var take = Math.min(3, movable.length); take >= 2; take--) {
        var first = movable[movable.length - take];
        if (first === cut - take + 1 && legalOnset(t, first, cut + 1)) { cut = first; break; }
      }
      cuts.push(cut);
    }

    var bounds = cuts.concat([t.length]), parts = [], stressed = 0, start = 0;
    for (i = 0; i < bounds.length; i++) {
      var chunk = t.slice(start, bounds[i]), text = "", marked = false;
      for (var k = 0; k < chunk.length; k++) { text += chunk[k][2]; if (chunk[k][3] === 2) marked = true; }
      if (marked) stressed = i;
      parts.push(text);
      start = bounds[i];
    }
    var keep = [];
    for (i = 0; i < parts.length; i++) if (parts[i]) keep.push([i, parts[i]]);
    if (!keep.length) return null;
    if (keep.length === 1) return keep[0][1].toUpperCase();
    var out = [];
    for (i = 0; i < keep.length; i++) out.push(keep[i][0] === stressed ? keep[i][1].toUpperCase() : keep[i][1]);
    return out.join("-");
  }

  // The pronunciation of one card word, or null if we have no sourced IPA for it.
  function say(word) {
    var P = root.A1Pron;
    if (!P || !P.ipa) return null;
    var ipa = P.ipa[word];
    if (!ipa) return null;
    var r = respell(ipa);
    return r ? { ipa: ipa, say: r } : null;
  }

  root.A1Say = { respell: respell, say: say };
})(typeof window !== "undefined" ? window : this);
