# Deutsch lernen

Core German vocabulary in small themed batches, level by level from A1 upward.

Every word comes with:

- a simple meaning
- a short real-life example sentence and its English translation
- for nouns, a weird little scene that makes der, die or das stick

Each batch ends with a short story that uses every word from that batch.

## Levels

| Level | Status |
|---|---|
| A1.1 | Complete, 10 batches |
| A1.2 | Complete, 10 batches |
| A2.1 | Complete, 10 batches |
| A2.2 | Complete, 10 batches |
| B1.1 | In progress, 5 of 10 batches |
| B1.2 | Planned |

## Run it

No build step. Open `index.html` in a browser.

## Project layout

```
index.html           page shell, loads the scripts below
assets/css/          styles
assets/js/app.js     index and batch views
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
