# Adding a language

1. Copy `he.json` to `<code>.json` (a language code such as `fr`, or `pt-BR`) and translate the values. The keys stay in English.
   * `language`: `name` as shown in the language switch, `dir` (`ltr` or `rtl`) and `locale` (for example `fr_FR`).
   * `formats` (optional): `year_semester`, `field`, `list_separator` and `sentence`. The defaults are in `builder.js`.
   * `overrides` (optional): translations of one specific course, by its name in `pdf_data.json`.
2. Put the PDFs in `src/lbl/<code>/`, with the same filenames. For the other PDFs add `"<code>": "path"` to their `URL` in
   `pdf_data.json`. A summary without a PDF in the language isn't displayed.
3. Run `tools/serve.sh`. It reports every missing translation and shows the English text in its place.

The page, the language switch, the direction and the search engine links are created automatically.
