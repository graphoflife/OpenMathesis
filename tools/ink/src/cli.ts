#!/usr/bin/env node
/**
 * `pnpm ink`: training and measuring the handwriting classifier
 * (docs/architecture/ink.md, "Training").
 *
 *   pnpm ink train [--steps 3000] [--batch 128] [--lr 0.003] [--seed s] [--arch 12,24,64]
 *                  [--samples a.json,b.json] [--real-share 0.5] [--out packages/ink/model/symbols.json]
 *   pnpm ink eval [--model path] [--samples held-out.json,...]   exit 1 when a target is missed
 *                 [--write]   without samples: store the synthetic accuracies in the model file
 *   pnpm ink preview [--out sheet.png] [--seed s]                 synthetic glyphs as the model sees them
 */
import { readFileSync, writeFileSync } from 'node:fs'
import { createRng } from '@openmathesis/core'
import {
  loadModel,
  modelClassifier,
  synthesize,
  rasterize,
  RASTER,
  SHAPES,
  type Classifier,
  type ModelFile,
} from '@openmathesis/ink'
import { loadSampleFiles } from './data.ts'
import {
  evalSamples,
  evalSyntheticExpressions,
  evalSyntheticNumbers,
  evalSyntheticSymbols,
  TARGETS,
  type SymbolReport,
} from './eval.ts'
import { DEFAULT_ARCH, toModelFile, type Arch } from './net.ts'
import { greyPng } from './png.ts'
import { train } from './train.ts'

const DEFAULT_MODEL = new URL('../../../packages/ink/model/symbols.json', import.meta.url)

function flag(name: string): string | undefined {
  const at = process.argv.indexOf(`--${name}`)
  return at >= 0 ? process.argv[at + 1] : undefined
}
const list = (value: string | undefined) => (value ? value.split(',').filter(Boolean) : [])
const pct = (v: number) => `${(100 * v).toFixed(1)} %`

function printSymbols(title: string, r: SymbolReport) {
  console.log(`${title}: ${pct(r.accuracy)} of ${r.total}`)
  const weak = Object.entries(r.byShape)
    .filter(([, v]) => v < 0.97)
    .map(([s, v]) => `${s} ${pct(v)}`)
  if (weak.length) console.log(`  below 97 %: ${weak.join(', ')}`)
  if (r.confusions.length) {
    console.log(`  confusions: ${r.confusions.map(([a, b, n]) => `${a}→${b} ×${n}`).join(', ')}`)
  }
}

function syntheticAccuracy(classify: Classifier, seed: string) {
  const symbols = evalSyntheticSymbols(classify, seed, 100)
  const numbers = evalSyntheticNumbers(classify, seed, 400)
  const expressions = evalSyntheticExpressions(classify, seed, 300)
  return { symbols, numbers, expressions }
}

async function runTrain() {
  const arch: Arch = (() => {
    const a = list(flag('arch')).map(Number)
    return a.length === 3 ? { c1: a[0], c2: a[1], d: a[2] } : DEFAULT_ARCH
  })()
  const seed = flag('seed') ?? 'ink-1'
  const steps = Number(flag('steps') ?? 3000)
  const batch = Number(flag('batch') ?? 128)
  const samples = list(flag('samples'))
  const out = flag('out') ?? DEFAULT_MODEL
  console.log(`training ${arch.c1}/${arch.c2}/${arch.d}, ${steps} steps of ${batch}, seed ${seed}`)
  const params = await train({
    arch,
    steps,
    batch,
    lr: Number(flag('lr') ?? 0.003),
    seed,
    samples,
    realShare: Number(flag('real-share') ?? 0.5),
    log: (line) => console.log(line),
  })
  const draft = toModelFile(arch, params, {
    date: new Date().toISOString().slice(0, 10),
    steps,
    synthetic: steps * batch,
    real: samples.length,
    seed,
  })
  const classify = modelClassifier(loadModel(draft))
  const acc = syntheticAccuracy(classify, 'held-out')
  printSymbols('synthetic symbols', acc.symbols)
  console.log(`synthetic numbers: ${pct(acc.numbers)}`)
  console.log(`synthetic expressions: ${pct(acc.expressions)}`)
  const file = toModelFile(arch, params, draft.trained, {
    'synthetic.symbol': round(acc.symbols.accuracy),
    'synthetic.number': round(acc.numbers),
    'synthetic.expression': round(acc.expressions),
  })
  writeFileSync(out, `${JSON.stringify(file)}\n`)
  console.log(`wrote ${String(out)}`)
}

