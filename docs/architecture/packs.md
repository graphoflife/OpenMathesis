# Content packs in phase 0: `@openmathesis/subjects` and `@openmathesis/pack-math-ch`

The app is an engine; all content comes from packs (PLAN.md sections 7 and 13). Phase 0 has two
first-party packs that only carry metadata. The pack format, the pack SDK and loading at runtime arrive
in phases 1 and 8.

**Status:** phase 0. Verified by `packs/subjects/src/subjects.test.ts`.

## `@openmathesis/subjects` (`packs/subjects`)

The 18 subjects of Lehrplan 21 (and their equivalents in the French- and Italian-speaking cantons) shown
as tiles: `SUBJECTS: readonly SubjectDef[]` and `subjectById(id)`.

- Names in all five locales, Lehrplan 21 codes (D, F, I, R, E, MA, NMG, NT, RZG, WAH, ERG, BG, TTG, MU,
  BS, MI, L, BO), icon ids, groups (`language`, `mathematics`, `nature-society`, `arts`, `sport`,
  `media`, `career`) and the school years each subject is taught in.
- The full table of names and colors is in
  [curriculum-notes.md, section 4](../curriculum-notes.md#4-subjects-names-and-colors).
- Tests: unique ids and codes; every name present in every locale, no ß, typographic apostrophes; tile
  text contrast at least 4.5:1; year ranges inside 1–9; exactly one language subject per locale.

## `@openmathesis/pack-math-ch` (`packs/math-ch`)

`MATH_PACK` declares the subject (`math`) and the three Lehrplan 21 areas with codes, names in five
languages and icons:

| Area | Code | DE |
|---|---|---|
| `numbers` | MA.1 | Zahl und Variable |
| `shape` | MA.2 | Form und Raum |
| `quantities` | MA.3 | Grössen, Funktionen, Daten und Zufall |

`packs/math-ch/topics/<topic>/theory.md` holds the theory notes (PLAN.md 7.8); one example exists
(`frac-add-sub`, status draft).

**Deviation (logged in PLAN.md section 17):** the plan says packs use only the public pack SDK. The SDK
does not exist yet, so in phase 0 the math pack imports the `AreaDef` type from `@openmathesis/core`.
Phase 1 moves it to `@openmathesis/pack-sdk`.
