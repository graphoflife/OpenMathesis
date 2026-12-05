import { localize, type Locale } from '@openmathesis/core'
import { skillDef, topicDef } from '../learning/engine.ts'

/** A topic's name in the teacher's language (its id when the pack no longer has it). */
export function topicName(id: string, locale: Locale): string {
  const def = topicDef(id)
  return def ? localize(def.names, locale) : id
}

export function skillName(id: string, locale: Locale): string {
  const def = skillDef(id)
  return def ? localize(def.names, locale) : id
}
