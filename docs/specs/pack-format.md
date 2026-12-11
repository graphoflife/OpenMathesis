# The pack file format (v1)

A content pack that the app can load at run time: one JSON document, file extension `.ompack`.
Built by `omp pack build` (`packages/pack-cli/src/build.ts`, with `packFileOf` from
`packages/pack-sdk/src/packfile.ts`), checked by `checkPackFile` and read by `packFromFile`
(`packages/pack-host/src/file.ts`). PLAN.md section 13; decisions in section 17.

Every plain-data field of `PackDef` goes into the file as it is and comes back as it is (`PackFile`
extends `PackDef` minus its functions); only generators, lessons, summaries and uses change shape. A
round-trip test (`pack-host/src/file.test.ts`) sets every optional field.

First-party packs (`packs/math-ch`) are not loaded from a file: the app imports them at build time.
A pack file is how every other pack reaches a device.

## Top level

| Field | Type | Notes |
|---|---|---|
| `format` | `"openmathesis-pack"` | Required, exact. |
| `formatVersion` | `1` | The version of this document. A reader refuses other values. |
| `engineApi` | `1` | The generator interface the code is written against (`ENGINE_API`). |
| `kind` | `"content"` | Theme packs have their own format ([theme-pack.md](theme-pack.md)). |
| `id` | string | `^[a-z][a-z0-9-]{1,39}$`. `math-ch` is reserved for the built-in pack. |
| `version` | `x.y.z` | Compared numerically (`compareVersions`). |
| `subject` | string | A subject id (`math`, …); the pack's areas are merged into that subject. |
| `names` | LocalizedText | At least one locale; all five recommended. |
| `locales` | Locale[]? | The app locales the pack is written in, the main one first (below). All five when absent. |
| `language` | `{lang, autoSpeak?}`? | For a language pack: the BCP 47 tag of the language it teaches (`nl-NL`), and whether new target-language words are spoken by themselves (below). |
| `license` | string | One of `PACK_LICENSES`: MIT, Apache-2.0, BSD-2-Clause, BSD-3-Clause, ISC, 0BSD, CC0-1.0, CC-BY-4.0, Unlicense. |
| `author` | string? | Shown on the import screen. |
| `description` | LocalizedText? | |
| `requires` | `{id, version}[]`? | Packs this one builds on (minimum version). Their areas may hold this pack's topics and their skills may be prerequisites. |
| `areas`, `topics`, `skills` | as in the pack SDK | `AreaDef`, `TopicDef`, `SkillDef` ([problem-contract.md](problem-contract.md)). |
| `generators` | `GeneratorMeta[]` | `{id, skill, levels, printable?, has}`: everything about a generator except its functions. `has` lists the optional functions it has: `bugs`, `hints`, `feedback`, `fact`, `check`. |
| `messages` | Messages | The pack's message catalogs by locale (ICU-lite). |
| `lessons` | `{id, skill, names, cards: Record<Locale, LessonCard[]>}[]` | Pre-rendered for every locale (a pack with `locales`: the missing ones in its first locale). |
| `summaries` | `{topic, blocks: Record<Locale, SummaryBlock[]>}[]` | Pre-rendered like lessons. |
| `uses` | `{id, topic, years, perspective, field, cards: Record<Locale, UseCard>}[]` | "Wozu?" cards, pre-rendered. A slider line's `unit` is a core unit id (`fr`, `m2`), formatted by the app; a sign outside the unit table is plain text in `suffix`. Files written before this carry the unit as text, which the app shows as it is. |
| `decks` | `DeckDef[]`? | Decks of cards as they are (plain data, [decks.md](decks.md)); their generators are in `generators` and `code`. The reader checks topic, skill and that every card has every locale. |
| `theory` | `Record<folder, markdown>`? | The theory notes (PLAN.md 7.8). A warning if missing. |
| `code` | string? | The generators as one script for the sandbox (below). |
| `pregen` | `Record<generatorId, PregenTable>`? | Pre-generated instances (below). |

Everything is plain JSON (no `undefined`, no functions, finite numbers). Lessons, summaries and "Wozu?"
cards are data once rendered, so they are stored rendered; only generators need code.

## Pack locales and language

A pack is written in all five app locales unless it declares `locales` (`PackDef.locales`, also in
the outline and the pack file). A course for adults, such as Dutch for German speakers
([dutch.md](../architecture/dutch.md)), may be written in German only: `locales: ['de-CH']`.

- **Fallback** (`packLocale(pack, locale)`, pack-sdk `language.ts`): the app's locale if the pack has
  it, else the pack's first locale. The toolkit of a generator, lesson, summary or card is created in
  that locale, so a French-speaking student sees the German pack in German; the app's own buttons stay
  in French. The app passes the pack's locale as the read-aloud language.
- **Names** of the pack, areas, topics, skills, levels and cards may hold only the declared locales;
  `untranslated(text)` repeats one text under every key where the types want a LocalizedText.
  Messages: `{ ...NO_MESSAGES, 'de-CH': {…} }`.
- **Validator**: checks names, messages, prompts and cards in the declared locales only; `locales` must
  be distinct app locales; `--locale` options outside them are ignored.
