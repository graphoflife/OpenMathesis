/**
 * Definition helpers. They return their argument unchanged; their job is type
 * inference (a generator's `Data` type comes from what `generate` returns) and
 * one place for authors to start. All checks live in the validator.
 */
import type { LocalizedText } from '@openmathesis/core'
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

/** A text in the five locales, in the fixed order de-CH, fr-CH, it-CH, en, rm (level names, lesson names, …). */
export function localized(
  de: string,
  fr: string,
  it: string,
  en: string,
  rm: string,
): LocalizedText {
  return { 'de-CH': de, 'fr-CH': fr, 'it-CH': it, en, rm }
}

export function defineTopic(def: TopicDef): TopicDef {
  return def
}

export function defineSkill(def: SkillDef): SkillDef {
  return def
}

export function defineGenerator<Data, Level extends LevelDef = LevelDef>(
  def: GeneratorDef<Data, Level>,
): GeneratorDef<Data, Level> {
  return def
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
