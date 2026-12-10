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
 *   omp init <dir> --id <id> --subject <subject> --name <name> [--extends math-ch] [--license CC0-1.0]
 *   omp pack build <pack-dir> [--out file] [--pregen N] [--no-code]
 *   omp outline <pack-dir> --out <file.ts>         (the generators' and decks' outline, so the app starts without them)
 *   omp pack check <file.ompack>                   (structure, then every generator in the sandbox)
 *   omp validate … --sandbox                       (builds, then validates the sandboxed generators)
 *   omp theme validate <theme-dir|theme-file>
 *   omp world validate|coverage <world-dir> [--packs math-ch] [--seeds N]
 *   omp theme build <theme-dir> [--out <file>]      (default: <id>.theme.json in the folder)
 *
 * `validate` exits with 1 if there are errors (with --strict also on warnings).
 */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { performance } from 'node:perf_hooks'
import { parseArgs } from 'node:util'
import { isLocale, LOCALES, type Locale } from '@openmathesis/core'
import {
  checkPackFile,
  outlineOf,
  type DeckOutline,
  type GeneratorOutline,
  type PackFile,
} from '@openmathesis/pack-sdk'
import { buildPackFile, loadBasePacks } from './build.ts'
import { initPack, isInitPack, writeTopicIndex } from './init.ts'
import { loadWorld, validateWorldPack, worldCoverage } from './world.ts'
import { checkLatex } from './latex.ts'
import { hostPack } from './sandbox.ts'
import { loadPack, loadTheoryNotes } from './load.ts'
import { reviewSheet } from './review.ts'
import { sampleText } from './sample.ts'
import { buildTheme, printThemeReport } from './theme.ts'
import { scaffoldTopic, topicFolder, topicGenerators } from './scaffold.ts'
import { validatePack, type Report } from './validate.ts'

