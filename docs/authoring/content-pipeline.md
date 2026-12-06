# Content pipeline: a topic in four short runs

A standard process for building a topic's problems with AI agents (or by hand), set up after the
user's feedback of 2026-12-05 that one agent per topic took too long. The time went into three things:
reading far more of the repository than a topic needs, writing the boilerplate of six files by hand,
and running the full validator (all topics, 500 seeds, five languages) after every change. The
pipeline cuts all three.

## The four runs

| Run | Who | Writes | Reads only |
|---|---|---|---|
| A. Theory | one agent per topic | `theory.md` | [theory-template.md](theory-template.md), the curriculum entry, [curriculum-notes.md](../curriculum-notes.md) |
| B. Build | one agent per topic | generators, lessons, summary, uses, **de-CH and en** messages | [topic-content.md](topic-content.md), the topic's `theory.md`, one model folder |
| C. Translate | one agent for several topics | fr-CH, it-CH and rm messages | the de-CH and en messages, the language rules below |
| D. Read | the orchestrator | fixes | `omp sample` output |

The orchestrator (the main session) owns the shared files: `src/curriculum.ts`, `src/index.ts` and
`src/lib.ts`. Agents never edit them, so several agents can run in parallel, one per topic folder.

### Before run B

1. The topic and its skills are in `src/curriculum.ts`, and `theory.md` is written (run A).
2. `pnpm omp scaffold packs/math-ch <topic-id>` writes the six files as a skeleton that loads and
   validates: one generator per skill, messages in five languages, a lesson per skill, a summary and
   an empty uses list. Every placeholder text starts with "TODO"; `omp validate` reports each one as
   an error, so nothing unfinished can ship.
3. Register the topic in `src/index.ts` (the scaffold prints the two lines).

### The fast loop (runs B and C)

```bash
pnpm omp validate packs/math-ch --topic <topic-id> --seeds 50 --locale de-CH,en
pnpm omp sample packs/math-ch <generator> --level 0,2,4 --count 3
```

`--topic` checks only the topic's generators; 50 seeds are enough while writing. The full run
(`pnpm omp validate packs/math-ch`, 500 seeds, five languages) is the last step only.

## Model folders

Read one, not all:

| The topic is like | Model folder |
|---|---|
| years 1–2, scenes, counting | `num-add-sub-20` (and [young-learners.md](young-learners.md)) |
| number and fraction answers, bugs with exact rules | `frac-equivalent` |
| expressions and equations | `eq-linear` |
| several item families, choices | `num-multiples-divisors` |

## Brief for run B

Copy, fill in the angle brackets, send as the agent's prompt.

```text
Build the content of topic <topic-id> in packs/math-ch/topics/<folder>/ (OpenMathesis, a Swiss
learning app). The skeleton is there (omp scaffold); replace every TODO.

Read only: docs/authoring/topic-content.md, packs/math-ch/topics/<folder>/theory.md,
packs/math-ch/topics/<model folder>/ and, for years 1–2, docs/authoring/young-learners.md. Look up
an SDK type in packages/pack-sdk/src/types.ts when you need it; do not explore further.

Write de-CH and en messages only; leave the fr-CH, it-CH and rm entries as they are (run C fills them).
Do not edit files outside the folder. Start every shell command with
export PATH="$HOME/.local/share/node-24/bin:$PATH".

Loop: pnpm omp validate packs/math-ch --topic <topic-id> --seeds 50 --locale de-CH,en
Done when that shows no error or warning for the topic, pnpm typecheck and pnpm lint pass, and
pnpm exec prettier --write packs/math-ch/topics/<folder> has run. Do not commit.
Report: generators and levels, the mistakes covered, anything the theory note left open.
```

## Brief for run C

```text
Translate the de-CH messages of topics <topic-ids> (packs/math-ch/topics/<folder>/messages*.ts)
into fr-CH, it-CH and rm, replacing the TODO entries. Keep keys, placeholders ({name}, plurals,
selects) and .spoken keys. Same meaning, same shortness; for years 1–2 the young-learner limits hold in
every language (docs/authoring/young-learners.md). French: U+202F before ? ! ; and inside « »,
U+00A0 before :. Romansh is reviewed later by a native speaker (gate G4); keep it simple.
Address the student with tu / tu / ti.
Done when pnpm omp validate packs/math-ch --topic <id> --seeds 50 shows no error for each topic.
Do not edit anything but the messages files. Do not commit.
```

## Additions for the Gymnasium pack (`math-ch-sek2`)

Use `packs/math-ch-sek2` in every command and model folders from that pack (`fn-quadratic`,
`fn-exp-log`, `geo-trig-general`). Add to the run A brief what the app can check (the answer kinds
of [answers.md](../specs/answers.md); no set, interval, sketch or plot to read from) and ask for
section 6 mistakes with their exact wrong answers. Add to the run B brief:

- Expression answers may hold sin, cos, tan, ln, log, sqrt, |x|, π and e and are compared by value;
  `antiderivative: 'x'` accepts any antiderivative; `derivative` is exported from core.
- Number answers may carry a `tolerance` for calculator results; the keypad is widened to the answer
  by `inputFor`, so generators need not set it.
- Vectors and points in space: `compound` with `units: ['x', 'y', 'z']` and `layout: 'vector'`;
  given vectors as `\begin{pmatrix} … \end{pmatrix}`.
- Two solutions: one named solution or a choice of solution sets. Negative non-whole fractions:
  a decimal, a term or a choice, not fraction boxes. Use-card model variables: one lowercase letter.
- Run C: literal decimals with a comma in fr-CH and it-CH; Romansh "Schlia", "scursanir".

## Done for a topic

The checklist of [topic-content.md](topic-content.md#done-for-a-topic), then the orchestrator reads
the samples in all five languages, runs the full validator and `pnpm run ci`, and commits.
