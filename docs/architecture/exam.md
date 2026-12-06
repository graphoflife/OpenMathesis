# `@openmathesis/exam` and the exam PDF

Exams and worksheets on paper (PLAN.md 10.2). Two parts: the composer (pure TypeScript, in
`packages/exam`) and the PDF writer (browser only, in `apps/app/src/exam`, its own lazy chunk).

## Composer (`packages/exam`)

- `composeExam(spec, catalog)`: the entries (a topic or a skill, difficulty, number of problems,
  points each) become numbered slots with skill, generator and level. A topic's skills are asked in
  turn from a shuffled start, so all of them come up; the generator is drawn among the skill's
  printable ones (`GeneratorDef.printable !== false`). Difficulty → level as for playlists
  (`levelFor`: easy the first level, medium the middle one, hard the last).
- Variants A, B, C share the slots (same generator and level per number) and differ in the numbers:
  the instance seed is `exam:<seed>:<variant>:<n>`; a problem that repeats inside one variant is
  drawn again (up to 8 tries).
- Everything follows from spec and seed, so the same seed and pack version reproduce the exam. The
  seed is printed as seven Crockford Base32 characters (`seedText`, e.g. `0PG-9ECG`; `parseSeedText`
  forgives case, dashes and O/I/L).
- `examDocument(exam, catalog, toolkit, { steps, worksheet })`: the exam in one language as plain
  JSON: per variant the problems (instruction, the calculation on its own line from `layoutPrompt`,
  scenes, the answer space from the input kind, rows of squared paper for the working) and the key
  (the answer in the locale's notation, and the explanation's steps if asked).
- `packCatalog(packs)` builds the catalog from content packs.

Tests: `packages/exam/src/exam.test.ts` (structure, variants, reproducibility, every skill of a topic,
seed text, documents in five languages, plain JSON).

## PDF writer (`apps/app/src/exam`)

- **Route.** jsPDF 4 + svg2pdf.js + MathJax 3 (`mathjax-full`), chosen over typst.ts, whose WASM
  compiler alone is 28 MB (decision log, phase 6). The chunk is about 2.5 MB (830 kB gzip), loaded on
  the first "PDF speichern" and precached for offline use.
- **Text** in Andika (SIL, OFL), a typeface made for children learning to read. `font.ts` unpacks the
  bundled WOFF 1.0 files into TrueType with `DecompressionStream` (jsPDF needs TTF).
- **Math** (`math.ts`): MathJax turns each formula into SVG paths (`fontCache: 'none'`), sized from
  the viewBox in em; svg2pdf draws them as vectors. `\Box` is mapped to `\square`. A unit test
  typesets every formula of the math pack (all topics, three difficulties, five languages).
- **Figures**: the app's own `SceneView`, rendered to static SVG inside an element with
  `data-print` (themes.css: the light scene colours whatever the theme), the CSS variables resolved
  to colours, at most 42 mm high.
- **Layout** (`pdf.ts`): A4, margins 18 mm. Rich text is laid out word by word with inline math
  boxes. Per variant a header (title, "Serie A", name, class, date, points with the total), then
  the problems: number, points, instruction, display math, figures, answer space (box with the
  labels of the screen, fraction boxes, lines for terms, options to tick, quotient and remainder;
  sort: the groups lettered A, B, C and a box per card for its letter; order: a box per card for its
  place; text: one writing line; tiles: the words printed above a writing line), picture scenes and option pictures are left out (labels only),
  5 mm squared paper. A problem is never split across pages. Then the key per variant. Footer: app,
  pack version, seed, "Seite n von m". Colours are the `--print-*` tokens.
- **Screen** (`teacher/ExamScreen.tsx`, `#/exam`, teachers only): exam or worksheet (no points),
  title, entries (the playlist form), points per entry, variants, the sheet's language (independent
  of the app's), steps in the key, the seed (shown, typed, or new numbers), a preview of variant A,
  "PDF speichern" through the file port.

Verified: Playwright `e2e/exam.spec.ts` reads the saved PDFs with poppler's `pdftotext` and `pdfinfo`:
an exam with fractions, a figure and a word problem in two variants (at least four pages, titles,
points, key, seed, under 15 s in CI; about 1 s on the dev machine), the same seed reproducing the
problems, a worksheet without points, and a sheet in each of the other four languages. Looked at as
images: layout, formulas, figures. Not verified: printing on a real printer, a teacher's review (G3).
