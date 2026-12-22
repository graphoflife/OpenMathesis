# Personal space (phase 7)

Themes, the avatar, surprise stickers on a board, reward moments and sound sets (PLAN.md 11). The
rules from PLAN.md 3.3 hold throughout: no countdown, no rank, no announced prize, nothing for a wrong
answer, and every reward can be turned to "calm" or "off".

## Where the code is

| Part | Code |
| --- | --- |
| Theme pack format, validator, SVG sanitizer, `themeVars` | `packages/pack-sdk/src/theme.ts`, `theme-check.ts`, `svg.ts` ([spec](../specs/theme-pack.md)) |
| Built-in themes, sticker set, sound sets, avatar parts | `packs/themes-default/src` |
| Surprise collectibles (pure) | `packages/engine/src/collect.ts` |
| `omp theme validate/build` | `packages/pack-cli/src/theme.ts` |
| Applying a theme (tokens, picture, shape, font) | `apps/app/src/appearance.ts` |
| Catalog: themes, stickers, sounds in effect | `apps/app/src/personal/catalog.ts` |
| Screens | `personal/ThemeScreen.tsx` (`#/themes`), `AvatarScreen.tsx` (`#/avatar`), `Board.tsx` (`#/board`) |
| Avatar drawing | `personal/AvatarFigure.tsx`, colours in `packages/ui/src/styles/avatar.css` |
| Reward burst and sounds | `personal/Reward.tsx`, `platform/sound.ts` |
| Corner shapes, rounded font, background picture layer | `packages/ui/src/styles/tokens.css`, `backgrounds.css` |

## Themes

- **Standard** is the app's own tokens (`packages/ui/src/styles/themes.css`). Its values are also in
  `BASE_TOKENS` of the pack SDK; a unit test keeps the two equal, and both pass `CONTRAST_PAIRS`.
- **Built-in themes** (Meer, Wald, Abendrot, Weltall, Hoher Kontrast) are theme packs in the public
  format, checked by the same validator in `packs/themes-default/src/themes.test.ts`. Weltall has only
  a dark mode, so it always shows dark.
- **Imported packs** live in IndexedDB (`themes`, database version 7), shared by all profiles of the
  device. Each profile chooses its theme (`settings.themePack`).
- **Applying:** `resolveAppearance` takes the pack; `applyAppearance` sets its tokens for the current
  mode as custom properties on `<html>`, `data-pack`, `data-shape`, `data-font`, and the picture
  variables. The content security policy (`style-src 'self'`) allows no style elements, so a theme is
  never CSS text. Removing a pack that is in use returns its profiles to Standard.
- **Shape by cycle:** without a pack the corners follow the student's cycle: round in years 1–2, soft
  in 3–6, crisp in 7–9 (PLAN.md 11: playful → clean).

## Avatar

A figure is ten small numbers (`AvatarSpec`): skin, hair style and colour, eyes, mouth, an extra
(glasses, cap, headband, flower, earrings, crown) and its colour, top and colour, background. Parts are
path data on a 100 × 100 grid naming a paint; `AvatarFigure` maps paints to `--avatar-*` tokens and
clips to a disc. Until a student builds one, the figure follows from the profile id
(`avatarFromSeed`), so everyone has a face from the start. The builder saves every tap.

## Surprise stickers

`collectAfterRound` (engine) adds a round's effort when the round ends: 1 per problem answered, 2 per
problem solved with persistence (second try, hint, worked solution), 5 per skill mastered, 4 for coming
back on a new day. When the sum passes a hidden threshold (drawn from 25–45), a sticker the student does
not have turns up; the first one comes after the first round of five or more problems. The threshold
is never shown, nothing counts down, and correct first tries earn no more than effortful ones. The pool
is the built-in set plus the stickers of every theme pack on the device. A teacher practising collects
nothing.

The round's summary shows the find ("Überraschung!") with a link to the board. On the board
(`#/board`) a tap on a found sticker puts it on; it can be dragged, moved with the arrow keys, made
bigger or smaller, turned and taken off. The home page shows the board beside the avatar. Data:
`profile.space` = the collect state plus the board (positions as fractions, scale, turn).

## Rewards and sounds

- A correct answer plays a short burst (stars, confetti, bubbles or hearts: `settings.rewardStyle`);
  a mastered skill and a found sticker play a bigger one. "Calm" shows only a soft glow; "off" nothing.
  Reduced motion removes the flying parts. The layer has no pointer events and never blocks.
- Sounds (off by default, PLAN.md 3.2) come from the chosen set (Glöckchen, Marimba, Blubbern, Retro)
  or the theme's own (`soundSet: "theme"`). They are synthesized notes, capped in loudness; there is no
  sound for a wrong answer.

## Tests

- Unit: `packages/pack-sdk/src/theme.test.ts` (sanitizer, validator, vars), `packs/themes-default`
  (built-in themes, stickers, sounds, avatar), `packages/engine/src/collect.test.ts`,
  `packages/pack-cli/src/theme.test.ts`, `apps/app/src/appearance.test.ts`, store (themes table).
- End to end: `apps/app/e2e/personal.spec.ts`: the example tennis theme built with `omp` imports and
  restyles the app (tokens on a practice button, picture, font) and can be removed; a theme with too
  little contrast and a script is refused with reasons; the avatar builder; a round brings a sticker
  that goes on the board and shows on the home page.
