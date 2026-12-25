// Is this card's word on the official Goethe B1 examination word list?
//
// data/goethe.js holds the headwords of the published B1 list. A card
// is not always written the way the list writes it: the card may say "sich
// beschweren" or "einsteigen / aussteigen" where the list says "beschweren". This
// file does that matching in one place, so the answer is the same everywhere.
//
// It errs towards saying no. A marker claiming a word is examinable when it is
// not is worse than a missing marker, so a card is matched on the whole word it
// teaches, never on one token picked out of a phrase: "er sei" is not the list
// entry "er", and "verb last after weil and dass" is not "weil".
(function (root) {
  "use strict";

  // Prepositions a verb card may carry: "sich beziehen auf" is the list's "beziehen".
  var VPREP = ["auf", "an", "über", "um", "für", "von", "mit", "zu", "aus", "nach",
               "bei", "in", "vor", "gegen", "unter", "durch"];

  function clean(part) {
    return String(part || "")
      .replace(/^(der|die|das)\s+/i, "")
      .replace(/^\(sich\)\s*/i, "")
      .replace(/^sich\s+/i, "")
      .trim()
      .toLowerCase();
  }

  // The forms the list might hold each of this card's words under: one group per
  // word the card teaches, and within a group the spellings that mean the same
  // word. Empty when the card is a grammar pattern rather than a word.
  function groups(card) {
    var word = typeof card === "string" ? card : (card && card.w) || "";
    var ty = typeof card === "string" ? "" : String((card && card.ty) || "");
    // a pattern card teaches a construction, and constructions are not on a word list
    if (/pattern/i.test(ty)) return [];
    if (/[+?:]|\.\.\.|…|\//.test(word) && !/ \/ /.test(word)) return [];
    if (/\d/.test(word)) return [];

    var out = [];
    var parts = String(word).split(" / ");
    for (var i = 0; i < parts.length; i++) {
      var p = clean(parts[i]);
      if (!p) continue;
      var g = [p];
      // The list sometimes publishes the article as part of the word -- page 63
      // has "meist-, die meisten" -- so the phrase as written is tried too, not
      // only the form with the article taken off.
      var raw = String(parts[i] || "").trim().toLowerCase();
      if (raw && raw !== p) g.push(raw);
      // a verb card may name the preposition it governs
      var toks = p.split(/\s+/);
      if (toks.length === 2 && /\bverb/i.test(ty) && VPREP.indexOf(toks[1]) >= 0) g.push(toks[0]);
      out.push(g);
    }
    return out;
  }

  // Flat, for callers that only want the spellings.
  function forms(card) {
    var g = groups(card), out = [];
    for (var i = 0; i < g.length; i++) out = out.concat(g[i]);
    return out;
  }

  var SET = null;
  function set() {
    if (SET) return SET;
    SET = Object.create(null);
    var G = root.A1Goethe, w = (G && G.words) || [];
    for (var i = 0; i < w.length; i++) SET[w[i]] = 1;
    return SET;
  }

  // true when the published B1 list holds every word this card teaches. A card
  // that teaches two words marks only if the list has both: "laut / zufolge" is
  // not marked on the strength of laut alone, because zufolge is not on the list
  // and the marker sits on the whole card.
  function has(card) {
    var S = set(), g = groups(card);
    if (!g.length) return false;
    for (var i = 0; i < g.length; i++) {
      var any = false;
      for (var j = 0; j < g[i].length; j++) if (S[g[i][j]]) { any = true; break; }
      if (!any) return false;
    }
    return true;
  }

  root.A1Goethe_ = { has: has, forms: forms, groups: groups };
})(typeof window !== "undefined" ? window : this);
