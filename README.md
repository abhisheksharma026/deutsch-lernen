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

None of it is written by hand. The IPA for every word is taken from
[German Wiktionary](https://de.wiktionary.org), and the respelling is derived
from that IPA with a fixed symbol table and a syllable split. So every
respelling can be checked against the IPA it came from, and hovering a word
shows that IPA.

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

Two words are hand-checked exceptions, both about *which* sourced transcription
to take rather than what it should be: `Band`, where the page carries both the
ribbon and the musical group, and `Tag der Deutschen Einheit`, whose phrase
entry mis-transcribes *Einheit* and is therefore skipped.

## Grammar notes

A note explains why a given example sentence is built the way it is, and
appears behind the small (i) in the example block. Each batch page lists the
rules its own sentences use as a strip of chips at the top; tapping one marks the sentences that use it. `#grammar` is the whole set,
24 rules, with examples drawn from the batches.

The notes are generated rather than written, so the engine is built to stay
quiet unless it is sure. It takes its finite verb forms from the conjugation
tables already on the cards and its infinitives from the verb cards, rather
than guessing word class from endings, and rules that cannot be decided
without parsing a sentence are left out entirely. About two thirds of
sentences get a note; a wrong note would be worse than none.

## Run it

No build step. Open `index.html` in a browser.

## Print the whole word list

`#print` renders every word from every loaded batch as one long sheet, grouped
level > batch > group: the word with its article and plural, the meaning, and
the example sentence with its translation. Chips at the top turn article
scenes, verb forms, tips and example sentences on or off before you print, and
each batch starts on a fresh page.

It is built from the same data as the batch pages, so a new batch appears on it
automatically.

## Credits

- Article technique: the Superhero Technique by [SmarterGerman](https://smartergerman.com/blog/german-articles/). The idea is theirs; every scene, sentence and story here is written for this repo.
- Word scope follows the CEFR levels, checked against the public Goethe-Institut word lists. Those lists are consulted, not reproduced.
- Pronunciation: IPA from [German Wiktionary](https://de.wiktionary.org), modified, under [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). `data/pron.js` carries that licence rather than the repo's MIT; see [NOTICE](NOTICE).

## License

[MIT](LICENSE)
