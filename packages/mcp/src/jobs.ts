/**
 * The MCP tools that load a pack's code. Each runs in its own worker thread
 * (`worker.ts`), so it sees the files as they are now: Node caches imported
 * modules for the life of a thread, and an agent edits them between calls.
 */
import { existsSync, writeFileSync } from 'node:fs'
import { join, relative } from 'node:path'
import { LOCALES, type Locale } from '@openmathesis/core'
import {
  formatIssue,
  isInitPack,
  loadBasePacks,
  loadPack,
  runBuild,
  runValidate,
  sampleText,
  scaffoldTopic,
  topicDir,
  writeTopicIndex,
  type Report,
} from '@openmathesis/pack-cli'
import { explainInstance, generateInstance, packToolkit, problemOf } from '@openmathesis/pack-sdk'

export interface JobResult {
  readonly text: string
  readonly isError?: boolean
}

export function reportText(report: Report): string {
  const lines = report.issues.map(formatIssue)
  const c = report.counts
  const errors = report.issues.filter((i) => i.level === 'error').length
  lines.push(
    `${c.topics} topics, ${c.skills} skills, ${c.generators} generators, ${c.lessons} lessons, ` +
      `${c.summaries} summaries, ${c.uses} uses; ${c.instances} instances checked`,
    `${errors} errors, ${report.issues.length - errors} warnings`,
  )
  return lines.join('\n')
}

/** Arguments as the server passes them: `dir` already resolved inside the root. */
type Args = Record<string, unknown> & { dir: string; root: string }

export const JOBS: Readonly<Record<string, (a: Args) => Promise<JobResult>>> = {
  async scaffold(a) {
    const topic = String(a['topic'])
    const folder = topicDir(a.dir, topic)
    if (!existsSync(join(folder, 'theory.md'))) throw new Error('write_theory first')
    const files = scaffoldTopic(await loadPack(a.dir), topic)
    for (const name of Object.keys(files))
      if (existsSync(join(folder, name)))
        throw new Error(`${name} exists; edit it with the write_* tools`)
    for (const [name, body] of Object.entries(files)) writeFileSync(join(folder, name), body)
    if (isInitPack(a.dir)) writeTopicIndex(a.dir)
    return {
      text: Object.entries(files)
        .map(([name, body]) => `===== ${name} =====\n${body}`)
        .join('\n\n'),
    }
  },

  async validate(a) {
    const topic = a['topic'] as string | undefined
    const report = await runValidate(a.dir, {
      sandbox: !!a['sandbox'],
      seeds: Number(a['seeds'] ?? 50),
      ...(topic ? { topic } : {}),
    })
    return { text: reportText(report) }
  },

  async sample(a) {
    const pack = await loadPack(a.dir)
    const base = await loadBasePacks(a.dir)
    const merged = {
      ...pack,
      generators: [...pack.generators, ...base.flatMap((b) => b.generators)],
    }
    const locale = (a['locale'] as string | undefined) ?? 'de-CH'
    const levels = a['levels'] as number[] | undefined
    return {
      text: sampleText(merged, String(a['generator']), {
        ...(levels ? { levels } : {}),
        seeds: Array.from({ length: Number(a['count'] ?? 3) }, (_, i) => `sample-${i}`),
        locales: locale === 'all' ? LOCALES : [locale as Locale],
        steps: true,
      }),
    }
  },

  async preview(a) {
    const pack = await loadPack(a.dir)
    const gen = pack.generators.find((g) => g.id === a['generator'])
    if (!gen) throw new Error(`unknown generator ${String(a['generator'])}`)
    const t = packToolkit(pack, (a['locale'] as Locale | undefined) ?? 'de-CH')
    const instance = generateInstance(
      gen,
      Number(a['level'] ?? 0),
      (a['seed'] as string | undefined) ?? 'preview',
    )
    const problem = problemOf(gen, instance, t)
    const steps = explainInstance(gen, instance, t)
    return {
      text: JSON.stringify({ ...problem, steps, hints: gen.hints?.(instance.data, t) }, null, 1),
    }
  },

  async build(a) {
    const pregen = a['pregen'] as number | undefined
    const {
      file,
      text: json,
      issues,
      sandbox,
      ok,
    } = await runBuild(a.dir, pregen ? { pregen } : {})
    if (!ok)
      return {
        text: [
          ...issues.filter((i) => i.level === 'error').map(formatIssue),
          ...(sandbox.length ? ['In the sandbox:', ...sandbox.map(formatIssue)] : []),
        ].join('\n'),
        isError: true,
      }
    const out = join(a.dir, `${file.id}-${file.version}.ompack`)
    writeFileSync(out, json)
    const warnings = issues.map((i) => `${i.where}: ${i.message}`)
    return {
      text:
        `Built ${relative(a.root, out)} (${(json.length / 1024).toFixed(0)} KB). ` +
        `${warnings.length} warnings${warnings.length ? `:\n${warnings.join('\n')}` : ''}`,
    }
  },
}
