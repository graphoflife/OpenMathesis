# `@openmathesis/pack-sdk`

The public contract for content packs: types, definition helpers, the scene catalog, messages, spoken
math, the locale toolkit and instance helpers. First-party packs use only this package and
`@openmathesis/core`, exactly as third-party packs will (PLAN.md principle "the app is an engine").

**Status:** phase 1. Verified by unit tests (`packages/pack-sdk/src/*.test.ts`). Romansh words in
`speech.ts` and `scenes/words/rm.ts` are unreviewed (gate G4).

Specs: [problem-contract.md](../specs/problem-contract.md), [answers.md](../specs/answers.md),
[scene-catalog.md](../authoring/scene-catalog.md).

## Rules

- Pure TypeScript like core: no DOM, no clock, no randomness except the injected `Rng`.
- No `Intl`: packs may run in a sandbox (QuickJS) without it, and Swiss school notation differs from
  `Intl` defaults. Plural rules and number formatting are implemented by hand.
- Everything that crosses the pack boundary is plain JSON.

## Modules

| Module | Exports | Notes |
|---|---|---|
| `types.ts` | `GeneratorDef`, `LevelDef`, `Prompt`, `InputSpec`, `Step`, `BugDef`, `Said`, `Rich`, `Instance`, `LessonDef`, `LessonCard`, `TopicDef`, `TOPIC_ICONS`, `TopicIcon`, `SkillDef`, `PackDef`, `Messages`, `AreaDef`, `PictureItem` | The contract. `TOPIC_ICONS` is the catalogue of topic pictograms a pack may name; the app maps each to an icon. `InputSpec` includes picture options (with `pictureOnly` to hide their labels) and the tap-only `sort` and `order` inputs, whose items are `PictureItem`s (label and picture name; [answers.md](../specs/answers.md) 1d–1f), and `text` and `tiles` with their `lang` (1g–1h). `LevelDef.needs`, `DeckDef.lang` (card names in a target language), `PackDef.locales` and `PackDef.language`. |
| `define.ts` | `defineGenerator`, `defineSkill`, `defineTopic`, `defineLesson`, `definePack`, `localized` | Identity functions for type inference: a generator's `Data` type is inferred from `generate` or `candidate`. A sampling generator (`candidate`, `check`, `fallback`, optional `attempts`) gets its `generate` here: the draw loop with `SAMPLE_ATTEMPTS`, the same for every generator. `localized(de, fr, it, en, rm)` writes a short text in the five locales (level and lesson names). |
| `scenes/` | `Scene` and the 27 scene types (`TwentyFrameScene` … `ChanceScene`, `TreeNode`, `FigureItem`, `PlaneLine`, `Tone`, `ChanceTone`), `SCENE_TYPES`, `ASKED`, `TRIANGLE_SIDES`, `MONEY_VALUES`, `fractionLabel`, `checkScene`, `describeScene` | `types.ts` has the data shapes and constants; `kinds/<type>.ts` holds what the catalog knows about one kind (`SceneKind`: `check`, `describe`, `concealed`), listed once in `kinds/index.ts`, from which `SCENE_TYPES` follows; `describe.ts` has the entry points `checkScene` and `describeScene` (conceal, typesetting and unknown types are decided there, once); `check.ts` the shared bounds; `words/<locale>.ts` (each implements `SceneWords` from `words/types.ts`, tone words once per locale), `words/text.ts` (`join`, `count`, …), `fraction-label.ts` (shared with the renderer). Descriptions in five languages; the French words set `typeset` (core `frenchTypography`), applied to the whole description. Money is described with core `unitSymbol('fr' | 'rp', locale)`. `picture` (NMG) shows pictures by name and takes its description from the generator's `label` ([pictures.md](pictures.md)). |
| `rich.ts` | `parseRich`, `escapeRich`, `mathRich`, `RichPart`, `layoutPrompt`, `inLanguage`, `spokenParts`, `foreignParts`, `LANG_OPEN`, `LANG_CLOSE` | Rich text = text with `$LaTeX$` and language marks `⟦nl-NL\|het huis⟧` (words in a target language: `RichPart` text parts carry `lang`; `spokenParts` splits spoken text for the voices, [app.md](app.md) "Read-aloud"). `layoutPrompt` splits a prompt into the short instruction and the calculation shown on its own line: the last calculation when it ends the prompt, or the only one when it ends a sentence or follows a finished one; otherwise the prompt stays whole. |
| `answer-text.ts` | `answerRich`, `valueRich` | An answer (the spec, or a bug's value) as rich text in a locale's notation: number with its decimals and unit, fraction (mixed if required), "B: option", sort groups "A (group): items", order "1. …". The exam's answer key, `omp review-sheets` and `omp sample` all use it. |
| `messages.ts` | `formatMessage`, `pluralCategory` (re-exported from core), `messageArguments`, `checkMessages`, `MessageFormatter` | ICU-lite: arguments, plural, select. One parser, two formatters (display and spoken). Parsed messages are cached. |
| `speech.ts` | `speakMath`, `speakNumber`, `speakFraction` | Words for operators, brackets and fractions per locale, and for the notation nodes of core (roots, logarithms to a base, f(x), degrees, integrals, limits, sets, relations, the answer box; [core.md](core.md)). |
| `toolkit.ts` | `createToolkit`, `Toolkit`, `MessageArg`, `MessageArgs`, `MoneyOptions` | The `t` that content receives. `t.say` formats a message twice: display text and spoken text. In fr-CH both (and `t.msg`) get core `frenchTypography` after formatting, so French messages may be written with plain spaces before ? ! : ; and inside « »; math and marked foreign words are left alone. `t.foreign(lang, text)` marks words of a target language in both. `t.money(rappen, { bare?, spokenFrancs? })` gives an amount from core ("Fr. 3.50", spoken "3 Franken 50"); `t.unit(unit, value?)` gives "2.5 kg", spoken "2.5 Kilogramm" (singular or plural by the value), or with no value the symbol, spoken as the plural name. Topics never write money or unit symbols in their own messages; a word unit that depends on the story ("Seiten", "Personen") stays a topic message. |
| `helpers.ts` | `mergeMessages`, `distinctBugs`, `numberValue`, `fractionValue`, `NBSP`, `NNBSP`, `moneyAnswer`, `moneyInput`, `unitInput`, `moneyArgs`, `TopicContent` | `moneyAnswer(rappen)` is a `number` answer in francs (two places unless whole); `moneyInput(t, keypad?)` is the franc box "Fr. □" ("CHF □" in English); `unitInput(t, unit, keypad?)` a number box with a core unit after it; `moneyArgs(t, [1735])` gives `{ fr1735: t.money(1735) }` for fixed amounts in lesson and use texts. |
| `recordings.ts`, `answer-words.ts` | `RecordingIndex`, `recordingLookup`, `phraseKey`, `phraseHalves`, `answerWords` | A pack's recorded phrases and how one is found ([dutch.md](dutch.md) 5); the right answer as marked words, gap filled. |
| `language.ts` | `packLocales`, `packLocale`, `untranslated`, `levelNeeds`, `needsMet`, `usableLevel`, `articleSaid`, `noteSaid`, `feedbackFor` | Packs written in fewer locales (`PackDef.locales`, fallback to the first) and language packs (`PackDef.language`, `LevelDef.needs.voice`): [pack-format.md](../specs/pack-format.md) "Pack locales and language". `articleSaid` and `noteSaid` are the built-in feedback for the article near miss and missing accents, in five languages. |
| `names.ts` | `PEOPLE`, `pickPeople`, `pickPerson`, `Person`, `Gender` | 36 first names, half female, half male, from all language regions and from families who came from elsewhere. |
| `choice.ts` | `asChoice`, `choiceSupported`, `CHOICE_OPTIONS` | Multiple choice as a second way to answer: a problem whose answer is a number or fraction gets four options (the generator's bug answers first, so a chosen mistake keeps its tag, then near misses: off by one, two, ten, a place; a fraction's neighbours and its inverse). Deterministic from the instance seed. |
| `instance.ts` | `generateInstance`, `drawData`, `HostedGenerator`, `problemOf`, `explainInstance`, `expandStep`, `checkProblem`, `packToolkit`, `generatorIndex`, `isPlainJson`, `Problem` | Used by the app, the validator and later the sandbox host, so a pack behaves the same everywhere. |
| `packfile.ts` | `PackFile`, `packFileOf`, `stableKey`, `guestDispatch`, `readGuestReply`, `PACK_FORMAT`, `PACK_LIMITS`, `OPTIONAL_METHODS` | The pack file format and the build step that writes it, and the guest side of the sandbox that the pack's script carries. Reading a file back (`packFromFile`), `pregenerate`, `pregenRuntime` and `checkPackFile` belong to the host: `@openmathesis/pack-host/file`. `HostedGenerator` (a generator whose data comes from where its code runs) replaces the `seeded` field authors used to see on `GeneratorDef`. |
| `theme-index.ts` | `@openmathesis/pack-sdk/theme`: `validateTheme`, `BASE_TOKENS`, `themeVars`, `sanitizeSvg`, … | Theme packs and the SVG sanitizer, as a subpath: the content-pack contract does not carry them. |
| `deck.ts` | `defineDeck`, `deckGenerator`, `deckGeneratorId`, `deckOutline`, `DeckOutline`, `DECK_LEVELS`, `DECK_MIN_CARDS`, `CardItemData`, `orList`, `orQuestion` | Decks of cards (Lernkarten, [decks.md](../specs/decks.md)): `CardDef` and `DeckDef` are in `types.ts` (`PackDef.decks`); `deckGenerator(deck)` is the deck skill's generator ("what is this?" with names, "which picture is …?" with `pictureOnly` picture options), each card a fact. The prompt texts are here in five languages. `orList` writes options as they are read aloud ("Kuh, Schaf oder Ziege"), `orQuestion` the same as the end of a question with the locale's question mark (French: U+202F before it). |

## Design decisions

- **One message, two outputs.** A prompt is written once per language. The toolkit renders arguments
  differently for display (`$\frac{3}{4}$`, `12’500`) and for speech ("3 Viertel", "12500"). A
  `<key>.spoken` message overrides the spoken form where the sentence itself should differ.
- **Speech keeps digits.** Every read-aloud voice reads digits in its own language, so only operators,
  brackets, decimal separators and fractions become words. Decimal digits are read one by one ("3
  Komma 4 5"), the way Swiss teachers read them.
- **ICU-lite instead of a library.** Full ICU MessageFormat needs `Intl`; the subset we need (plural
  with `one`/`other`, select) is 200 lines and works in any engine. Apostrophes are plain text, because
  French and Italian texts are full of them.
- **Instances go through JSON** in `generateInstance`, so the app behaves the same as with a sandboxed
  pack, where data must be serialized.
- **The seed** of an instance is `seedOf(generator id, level, seed)`: changing a level's parameters
  does not change the instances of other levels.
- **Topic area is an area id** of the pack (`numbers`, `shape`, `quantities` for mathematics), not a
  Lehrplan 21 code, because other subjects have other codes. `AreaDef` lives in core and is re-exported
  here.

## How to test

```bash
pnpm test --project pure
```
