#!/usr/bin/env node
/**
 * omp: the pack command line (PLAN.md section 13).
 *
 *   omp validate <pack-dir> [--seeds 500] [--locale de-CH,fr-CH] [--generator id,id]
 *                           [--topic id|folder] [--third-party] [--strict] [--json]
 *   omp scaffold <pack-dir> <topic-id>
 *   omp sample <pack-dir> <generator> [--level 0,2] [--seed s] [--count 3]
 *                           [--locale de-CH|all] [--no-steps]
 *   omp review-sheet <pack-dir> --locale fr-CH|all [--compare de-CH] [--seed s]
 *                           [--ui <dir with <locale>.json>] [--out file.html|dir]
 *   omp theme validate <theme-dir|theme-file>
 *   omp theme build <theme-dir> [--out <file>]      (default: <id>.theme.json in the folder)
 *
 * `validate` exits with 1 if there are errors (with --strict also on warnings).
 */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { performance } from 'node:perf_hooks'
import { parseArgs } from 'node:util'
import { isLocale, LOCALES, type Locale } from '@openmathesis/core'
import { checkLatex } from './latex.ts'
import { loadPack, loadTheoryNotes } from './load.ts'
import { reviewSheet } from './review.ts'
import { sampleText } from './sample.ts'
import { buildTheme, printThemeReport } from './theme.ts'
import { scaffoldTopic, topicFolder, topicGenerators } from './scaffold.ts'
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
        topic: { type: 'string' },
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
      generators: values.topic ? topicGenerators(pack, values.topic) : values.generator?.split(','),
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
  if (command === 'scaffold') {
    const [dir, topic] = rest
    if (!dir || !topic) throw new Error('usage: omp scaffold <pack-dir> <topic-id>')
    const folder = join(dir, 'topics', topicFolder(topic))
    if (!existsSync(join(folder, 'theory.md'))) {
      throw new Error(
        `write ${join(folder, 'theory.md')} first (docs/authoring/theory-template.md)`,
      )
    }
    const files = scaffoldTopic(await loadPack(dir), topic)
    for (const name of Object.keys(files)) {
      const path = join(folder, name)
      if (existsSync(path)) throw new Error(`${path} exists; scaffold only writes new folders`)
    }
    for (const [name, text] of Object.entries(files)) writeFileSync(join(folder, name), text)
    const id = topicFolder(topic).replace(/-(\w)/g, (_, c: string) => c.toUpperCase())
    console.log(
      `Wrote ${Object.keys(files).join(', ')} in ${folder}.\n` +
        `Register it in src/index.ts:\n` +
        `  import { content as ${id} } from '../topics/${topicFolder(topic)}/content.ts'\n` +
        `  and add ${id} to CONTENT.\n` +
        `Then: pnpm exec prettier --write ${folder} && pnpm omp validate ${dir} --topic ${topic}`,
    )
    return 0
  }
  if (command === 'theme') {
    const { values, positionals } = parseArgs({
      args: rest,
      allowPositionals: true,
      options: { out: { type: 'string' } },
    })
    const [action, path] = positionals
    if ((action !== 'validate' && action !== 'build') || !path) {
      throw new Error('usage: omp theme validate|build <theme-dir> [--out file]')
    }
    const { report, json } = buildTheme(path)
    printThemeReport(report)
    if (!json) return 1
    if (action === 'build') {
      const out = values.out ?? join(path, `${report.theme!.id}.theme.json`)
      writeFileSync(out, json)
      console.log(`Wrote ${out}`)
    }
    return 0
  }
  if (command === 'review-sheet') {
    const { values, positionals } = parseArgs({
      args: rest,
      allowPositionals: true,
      options: {
        locale: { type: 'string' },
        compare: { type: 'string' },
        seed: { type: 'string' },
        ui: { type: 'string' },
        out: { type: 'string' },
      },
    })
    const dir = positionals[0]
    const compare = values.compare
    if (!dir || !values.locale)
      throw new Error('usage: omp review-sheet <pack-dir> --locale <locale|all>')
    if (compare !== undefined && !isLocale(compare)) throw new Error(`unknown locale ${compare}`)
    const all = values.locale === 'all'
    if (all && !values.out) throw new Error('--locale all needs --out <dir>')
    const pack = await loadPack(dir)
    const catalog = (l: string) =>
      JSON.parse(readFileSync(join(values.ui!, `${l}.json`), 'utf8')) as Record<string, string>
    for (const locale of locales(values.locale, LOCALES)) {
      const other = compare ?? (locale === 'de-CH' ? 'en' : 'de-CH')
      const html = reviewSheet(pack, {
        locale,
        compare: other,
        ...(values.seed ? { seed: values.seed } : {}),
        ...(values.ui ? { ui: { locale: catalog(locale), compare: catalog(other) } } : {}),
      })
      if (all) {
        mkdirSync(values.out!, { recursive: true })
        writeFileSync(join(values.out!, `${locale}.html`), html)
      } else if (values.out) writeFileSync(values.out, html)
      else console.log(html)
    }
    return 0
  }
  console.log(
    'usage: omp validate <pack-dir> | omp sample <pack-dir> <generator> | ' +
      'omp scaffold <pack-dir> <topic-id> | ' +
      'omp review-sheet <pack-dir> --locale <locale> | omp theme validate|build <theme-dir>',
  )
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
