/**
 * The pack commands as operations that return data (PLAN.md 18 E): `omp` (cli.ts) and the MCP
 * server (mcp/src/jobs.ts) both call these and only format the result, so the two cannot drift.
 */
import type { Locale } from '@openmathesis/core'
import { type PackDef, type PackFile } from '@openmathesis/pack-sdk'
import { checkPackFile, type PackFileIssue } from '@openmathesis/pack-host'
import { buildPackFile, loadBasePacks, type BuildOptions } from './build.ts'
import { initPack, type InitOptions } from './init.ts'
import { checkLatex } from './latex.ts'
import { loadPack, loadTheoryNotes } from './load.ts'
import { hostPack } from './sandbox.ts'
import { topicGenerators } from './scaffold.ts'
import { validatePack, type Issue, type Report } from './validate/index.ts'

export interface RunValidateOptions {
  /** Run the built pack in the sandbox, as a device would (its messages are then not tracked). */
  readonly sandbox?: boolean
  readonly seeds?: number
  readonly locales?: readonly Locale[]
  /** Only the generators of this topic, or these generators. */
  readonly topic?: string
  readonly generators?: readonly string[]
  /** A third-party pack: a missing theory note is a warning, not an error. */
  readonly thirdParty?: boolean
  readonly now?: () => number
}

/** `omp validate` and MCP `validate_pack`: the folder's pack, its base packs and theory notes. */
export async function runValidate(dir: string, options: RunValidateOptions = {}): Promise<Report> {
  const base = await loadBasePacks(dir)
  const hosted = options.sandbox ? await hostPack(await buildPackFile(dir)) : undefined
  try {
    const pack = hosted?.pack ?? (await loadPack(dir))
    const only = options.topic ? topicGenerators(pack, options.topic) : options.generators
    return validatePack(pack, {
      base,
      unusedMessages: !hosted,
      checkLatex,
      theory: { notes: loadTheoryNotes(dir), required: !options.thirdParty },
      ...(options.seeds !== undefined ? { seeds: options.seeds } : {}),
      ...(options.locales ? { locales: options.locales } : {}),
      ...(only ? { generators: only } : {}),
      ...(options.now ? { now: options.now } : {}),
    })
  } finally {
    hosted?.dispose()
  }
}

/** Seeds per level when a built file is run in the sandbox. */
export const SANDBOX_SEEDS = 5

/** Runs a pack file in the sandbox a few seeds per level; its errors. */
export async function checkHosted(file: PackFile, base: readonly PackDef[]): Promise<Issue[]> {
  const hosted = await hostPack(file)
  try {
    const report = validatePack(hosted.pack, { seeds: SANDBOX_SEEDS, base, checkLatex })
    return report.issues.filter((i) => i.level === 'error')
  } finally {
    hosted.dispose()
  }
}

export interface BuildResult {
  readonly file: PackFile
  /** The file as written. */
  readonly text: string
  /** What `checkPackFile` says about the file (a device checks the same on import). */
  readonly issues: readonly PackFileIssue[]
  /** Errors of the built file in the sandbox (only run when the file check has none). */
  readonly sandbox: readonly Issue[]
  /** Whether the file may be written. */
  readonly ok: boolean
}

/** `omp pack build` and MCP `build_pack`: build, check the file, run it in the sandbox. */
export async function runBuild(dir: string, options: BuildOptions = {}): Promise<BuildResult> {
  const file = await buildPackFile(dir, options)
  const text = JSON.stringify(file)
  const base = await loadBasePacks(dir)
  const issues = checkPackFile(JSON.parse(text), base, text.length)
  const sandbox = issues.some((i) => i.level === 'error') ? [] : await checkHosted(file, base)
  const ok = !issues.some((i) => i.level === 'error') && sandbox.length === 0
  return { file, text, issues, sandbox, ok }
}

/**
 * `omp validate` and MCP `validate_pack` as text: errors, then warnings, one per line; the counts;
 * the small problem pools; the number of errors and warnings. With `seconds`, the run time.
 */
export function reportSummary(report: Report, seconds?: number): string {
  const errors = report.issues.filter((i) => i.level === 'error')
  const warnings = report.issues.filter((i) => i.level === 'warning')
  const lines = [...errors, ...warnings].map(formatIssue)
  const c = report.counts
  lines.push(
    `${lines.length ? '\n' : ''}${c.topics} topics, ${c.skills} skills (${c.skillsWithGenerator} with generators, ` +
      `${c.skillsWithLesson} with lessons), ${c.generators} generators, ${c.lessons} lessons, ` +
      `${c.summaries} summaries, ${c.uses} uses cards` +
      (c.decks ? `, ${c.decks} decks with ${c.cards} cards` : '') +
      `; ${c.instances} instances` +
      (seconds === undefined ? ' checked' : ` in ${seconds.toFixed(1)} s`),
  )
  const small = report.stats.filter((s) => s.distinct < s.seeds / 2)
  if (small.length > 0) {
    lines.push('Small problem pools (distinct problems / seeds):')
    for (const s of small)
      lines.push(`  ${s.generator} level ${s.level}: ${s.distinct} / ${s.seeds}`)
  }
  lines.push(`${errors.length} errors, ${warnings.length} warnings`)
  return lines.join('\n')
}

/** `omp init` and MCP `create_pack`: the pack folder; `extends` names a first-party pack (`math-ch`). */
export async function runInit(
  dir: string,
  options: Omit<InitOptions, 'extends'> & { readonly extends?: string | undefined },
): Promise<string[]> {
  const { extends: baseId, ...rest } = options
  const base = baseId
    ? (await loadBasePacks(dir, { license: '', requires: [{ id: baseId, version: '0.0.0' }] }))[0]
    : undefined
  return initPack(dir, {
    ...rest,
    ...(base ? { extends: { id: base.id, version: base.version } } : {}),
  })
}

/** One issue as a line: `ERROR  where: message (×3)`. */
export function formatIssue(issue: PackFileIssue & { readonly count?: number }): string {
  const times = issue.count && issue.count > 1 ? ` (×${issue.count})` : ''
  return `${issue.level === 'error' ? 'ERROR' : 'warn '}  ${issue.where}: ${issue.message}${times}`
}
