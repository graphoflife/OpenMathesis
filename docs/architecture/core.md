# `@openmathesis/core`

Pure TypeScript shared by every other package: languages, localized text, colors and contrast, the
subject model and school-year labels. Later phases add the seeded RNG, rationals, the expression AST and
answer checking here (PLAN.md section 6).

**Status:** phase 0. Verified by unit tests (`packages/core/src/*.test.ts`); no known gaps.

## Rules

- No DOM, no React, no `Date.now()`, `new Date()` or `Math.random()`. ESLint enforces this for every
  file under `packages/core`, `packages/engine`, `packages/pack-sdk` and `packs/` (see
  [tooling.md](tooling.md)). The TypeScript config `tsconfig.pure.json` has no DOM library, so DOM
  types do not even compile.
- Everything exported is plain data or a pure function.

## Public API

| Module | Exports | Notes |
|---|---|---|
| `locale.ts` | `LOCALES`, `Locale`, `DEFAULT_LOCALE`, `LOCALE_INFO`, `isLocale`, `negotiateLocale` | Five locales: `de-CH`, `fr-CH`, `it-CH`, `en`, `rm`. `rm` is marked beta. `negotiateLocale` maps a browser language list by primary subtag (`fr-FR` → `fr-CH`, `gsw` → `de-CH`) and falls back to `de-CH`. |
| `text.ts` | `LocalizedText`, `localize`, `checkLocalizedText` | `LocalizedText` is a record with every locale. `checkLocalizedText` reports empty values and the letter ß in `de-CH` (Swiss spelling). |
| `color.ts` | `parseHex`, `relativeLuminance`, `contrastRatio`, `textColorOn`, `ON_COLOR_LIGHT`, `ON_COLOR_DARK` | WCAG 2 formulas. `textColorOn(bg)` returns white if it reaches 4.5:1 on `bg`, otherwise the dark text color. Used by subject tiles and tested for every subject. |
| `subject.ts` | `SubjectDef`, `AreaDef`, `SubjectGroup`, `SchoolYear`, `FIRST_SCHOOL_YEAR`, `LAST_SCHOOL_YEAR`, `subjectsForStudent` | A subject has an id, a Lehrplan 21 code, names, a color, an icon, a group and the school years it is taught in. Language subjects also carry `languageOf` and `foreignFromYear`. |
| `school-year.ts` | `schoolYearLabel`, `cycleOf` | Labels follow each region's habit: "3. Klasse", "5H" (HarmoS, year + 2), "3ª elementare" / "1ª media", "Year 3", "3. classa". `cycleOf` gives Lehrplan 21 cycle 1 (years 1–2), 2 (3–6) or 3 (7–9). |

## Design decisions

- **Subject order on the home screen.** `subjectsForStudent(subjects, locale, year)` puts the school
  language of the locale first, then mathematics, then the rest in data order. Subjects outside the
  student's school years are hidden, and foreign languages appear from `foreignFromYear` (year 3 for
  the second national language and English in most cantons; the exact year varies by canton and is a
  simplification). Without a school year (the teacher view) every subject is shown.
- **Year labels by locale, not by canton.** The app does not ask for the canton. French uses HarmoS
  numbering, Italian the Ticino split into elementare and media. A canton setting can come later if
  teachers ask for it.
- **Contrast is data-checked.** Colors are configuration, so the rule "text on a tile is readable" is a
  test on the data instead of a review step.

## How to test

```bash
pnpm test --project pure
```