- **Language** (`language: { lang: 'nl-NL', autoSpeak: true }`): the target language. Words in it are
  marked in the pack's rich and spoken text (`t.foreign(lang, text)`, `⟦nl-NL|het huis⟧`) so the
  device's voice for that language reads them ([app.md](../architecture/app.md), "Read-aloud").
  `autoSpeak` speaks target-language words the student has not heard in this session once, when a
  problem appears and when the answer is shown. A level that cannot work without the voice (listening
  items) declares `needs: { voice: 'nl-NL' }`; without that voice the app picks another level or
  generator of the skill (`usableLevel`), and Settings tells the student which voice to install.

## Limits

| What | Limit |
|---|---|
| The whole file, as text | 12 MB |
| `code` | 4 MB |
| Skills, generators | 2000 each |
| Levels per generator | 1–6 |

## The code

`code` is an IIFE without imports (bundled by rolldown, minified). Running it sets `globalThis.__omp`
to a function from a JSON request string to a JSON reply string, made by the SDK's `guestDispatch`:

```ts
// request
{ generator: string, method: 'generate' | 'answer' | 'render' | 'explain' | 'bugs' | 'hints'
  | 'feedback' | 'fact' | 'check', level?: number, seed?: string, data?: unknown,
  locale?: Locale, arg?: unknown }
// reply
{ ok: unknown } | { error: string }
```

`generate` takes `level` and `seed` and returns the instance data (the seeded RNG lives inside the
guest, so the same seed gives the same instance as in-process). The other methods take `data` (the
instance) and, where they render text, `locale`; `feedback` takes the bug tag as `arg`.

The host (`@openmathesis/pack-host`, QuickJS compiled to WASM) runs the script with:

- no `fetch`, `require`, timers, DOM or file access: only the ECMAScript built-ins;
- `Math.random` and `Date` replaced by functions that throw (the prelude), so generators stay pure;
- a memory limit (64 MB), a stack limit (512 KB), and a time limit per call (500 ms; 5 s to load),
  enforced by QuickJS's interrupt handler with an injected clock.

Results are cached by `stableKey` of the request, so rendering the same instance twice costs nothing.

The message catalogs are in the file once, as `messages`, not in the script: `omp pack build` replaces
every module of the pack's own folder named `messages.ts` or `messages-<part>.ts` by one whose exports
are empty catalogs (such a module may only use `export const` and `export function`, and nothing but
other messages modules and `content.ts` may import from it). Before the first request in a locale, the
host (`new PackSandbox(module, code, now, limits, file.messages)`) puts that locale's catalog into the
sandbox as `globalThis.__ompMessages[locale]`; `guestDispatch` builds its toolkit from it. For the math
pack this keeps the script at about 1.9 MB instead of 5.7 MB.

## Pre-generated instances

For devices that may not run downloaded code (a future iOS store build, PLAN.md section 13),
`omp pack build --pregen N` stores N instances per level of every generator, with every function's
result in every locale:

```ts
PregenTable = { instances: unknown[][] /* per level */, views: Record<stableKey(instance), PregenView> }
PregenView = { answer, bugs?, fact?, render: {locale: …}, explain: {locale: …},
               hints?: {locale: …}, feedback?: {tag: {locale: …}} }
```

`pregenRuntime` serves these: `generate(level, seed)` picks an instance by a hash of the seed. With
`--no-code` the file has no script at all; then every generator needs instances for every level.

## What the reader checks (`checkPackFile`)

Errors refuse the file; warnings are shown.

- Format, format version, engine API, size, plain JSON, kind, id, version, subject, licence, names.
- The lists exist; `code` within its limit; generators have code or pre-generated instances.
- `requires`: every required pack is installed in at least the required version.
- References: topic → area (this pack or a required one), skill → topic, prerequisites (this pack or a
  required one), generator → skill, lesson → skill; skill ids not taken by another installed pack.
- Lessons, summaries and "Wozu?" cards present in all five locales.
- Warnings: a locale without messages, no theory notes.

Behaviour is checked by running the generators: `omp validate` (by the author, with `--sandbox` under
the device's conditions) and the app's trial run on import (every generator, every level, two seeds,
every locale: generate, render, explain).

## Outline

`PackOutline` (`@openmathesis/pack-sdk`, `outline.ts`) is what the engine and the overview pages need
without running a generator: id, version, subject, names, areas, topics, skills, and per generator its
skill, its levels (`b`, `extended`, and the facts in the order new ones come, `facts`, when the
generator has `factOrder`), its input kind (read from one sample), the number of choices,
whether it names facts and its tight sets (`sets`, from `factSet`), per deck its topic, skill and card ids (`decks`), and the skills that have a
lesson (`lessons`; the engine shows the lesson before the skill's first item). `outlineOf(pack)`
computes it; `omp outline <pack>` (`pnpm outline`) writes the generator, deck and lesson parts as a TypeScript
module, so a built-in pack can offer a cheap `./outline` entry. The app
starts from outlines and loads the full packs lazily ([../architecture/app.md](../architecture/app.md),
"Content loading"). The outline is not part of the pack file: an imported pack's outline is computed
when it starts.

## Changing the format

`formatVersion` increases when a reader of the old version would misread a new file. Adding an
optional field does not change it. `engineApi` increases when the generator interface changes in a
way old code cannot follow.
