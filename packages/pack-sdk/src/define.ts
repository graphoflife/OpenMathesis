/**
 * Definition helpers. They return their argument unchanged (a sampling generator gets its
 * `generate`); their job is type inference (a generator's `Data` type comes from what `generate` or
 * `candidate` returns) and one place for authors to start. All checks live in the validator.
 */
import { frenchTypography, type LocalizedText } from '@openmathesis/core'
import type { Rng } from '@openmathesis/core'
import type {
  GeneratorDef,
  LessonDef,
  LevelDef,
  PackDef,
  SkillDef,
  SummaryDef,
  TopicDef,
  UseDef,
} from './types.ts'

/**
 * A text in the five locales, in the fixed order de-CH, fr-CH, it-CH, en, rm (level names, lesson
 * names, …). French gets its spacing before ? ! : ; and inside « » here, as messages do in `t.say`.
 */
export function localized(
  de: string,
  fr: string,
  it: string,
  en: string,
  rm: string,
): LocalizedText {
  return { 'de-CH': de, 'fr-CH': frenchTypography(fr), 'it-CH': it, en, rm }
}

export function defineTopic(def: TopicDef): TopicDef {
  return def
}

export function defineSkill(def: SkillDef): SkillDef {
  return def
}

/** Draws a sampling generator makes before it gives its fallback. */
export const SAMPLE_ATTEMPTS = 200

/**
 * A generator that samples (PLAN.md 18 E): draws `candidate` until `check` finds no problem, at
 * most `attempts` times, then gives `fallback(level)`. The SDK owns this loop, so every generator
 * keeps the rule "generate returns data that passes check", and the validator checks the fallbacks.
 */
export type SampledGeneratorDef<Data, Level extends LevelDef> = Omit<
  GeneratorDef<Data, Level>,
  'generate' | 'candidate' | 'fallback' | 'check'
> & {
  candidate(level: Level, rng: Rng): Data
  fallback(level: Level): Data
  check(data: Data, level: Level): readonly string[]
}

export function defineGenerator<Data, Level extends LevelDef = LevelDef>(
  def: SampledGeneratorDef<Data, Level>,
): GeneratorDef<Data, Level>
export function defineGenerator<Data, Level extends LevelDef = LevelDef>(
  def: GeneratorDef<Data, Level>,
): GeneratorDef<Data, Level>
export function defineGenerator<Data, Level extends LevelDef = LevelDef>(
  def: GeneratorDef<Data, Level> | SampledGeneratorDef<Data, Level>,
): GeneratorDef<Data, Level> {
  if ('generate' in def) return def
  const attempts = def.attempts ?? SAMPLE_ATTEMPTS
  return {
    ...def,
    generate(level, rng) {
      for (let i = 0; i < attempts; i++) {
        const data = def.candidate(level, rng)
        if (def.check(data, level).length === 0) return data
      }
      return def.fallback(level)
    },
  }
}

export function defineLesson(def: LessonDef): LessonDef {
  return def
}

export function defineSummary(def: SummaryDef): SummaryDef {
  return def
}

export function defineUse(def: UseDef): UseDef {
  return def
}

export function definePack(def: PackDef): PackDef {
  return def
}
