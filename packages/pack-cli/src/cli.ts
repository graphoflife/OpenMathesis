#!/usr/bin/env node
/**
 * omp: the pack command line (PLAN.md section 13).
 *
 *   omp validate <pack-dir> [--seeds 500] [--locale de-CH,fr-CH] [--generator id,id]
 *                           [--third-party] [--strict] [--json]
 *   omp sample <pack-dir> <generator> [--level 0,2] [--seed s] [--count 3]
 *                           [--locale de-CH|all] [--no-steps]
 *
 * `validate` exits with 1 if there are errors (with --strict also on warnings).
 */
import { performance } from 'node:perf_hooks'
import { parseArgs } from 'node:util'
import { isLocale, LOCALES, type Locale } from '@openmathesis/core'
import { checkLatex } from './latex.ts'
import { loadPack, loadTheoryNotes } from './load.ts'
import { sampleText } from './sample.ts'
import { validatePack, type Report } from './validate.ts'

function locales(value: string | undefined, fallback: readonly Locale[]): readonly Locale[] {
  if (!value || value === 'all') return fallback
  const list = value.split(',').map((s) => s.trim())
  for (const l of list) if (!isLocale(l)) throw new Error(`unknown locale ${l}`)
  return list as Locale[]
}

function printReport(report: Report, seconds: number): void {
  const errors = report.issues.filter((i) => i.level === 'error')
  const warnings = report.issues.filter((i) => i.level === 'warning')
  for (const issue of [...errors, ...warnings]) {
    const times = issue.count > 1 ? ` (×${issue.count})` : ''
    console.log(
      `${issue.level === 'error' ? 'ERROR' : 'warn '}  ${issue.where}: ${issue.message}${times}`,
    )
  }
  const c = report.counts
  console.log(
    `\n${c.topics} topics, ${c.skills} skills (${c.skillsWithGenerator} with generators, ` +
      `${c.skillsWithLesson} with lessons), ${c.generators} generators, ${c.lessons} lessons, ` +
      `${c.summaries} summaries, ${c.uses} uses cards; ` +
      `${c.instances} instances in ${seconds.toFixed(1)} s`,
  )
  const small = report.stats.filter((s) => s.distinct < s.seeds / 2)
  if (small.length > 0) {
    console.log('Small problem pools (distinct problems / seeds):')
    for (const s of small)
      console.log(`  ${s.generator} level ${s.level}: ${s.distinct} / ${s.seeds}`)
  }
  console.log(`${errors.length} errors, ${warnings.length} warnings`)
}

async function main(argv: string[]): Promise<number> {
  const [command, ...rest] = argv
  if (command === 'validate') {
    const { values, positionals } = parseArgs({
      args: rest,
      allowPositionals: true,
      options: {
        seeds: { type: 'string', default: '500' },
        locale: { type: 'string' },
        generator: { type: 'string' },
        'third-party': { type: 'boolean', default: false },
        strict: { type: 'boolean', default: false },
        json: { type: 'boolean', default: false },
      },
    })
    const dir = positionals[0]
    if (!dir) throw new Error('usage: omp validate <pack-dir>')
    const pack = await loadPack(dir)
    const started = performance.now()
    const report = validatePack(pack, {
      seeds: Number(values.seeds),
      locales: locales(values.locale, LOCALES),
      generators: values.generator?.split(','),
      checkLatex,
      theory: { notes: loadTheoryNotes(dir), required: !values['third-party'] },
      now: () => performance.now(),
    })
    const seconds = (performance.now() - started) / 1000
    if (values.json) console.log(JSON.stringify(report, null, 2))
    else printReport(report, seconds)
    const failed = report.issues.some((i) => i.level === 'error' || values.strict)
    return failed ? 1 : 0
  }
  if (command === 'sample') {
    const { values, positionals } = parseArgs({
      args: rest,
      allowPositionals: true,
      options: {
        level: { type: 'string' },
        seed: { type: 'string' },
        count: { type: 'string', default: '3' },
        locale: { type: 'string', default: 'de-CH' },
        'no-steps': { type: 'boolean', default: false },
      },
    })
    const [dir, generator] = positionals
    if (!dir || !generator) throw new Error('usage: omp sample <pack-dir> <generator>')
    const pack = await loadPack(dir)
    const seeds = values.seed
      ? [values.seed]
      : Array.from({ length: Number(values.count) }, (_, i) => `sample-${i}`)
    console.log(
      sampleText(pack, generator, {
        levels: values.level?.split(',').map(Number),
        seeds,
        locales: locales(values.locale, LOCALES),
        steps: !values['no-steps'],
      }),
    )
    return 0
  }
  console.log('usage: omp validate <pack-dir> | omp sample <pack-dir> <generator>')
  return command === undefined || command === 'help' ? 0 : 1
}

main(process.argv.slice(2)).then(
  (code) => {
    process.exitCode = code
  },
  (error: unknown) => {
    console.error(error instanceof Error ? error.message : error)
    process.exitCode = 1
  },
)
