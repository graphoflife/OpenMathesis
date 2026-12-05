/**
 * Naming a misconception for the teacher. The export carries only a 16-bit
 * hash of the tag (docs/specs/export-codec.md); the teacher's device finds the
 * tag among the bugs its own generators produce and shows the feedback the
 * app gives a student for it, in the teacher's language. Instances are
 * generated on demand and cached; the search is small (a skill's generators,
 * all levels, a dozen seeds).
 */
import type { Locale } from '@openmathesis/core'
import { hash16 } from '@openmathesis/engine'
import { mathPack } from '@openmathesis/pack-math-ch'
import { generateInstance, packToolkit, type Said } from '@openmathesis/pack-sdk'
import { GENERATORS } from '../learning/engine.ts'

const SEEDS = 12
const cache = new Map<string, Said | null>()

export function misconceptionExample(skill: string, bug: number, locale: Locale): Said | undefined {
  const key = `${locale}|${skill}|${bug}`
  const hit = cache.get(key)
  if (hit !== undefined) return hit ?? undefined
  const toolkit = packToolkit(mathPack, locale)
  let found: Said | undefined
  search: for (const gen of GENERATORS.values()) {
    if (gen.skill !== skill || !gen.feedback) continue
    for (let level = 0; level < gen.levels.length; level++) {
      for (let seed = 0; seed < SEEDS; seed++) {
        const instance = generateInstance(gen, level, `misconception-${seed}`)
        const tag = (gen.bugs?.(instance.data) ?? []).find((b) => hash16(b.tag) === bug)?.tag
        if (!tag) continue
        found = gen.feedback(tag, instance.data, toolkit)
        if (found) break search
      }
    }
  }
  cache.set(key, found ?? null)
  return found
}
