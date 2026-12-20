// Turns a German IPA transcription into a respelling an English speaker can read:
// syllables joined by hyphens, the stressed syllable in capitals. MÖR-fel-den.
//
// Nothing here is invented word by word. The IPA in data/pron.js comes from
// German Wiktionary; this file is only a fixed table from IPA symbols to letters
// plus a syllable split, so every respelling can be checked against its source.
(function (root) {
  "use strict";

  // Longest symbols first: multi-character symbols must win.
  var VOWELS = [
    ["aɪ̯", "y"], ["aʊ̯", "ow"], ["ɔʏ̯", "oy"], ["ɔɪ̯", "oy"],
    ["aɪ", "y"], ["aʊ", "ow"], ["ɔʏ", "oy"],
    ["iː", "ee"], ["yː", "ü"], ["eː", "ay"], ["ɛː", "eh"],
    ["øː", "ö"], ["aː", "ah"], ["oː", "oh"], ["uː", "oo"],
    ["ɔ̃ː", "ong"], ["ɔ̃", "ong"], ["œː", "ö"], ["ɛ̃ː", "ang"], ["ɑ̃ː", "ahng"], ["õː", "ohng"],
    ["ɪ", "i"], ["ʏ", "ü"], ["ɛ", "e"], ["œ", "ö"],
    ["ɔ", "o"], ["ʊ", "u"], ["ə", "e"], ["ɐ", "er"],
    ["a", "a"], ["e", "e"], ["i", "i"], ["o", "o"], ["u", "u"],
    ["y", "ü"], ["ø", "ö"], ["ɑ", "ah"]
  ];
  var CONS = [
    ["t͡ʃ", "tsh"], ["d͡ʒ", "dj"], ["t͡s", "ts"], ["p͡f", "pf"],
    ["tʃ", "tsh"], ["dʒ", "dj"], ["ts", "ts"], ["pf", "pf"],
    ["ʃ", "sh"], ["ʒ", "zh"], ["ç", "ch"], ["x", "kh"],
    ["ʁ", "r"], ["r", "r"], ["z", "z"], ["s", "s"], ["v", "v"], ["f", "f"],
    ["j", "y"], ["h", "h"], ["p", "p"], ["b", "b"], ["t", "t"], ["d", "d"],
    ["k", "k"], ["ɡ", "g"], ["g", "g"], ["m", "m"], ["n", "n"], ["l", "l"], ["w", "w"]
  ];
  // A syllabic consonant is a syllable of its own.
  var SYLLABIC = [["n̩", "en"], ["l̩", "el"], ["m̩", "em"], ["ʁ̩", "er"],
    ["ŋ̩", "en"], ["ŋ̍", "en"]];
  // These never start a syllable: they always close the one before.
  var CODA = [["ɐ̯", "r"], ["ŋ", "ng"]];
  // Two-sound clusters that may begin a German syllable, in respelled letters.
  var ONSETS = {
    br: 1, bl: 1, dr: 1, tr: 1, kr: 1, kl: 1, gr: 1, gl: 1, pr: 1, pl: 1,
    fr: 1, fl: 1, shr: 1, shl: 1, shm: 1, shn: 1, shp: 1, sht: 1, shv: 1,
    kn: 1, kv: 1, ps: 1, sk: 1, sp: 1, st: 1, sl: 1, sm: 1, sn: 1,
    vr: 1, gn: 1, ts: 1, pf: 1, tsh: 1, dj: 1
  };
  var DROP = "ʔ.‿ ͡ʰ̯̥̞̆ː()̩̃̍";

  function match(table, s, i) {
    for (var k = 0; k < table.length; k++) {
      if (s.lastIndexOf(table[k][0], i) === i) return table[k];
    }
    return null;
  }

  // -> [kind, letters, stress] per sound, or null if a symbol is unknown.
  function tokens(ipa) {
    var out = [], stress = 0, i = 0, hit;
    while (i < ipa.length) {
      var c = ipa.charAt(i);
      if (c === "ˈ") { stress = 2; i++; continue; }
      if (c === "ˌ") { stress = 1; i++; continue; }
      if (DROP.indexOf(c) >= 0) { i++; continue; }
      if ((hit = match(SYLLABIC, ipa, i))) { out.push(["V", hit[1], stress]); stress = 0; i += hit[0].length; continue; }
      if ((hit = match(CODA, ipa, i))) { out.push(["K", hit[1], 0]); i += hit[0].length; continue; }
      if ((hit = match(VOWELS, ipa, i))) { out.push(["V", hit[1], stress]); stress = 0; i += hit[0].length; continue; }
      if ((hit = match(CONS, ipa, i))) { out.push(["C", hit[1], stress]); i += hit[0].length; continue; }
      return null; // an unknown symbol: say nothing rather than guess
    }
    return out;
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
      var a = nuclei[i], b = nuclei[i + 1], between = [];
      for (var j = a + 1; j < b; j++) if (t[j][0] === "C") between.push(j);
      if (!between.length) { cuts.push(b); continue; }
      // the next syllable takes the longest legal onset, at most two sounds
      var cut = between[between.length - 1];
      if (between.length >= 2 && between[between.length - 2] === cut - 1) {
        var two = t[cut - 1][1] + t[cut][1];
        if (ONSETS[two]) cut = cut - 1;
      }
      cuts.push(cut);
    }

    var bounds = cuts.concat([t.length]), parts = [], stressed = 0, start = 0;
    for (i = 0; i < bounds.length; i++) {
      var chunk = t.slice(start, bounds[i]), text = "", marked = false;
      for (var k = 0; k < chunk.length; k++) { text += chunk[k][1]; if (chunk[k][2] === 2) marked = true; }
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
