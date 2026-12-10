/** What `validatePack` takes and returns. */
import type { Locale } from '@openmathesis/core'
import type { PackDef } from '@openmathesis/pack-sdk'

export type IssueLevel = 'error' | 'warning'

export interface Issue {
  readonly level: IssueLevel
  /** Where it happened, e.g. "frac.add.unlike.basic · level 2 · seed 17 · fr-CH". */
  readonly where: string
  readonly message: string
  /**
   * `coverage`: something the pack does not have yet (a lesson, a summary, a theory note) or does
   * not use (a message); `content`: something wrong in what it has. A world's situation pack is
   * checked for content only.
   */
  readonly kind: 'content' | 'coverage'
  /** How often the same problem occurred (other seeds or locales). */
  count: number
}

export interface LevelStats {
  readonly generator: string
  readonly level: number
  readonly seeds: number
  readonly distinct: number
  readonly msPerInstance: number
}

export interface Report {
  readonly issues: readonly Issue[]
  readonly stats: readonly LevelStats[]
  readonly counts: {
    readonly topics: number
    readonly skills: number
    readonly generators: number
    readonly lessons: number
    readonly summaries: number
    readonly uses: number
    readonly decks: number
    readonly cards: number
    readonly skillsWithGenerator: number
    readonly skillsWithLesson: number
    readonly instances: number
  }
}

export interface ValidateOptions {
  /** Seeds per level (default 500). */
  readonly seeds?: number
  readonly locales?: readonly Locale[]
  /** Only these generators (and lessons of their skills). */
  readonly generators?: readonly string[]
  /** Returns an error message if the LaTeX does not render. */
  readonly checkLatex?: (latex: string) => string | undefined
  /** Theory notes by folder name; `required` makes a missing note an error. */
  readonly theory?: { readonly notes: ReadonlyMap<string, string>; readonly required: boolean }
  /** Clock in milliseconds for timing (default: no timing). */
  readonly now?: () => number
  /** Average time budget per instance in ms (all locales); default 20. */
  readonly budgetMs?: number
  /**
   * Packs this one builds on (its `requires`): their areas, skills and
   * generators may be referenced (a topic in a math area, a prerequisite, a
   * sub-step). Their own content is not checked.
   */
  readonly base?: readonly PackDef[]
  /**
   * Warn about messages no generator, lesson, summary or card reads (default
   * true). Off for a pack hosted in the sandbox: its generators read their
   * messages inside the sandbox, out of sight of the tracker.
   */
  readonly unusedMessages?: boolean
}
