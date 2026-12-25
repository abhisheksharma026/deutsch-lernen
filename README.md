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
data/catalog.js      levels and batch titles
data/pron.js         generated: IPA per word, from German Wiktionary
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

- Article technique: the Superhero Technique by [SmarterGerman](https://smartergerman.com/blog/german-articles/). The idea is theirs; every scene, sentence and story here is written for this repo.
- Word scope follows the CEFR levels, checked against the public Goethe-Institut word lists. Those lists are consulted, not reproduced.
- Pronunciation: IPA from [German Wiktionary](https://de.wiktionary.org), modified, under [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). `data/pron.js` carries that licence rather than the repo's MIT; see [NOTICE](NOTICE).

## License

[MIT](LICENSE)
