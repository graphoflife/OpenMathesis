/**
 * `omp validate` as a library (PLAN.md section 13; contract:
 * docs/specs/problem-contract.md section 7). Runs every generator for every
 * level and many seeds in every locale and checks the contract. Pure apart from
 * the injected LaTeX check and clock, so tests can run it on fixture packs.
 *
 * The checks live by content type (curriculum, generator, content, decks,
 * coverage, notes) and share one `Ctx` (context.ts); this file runs them in
 * order, which is the order of the issues in the report.
 */
import type { PackDef } from '@openmathesis/pack-sdk'
import { checkLessons, checkSummaries, checkUses } from './content.ts'
import { createContext } from './context.ts'
import { checkCoverage } from './coverage.ts'
import { checkCurriculum } from './curriculum.ts'
import { checkDecks } from './decks.ts'
import { checkGeneratorIds, checkGenerators } from './generator.ts'
import { checkTheoryNotes } from './notes.ts'
import type { Report, ValidateOptions } from './types.ts'

export type { Issue, IssueLevel, LevelStats, Report, ValidateOptions } from './types.ts'
export { checkInputUnits, checkPictureInput, inputFor } from './answers.ts'
export { checkUseModel } from './content.ts'

export function validatePack(pack: PackDef, options: ValidateOptions = {}): Report {
  const ctx = createContext(pack, options)
  checkCurriculum(ctx)
  checkGeneratorIds(ctx)
  checkGenerators(ctx)
  checkLessons(ctx)
  checkSummaries(ctx)
  checkUses(ctx)
  checkDecks(ctx)
  const withGenerator = new Set(pack.generators.map((g) => g.skill))
  const withLesson = new Set(pack.lessons.map((l) => l.skill))
  checkCoverage(ctx, withGenerator, withLesson)
  checkTheoryNotes(ctx, withGenerator)

  return {
    issues: ctx.c.issues,
    stats: ctx.stats,
    counts: {
      topics: pack.topics.length,
      skills: pack.skills.length,
      generators: pack.generators.length,
      lessons: pack.lessons.length,
      summaries: pack.summaries?.length ?? 0,
      uses: pack.uses?.length ?? 0,
      decks: pack.decks?.length ?? 0,
      cards: (pack.decks ?? []).reduce(
        (n, d) => n + (Array.isArray(d.cards) ? d.cards.length : 0),
        0,
      ),
      skillsWithGenerator: [...withGenerator].filter((id) => ctx.skills.has(id)).length,
      skillsWithLesson: [...withLesson].filter((id) => ctx.skills.has(id)).length,
      instances: ctx.instances,
    },
  }
}