const round = (v: number) => Math.round(v * 1000) / 1000

function runEval() {
  const path = flag('model') ?? DEFAULT_MODEL
  const file = JSON.parse(readFileSync(path, 'utf8')) as ModelFile
  const classify = modelClassifier(loadModel(file))
  const samples = list(flag('samples'))
  if (samples.length === 0) {
    const acc = syntheticAccuracy(classify, flag('seed') ?? 'held-out')
    printSymbols('synthetic symbols', acc.symbols)
    console.log(`synthetic numbers: ${pct(acc.numbers)}`)
    console.log(`synthetic expressions: ${pct(acc.expressions)}`)
    if (process.argv.includes('--write')) {
      // After a change to the readers, the stored accuracies are measured again.
      const accuracy = {
        'synthetic.symbol': round(acc.symbols.accuracy),
        'synthetic.number': round(acc.numbers),
        'synthetic.expression': round(acc.expressions),
      }
      writeFileSync(path, `${JSON.stringify({ ...file, accuracy })}\n`)
      console.log(`wrote the accuracies into ${String(path)}`)
    }
    console.log('No sample files given: the targets are measured on collected samples (--samples).')
    return
  }
  const r = evalSamples(classify, loadSampleFiles(samples))
  printSymbols('symbols', r.symbols)
  const lines: [string, number, number, number][] = [
    ['Ink A per symbol', r.symbols.accuracy, r.symbols.total, TARGETS.symbol],
    ['Ink A per answer', r.answers.accuracy, r.answers.total, TARGETS.answer],
    ['Ink B per expression', r.expressions.accuracy, r.expressions.total, TARGETS.expression],
  ]
  let failed = false
  for (const [name, value, total, target] of lines) {
    if (total === 0) continue
    const pass = value >= target
    if (!pass) failed = true
    console.log(
      `${pass ? 'PASS' : 'FAIL'}  ${name}: ${pct(value)} of ${total} (target ${pct(target)})`,
    )
  }
  process.exit(failed ? 1 : 0)
}

/** A sheet of synthetic glyphs, 12 per shape, as 28 × 28 images. */
function runPreview() {
  const rng = createRng(`preview\u001f${flag('seed') ?? '1'}`)
  const per = 12
  const w = per * (RASTER + 2)
  const h = SHAPES.length * (RASTER + 2)
  const sheet = new Float32Array(w * h)
  SHAPES.forEach((shape, row) => {
    for (let col = 0; col < per; col++) {
      const g = synthesize(shape, rng)
      const img = rasterize(g.ink, g.ref)
      for (let y = 0; y < RASTER; y++) {
        for (let x = 0; x < RASTER; x++) {
          sheet[(row * (RASTER + 2) + y) * w + col * (RASTER + 2) + x] = img[y * RASTER + x]
        }
      }
    }
  })
  const out = flag('out') ?? 'ink-preview.png'
  writeFileSync(out, greyPng(sheet, w, h))
  console.log(`wrote ${out} (rows: ${SHAPES.join(' ')})`)
}

const command = process.argv[2]
if (command === 'train') await runTrain()
else if (command === 'eval') runEval()
else if (command === 'preview') runPreview()
else {
  console.log('usage: pnpm ink train|eval|preview [options] (see tools/ink/src/cli.ts)')
  process.exit(command ? 1 : 0)
}
