/**
 * Writing follows recognising, card by card (PLAN.md 18 C, like a flash-card app): a fact skill that
 * `follows` another one (Dutch "write the word" after "know the picture card") opens as soon as one
 * of the followed skill's cards is known, not only when the whole deck is secure, and asks a new
 * word only once its card is known (also a fact about it: its article, its plural). Words without a
 * card are free.
 */
import { factKey } from './facts.ts'
import type { Curriculum, LearnerState } from './types.ts'

/** The card facts the generators of a skill ask (`LevelInfo.facts`). */
function cardFacts(curriculum: Curriculum, skill: string): Set<string> {
  const out = new Set<string>()
  for (const id of curriculum.skills.get(skill)?.generators ?? []) {
    for (const level of curriculum.generators.get(id)?.levels ?? []) {
      for (const fact of level.facts ?? []) out.add(fact)
    }
  }
  return out
}

/** Whether a card of `skill` was recalled right at the first try once (`FactState.known`). */
const isKnown = (learner: LearnerState, skill: string, card: string): boolean =>
  learner.facts[factKey(skill, card)]?.known !== undefined

/**
 * Followed skills that count as met for the prerequisite check, on top of the satisfied ones:
 * those with at least one known card, for a skill that follows them.
 */
export function openedByCards(curriculum: Curriculum, learner: LearnerState): Set<string> {
  const out = new Set<string>()
  for (const info of curriculum.skills.values()) {
    const f = info.follows
    if (!f || out.has(f.skill)) continue
    const prefix = `${f.skill}|${f.cardPrefix}`
    for (const [key, state] of Object.entries(learner.facts)) {
      if (state.known !== undefined && key.startsWith(prefix)) {
        out.add(f.skill)
        break
      }
    }
  }
  return out
}

/**
 * The card of a fact: `${cardPrefix}${fact}`, or of one of the fact's dotted parts, so a fact
 * about a word (`article.huis`, `huis.plural`) waits for the word's card. Undefined: no card.
 */
function cardOf(cards: ReadonlySet<string>, prefix: string, fact: string): string | undefined {
  for (const part of [fact, ...fact.split('.')]) {
    if (cards.has(`${prefix}${part}`)) return `${prefix}${part}`
  }
  return undefined
}

/**
 * Which facts of `skill` may be asked as new: all of them, unless the skill follows a deck; then
 * those whose card is known, and those without a card.
 */
export function newFactAllowed(
  curriculum: Curriculum,
  learner: LearnerState,
  skill: string,
): ((fact: string) => boolean) | undefined {
  const f = curriculum.skills.get(skill)?.follows
  if (!f) return undefined
  const cards = cardFacts(curriculum, f.skill)
  return (fact) => {
    const card = cardOf(cards, f.cardPrefix, fact)
    return card === undefined || isKnown(learner, f.skill, card)
  }
}
