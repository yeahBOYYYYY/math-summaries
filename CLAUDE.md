# math-summaries

Undergraduate math course summaries in a "line-by-line" (lbl) style: one definition or true fact per line,
with no proofs and no examples.

* `src/lbl/he/`: the **Hebrew originals**. Read-only. Never edit them. `src/lbl/en/`: the **English translations**, same filenames.
* `src/self-taught/`, `bagrut/`, `cheatsheet/`, `full-summaries/`, `not-used/`: additional material, only in Hebrew.
* `src/macros.lyx`: the only macros file. Every `.lyx` includes it by a **relative** path, never `E:/…`. English files
  need `\AtBeginDocument{\newfontfamily\hebrewfont{David CLM}}` in the preamble, since the macros file is a Hebrew document.
* `tools/`: scripts for working on the summaries. Directory names are lower-case-hyphenated.
* `docs/CONVENTIONS.md`: how the English summaries are written. Read it in full **before writing or reviewing any summary
  text** and follow it literally. It never mentions Hebrew or translation.
* `website/`: the multilingual site. `builder.js` generates a page for every file in `website/i18n/`. **No code may depend on a
  specific language**: adding one means only adding `website/i18n/<code>.json` and PDFs (see `website/i18n/README.md`).
  * `config.json`: the language the site is written in (English) and the one served at the root `/` (Hebrew). Others are at `/<code>/`.
  * Every visible string needs an entry in every other language's file, in the section it is used in (the same English text may
    differ between a button, a popup and a course name). The build warns about missing ones and shows the English.
  * A PDF URL has `{lang}`, or is an object of URLs by language. A PDF that doesn't exist in the language of the page is
    not displayed there, and neither are headings left empty.
  * After **every** change to the site run `tools/serve.sh`, which rebuilds it and restarts it on port 8000 for the author to test.
* Macros: use `\ch` for the characteristic, never `\char` (a TeX primitive that packages use). Image paths are relative too.
  Every `.lyx` file must export without errors (pdf4).

## Working rules

* Work in small batches (at most about 60 paragraphs), each saved to disk before the next one starts, with a progress file in
  `docs/notes/`. Delete it when the task is finished.
* At most 3 agents at the same time. Agents never spawn agents.
* Never change the real material: statements, formulas and attributions stay as written, even when they look wrong.
  Report suspected errors to the author.
* Names in the English material must be the correct, standard ones, even where the original uses another.
