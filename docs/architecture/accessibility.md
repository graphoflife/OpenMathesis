# Accessibility

What the app does for students with impairments, how it is checked, and what is still open.
Principles: PLAN.md section 12 ("Accessibility from the start").

## What is built

- Semantic HTML: one `h1` per screen, landmarks from `Page`, real buttons and links, `fieldset`/`legend`
  for choices. Every screen works with the keyboard; the world map also takes WASD and arrows, and its
  list view offers the same places without the map ([world.md](world.md)).
- Mathematics is rendered as MathML, so screen readers read it as math; every prompt has a spoken form
  and every figure an alt text ([../specs/problem-contract.md](../specs/problem-contract.md)).
- Feedback and status messages are live regions (`role="status"`).
- Colour is never the only signal: scene tones also differ by pattern, verdicts by icon and text.
- Settings: text size, a school font for early readers (Andika), a dark theme, reduced motion
  (the system setting is honoured by default), read-aloud with device voices
  ([app.md](app.md), "Appearance", "Read-aloud").
- Contrast: the text tokens reach WCAG AA on the page, every page tint and the surfaces
  (`packages/ui/src/themes.test.ts`); theme packs must meet the same pairs
  ([../specs/theme-pack.md](../specs/theme-pack.md)).

## Automated audit (phase 10)

`apps/app/e2e/a11y.spec.ts` runs axe-core (`@axe-core/playwright`, MPL-2.0, a dev tool only) with the
WCAG 2.0, 2.1 and 2.2 A and AA rules on: the onboarding, the student home, the subject page, a topic,
the skill map, "So lerne ich", the Rechenblatt, settings, privacy, themes, packs, export, "Wozu?", a
summary, the world, a theory card, a practice problem and its feedback, and the teacher's home, classes,
exams and playlists. It runs in light and dark on the three e2e viewports and fails on any violation.

The first run (2026-12-06) found four problems, all fixed:

| Finding | Fix |
|---|---|
| The profile chip on the home screen was named "Profil wechseln", without the visible name (2.5.3) | The visible name and year are the button's text; "Profil wechseln" is added as hidden text |
| `--color-text-subtle` (#6e7280) reached only 4.07–4.4:1 on the page tints (1.4.3) | #636774, at least 4.79:1 on every tint and surface; the theme validator now asks 4.5:1 for it |
| The area icon on the subject overview ("1+x") was 4.3:1 on its tinted square | The square is tinted 8 % instead of 14 % |
| In dark mode the print button of a summary had dark text on a dark button | Its test marker `data-print` also selected the print colour scope; renamed to `data-print-button` |

## Not yet checked

axe finds about a third of the problems a person would. Still to do, with real devices:

- A screen reader pass (VoiceOver on iPad, NVDA on Windows, TalkBack on Android): a practice
  session, a lesson, the Rechenblatt and the class QR flow. Needs the user's devices (TODO.md).
- The pen input has a keyboard alternative on every problem; the handwriting confirm step with a screen
  reader is untested.
- The world's map canvas is not readable by a screen reader; its list view is the accessible path.
- Zoom to 400 % and text size at its largest on a phone in landscape.
