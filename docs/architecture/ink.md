# `packages/ink` and `tools/ink`

Handwriting for answers (PLAN.md section 9). The design and every constant are in
[specs/ink.md](../specs/ink.md); this page says where things are and how to work with them.

**Status:** phase 3, waiting at gate G2. The model in the repository was trained on synthetic
handwriting only.

## `@openmathesis/ink` (pure)

Pure TypeScript like `core` and `engine`: no DOM, no React, no clock or `Math.random()`. The caller
passes the strokes, the guides and, for synthesis, a seeded RNG. It runs in the browser, in Node and in
worker threads.

| File | Contents |
|---|---|
| `types.ts` | `Point` (`[x, y, t, p]`), `Stroke`, `Ink`, `Bounds`, `Guides`, `Reference`, `referenceOf` |
| `geometry.ts` | Bounds, overlap, stroke length, distance from a point to a stroke (the eraser) |
| `shapes.ts` | The 24 `SHAPES`, `DIGITS`, `LETTERS`, `shapeIndex` |
| `raster.ts` | `rasterize` (28 × 28 image) and `features` (4 numbers): the classifier's input |
| `model.ts` | The model file format, int8/float32 weights, `loadModel`, `forward` (conv, ReLU, pool, dense, softmax) |
| `base64.ts` | Base64 for the weights: core `bytes.ts`, throwing on text that is not base64 |
| `classify.ts` | `modelClassifier(model, personal?)`: ink → probabilities and embedding; `cachingClassifier` keeps results by stroke identity and reference |
| `personal.ts` | Personal prototypes: `remember`, `personalize` |
| `segment.ts` | Units, groups, split penalty, the grammar type and `searchLine` (the search over groupings) |
| `read-number.ts` | Ink A: `estimateReference`, `readNumber`, `numberText`, the three number grammars |
| `read-expression.ts` | Ink B: `readExpression` (fractions, roots, the line grammar, exponents, LaTeX) |
| `samples.ts` | The sample file format, `collectionRound`, `checkSampleFile`, `compactPoint` |
| `synth.ts` | Synthetic handwriting: templates per shape, `synthesize`, `synthesizeLine` |
| `model/symbols.json` | The shipped model (exported as `@openmathesis/ink/model/symbols.json`) |

Tests: `ink.test.ts` checks each reader with an *oracle* classifier (`oracle.test-util.ts`) that knows
which strokes belong to which symbol. Those tests cover segmentation, grammars, layout and corrections
without depending on a trained model. `model.test.ts` checks the shipped model on fresh synthetic glyphs
and numbers (at least 95 %), so a broken model file fails CI.

### How the app uses it

- `packages/widgets/src/ink/recognizer.ts` imports the model JSON and the readers. `PenAnswer` loads it
  with a dynamic `import()`, so the model (about 79 KB gzip) is a lazy chunk. The writing surface is
  disabled until it is there.
- A box is read again after every stroke. `createRecognizer(personal)` wraps the classifier in
  `cachingClassifier`, so a stroke group (the same stroke objects, in order, against the same reference)
  is classified once per recognizer; the recognizer is made again when the personal prototypes change.
  For a 17-stroke synthetic term read after every stroke that is 77 classifications instead of 201, with
  identical readings (`ink.test.ts` compares both).
- `InkCanvas`, `Scratchpad` and the sample screen only need the types and geometry.
- See [widgets.md](widgets.md#pen-phase-3) and [app.md](app.md#pen-phase-3).

## `tools/ink` (`@openmathesis/ink-tools`)

Training and measuring, Node only. Its `tsconfig.json` turns off `noUncheckedIndexedAccess` for the
training kernels. The app never imports this package, so the setting does not leak.

| File | Contents |
|---|---|
| `net.ts` | The training network: parameters, forward with cache, backward, AdamW, `toModelFile` (int8 export) |
| `data.ts` | Examples: synthetic glyphs, labelled symbols cut from sample files, augmentation |
| `worker.ts`, `train.ts` | Data-parallel training on worker threads with shared parameters |
| `eval.ts` | The targets; synthetic symbols, numbers and terms; `evalSamples` on collected files |
| `png.ts` | A tiny grey PNG writer for the preview sheet |
| `cli.ts` | `pnpm ink` |
| `net.test.ts` | Parity of the training forward with the shipped forward; finite-difference gradient check |

### Training

```bash
pnpm ink train                                   # 3000 steps of 128 synthetic examples, about 6 min on 8 threads
pnpm ink train --steps 3000 --batch 256          # the first model (about 14 min)
pnpm ink train --samples a.json,b.json --real-share 0.5   # with collected samples
pnpm ink eval                                    # synthetic accuracies of the shipped model
pnpm ink eval --write                            # the same, stored in the model file (after a change to the readers)
pnpm ink eval --samples held-out.json            # the targets of PLAN.md 9 on real samples; exit 1 when missed
pnpm ink preview --out sheet.png                 # synthetic glyphs as the model sees them
```

`train` writes `packages/ink/model/symbols.json` (or `--out`) with the training details and the synthetic
accuracies. Training is deterministic for a seed, apart from the order in which worker gradients are
summed (floating point).

### After gate G2

1. Collect samples on several devices (Settings → "Stift und Handschrift" → "Proben schreiben"), one
   file per writer.
2. Keep about a fifth of the writers apart as the held-out set and never train on them.
3. `pnpm ink eval --samples <held-out files>` with the current model shows where it stands.
4. `pnpm ink train --samples <training files>`, then `eval` again on the held-out files.
5. If Ink B reaches 85 % per expression, "Terme von Hand" may become the default (a decision for the
   decision log).
6. Sample files contain children's handwriting. They are not committed to this repository.
