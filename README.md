# Deutsch lernen

Core German vocabulary in small themed batches, level by level from A1 upward.

Every word comes with:

- a simple meaning
- a short real-life example sentence and its English translation
- for nouns, a weird little scene that makes der, die or das stick
- a pronunciation, where a sourced one exists

Each batch ends with a short story that uses every word from that batch.

There is also a flashcard mode for revision, a grammar note on most example
sentences, and a printable sheet of the whole word list.

## Levels

| Level | Status |
|---|---|
| A1.1 | Complete, 10 batches |
| A1.2 | Complete, 10 batches |
| A2.1 | Complete, 10 batches |
| A2.2 | Complete, 10 batches |
| B1.1 | Complete, 10 batches |
| B1.2 | Complete, 10 batches |

## Pronunciation

Under each word is a respelling an English speaker can read straight off:
syllables joined by hyphens, the stressed one in capitals, `MÖR-fel-den`.

None of it is written by hand. `scripts/pron.js` fetches the IPA for every card
word from [German Wiktionary](https://de.wiktionary.org) and writes
`data/pron.js`; `assets/js/say.js` turns that IPA into the respelling with a
fixed symbol table and a syllable split. So every respelling can be checked
against the IPA it came from, and hovering a word shows that IPA.

Both halves fail closed. The fetch takes IPA only from the German section of a
page and takes nothing at all from a page whose sections it cannot read, so a
French or English homograph can never leak in. The respeller returns nothing
for a symbol its table does not know, and for a nasal vowel, because turning
one into vowel-plus-`ng` would add a consonant the source does not have.

So a word can end up with **no pronunciation at all**, and that is the intended
outcome rather than a guess: 1704 of the 1863 words have one. The sounds
English has no letter for keep their German letter, `ü` and `ö`, instead of a
false equivalent; `kh` is the ch of *Buch*, `ch` the ch of *ich*, `y` the ei of
*mein*, `zh` the s of *measure*, `u` the u of *put*. Length is not marked in the
respelling; the IPA behind it is.

Two words are hand-checked exceptions in `scripts/pron.js`, both about *which*
sourced transcription to take rather than what it should be: `Band`, where the
page carries both the ribbon and the musical group, and `Tag der Deutschen
Einheit`, whose phrase entry mis-transcribes *Einheit* and is therefore skipped.

To refresh it after adding a batch:

```
node scripts/pron.js
```

## The exam word list

The Goethe-Institut publishes the word list its B1 examination draws on.
`scripts/goethe.js` fetches it and writes `data/goethe.js`;
`assets/js/goethe.js` matches a card to it, allowing for the card being written
differently (`sich beschweren` against the list's `beschweren`).

A word on the list carries a small `B1 list` marker, each batch page can be
filtered down to those words, and review mode favours them.

Two things it does not claim. **It is membership, not level**: the list is
cumulative over A1 to B1 and does not say where a word enters, and the separate
A1 and A2 lists are laid out in a way this extraction could not read reliably,
so no level is shown. **It is not the same as examinable**: Goethe says plainly
that its examination texts also use words that are not on the list, and that
some derivable vocabulary is left off on purpose. A marker means the published
list holds that spelling, which is the best published signal there is.

The matcher errs towards saying no, because a marker claiming a word is on the
list when it is not is worse than a missing one. A card is matched on the whole
word it teaches, never on one token out of a phrase, so `er sei` is not the
list's `er`. Grammar pattern cards are never matched.

1281 of the site's 1863 words are on the list. The gap runs the other way too:
2132 of the list's 3440 entries are not taught here at all, concentrated in the
later levels.

The extraction has to be read sceptically, because the layout gives no single
signal for where one entry ends. Two entries can sit one line apart
(`der Arzt, ¨-e` above `die Ärztin, -nen`) exactly as closely as a wrapped one
(`atmen, atmet, atmete,` above `hat geatmet`), so a line joins the one above
only when that line visibly broke off -- on a comma, a hyphen, an open bracket,
an auxiliary, an arrow or a colon -- and an article plus a capitalised noun
always starts an entry of its own. A hyphen is not enough on its own either:
`Anruf-` above `beantworter` is one word split in two, while `irgend-` above
`irgendein` is a prefix entry followed by a headword, and what separates them is
that the second line repeats the prefix. A bracket ending in a hyphen is part of
the word rather than a note about it, so `(herunter-)laden` gives both
`herunterladen` and `laden`, and `(E-)Mail` gives `E-Mail` and `Mail` -- a
one-letter element keeps the hyphen, because that is how German writes it.
When a line does break inside a word the hyphen the break leaves behind has to
go, or `die Geschwindigkeits-` above `beschränkung` becomes the non-word
`Geschwindigkeits-beschränkung` and the real spelling is nowhere in the list.
What marks such a break is that the hyphen follows a letter and the next line
opens in lower case, a German compound being one capitalised word; the list's
plural notation (`der Zeitpunkt, -` above `e`) has a space before its hyphen,
and a genuinely hyphenated word breaking at its own hyphen is followed by a
capital, so neither loses it. Getting this wrong is silent: an earlier
version lost `Fahrrad`, `Obst`, `Schrank`, `Treppe`, `Urlaub`, `kaufen` and
`schlafen`, and every feminine form the list prints under its masculine pair.
The list also puts its frequent thematic groups -- the numerals, weekdays,
months, colours, countries, currencies and animals -- ahead of the alphabetical
part, laid out as labelled groups and `1 = eins` tables rather than columns.
Reading only the columns silently dropped every one of them, so those pages are
parsed by their own rules. A thematic entry runs to about three words, which is
how prose is kept out, but the measurement tables spell their readings out at
greater length -- `-1°C = ein Grad unter Null` -- so where a quantity stands on
the left the nouns on the right are taken from it, which is what the list is
publishing there. That is limited to rows whose left side is a quantity: in
`der ICE = der Inter City Express` the right side glosses an abbreviation
rather than publishing `Inter` and `Express` as words. The run fails unless all 87 alphabetical pages are
read, each gives at least 15 entries and each of its two columns at least five
headwords -- a pooled count hides one column going missing -- the group pages
give at least 300 words, and every canary comes out. Those column counts are
walked over the expected page range rather than over the pages that reported
one, because a page can be read and still yield nothing: fill a column with
`hat beschädigt` and every line is taken for a continuation and thrown away,
leaving no tally to inspect and a page that would otherwise pass unexamined.
`GOETHE_XML=<file>` reads an already converted copy of the PDF instead of
downloading it, which is how these checks are tested: the saved markup is
damaged on purpose -- a page removed, a column emptied or filled with
continuations, the coordinates shifted -- and the run has to fail. Fifteen such
cases are rejected; the extraction otherwise reproduces `data/goethe.js` byte
for byte.

Where an entry publishes two spellings of one word both are taken, whether it
writes them with a slash (`chic/schick`, `das Müesli/Müsli, -`) or a comma
(`drin, drinnen`, `der Friede, Frieden, -`). A verb's principal parts and the
plural are not spellings, so they are left out: a row that reaches an auxiliary
is principal parts, and for a noun the field after the headword is the plural
unless a third field follows, which is where the plural then sits. Without that
distinction the list gained `Bauten` from `der Bau, Bauten` and `soll` from
`sollen, soll, sollte, hat gesollt`. Each alternative is normalised on its own,
or `wieder/wieder-` yields the slash expression itself as a word. An article is
never plural notation, so where the second field writes a form out in full with
one -- `meist-, die meisten`, `das Datum, die Daten` -- that form is published
too, and the phrase as written is kept beside it, because the list does
sometimes hold the article as part of the word.

A headword can be more than one word -- `als ob`, `ein bisschen`,
`Bescheid sagen`, `wie viel(e)`, where a bracket marks an optional ending and
both forms are taken. Nothing on this list begins with an auxiliary, so a line
that does is the tail of a verb's principal parts, not an entry.

What this still gets wrong, in both directions. The instruction section prints
its headwords beside whole example sentences, and a few words of that prose come
through as though they were entries -- `passende` and `telefone` among them.
In the other direction, where the list abbreviates a compound alternative
(`die Zahncreme/-pasta`) the second form is dropped rather than guessed at,
because nothing in the text says where `Zahn` ends and `creme` begins, so
`Zahnpasta` is missing. Both are harmless here only because no card teaches
those forms, which is checked rather than assumed.

A card marks only when the list holds **every** word it teaches, so
`laut / zufolge` is not marked on the strength of `laut`: `zufolge` is not on
the list, and the marker sits on the whole card.

```
node scripts/goethe.js     # needs pdftohtml (brew install poppler)
```

## Review mode

`#review` builds a finite session out of the words you have already met. A word
comes back a different way each time you see it, so you are recalling rather
than recognising:

| Seen | Drill |
|---|---|
| never | the article, choosing between the Superhero, the Queen and the Big Fat Baby |
| once | the meaning, four options, with the example sentence for context |
| a few times | the example sentence with the word taken out, four options |
| often | writing the word from its meaning |

Every drill marks itself, so there is nothing to self-assess: right schedules
the card as Good, wrong as Again. Scheduling is SM-2 in `assets/js/srs.js`, and
the interval each grade will give is printed on the button before you press it.
Get the article wrong and the scene for that noun appears, which is the moment
it sticks.

Session state lives under its own `localStorage` key, so the per-batch ticks on
the batch pages are untouched.

## Grammar notes

`assets/js/grammar.js` works out why a given example sentence is built the way
it is, and the note appears behind the small (i) in the example block. Each
batch page lists the rules its own sentences use as a strip of chips at the
top; tapping one marks the sentences that use it. `#grammar` is the whole set,
24 rules, with examples drawn from the batches.

The notes are generated rather than written, so the engine is built to stay
quiet unless it is sure. It takes its finite verb forms from the conjugation
tables already on the cards and its infinitives from the verb cards, rather
than guessing word class from endings, and rules that cannot be decided
without parsing a sentence are left out entirely. About two thirds of
sentences get a note; a wrong note would be worse than none.

## Run it

No build step. Open `index.html` in a browser.

## Project layout

```
index.html           page shell, loads the scripts below
assets/css/          styles
assets/js/app.js     index, batch, print and grammar views
assets/js/review.js  the flashcard session
assets/js/srs.js     spaced repetition scheduling
assets/js/grammar.js grammar rules and the notes on each sentence
assets/js/say.js     IPA to an English-readable respelling
assets/js/goethe.js  matches a card to the Goethe exam word list
data/catalog.js      levels and batch titles
data/pron.js         generated: IPA per word, from German Wiktionary
data/goethe.js       generated: the Goethe B1 word list
data/<batch>.js      words and story for one batch
```

## Add a batch

1. Create `data/<batch-id>.js` with its words, groups and story.
2. Add a `<script>` tag for it in `index.html`.
3. Run `node scripts/validate.js` and fix anything it reports.
4. Run `node scripts/pron.js` to fetch the pronunciation of the new words.
5. Run `node scripts/stamp.js` to refresh the cache-busting stamps.

The index and the previous / next links pick it up automatically.
CI runs steps 3 and 5 in `--check` form, so a pull request fails if either
was skipped. Step 4 needs the network, so it is not run in CI.

## Print the whole word list

`#print` renders every word from every loaded batch as one long sheet, grouped
level > batch > group: the word with its article and plural, the meaning, and
the example sentence with its translation. Chips at the top turn article
scenes, verb forms, tips and example sentences on or off before you print, and
each batch starts on a fresh page.

It is built from the same data as the batch pages, so a new batch appears on it
as soon as its `<script>` tag is in `index.html`. Nothing to maintain.

## Cache busting

There is no build step, so every local asset in `index.html` carries
`?v=<hash of that file>`. `node scripts/stamp.js` recomputes those stamps;
`node scripts/stamp.js --check` fails if any is stale.

GitHub Pages revalidates `index.html` on each visit but lets assets sit in
the browser cache long after a deploy. The stamps are what make a change to
a stylesheet or a data file actually reach someone who already has the page
open: the URL changes with the file, so exactly that one file is refetched
and everything else stays cached. Run `stamp.js` after changing anything
under `assets/` or `data/`.

## Credits

- Article technique: the Superhero Technique by [SmarterGerman](https://smartergerman.com/blog/german-articles/). Every scene, sentence and story in this repo is original.
- Word scope follows the CEFR levels, checked against the public Goethe-Institut word lists.
- Pronunciation: IPA from [German Wiktionary](https://de.wiktionary.org), CC BY-SA 4.0.
- The B1 examination word list published by the [Goethe-Institut](https://www.goethe.de), used to mark which words the list holds.

## License

[MIT](LICENSE)
