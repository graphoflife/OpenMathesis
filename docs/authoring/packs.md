# Writing a content pack (start here)

This guide is for people and for AI agents. It takes you from an empty folder to a pack file that a
school loads into the app (Settings → Lernpakete → "Paket laden"). An agent works through the MCP
server (`omp-mcp`, [architecture/mcp.md](../architecture/mcp.md)); a person uses the `omp` command.
Both do the same steps with the same library.

A complete example made through the MCP tools alone:
[examples/pack-zeitspannen](../examples/pack-zeitspannen/) (time spans, years 3–4, extends the
mathematics pack).

## What a pack is

- A **curriculum**: areas (LP21 competence areas), topics (a chapter with an icon and school years) and
  skills (the units the learning engine schedules: a school year, a tier, a kind, prerequisites).
- For every topic: a **theory note** (written first), **generators** (one or more per skill), **messages**
  (the texts, in five languages), **lessons** (the "Wie geht das?" cards), a **summary** and optionally
  **"Wozu?" cards** (where the topic is used in life).
- Every skill you add shows up in the student's overview, the progress export and the teacher
  dashboard automatically, through its index. You write nothing for that.

A pack may **extend** the built-in mathematics pack (`math-ch`): its topics can sit in the math areas
(`numbers`, `shapes`, `quantities`, …) and its skills can have math skills as prerequisites. Read the
math skill graph first (MCP resource `omp://math/skills`) to pick prerequisites and to avoid
duplicating a topic that exists.

## Rules (the validator enforces most of them)

1. **Theory first.** Write `topics/<folder>/theory.md` in the fixed format of
   [theory-template.md](theory-template.md) before any code. Then build against it.
2. **Pure code.** Generators use only `@openmathesis/core` and `@openmathesis/pack-sdk`. No DOM, no
   network, no `Date`, no `Math.random`: the RNG is passed to `generate`. `render` and `explain` are
   pure functions of the instance and the locale. Everything crossing the boundary is plain JSON.
   In the app the code runs in a sandbox where `Math.random` and `Date` throw.
3. **Five languages.** Every text in de-CH, fr-CH, it-CH, en and rm. Swiss German: never "ß".
   French: a narrow no-break space before `? ! ;` and inside `« »`, a no-break space before `:`
   (the toolkit and `localized()` set them; `omp validate` reports a miss).
4. **Permissive licence** only (CC0-1.0, CC-BY-4.0, MIT, Apache-2.0, …). Everything you put in the pack
   must be yours to licence that way.
5. **No countdowns, ranks or penalties** in any text. Feedback names the mistake and the next step.
6. **Young learners** (years 1–2): short sentences, see [young-learners.md](young-learners.md).
7. **LP21.** Every topic carries its Lehrplan 21 codes (`lp21`), every area its code.

## Steps with the MCP server

| Step | Tool | Notes |
|---|---|---|
| 1 | `create_pack` | `dir`, `id`, `names` (five locales), `extends: "math-ch"` to build on mathematics, `license`, `author`. |
| 2 | `add_area` | Only if the topic fits no existing area. |
| 3 | `add_topic` | `id` like `zeit.spannen`, `area`, `icon` (see `omp://lists`), `years`, `lp21`, `names`. |
| 4 | `write_theory` | The theory note (rule 1). The server checks its headings. |
| 5 | `add_skill` | One per skill: `year` (e.g. 3.7 = late year 3), `tier`, `kind`, `prerequisites`. A prerequisite's year should not be later than the skill's. |
| 6 | `scaffold_topic` | Writes six files that load and validate, every placeholder starting with "TODO". |
| 7 | `write_generator`, `write_message`, `write_lesson`, `write_summary`, `write_use` | Replace the skeleton files. `read_file` shows the current state. |
| 8 | `validate_pack` | Repeat 7–8 until there are 0 errors. `seeds: 50` while writing, `sandbox: true` once at the end. |
| 9 | `sample_problems`, `render_preview` | Read what a student sees in each language and fix what reads badly. |
| 10 | `build_pack` | Writes `<id>-<version>.ompack`. `pregen` adds pre-generated instances. |

The MCP prompt `new-chapter` gives this sequence to an agent with the right resources to read:
`omp://docs/guide-packs` (this page), `omp://docs/theory-template`,
`omp://docs/spec-problem-contract`, `omp://examples/topic` (a complete math topic) and
`omp://math/skills`.

## Steps with the command line

```bash
pnpm omp init my-pack --id zeitspannen --name Zeitspannen --subject math --extends math-ch
# edit my-pack/src/pack.json: areas, topics, skills
# write my-pack/topics/<folder>/theory.md
pnpm omp scaffold my-pack zeit.spannen
# fill in every TODO in my-pack/topics/<folder>/*.ts
pnpm omp validate my-pack --third-party --seeds 50
pnpm omp sample my-pack zeit.spanne.basic --level 0,2 --locale all
pnpm omp validate my-pack --third-party --sandbox
pnpm omp pack build my-pack
pnpm omp pack check my-pack/zeitspannen-0.1.0.ompack
```

## The folder

```
my-pack/
  package.json          licence, author, openmathesis.requires
  src/pack.json         the curriculum (JSON; the MCP tools edit it)
  src/index.ts          the pack (written by init, do not edit)
  src/topics.ts         the topic folders (written by omp, do not edit)
  topics/<folder>/
    theory.md           first
    generators.ts       one generator per skill at least
    messages.ts         all texts, five locales
    lessons.ts          "Wie geht das?" cards per skill
    summary.ts          the topic summary
    uses.ts             "Wozu?" cards (may be empty)
    content.ts          ties the files together (written by scaffold)
```

How to write each file, with the patterns the mathematics pack uses (levels, bugs and feedback,
hints, steps, scenes, answers): [topic-content.md](topic-content.md) and
[problem-contract.md](../specs/problem-contract.md). Pictures: [scene-catalog.md](scene-catalog.md).
Answer kinds: [answers.md](../specs/answers.md).

## What `validate` checks

Every generator, every level, many seeds, five languages: the instance is plain JSON and
deterministic; the canonical answer is accepted; every typical mistake (bug) is rejected and gets its
own feedback; the steps end at the answer; numbers stay in the level's range; few duplicates; every
text and read-aloud text present; LaTeX parses; no "ß"; no "TODO". Plus the curriculum (references,
cycles, years) and the theory notes. Full list: [pack-cli.md](../architecture/pack-cli.md).

## Loading it in the app

Settings → Lernpakete → "Paket laden" → choose the `.ompack` file. The app checks the file
([pack-format.md](../specs/pack-format.md)), runs every generator in the sandbox on two seeds per level
in all five languages, shows author, licence, contents and whether it contains code, and installs it
on confirmation. The new topics appear in the subject overview; a pack can be removed again on the
same screen. Students' progress on removed skills stays in the database.

## Themes

Themes (colours, pictures, a style) are a separate kind of pack: [themes.md](themes.md), MCP tool
`create_theme`, prompt `new-theme`.
