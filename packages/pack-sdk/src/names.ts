/**
 * First names for word problems (PLAN.md 7.7): common in all language regions
 * of Switzerland and in families who came from elsewhere. Names work unchanged
 * in all five languages; the gender is for grammar (pronouns, agreement) in
 * messages: `{gender, select, f {sie} m {er} other {…}}`.
 *
 * Generators store the person in their data, so an instance keeps its names
 * even if this pool changes.
 */
import type { Rng } from '@openmathesis/core'

export type Gender = 'f' | 'm'

export interface Person {
  readonly name: string
  readonly gender: Gender
}

const f = (name: string): Person => ({ name, gender: 'f' })
const m = (name: string): Person => ({ name, gender: 'm' })

export const PEOPLE: readonly Person[] = [
  f('Lena'),
  f('Mia'),
  f('Elif'),
  f('Chiara'),
  f('Ladina'),
  f('Nora'),
  f('Aylin'),
  f('Amira'),
  f('Sofia'),
  f('Zoé'),
  f('Emma'),
  f('Alessia'),
  f('Seraina'),
  f('Yara'),
  f('Ivana'),
  f('Mei'),
  f('Selin'),
  f('Leonie'),
  m('Luca'),
  m('Noah'),
  m('Arben'),
  m('Gian'),
  m('Samuel'),
  m('Jonas'),
  m('Leandro'),
  m('Matteo'),
  m('Nils'),
  m('Louis'),
  m('Liam'),
  m('Dario'),
  m('Flurin'),
  m('Luan'),
  m('Kofi'),
  m('Elias'),
  m('Tenzin'),
  m('Malik'),
]

/** `count` different people. */
export function pickPeople(rng: Rng, count: number): Person[] {
  return rng.sample(PEOPLE, count)
}

/** One person. */
export function pickPerson(rng: Rng): Person {
  return rng.pick(PEOPLE)
}
