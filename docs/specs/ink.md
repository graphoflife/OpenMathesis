# Handwriting: capture, recognition, confirmation

How OpenMathesis reads what a student writes with a pen, a finger or a mouse (PLAN.md section 9, phase
3). Code: [`packages/ink`](../architecture/ink.md) (pure TypeScript), the pen widgets in
[`packages/widgets`](../architecture/widgets.md#pen-phase-3), the training tools in `tools/ink`.

**Status:** phase 3, waiting at gate G2. Everything below works with a first model trained on synthetic
handwriting only. The targets of section 9 must be measured on real samples, collected with the screen of
section 9 of this spec.

## 1. Rules

These rules come from PLAN.md section 9 and are never relaxed:

- Recognition never decides whether an answer is right. The reading is shown while the student writes. Before a wrong
  answer is counted, the app asks whether it read correctly (section 7). A misread never counts as a
  mistake.
- The keys are always one tap away (the "Tasten / Stift" switch above every answer).
- The reader is constrained by the answer *type* (digits, a decimal, a signed number, a term), never by
  the expected value. Otherwise it would silently correct a wrong answer into the right one.
- Ink B (free-form terms) ships behind a setting ("Terme von Hand", off by default) until it meets its
  target on real samples (the fallback rule).
- Nothing written is stored, except samples the user collects on purpose (section 9) and the personal
  prototypes of section 8, which never leave the device.

## 2. Capture

`InkCanvas` (widgets) uses Pointer Events:

- A point is `[x, y, t, p]`: CSS pixels of the surface, milliseconds since the first point of the ink,
  pressure in [0, 1] (0.5 for fingers and mice).
- Coalesced events (`getCoalescedEvents`) give all points of a fast stroke; points closer than 0.75 px to
  the previous one are dropped.
- Pressure sets the line width of a pen (`3 · (0.55 + 0.9 p)` px); fingers and mice draw 3 px.
- Palm rejection: one pointer at a time; a touch wider or taller than 40 px is a palm; once a pen has
  been used, touches are ignored for 5 minutes (the hand rests on the screen while writing).
- The eraser end of a pen (button 5, or bit 32 of `buttons`) and the eraser tool remove every stroke
  within 10 px of the eraser's path.
- Guide lines like a school exercise book: a top line at 20 % and a baseline at 78 % of the surface
  height. Their positions are the reader's first reference (`guidesFor(height)`).
- The canvas lies out of the layout flow; its backing store follows its size and the device pixel ratio.

## 3. What the classifier sees

A symbol is one or more strokes. The classifier gets two things (`raster.ts`):

- A 28 × 28 grey image. The strokes are drawn with a fixed line radius of 1 pixel, centred, keeping the
  aspect ratio. The scale makes the larger of width, height and `0.4 · reference height` fill the inner
  20 × 20 box. A small mark stays small: a dot is a blob, a minus a thin bar, a 1 a tall line.
- Four numbers, each roughly in [−1, 1]: `log2(width / ref) / 3`, `log2(height / ref) / 3`,
  `(centre y − reference middle) / ref`, and the stroke count (at most 4) divided by 4.

The *reference* is the height and middle of a full-size symbol. `estimateReference` starts from the
guides and refines them with the strokes taller than 0.7 times the guide height (so not lowercase
letters): their median height and middle, clamped to 0.6–1.6 times the guide height and to half a guide
height around its middle.

## 4. Classifier

24 shapes (`SHAPES`): the digits 0–9, `+ - = :`, `dot`, `comma`, `( )`, `x y a b`, `%` and `root`.
The `-` shape is a minus or a fraction bar, and `dot` is a decimal point or a times dot; which one is decided by
position (section 6). The plan's list said "about 25 classes"; `·` and the fraction bar are positions of
`dot` and `-`.

The network is small, so it runs in plain TypeScript (`model.ts`), with no ONNX runtime:

```
image 1×28×28 → conv 3×3 (12) → ReLU → max-pool 2 → conv 3×3 (24) → ReLU → max-pool 2
             → flatten (24·7·7 = 1176) ⊕ 4 features → dense 64 → ReLU → dense 24 → softmax
```

About 80 000 weights. Weights are stored as int8 with one scale per output row (biases as float32),
base64 in JSON: `packages/ink/model/symbols.json`, about 110 KB (79 KB gzip). The input of the last dense layer (64 values) is the symbol's *embedding*, used
for personal adaptation.

The model file (`format: "openmathesis-ink-model"`, version 1) records its shapes, raster size, feature
count, layers, how it was trained (date, steps, synthetic examples, real sample files, seed) and the
accuracies measured on synthetic data. `loadModel` refuses a file whose shapes, raster or features do not
match the code.

## 5. Segmentation

`segment.ts` groups strokes into symbols together with the classifier and a grammar of what the answer
allows, so a doubtful grouping is decided by what reads best.

- Strokes are sorted by their left edge. Fraction bars and roots read first (Ink B) enter as fixed
  *atoms*.
- A *group* is a run of up to 4 neighbours in that order. Two strokes may join when their horizontal
  ranges overlap by at least 0.3 of the narrower one, with 0.1 reference heights of slack. Ranges
  narrower than 0.06 reference heights count as that wide (dots, a vertical 1). This allows a crossed 7,
  a plus, an equals sign, a colon and a percent sign.
- `searchLine` is a dynamic programme over (unit index, grammar state). A group's score is the log
  probability of a shape the grammar allows, plus:
  - a *split penalty* for starting a symbol at unit j: `log(1 − 0.9 · overlap share)` when it overlaps
    unit j − 1, `log(0.6 + 0.4 · gap / 0.12)` when the gap is below 0.12 reference heights;
  - a *symbol cost* of `log 0.75` for every symbol (of two readings that explain the strokes equally
    well, fewer symbols win; this keeps an x from becoming `)(`).
- The best path whose end state the grammar accepts wins. If no complete reading exists (an unfinished
  answer), the best path over any end state is shown.
- Each read symbol keeps its alternatives: the three most likely other shapes the grammar allows.

## 6. Ink A: numbers in boxes

`readNumber(ink, guides, type, classify, overrides)` reads one box. The types and their grammars:

| Type | Used for | Allowed |
|---|---|---|
| `digits` | whole numbers, denominators, quotient and remainder | digits |
| `decimal` | decimal numbers | digits, at most one `dot` or `comma` between digits |
| `signed` | integers that may be negative, numerators, whole parts | an optional leading `-`, then a decimal |

The text uses the locale's notation for display, and `numberText` maps `-` to `−` and the separators to
`.` or `,`; the answer parser of [answers.md](answers.md) reads it like typed text.

Structured answers are *templates* (`fieldsFor` in `PenAnswer`): a fraction has a numerator box over a
denominator box (and a whole-number box for mixed numbers), a division with remainder has two boxes.
Each box is read on its own.

A symbol with a probability below 0.6 is drawn with a dashed border ("unsure"). Tapping a symbol shows
its alternatives; choosing one *overrides* that group (keyed by its sorted stroke indices) with a bonus
of +4 to its log score, so the grouping follows the correction. Overrides are kept while their strokes
exist and dropped when the student erases.

## 7. The confirm step

In the practice screen (`ProblemView`):

1. The live reading under each box shows what the app read, symbol by symbol, while the student writes.
2. **Check** with a reading the answer checker finds wrong, the first time in this problem, shows:
   "Gelesen: 17. Hast du das so geschrieben?" with **Nein, falsch gelesen** and **Ja, stimmt**.
3. "Ja, stimmt" counts the answer as usual (a second chance, then the solution).
4. "Nein, falsch gelesen" counts nothing: "Danke! Schreib es nochmals oder tippe es ein." The
   student writes again or switches to the keys. The question is asked once per problem, so it cannot
   be used to guess.
5. A right answer is never questioned. "Unreadable" and form messages work as with the keys.

The keys keep what the pen read, so the student can edit it; switching to the pen starts with an empty
box.

## 8. Personal adaptation

When a student picks an alternative (section 6), the embedding of that group is stored as a *prototype*
of the shape they meant (`personal.ts`), L2-normalised:

- At most 12 prototypes per shape; a new one replaces the oldest.
- A prototype with cosine similarity `s ≥ 0.9` to a new symbol votes for its shape with weight
  `(s − 0.9) / 0.1`. The probabilities become `(1 − λ) · p + λ · votes / total` with
  `λ = min(0.7, 0.35 · total)`.
- Prototypes are stored per profile on the device (Dexie table `inkPersonal`), shown as a count in the
  settings with a "Vergessen" button, and never exported. In teacher mode they live in memory only.

## 9. Collecting samples

Settings → "Stift und Handschrift" → "Proben schreiben" opens `#/ink/samples`:

- Intro with what is stored (strokes and what was to be written, no name), the consent note for children,
  and two optional choices: age group (`1-2`, `3-4`, `5-6`, `7-9`, `10+` school years, `adult`) and the
  writing hand.
- A round is 36 prompts: the 24 symbols in random order, 8 numbers in random order (digits, decimals
  with the locale's separator, negative numbers; 1s and 7s three times as often, since US data
  under-represents the Swiss forms) and 4 terms. Each prompt has Again, Skip and Next; a round can be ended at any time.
- Samples stay in IndexedDB (`inkSamples`) until they are exported as one JSON file
  (`openmathesis-ink-samples-<date>.json`, via `FilePort`) or deleted. One file is one writer: export and
  delete before someone else writes.

File format (`checkSampleFile` validates it):

```json
{
  "format": "openmathesis-ink-samples",
  "version": 1,
  "created": "2026-12-04",
  "writer": { "years": "3-4", "hand": "left" },
  "device": { "pointer": "pen" },
  "samples": [
    {
      "prompt": { "kind": "number", "text": "17", "type": "digits" },
      "ink": [[[12.5, 30, 0, 0.5], [12.6, 31.2, 8, 0.5]]],
      "guides": { "top": 32, "baseline": 124.8 },
      "box": { "width": 384, "height": 160 }
    }
  ]
}
```

Prompts are `{ kind: "symbol", shape }`, `{ kind: "number", text, type }` or
`{ kind: "expression", latex, variables }`. Points are rounded to 0.1 px and whole milliseconds. The
writer object may only hold `years` and `hand`.

## 10. Training data

- **Synthetic** (`synth.ts`): every shape has hand-made templates (allographs), including the Swiss
  forms (a 1 with a long upstroke, a crossed 7, an open 4, a 9 with a straight tail). The synthesizer
  jitters the control points, slants (−0.12 to 0.35), rotates (±0.1 rad), stretches (0.75–1.25), smooths with Catmull–Rom curves that
  keep sharp corners, and samples points like a pen. Size and vertical position vary around the
  reference, including small and raised marks. `synthesizeLine` writes whole lines with exponents.
- **Collected**: symbol prompts give one labelled example each. Number prompts are cut into symbols by
  horizontal clusters and used only when the cluster count matches the digits asked for. Real examples
  are augmented with small slant, stretch, rotation and reference changes.
- **Not used:** MathWriting (non-commercial), CROHME (terms unclear), NIST SD19 and EMNIST (the terms of
  the derived EMNIST files are unclear; see the decision log). The first model is synthetic only.

## 11. Training and measuring

`pnpm ink train` ([architecture](../architecture/ink.md#training)): AdamW (weight decay 1e-4), learning
rate 0.003 with 100 warm-up steps and a cosine decay, label smoothing 0.05, batches drawn fresh every
step (half real when sample files are given, `--real-share`). Data-parallel on worker threads, about
1 100 examples per second on 8 threads.

`pnpm ink eval --samples a.json,b.json` measures the targets on held-out sample files and exits with 1
when one is missed:

| Target (PLAN.md 9) | Measured on |
|---|---|
| Ink A ≥ 97 % per symbol | symbol prompts, read with `estimateReference` |
| Ink A ≥ 92 % per answer | number prompts, read with `readNumber` |
| Ink B ≥ 85 % per expression | term prompts, LaTeX compared after normalising spaces and braces |

**First model** (2026-12-04, 3 000 steps of 256 synthetic examples, seed `ink-1`), on fresh synthetic
data: symbols 99.7 %, numbers 99.0 %, terms 96.3 %. These numbers only show that the pipeline works;
real handwriting will be worse. Expected weak spots: dot against comma, a two-arc x against `)(`.

## 12. Ink B: terms

`readExpression(ink, guides, classify, { variables, decimalComma, overrides })` returns LaTeX that goes
into the same checking path as the MathLive field. Used when the answer is an expression and the setting
"Terme von Hand" is on.

1. **Fractions.** A *flat* stroke (height below 0.25 of its width) at least 0.45 reference heights wide,
   with strokes above and below it inside its range, is a fraction bar; the widest goes first. Above is
   the numerator, below the denominator, each read recursively: `\frac{…}{…}`.
2. **Roots.** A stroke at least 0.5 reference heights wide that reads as `root` with p ≥ 0.4 (or was
   corrected to it) takes the strokes right of its hook and inside its box as the radicand: `\sqrt{…}`.
3. **The line.** The rest, with fractions and roots as atoms, is read by `searchLine` with a permissive
   grammar: no two operators in a row (a sign may follow the start, `=` or `(`), a decimal separator only
   after a term, no operator at the end. Tokens: digits and the answer's variables (terms), `+ -`
   (sign or operator), `:` and the times dot (operators), `=`, brackets, the separator.
4. **Exponents.** A symbol is raised when it is at most 0.8 times as tall as `max(base height,
   reference)`, its bottom is above 0.7 of the base's height from the top, and its middle is at least
   0.1 of the base's height above the base's middle. Lowercase letters count with a normal box of 0.65
   reference heights. Consecutive raised symbols form one exponent: `x^{2}`, `(a+b)^{3}`.
5. **Dots.** A `dot` whose middle is more than a quarter reference height below the reference middle is
   a decimal separator (`.`, or `{,}` in fr-CH and it-CH); higher up it is a times dot (`\cdot`). A
   `comma` is always a decimal comma (`{,}`).
6. Juxtaposition is implicit multiplication (`2x`), as in LaTeX.

## 13. Open

- Gate G2: real samples (children, with consent), measured on a held-out set; a real iPad (Apple
  Pencil) and an Android tablet with a pen. Then train with the samples and decide whether Ink B may
  leave its setting.
- Pressure and palm rejection are only tested with a mouse and in Chrome's emulation so far.
- Not yet read: mixed numbers in one free line, the `≤ ≥ <` signs, units after a number, letters other
  than x, y, a, b.
