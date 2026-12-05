/**
 * A quest code from the teacher (docs/specs/quests.md section 8): starts the
 * quest in the student's world. Its own module so the code screen loads the
 * world only when a quest code is applied.
 */
import type { QuestCode } from '@openmathesis/engine'
import { reduceWorld, sharedSeed, type WorldState } from '@openmathesis/world'
import type { Profile } from '../data/model.ts'
import { loadWorldState, WORLD } from './content.ts'

/** The world with the teacher's quest started, or undefined if this app does not have the quest. */
export function withQuestCode(
  profile: Profile,
  code: QuestCode,
  day: number,
): WorldState | undefined {
  if (!WORLD.quests.has(code.template)) return undefined
  return reduceWorld(loadWorldState(profile.world), {
    type: 'start-quest',
    template: code.template,
    seed: sharedSeed(code.seed, code.policy, profile.id),
    day,
    shared: { policy: code.policy, code: String(code.seed) },
  })
}
