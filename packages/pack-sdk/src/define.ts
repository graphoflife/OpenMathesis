/**
 * Definition helpers. They return their argument unchanged; their job is type
 * inference (a generator's `Data` type comes from what `generate` returns) and
 * one place for authors to start. All checks live in the validator.
 */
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
