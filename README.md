# Deutsch lernen

Core German vocabulary in small themed batches, level by level from A1 upward.

Every word comes with:

- a simple meaning
- a short real-life example sentence and its English translation
- for nouns, a weird little scene that makes der, die or das stick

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
| B1.2 | In progress, 5 of 10 batches |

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
data/catalog.js      levels and batch titles
data/<batch>.js      words and story for one batch
```

## Add a batch

1. Create `data/<batch-id>.js` with its words, groups and story.
2. Add a `<script>` tag for it in `index.html`.
3. Run `node scripts/validate.js` and fix anything it reports.
4. Run `node scripts/stamp.js` to refresh the cache-busting stamps.

The index and the previous / next links pick it up automatically.
CI runs steps 3 and 4 in `--check` form, so a pull request fails if either
was skipped.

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

## License

[MIT](LICENSE)
