#!/usr/bin/env node
/**
 * `pnpm sim`: runs the simulator experiments and prints them against the
 * targets of PLAN.md 8.8 and 8.9. Exits with 1 when a target fails.
 * `--quick` uses fewer students; `--seed <text>` draws other students.
 */
import { TARGETS, runTargets } from './targets.ts'

const quick = process.argv.includes('--quick')
const seedAt = process.argv.indexOf('--seed')
const salt = seedAt >= 0 ? `${process.argv[seedAt + 1] ?? ''}:` : ''
const started = performance.now()
const results = runTargets(quick ? 0.25 : 1, salt)
let failed = false
for (const r of results) {
  if (!r.pass && !r.informational) failed = true
  const mark = r.pass ? 'PASS' : r.informational ? 'INFO' : 'FAIL'
  console.log(`${mark}  ${r.name}: ${r.value}  (target ${r.target})`)
  if (r.detail) console.log(`      ${r.detail}`)
}
console.log(`\n${TARGETS} targets, ${((performance.now() - started) / 1000).toFixed(1)} s`)
process.exit(failed ? 1 : 0)