/** The TS module `omp outline` writes (`pnpm outline` formats it with prettier). */
export function outlineModule(
  generators: readonly GeneratorOutline[],
  decks?: readonly DeckOutline[],
  lessons?: readonly string[],
): string {
  return [
    '/**',
    ' * The outline of every generator (levels, answer format), so the app starts without loading them.',
    ...(decks
      ? [' * And the card ids of every deck, for the overview pages (cards collected).']
      : []),
    ...(lessons ? [' * And the skills with a lesson, shown before their first item.'] : []),
    ' * Written by `pnpm outline`; do not edit. test/outline.test.ts checks it against the generators.',
    ' */',
    `import type { ${decks ? 'DeckOutline, ' : ''}GeneratorOutline } from '@openmathesis/pack-sdk'`,
    '',
    `export const GENERATOR_OUTLINE: readonly GeneratorOutline[] = ${JSON.stringify(generators, null, 2)}`,
    ...(decks
      ? [
          '',
          `export const DECK_OUTLINE: readonly DeckOutline[] = ${JSON.stringify(decks, null, 2)}`,
        ]
      : []),
    ...(lessons
      ? ['', `export const LESSON_SKILLS: readonly string[] = ${JSON.stringify(lessons, null, 2)}`]
      : []),
    '',
  ].join('\n')
}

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
      `${c.summaries} summaries, ${c.uses} uses cards` +
      (c.decks ? `, ${c.decks} decks with ${c.cards} cards` : '') +
      '; ' +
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
        sandbox: { type: 'boolean', default: false },
      },
    })
    const dir = positionals[0]
    if (!dir) throw new Error('usage: omp validate <pack-dir>')
    const base = await loadBasePacks(dir)
    const hosted = values.sandbox ? await hostPack(await buildPackFile(dir)) : undefined
    const pack = hosted?.pack ?? (await loadPack(dir))
    const started = performance.now()
    const report = validatePack(pack, {
      base,
      unusedMessages: !hosted,
      seeds: Number(values.seeds),
      locales: locales(values.locale, LOCALES),
      generators: values.topic ? topicGenerators(pack, values.topic) : values.generator?.split(','),
      checkLatex,
      theory: { notes: loadTheoryNotes(dir), required: !values['third-party'] },
      now: () => performance.now(),
    })
    hosted?.dispose()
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
  if (command === 'outline') {
    const { values, positionals } = parseArgs({
      args: rest,
      allowPositionals: true,
      options: { out: { type: 'string' } },
    })
    const dir = positionals[0]
    if (!dir || !values.out) throw new Error('usage: omp outline <pack-dir> --out <file.ts>')
    const { generators, decks, lessons } = outlineOf(await loadPack(dir))
    writeFileSync(values.out, outlineModule(generators, decks, lessons))
    console.log(`Wrote ${values.out} (${generators.length} generators)`)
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
    if (isInitPack(dir)) {
      writeTopicIndex(dir)
      console.log(
        `Wrote ${Object.keys(files).join(', ')} in ${folder} and listed it in src/topics.ts.\n` +
          `Then: omp validate ${dir} --topic ${topic} --third-party`,
      )
      return 0
    }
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
  if (command === 'init') {
    const { values, positionals } = parseArgs({
      args: rest,
      allowPositionals: true,
      options: {
        id: { type: 'string' },
        subject: { type: 'string', default: 'math' },
        name: { type: 'string' },
        extends: { type: 'string' },
        license: { type: 'string', default: 'CC0-1.0' },
        author: { type: 'string' },
      },
    })
    const dir = positionals[0]
    if (!dir || !values.id || !values.name)
      throw new Error(
        'usage: omp init <dir> --id <id> --name <name> [--subject math] [--extends math-ch]',
      )
    const base = values.extends
      ? (
          await loadBasePacks(dir, {
            license: '',
            requires: [{ id: values.extends, version: '0.0.0' }],
          })
        )[0]
      : undefined
    const files = initPack(dir, {
      id: values.id,
      subject: values.subject,
      names: Object.fromEntries(LOCALES.map((l) => [l, values.name!])) as Record<Locale, string>,
      license: values.license,
      ...(values.author ? { author: values.author } : {}),
      ...(base ? { extends: { id: base.id, version: base.version } } : {}),
    })
    console.log(`Wrote ${files.join(', ')} in ${dir}. Next: docs/authoring/packs.md`)
    return 0
  }
  if (command === 'pack') {
    const { values, positionals } = parseArgs({
      args: rest,
      allowPositionals: true,
      options: {
        out: { type: 'string' },
        pregen: { type: 'string' },
        'no-code': { type: 'boolean', default: false },
      },
    })
    const [sub, target] = positionals
    if (sub === 'build' && target) {
      const file = await buildPackFile(target, {
        ...(values.pregen ? { pregen: Number(values.pregen) } : {}),
        noCode: values['no-code'],
      })
      const text = JSON.stringify(file)
      const issues = checkPackFile(JSON.parse(text), await loadBasePacks(target), text.length)
      for (const i of issues)
        console.log(`${i.level === 'error' ? 'ERROR' : 'warn '}  ${i.where}: ${i.message}`)
      if (issues.some((i) => i.level === 'error')) return 1
      const out = values.out ?? join(target, `${file.id}-${file.version}.ompack`)
      writeFileSync(out, text)
      console.log(`Wrote ${out} (${(text.length / 1024).toFixed(0)} KB)`)
      return 0
    }
    if (sub === 'check' && target) {
      const text = readFileSync(target, 'utf8')
      const file = JSON.parse(text) as PackFile
      const base = await loadBasePacks('.', { license: '', requires: file.requires ?? [] })
      const issues = checkPackFile(file, base, text.length)
      for (const i of issues)
        console.log(`${i.level === 'error' ? 'ERROR' : 'warn '}  ${i.where}: ${i.message}`)
      if (issues.some((i) => i.level === 'error')) return 1
      const hosted = await hostPack(file)
      const report = validatePack(hosted.pack, { seeds: 5, checkLatex, base })
      hosted.dispose()
      const errors = report.issues.filter((i) => i.level === 'error')
      for (const i of errors) console.log(`ERROR  ${i.where}: ${i.message}`)
      console.log(`${errors.length} errors in the sandbox run (5 seeds per level)`)
      return errors.length ? 1 : 0
    }
    throw new Error('usage: omp pack build <pack-dir> | omp pack check <file.ompack>')
  }
  if (command === 'world') {
    const { values, positionals } = parseArgs({
      args: rest,
      allowPositionals: true,
      options: {
        seeds: { type: 'string', default: '500' },
        locale: { type: 'string' },
        packs: { type: 'string', default: 'math-ch' },
        json: { type: 'boolean', default: false },
      },
    })
    const [action, dir] = positionals
    if ((action !== 'validate' && action !== 'coverage') || !dir)
      throw new Error(
        'usage: omp world validate|coverage <world-dir> [--packs math-ch] [--seeds N]',
      )
    const world = await loadWorld(dir)
    const subjects = await loadBasePacks(dir, {
      license: '',
      requires: values.packs.split(',').map((id) => ({ id, version: '0.0.0' })),
    })
    if (action === 'coverage') {
      const rows = worldCoverage([world], subjects)
      const native = rows.filter((r) => r.situations.length > 0)
      if (values.json) console.log(JSON.stringify(rows, null, 2))
      else {
        for (const r of rows)
          console.log(
            `${r.situations.length ? 'native ' : 'generic'}  ${r.skill}  ${r.situations.join(', ')}`,
          )
        console.log(
          `\n${rows.length} skills reachable (school board: any skill), ${native.length} with native situations`,
        )
      }
      return 0
    }
    const started = performance.now()
    const report = validateWorldPack(world, subjects, {
      seeds: Number(values.seeds),
      locales: locales(values.locale, LOCALES),
      checkLatex,
      now: () => performance.now(),
    })
    const all = [...report.structure.map((i) => ({ ...i, count: 1 })), ...report.situations]
    for (const i of all.sort((a, b) => (a.level === b.level ? 0 : a.level === 'error' ? -1 : 1)))
      console.log(
        `${i.level === 'error' ? 'ERROR' : 'warn '}  ${i.where}: ${i.message}${i.count > 1 ? ` (×${i.count})` : ''}`,
      )
    const errors = all.filter((i) => i.level === 'error').length
    console.log(
      `\n${world.regions.length} regions, ${world.places.length} places, ${world.situations.length} situations, ` +
        `${world.quests.length} quests; ${((performance.now() - started) / 1000).toFixed(1)} s`,
    )
    console.log(`${errors} errors, ${all.length - errors} warnings`)
    return errors ? 1 : 0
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
      'omp scaffold <pack-dir> <topic-id> | omp init <dir> | omp pack build|check | ' +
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
