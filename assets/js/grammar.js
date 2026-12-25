// Grammar notes for the example sentences.
//
// Precision first. A wrong note is worse than no note, so every rule here has to
// be sure before it says anything, and several things German does are simply not
// detectable without a parser, so they are not attempted.
//
// The lexicon is not guessed: the finite verb forms come from the conjugation
// tables already written on the cards, and the infinitives from the verb cards
// themselves. That is what keeps adjectives and nouns from being called verbs.
(function (root) {
  const strip = s => String(s).replace(/\*(.+?)\*/g, "$1");
  const WORD = /[A-Za-zÄÖÜäöüß][A-Za-zÄÖÜäöüß-]*/g;
  const low = w => String(w).toLowerCase();
  const b = w => `<b lang="de">${w}</b>`;
  const isUpper = w => /^[A-ZÄÖÜ]/.test(w);

  // The 24 rules this site uses. These statements are the thing worth remembering,
  // and they are deliberately hedged where German is hedged.
  const RULES = {
    sep: ["Separable verb", "When the verb is first or second in the clause the prefix breaks off and waits at the end: sieht ... aus."],
    modal: ["Modal verb", "The modal carries the ending; the other verb is a plain infinitive with no zu. In a main clause it closes the clause, in a subordinate one the modal follows it."],
    perfekt: ["Perfekt", "Present-tense haben or sein plus the participle. In a main clause the participle closes the clause; in a subordinate one the auxiliary comes after it. Most verbs take haben."],
    praet: ["Präteritum", "The simple past, and the past tense German writes in. Regular verbs add -te to the stem: er wohnte. Strong verbs change the vowel instead: er ging, er kam. A few mixed verbs do both: er brachte, er wusste. Speech mostly uses the Perfekt, but sein, haben and the modals stay in the Präteritum even when spoken."],
    passiv: ["Passive with werden", "werden plus the participle. The doer can be named with von, or left out, which is usually the point. sein plus a participle is a different construction, describing a state."],
    futur: ["Future with werden", "werden plus an infinitive. It can also be a guess about right now: Er wird zu Hause sein."],
    k2: ["Konjunktiv II", "würde, hätte, wäre, könnte: polite requests, wishes, and anything hypothetical or contrary to fact."],
    neben: ["Subordinate clause", "After weil, dass, obwohl, wenn and the rest, the finite verb goes to the end of its own clause."],
    rel: ["Relative clause", "The pronoun takes its gender and number from the noun it describes, and its case from its job in its own clause. The verb goes to the end."],
    wfrage: ["W-question", "The question phrase comes first, the finite verb straight after it."],
    jn: ["Verb-first question", "Without a question word the finite verb normally comes first, whether the answer is yes or no or a choice between two things. In speech a plain statement with a rising tone also asks."],
    v2: ["Verb second", "In an ordinary statement the finite verb is the second element, whatever you choose to put first."],
    rfx: ["Reflexive verb", "Some verbs always carry mich, dich, sich; with others the pronoun changes the meaning rather than being required."],
    "dat-v": ["Dative verb", "helfen, danken, gefallen, gehören: the person goes in the dative, with no preposition."],
    "zu-inf": ["zu plus infinitive", "zu sits in front of the infinitive, and inside a separable verb: aufzustehen."],
    contr: ["Merged preposition", "in + dem = im, zu + der = zur, an + das = ans."],
    "dat-p": ["Dative preposition", "aus, außer, bei, gegenüber, mit, nach, seit, von, zu take the dative."],
    "akk-p": ["Accusative preposition", "durch, für, gegen, ohne, um take the accusative. bis usually hands over to another preposition: bis zum Bahnhof."],
    wechsel: ["Two-way preposition", "an, auf, hinter, in, neben, über, unter, vor, zwischen take either case. About a place: accusative for wohin, dative for wo."],
    "gen-p": ["Genitive preposition", "wegen, während, trotz, statt take the genitive. The dative is common in speech and standard with a bare plural: wegen Geschäften."],
    poss: ["ein-word endings", "mein, dein, sein, ihr and kein all take the endings of ein, and the ending follows the noun in front of it."],
    adj: ["Adjective ending", "Most adjectives in front of a noun take an ending; a few such as rosa and lila never change. After der, die or das a declinable one takes -e or -en."],
    nmask: ["Weak noun", "A few masculine nouns add -n or -en in every case but the nominative singular."],
    nicht: ["nicht or kein", "kein is the usual way to negate an indefinite or article-less noun. nicht does everything else, and can contrast a whole phrase: nicht um Geld, nicht mein Auto."],
    "verb-prep": ["Fixed preposition", "Some verbs select a preposition, and the pair fixes the case: sich beschweren über plus accusative."]
  };
  const ORDER = ["sep", "modal", "perfekt", "praet", "passiv", "futur", "k2", "neben", "rel", "wfrage", "jn", "v2",
                 "verb-prep", "rfx", "dat-v", "zu-inf", "contr", "dat-p", "akk-p", "wechsel", "gen-p",
                 "poss", "adj", "nmask", "nicht"];

  // ---- lexicon, built once from the site's own content -----------------------
  let FIN = null, INF = null;
  const CORE_FIN = ("bin bist ist sind seid war warst waren wart habe hast hat haben habt hatte hatten " +
    "werde wirst wird werden werdet wurde wurden kann kannst können könnt muss musst müssen müsst will willst " +
    "wollen wollt soll sollst sollen sollt darf darfst dürfen dürft mag magst möchte möchtest möchten gibt " +
    "weiß weißt wisst gehe gehst geht komme kommst kommt").split(" ");
  function lexicon() {
    if (FIN) return;
    FIN = new Set(CORE_FIN); INF = new Set();
    const B = (root.A1 && root.A1.batches) || {};
    const isVerbCard = ty => /\bverbs?\b/i.test(ty) && !/adverb/i.test(ty) && !/pattern/i.test(ty);
    for (const k of Object.keys(B)) for (const x of B[k].words || []) {
      if (!isVerbCard(x.ty || "")) continue;        // f is not always a conjugation table
      for (const part of String(x.w).split(" / ")) INF.add(low(part.replace(/^sich\s+/, "").trim()));
      // The conjugation tables are authored and correct, but a separable verb bolds
      // the prefix too: "ich <b>ziehe</b> ... <b>um</b>". Only the first bold in each
      // comma-separated form is the finite verb; the rest is the prefix.
      for (const seg of String(x.f || "").split(",")) {
        const m = seg.match(/<b>([^<]+)<\/b>/);
        if (!m) continue;
        const t = low(m[1]).trim();
        if (/^[a-zäöüß]+$/.test(t)) FIN.add(t);
      }
    }
  }
  const isFin = w => (lexicon(), FIN.has(low(w)));
  const isInf = w => (lexicon(), INF.has(low(w)) || ["sein", "haben", "werden", "tun", "gehen", "machen", "lassen"].includes(low(w)));
  // A participle we are willing to name: ge-...-t/-en, or a -iert verb. Nothing else,
  // because ver-, be- and er- words are just as often adjectives.
  const isPart = w => /^ge[a-zäöüß-]+(t|en)$/.test(low(w)) || /^[a-zäöüß-]+iert$/.test(low(w));
  const SEIN_PART = ["gegangen", "gekommen", "gefahren", "geblieben", "gewesen", "geworden", "gestiegen",
    "gefallen", "gewachsen", "gelaufen", "geflogen", "gereist", "gestorben", "aufgewacht", "eingeschlafen",
    "aufgestanden", "angekommen", "eingezogen", "ausgezogen", "umgezogen", "passiert", "aufgewachsen"];

  // Strong and irregular Praeteritum forms. A closed, hand-checked list: these
  // cannot be derived, and guessing at a vowel change would invent verbs.
  // Genuinely mixed: the stem changes and the -te ending is still added.
  const MIXED = "brachte brachten dachte dachten wusste wussten kannte kannten nannte nannten".split(" ");
  // The modals form the Präteritum by dropping the umlaut and adding -te, which
  // is its own rule and not the mixed one: wollen and sollen keep their stem
  // untouched, so "the stem changes" would be wrong for them.
  const MODAL_PRAET = {
    konnte: "können", konnten: "können", konntest: "können", konntet: "können",
    musste: "müssen", mussten: "müssen", musstest: "müssen", musstet: "müssen",
    durfte: "dürfen", durften: "dürfen", durftest: "dürfen", durftet: "dürfen",
    mochte: "mögen", mochten: "mögen", mochtest: "mögen", mochtet: "mögen",
    wollte: "wollen", wollten: "wollen", wolltest: "wollen", wolltet: "wollen",
    sollte: "sollen", sollten: "sollen", solltest: "sollen", solltet: "sollen"
  };
  const UMLAUT = { "können": 1, "müssen": 1, "dürfen": 1 };
  const MODALS = {};
  for (const k in MODAL_PRAET) MODALS[MODAL_PRAET[k]] = 1;
  // sollte and wollte are also the Konjunktiv II -- "Warum sollte er lügen?" is
  // not a past tense -- and nothing in a single sentence tells the two apart, so
  // they get no tense note at all.
  const AMBIG = { sollte: 1, sollten: 1, solltest: 1, solltet: 1, wollte: 0 };
  const HATTE = { hatte: 1, hattest: 1, hatten: 1, hattet: 1 };
  const STRONG = {
    war: "sein", warst: "sein", waren: "sein", wart: "sein",
    hatte: "haben", hattest: "haben", hatten: "haben", hattet: "haben",
    wurde: "werden", wurdest: "werden", wurden: "werden", wurdet: "werden",
    konnte: "können", konnten: "können", konntest: "können", musste: "müssen", mussten: "müssen", musstest: "müssen",
    wollte: "wollen", wollten: "wollen", wolltest: "wollen", sollte: "sollen", sollten: "sollen", solltest: "sollen",
    durfte: "dürfen", durften: "dürfen", mochte: "mögen", mochten: "mögen",
    ging: "gehen", gingen: "gehen", kam: "kommen", kamen: "kommen",
    gab: "geben", gaben: "geben", nahm: "nehmen", nahmen: "nehmen",
    sah: "sehen", sahen: "sehen", fand: "finden", fanden: "finden",
    stand: "stehen", standen: "stehen", blieb: "bleiben", blieben: "bleiben",
    "hieß": "heißen", "hießen": "heißen", "ließ": "lassen", "ließen": "lassen",
    "saß": "sitzen", "saßen": "sitzen", lag: "liegen", lagen: "liegen",
    sprach: "sprechen", sprachen: "sprechen", schrieb: "schreiben", schrieben: "schreiben",
    fuhr: "fahren", fuhren: "fahren", trug: "tragen", trugen: "tragen",
    zog: "ziehen", zogen: "ziehen", flog: "fliegen", flogen: "fliegen",
    lief: "laufen", liefen: "laufen", rief: "rufen", riefen: "rufen",
    half: "helfen", halfen: "helfen", traf: "treffen", trafen: "treffen",
    trank: "trinken", tranken: "trinken", fiel: "fallen", fielen: "fallen",
    hielt: "halten", hielten: "halten", verlor: "verlieren", verloren: "verlieren",
    begann: "beginnen", begannen: "beginnen", gewann: "gewinnen", gewannen: "gewinnen",
    brachte: "bringen", brachten: "bringen", dachte: "denken", dachten: "denken",
    wusste: "wissen", wussten: "wissen", kannte: "kennen", kannten: "kennen",
    nannte: "nennen", nannten: "nennen", bekam: "bekommen", bekamen: "bekommen",
    erhielt: "erhalten", erschien: "erscheinen", entschied: "entscheiden",
    verschwand: "verschwinden", geschah: "geschehen", galt: "gelten", galten: "gelten"
  };
  // Verbs that select a preposition. Hand-checked pairs: the point of the rule is
  // that the pair is fixed, so a guessed pair would teach the wrong one.
  // [preposition, case, needs a reflexive pronoun]. Several of these verbs mean
  // something else without the pronoun: verlassen is to leave, sich verlassen auf
  // is to rely on. Verbs that take more than one preposition with different
  // meanings are left out rather than taught as if the pair were the only one.
  const VPREP = {
    warten: ["auf", "accusative", false], erinnern: ["an", "accusative", true],
    "gewöhnen": ["an", "accusative", true], glauben: ["an", "accusative", false],
    teilnehmen: ["an", "dative", false], "abhängen": ["von", "dative", false],
    "träumen": ["von", "dative", false], interessieren: ["für", "accusative", true],
    "kümmern": ["um", "accusative", true], bewerben: ["um", "accusative", true],
    "beschweren": ["über", "accusative", true], "ärgern": ["über", "accusative", true],
    verzichten: ["auf", "accusative", false], hoffen: ["auf", "accusative", false],
    verlassen: ["auf", "accusative", true], "beschäftigen": ["mit", "dative", true],
    aufhören: ["mit", "dative", false], warnen: ["vor", "dative", false],
    "fürchten": ["vor", "dative", true]
  };
  // Words that can stand between a determiner and the adjective.
  const PREFIX = ["ab", "an", "auf", "aus", "bei", "ein", "los", "mit", "nach", "vor", "zu",
    "zurück", "zusammen", "weiter", "weg", "her", "hin", "um", "über", "durch", "fest", "statt"];
  const FLAT = ["klasse", "super", "prima", "rosa", "lila", "spitze", "extra", "online", "live"];
  const GRAD = ["sehr", "ganz", "ziemlich", "besonders", "wirklich", "recht", "etwas", "ein", "viel",
    "zu", "so", "immer", "noch", "schon", "wieder", "nur", "auch", "echt", "total", "relativ", "eher"];

  const PRON = ["ich", "du", "er", "sie", "es", "wir", "ihr", "man"];
  const SUBJ_PRON = ["ich", "du", "er", "sie", "es", "wir", "man"];      // ihr is ambiguous with the possessive
  const DET = ["der", "die", "das", "den", "dem", "des", "ein", "eine", "einen", "einem", "einer", "eines",
    "meinem", "meiner", "meinen", "meine", "mein", "deinem", "deiner", "deinen", "deine", "dein",
    "seinem", "seiner", "seinen", "seine", "sein", "ihrem", "ihrer", "ihren", "ihre",
    "unserem", "unserer", "unseren", "unsere", "keinem", "keiner", "keinen", "keine", "kein",
    "diesem", "dieser", "diesen", "diese", "dieses", "allen", "alle", "jedem", "jeder", "jedes"];
  const MODAL = { kann: "können", kannst: "können", könnt: "können", können: "können", muss: "müssen", musst: "müssen", müsst: "müssen", müssen: "müssen", will: "wollen", willst: "wollen", wollt: "wollen", wollen: "wollen", soll: "sollen", sollst: "sollen", sollt: "sollen", sollen: "sollen", darf: "dürfen", darfst: "dürfen", dürft: "dürfen", dürfen: "dürfen", möchte: "möchten", möchtest: "möchten", möchten: "möchten", möchtet: "möchten" };
  const HABEN = ["habe", "hast", "hat", "haben", "habt"];
  const SEIN = ["bin", "bist", "ist", "sind", "seid"];
  const WERDEN = ["werde", "wirst", "wird", "werden", "werdet", "wurde", "wurden"];
  // Every person, not just the ones that happen to look distinctive. A gap here
  // is not merely a missing note: könntest ends in -test over a stem whose stem
  // plus -en is a verb the cards teach, so a missing entry let it be read as a
  // Präteritum and explained as "the stem plus -te", when the Präteritum of
  // können is konnte and könntest is the Konjunktiv II.
  const KONJ = {};
  "werden würde|haben hätte|sein wäre|können könnte|müssen müsste|dürfen dürfte|wissen wüsste"
    .split("|").forEach(function (pair) {
      const parts = pair.split(" "), inf = parts[0], st = parts[1];
      [st, st + "st", st.replace(/e$/, "en"), st.replace(/e$/, "et")].forEach(function (f) { KONJ[f] = inf; });
    });
  KONJ["wärst"] = "sein";   // sein also drops the -e: wärst beside wärest
  // only the conjunctions that cannot also be a preposition or an adverb
  const SUB = { weil: "because", dass: "that", obwohl: "although", damit: "so that", ob: "whether", bevor: "before", nachdem: "after", sobald: "as soon as", solange: "as long as", falls: "in case", wenn: "if, or whenever" };
  const WFRAGE = ["wie", "was", "wo", "wohin", "woher", "wann", "warum", "wieso", "weshalb", "wer", "wen", "wem", "wessen", "welche", "welcher", "welches", "welchen", "welchem", "wofür", "womit", "worauf", "worüber", "woran", "wovon"];
  const DAT_P = { aus: "out of, from", außer: "apart from", bei: "at, near", gegenüber: "opposite", mit: "with", nach: "after, to", seit: "since", von: "from, by", zu: "to" };
  const AKK_P = { durch: "through", für: "for", gegen: "against", ohne: "without", um: "around, at" };
  const WECHSEL = { an: "on, at", auf: "on", hinter: "behind", in: "in", neben: "next to", über: "over, about", unter: "under", vor: "in front of, before", zwischen: "between" };
  const GEN_P = { wegen: "because of", trotz: "despite", statt: "instead of", anstatt: "instead of", innerhalb: "within", außerhalb: "outside" };
  const CONTR = { im: ["in", "dem"], ins: ["in", "das"], am: ["an", "dem"], ans: ["an", "das"], zum: ["zu", "dem"], zur: ["zu", "der"], beim: ["bei", "dem"], vom: ["von", "dem"], aufs: ["auf", "das"], fürs: ["für", "das"] };
  // Left out on purpose: gehört is the participle of hören more often than a form
  // of gehören, and danke is usually just thank you.
  const DAT_V = { helfen: "helfen", hilft: "helfen", helfe: "helfen", hilfst: "helfen", danken: "danken", dankt: "danken", gefallen: "gefallen", gefällt: "gefallen", gehören: "gehören", gehörst: "gehören", gratulieren: "gratulieren", widersprechen: "widersprechen", zustimmen: "zustimmen" };
  const POSS = {
    e: "feminine or plural, nominative or accusative",
    en: "masculine accusative, or dative plural",
    em: "masculine or neuter, dative",
    er: "feminine dative or genitive, or genitive plural",
    es: "masculine or neuter, genitive",
    "": "no ending, so masculine or neuter nominative, or neuter accusative"
  };

  function notes(card) {
    const raw = String(card.de || "");
    if (!raw) return [];
    const text = strip(raw);
    const ws = text.match(WORD) || [];
    if (!ws.length) return [];
    const lw = ws.map(low);
    const ty = String(card.ty || "");
    const out = [];
    const add = (id, say) => { if (!out.some(n => n.id === id)) out.push({ id, label: RULES[id][0], say }); };

    // clauses, so that an auxiliary is never paired with a verb from a different one
    const clauses = text.split(/[,.;!?]/).map(c => (c.match(WORD) || [])).filter(c => c.length);
    const endsSentence = /[?]\s*$/.test(text.trim());
    const first = clauses[0] || ws;

    // --- the verb bracket, inside one clause ---------------------------------
    for (const c of clauses) {
      const cl = c.map(low), last = c[c.length - 1], l = low(last);
      const mi = cl.findIndex(w => MODAL[w]);
      if (mi >= 0 && c.length > 2 && isInf(last) && mi < c.length - 1) add("modal", `${b(c[mi])} carries the ending, ${b(last)} waits at the end as a plain infinitive.`);
      const wi = cl.findIndex(w => WERDEN.includes(w));
      const wPresent = wi >= 0 && ["werde", "wirst", "wird", "werden", "werdet"].includes(cl[wi]);
      const hi = cl.findIndex(w => HABEN.includes(w));
      const si = cl.findIndex(w => SEIN.includes(w));
      if (wi >= 0 && (isPart(last) || l === "worden")) {
        const part = l === "worden" ? c[c.length - 2] : last;
        const von = cl.includes("von") ? ` The doer is named here, after ${b("von")}.` : " No doer is named here.";
        if (part) add("passiv", `${b(c[wi])} + ${b(part)}.${von}`);
      } else if (wi >= 0 && wPresent && isInf(last) && wi < c.length - 1 && !isPart(last)) {
        add("futur", `${b(c[wi])} + ${b(last)} at the end.`);
      } else if (wi >= 0 && !wPresent && isInf(last)) {
        // wurde + a word that is both infinitive and participle: entlassen, bekommen
        add("passiv", `${b(c[wi])} + ${b(last)}. ${cl.includes("von") ? `The doer is named after ${b("von")}.` : "No doer is named here."}`);
      } else if (hi >= 0 && isPart(last)) {
        add("perfekt", `${b(c[hi])} + ${b(last)}, which closes the clause.`);
      } else if (si >= 0 && SEIN_PART.includes(l)) {
        add("perfekt", `${b(c[si])} + ${b(last)}. Many intransitive verbs of movement or change build the Perfekt with sein, as do sein and bleiben.`);
      }
      const ki = cl.findIndex(w => KONJ[w]);
      if (ki >= 0) add("k2", `${b(c[ki])}, from ${b(KONJ[cl[ki]])}: a polite form, or something that is not the case.`);
      if (cl.length > 2 && low(c[c.length - 2]) === "zu" && isInf(last)) add("zu-inf", `${b("zu " + last)} closes the clause.`);
    }

    // --- separable prefix ----------------------------------------------------
    let sepPrefix = null;
    if (/split|separable/i.test(ty)) {
      // A card can hold two verbs: "einsteigen / aussteigen".
      for (const head of String(card.w).split(" / ")) {
        const stem = low(head.replace(/^sich\s+/, "").trim());
        const pre = ["zurück", "zusammen", "herunter", "vorbei", "weiter", "zurecht", "entgegen", "hinaus", "hinein",
                     "voran", "fest", "statt", "teil", "durch", "nach", "aus", "auf", "ein", "mit", "vor", "ab",
                     "an", "bei", "her", "hin", "hoch", "los", "um", "weg", "weh", "zu"].find(x => stem.startsWith(x));
        if (!pre) continue;
        const at = lw.lastIndexOf(pre);
        const rest = stem.slice(pre.length);                       // "gehen" out of "ausgehen"
        // The verb counts as unsplit only if the whole thing is there in one word.
        const unsplit = lw.some(t => t === stem || t === "ge" + rest || t.endsWith(pre + rest) || t === pre + "ge" + rest);
        const clauseEnd = at >= 0 && clauses.some(c => low(c[c.length - 1]) === pre);
        if (at > 0 && clauseEnd && !unsplit) {
          sepPrefix = pre;
          add("sep", `${b(head.trim())} has split: ${b(pre)} is sitting at the end of the clause.`);
          break;
        }
      }
    }

    // --- question and statement shape ---------------------------------------
    if (endsSentence) {
      if (WFRAGE.includes(lw[0])) {
        const vi = ws.findIndex((w, i) => i > 0 && i < 4 && isFin(w));
        if (vi > 0) add("wfrage", `${b(ws[0])} opens the question and the finite verb ${b(ws[vi])} comes straight after the question phrase.`);
        else if (ws.length > 2) add("wfrage", `${b(ws[0])} opens the question, and the finite verb follows the question phrase.`);
      } else if (isFin(ws[0]) && ws.length > 1 && (PRON.includes(lw[1]) || DET.includes(lw[1]))) {
        add("jn", `No question word, so the finite verb ${b(ws[0])} comes first, ahead of ${b(ws[1])}.`);
      }
    } else if (SUBJ_PRON.includes(lw[0]) && ws.length > 2 && isFin(ws[1])) {
      add("v2", `${b(ws[1])} is the second element, straight after ${b(ws[0])}.`);
    }

    // --- subordinate and relative clauses ------------------------------------
    for (const [k, mean] of Object.entries(SUB)) {
      const at = lw.indexOf(k);
      if (at < 0) continue;
      const seg = clauses.find(c => low(c[0]) === k);
      if (!seg || seg.length < 3 || !isFin(seg[seg.length - 1])) continue;
      add("neben", `${b(k)} = ${mean}, and the finite verb ${b(seg[seg.length - 1])} drops to the end of its clause.`);
      break;
    }
    // den/dem/deren/dessen can only be relative here. der/die/das are also articles,
    // so they need the clause to be verb-final AND to not start a new subject.
    const relSeg = clauses.slice(1).find(c => {
      const h = low(c[0]);
      if (c.length < 3 || !isFin(c[c.length - 1])) return false;
      if (["den", "dem", "denen", "deren", "dessen"].includes(h)) return true;
      if (!["der", "die", "das"].includes(h)) return false;
      return !isUpper(c[1]) && !isFin(c[1]);        // ", die Jacke ist grau" and ", das ist schön" are main clauses
    });
    if (relSeg) add("rel", `${b(relSeg[0])} opens a relative clause and the verb ${b(relSeg[relSeg.length - 1])} goes to its end.`);

    // --- prepositions: a determiner must follow, in the same clause ----------
    // Which clause each token belongs to, so a determiner after a comma cannot
    // be read as the object of a preposition in the clause before it.
    const clauseOf = [];
    { let n = 0; clauses.forEach((c, ci) => c.forEach(() => clauseOf[n++] = ci)); }
    const QUANT = ["million", "millionen", "milliarde", "tausend", "hundert", "prozent"];
    for (let i = 0; i < ws.length; i++) {
      const w = lw[i], nx = lw[i + 1] || "";
      if (CONTR[w] && !/sten$/.test(nx)) add("contr", `${b(ws[i])} = ${b(CONTR[w][0])} + ${b(CONTR[w][1])}.`);
      if (!DET.includes(nx)) continue;
      if (clauseOf[i] !== clauseOf[i + 1]) continue;              // the determiner is in the next clause
      if (sepPrefix && w === sepPrefix) continue;                 // a separated particle, not a preposition
      if (QUANT.includes(low(ws[i + 2] || ""))) continue;         // ueber eine Million: a quantity, not a place
      if (DAT_P[w]) add("dat-p", `${b(w)} (${DAT_P[w]}) takes the dative, so ${b(ws[i + 1])}.`);
      else if (AKK_P[w]) add("akk-p", `${b(w)} (${AKK_P[w]}) takes the accusative, so ${b(ws[i + 1])}.`);
      else if (WECHSEL[w]) add("wechsel", `${b(w)} (${WECHSEL[w]}) takes either case. About a place: accusative for wohin, dative for wo.`);
      else if (GEN_P[w]) add("gen-p", `${b(w)} (${GEN_P[w]}) takes the genitive.`);
    }

    // --- endings and little words --------------------------------------------
    for (let i = 0; i < ws.length; i++) {
      const m = ws[i].match(/^(mein|dein|sein|unser|euer|kein|ihr)(e|en|em|er|es)?$/i);
      if (!m) continue;
      const stem = low(m[1]), end = low(m[2] || "");
      if (stem === "ihr" && !end) continue;                     // bare ihr is the pronoun just as often
      if (stem === "sein" && !end && !isUpper(ws[i + 1] || "")) continue;   // sein is also the verb
      if (!isUpper(ws[i + 1] || "")) continue;
      add("poss", `${b(ws[i])}: ${POSS[end]}. ${low(stem) === "kein" ? "kein" : "A possessive"} takes the same endings as ein, and the ending follows ${b(ws[i + 1])}.`);
      break;
    }
    // --- Praeteritum ---------------------------------------------------------
    // Two sources only. A strong form from the closed list above, or a regular
    // -te whose stem plus -en is an infinitive the verb cards already taught.
    // ich arbeite cannot slip through: arbei + en is not a verb.
    for (let i = 0; i < ws.length; i++) {
      const w = lw[i];
      if (isUpper(ws[i])) continue;                 // a capital here is a noun, or the start of the sentence
      let inf = STRONG[w] || null;
      if (!inf) {
        // Try the longest ending first, and both -en and -n, so that regnete finds
        // regnen and dauerte finds dauern rather than the non-words regneen/daueren.
        if (!KONJ[w] && !isFin(w) && !isUpper(ws[i + 1] || "")) {   // an adjective before a noun is not a verb
          for (const suf of ["eten", "test", "ete", "ten", "tet", "te"]) {
            if (!w.endsWith(suf) || w.length <= suf.length + 1) continue;
            const stem = w.slice(0, -suf.length);
            const cand = [stem + "en", stem + "n"].find(isInf);
            if (cand) { inf = cand; break; }
          }
        }
      }
      if (!inf) continue;
      // "Er teilte mit" is mitteilen, not teilen. The prefix is sitting at the end
      // of its own clause, so look there before naming the infinitive.
      if (sepPrefix && low(card.w) === sepPrefix + inf) inf = low(card.w);
      else {
        const cl = clauses.find(c => c.some(x => low(x) === w));
        const tail = cl && cl.length > 1 ? low(cl[cl.length - 1]) : "";
        if (tail && tail !== w && PREFIX.includes(tail)) {
          // "Die Spenden kamen zusammen" is zusammenkommen, not kommen. If the
          // compound is not one the cards teach, say nothing: naming the simple
          // verb would name the wrong one.
          if (!isInf(tail + inf)) { inf = null; break; }
          inf = tail + inf;
        }
      }
      if (!inf) break;
      if (AMBIG[w]) break;                  // sollte is as likely to be the Konjunktiv II
      // A modal has exactly six Präteritum stems, and they are the keys of
      // MODAL_PRAET. Any other form built on a modal is the Konjunktiv II --
      // könntest, müssten, dürfte -- so it gets no past-tense note, whatever
      // the -te ending suggests.
      if (MODALS[inf] && !MODAL_PRAET[w]) break;
      let note;
      if (MODAL_PRAET[w]) {
        // mögen is the one modal whose consonant changes as well: mochte, not mogte.
        note = inf === "mögen"
          ? `${b(ws[i])} is the Präteritum of ${b(inf)}: a modal, and the only one whose consonant changes too — mögen becomes mochte, not mogte. Modals stay in the Präteritum even in speech.`
          : UMLAUT[inf]
          ? `${b(ws[i])} is the Präteritum of ${b(inf)}: a modal, so it drops the umlaut and adds -te. Modals stay in the Präteritum even in speech.`
          : `${b(ws[i])} is the Präteritum of ${b(inf)}: a modal, so it simply adds -te to the stem. Modals stay in the Präteritum even in speech.`;
      } else if (HATTE[w]) {
        note = `${b(ws[i])} is the Präteritum of ${b(inf)}: irregular, and like sein and the modals it stays in the Präteritum even in speech.`;
      } else if (MIXED.includes(w)) {
        note = `${b(ws[i])} is the Präteritum of ${b(inf)}: a mixed verb, so the stem changes and it still takes -te.`;
      } else if (STRONG[w]) {
        note = `${b(ws[i])} is the Präteritum of ${b(inf)}: a strong verb, so the vowel changes rather than a -te being added. The person endings still follow, which is the -en on wir and sie.`;
      } else {
        // regnen gives regnete, not regnte: a stem ending in a consonant plus
        // -t, -d, -gn or -tm takes an -e before the ending.
        note = /ete(?:n|t|st)?$/.test(w)
          ? `${b(ws[i])} is the Präteritum of ${b(inf)}: the stem plus -ete. The extra e goes in because the stem ends in -t, -d or a consonant plus -n, where -te alone would be unsayable. This is the past tense German writes in; speech prefers the Perfekt.`
          : `${b(ws[i])} is the Präteritum of ${b(inf)}: the stem plus -te. This is the past tense German writes in; speech prefers the Perfekt.`;
      }
      add("praet", note);
      break;
    }

    // --- adjective endings ---------------------------------------------------
    // Only the frames where the ending is not ambiguous, and nothing is said about
    // the others. der/die/das plus an adjective in -e can only be a nominative
    // singular or a feminine or neuter accusative; everywhere else it would be -en.
    for (let i = 0; i < ws.length - 1; i++) {
      const det = lw[i];
      if (!["der", "die", "das", "ein", "eine", "kein", "keine", "mein", "meine", "dein", "deine", "sein", "seine", "ihre", "unsere"].includes(det)) continue;
      let j = i + 1;
      while (j < ws.length && GRAD.includes(lw[j])) j++;        // die sehr gute Idee
      const adj = ws[j], noun = ws[j + 1];
      if (!adj || !noun || !isUpper(noun) || isUpper(adj)) continue;
      const em = low(adj).match(/^[a-zäöüß]{3,}(e|er|es|en)$/);
      if (!em) continue;
      if (isFin(adj) || isInf(adj) || DET.includes(low(adj)) || PRON.includes(low(adj))) continue;
      if (DAT_P[low(adj)] || AKK_P[low(adj)] || WECHSEL[low(adj)] || GEN_P[low(adj)]) continue;
      // klasse, super, prima and the colours rosa and lila never take an ending, so
      // the letters at the end of them are not one.
      if (FLAT.includes(low(adj))) continue;
      const end = em[1];
      if (["der", "die", "das"].includes(det) && end === "e") {
        add("adj", `After ${b(det)} the adjective is ${b(adj)}. The ending -e marks a nominative singular, or a feminine or neuter accusative; in every other case after der, die or das it would be -en.`);
        break;
      }
      if (["ein", "kein", "mein", "dein", "sein"].includes(det) && (end === "er" || end === "es")) {
        add("adj", `${b(det)} carries no ending here, so the adjective shows the gender instead: ${b(adj)}, -er for masculine and -es for neuter.`);
        break;
      }
      if (["eine", "keine", "meine", "deine", "seine", "ihre", "unsere"].includes(det) && end === "e") {
        add("adj", `After ${b(det)} the adjective takes -e: ${b(adj)}. Feminine singular, nominative or accusative.`);
        break;
      }
    }

    // --- a verb and the preposition it selects -------------------------------
    // Only a real form of the verb counts. Matching on a truncated stem once read
    // the numeral acht as a form of achten.
    const DAT_ONLY = ["dem", "einem", "einer", "meinem", "meiner", "seinem", "seiner",
      "ihrem", "ihrer", "keinem", "keiner", "diesem", "dieser", "unserem", "unserer"];
    const AKK_ONLY = ["einen", "meinen", "deinen", "seinen", "ihren", "keinen", "diesen", "unseren"];
    const REFL = ["mich", "dich", "sich", "uns", "euch", "mir", "dir"];
    for (const [stem, [prep, cas, needsRefl]] of Object.entries(VPREP)) {
      const base = stem.replace(/e?n$/, "");
      const bare = base.replace(/^(ab|an|auf|aus|bei|ein|mit|vor|zu)/, "");
      const forms = [stem, base + "e", base + "st", base + "est", base + "t", base + "et",
                     base + "te", base + "ten", base + "tet",
                     "ge" + base + "t", base + "en", "ge" + bare + "t", bare + "t", bare + "e"];
      const at = lw.findIndex(x => forms.includes(x));
      if (at < 0) continue;
      // the preposition has to sit in the same clause as the verb, or it belongs
      // to another verb: "Ich denke, wir gehen an den See" is gehen an, not denken an
      const myClause = clauses.find(c => c.some(x => forms.includes(low(x))));
      const near = myClause ? myClause.map(low) : lw;
      if (needsRefl && !near.some(x => REFL.includes(x))) continue;
      const hit = prep.split(" or ").find(pp => near.includes(pp));
      if (!hit) continue;
      // A two-way preposition after the verb may just be a place: "warten auf dem
      // Bahnsteig" is not warten auf. If the determiner contradicts the case the
      // pair requires, this is not the pair, so say nothing.
      const pi = near.indexOf(hit), nx = near[pi + 1] || "";
      if (cas === "accusative" && DAT_ONLY.includes(nx)) continue;
      if (cas === "dative" && AKK_ONLY.includes(nx)) continue;
      add("verb-prep", `${b((needsRefl ? "sich " : "") + stem)} takes ${b(hit)} here, and the pair fixes the case: ${hit} plus the ${cas}.`);
      break;
    }

    if (lw.includes("nicht")) add("nicht", `${b("nicht")} negates a verb, a phrase or the whole statement. ${b("kein")} is the one for an indefinite or article-less noun: kein Geld.`);
    if (/reflexiv/i.test(ty)) {
      const want = { ich: "mich", du: "dich", wir: "uns", ihr: "euch" }[lw[0]] || "sich";
      const dative = { ich: "mir", du: "dir" }[lw[0]];
      const got = lw.includes(want) ? want : (dative && lw.includes(dative) ? dative : ["mich", "dich", "sich", "uns", "euch", "mir", "dir"].find(p => lw.includes(p)));
      if (got) add("rfx", `${b(card.w)} carries its pronoun: ${b(got)} here.`);
    }
    const dv = lw.findIndex(w => DAT_V[w]);
    if (dv >= 0) add("dat-v", `${b(DAT_V[lw[dv]])} puts the person in the dative: ${b("Ich helfe dir")}, not dich.`);
    if (/weak/i.test(ty) && lw.some(t => t === low(card.w) || t === low(card.w) + "n" || t === low(card.w) + "en")) {
      add("nmask", `${b(card.w)} adds -n or -en in every case but the nominative singular.`);
    }

    out.sort((a, c) => ORDER.indexOf(a.id) - ORDER.indexOf(c.id));
    return out.slice(0, 4);
  }

  root.Grammar = { notes, RULES, ORDER };
})(typeof window !== "undefined" ? window : globalThis);
