#!/usr/bin/env node
/**
 * `pnpm sim`: runs the simulator experiments side by side and prints them against the
 * targets of PLAN.md 8.8 and 8.9. Exits with 1 when a target fails.
 * `--quick` uses fewer students; `--seed <text>` draws other students; `--times` adds how long
 * each experiment took.
 */
import { availableParallelism } from 'node:os'
import { Worker } from 'node:worker_threads'
import { EXPERIMENT_NAMES, type ExperimentName, type TargetResult } from './targets.ts'

interface Outcome {
  readonly results: readonly TargetResult[]
  readonly seconds: number
}

const scale = process.argv.includes('--quick') ? 0.25 : 1
const seedAt = process.argv.indexOf('--seed')
const salt = seedAt >= 0 ? `${process.argv[seedAt + 1] ?? ''}:` : ''

function run(name: ExperimentName): Promise<Outcome> {
  return new Promise((resolve, reject) => {
    const worker = new Worker(new URL('./worker.ts', import.meta.url), {
      workerData: { name, scale, salt },
    })
    worker.once('message', resolve)
    worker.once('error', reject)
    worker.once('exit', (code) => reject(new Error(`${name} stopped (exit code ${code})`)))
  })
}

const started = performance.now()
const outcomes = new Map<ExperimentName, Outcome>()
// The village experiments at the end of the list take longest, so they start first.
const waiting = EXPERIMENT_NAMES.toReversed()
// Two cores stay free for the rest of the machine.
const lanes = Math.max(1, Math.min(waiting.length, availableParallelism() - 2))
await Promise.all(
  Array.from({ length: lanes }, async () => {
    for (let name = waiting.shift(); name; name = waiting.shift())
      outcomes.set(name, await run(name))
  }),
)

const results = EXPERIMENT_NAMES.flatMap((name) => outcomes.get(name)!.results)
for (const r of results) {
  const mark = r.pass ? 'PASS' : r.informational ? 'INFO' : 'FAIL'
  console.log(`${mark}  ${r.name}: ${r.value}  (target ${r.target})`)
  if (r.detail) console.log(`      ${r.detail}`)
}
if (process.argv.includes('--times'))
  for (const [name, o] of outcomes) console.log(`${name}: ${o.seconds.toFixed(1)} s`)
console.log(`\n${results.length} targets, ${((performance.now() - started) / 1000).toFixed(1)} s`)
process.exitCode = results.some((r) => !r.pass && !r.informational) ? 1 : 0
