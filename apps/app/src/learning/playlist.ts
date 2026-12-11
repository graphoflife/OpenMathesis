/**
 * Playing a playlist (PLAN.md 8.10): entries in order, each a topic or a skill
 * with a difficulty and a number of problems. The difficulty picks a level of
 * the generator (easy: the first, medium: the middle one, hard: the last).
 * With the teacher's seed every device gets the same problems: skill,
 * generator and numbers follow from seed, entry and position alone.
 */
import { createRng } from '@openmathesis/core'
import { isPracticable, type Difficulty, type PlaylistEntry } from '@openmathesis/engine'
import type { PlaylistRecord } from '../data/model.ts'
import { getCurriculum, topicDef } from './engine.ts'

export interface PlaylistItem {
  /** Index of the entry. */
  readonly entry: number
  /** Position inside the entry. */
  readonly pos: number
  readonly skill: string
  readonly generator: string
  readonly level: number
  /** The instance seed: fixed with the teacher's seed, otherwise absent (a fresh one). */
  readonly seed?: string
}

/** The skills of an entry that have problems: a topic's, or the skill itself. */
export function entrySkills(id: string): string[] {
  const curriculum = getCurriculum()
  const skills = topicDef(id)?.skills ?? [id]
  return skills.filter((s) => isPracticable(curriculum, s))
}

/** The level a difficulty stands for in a generator with `levels` levels. */
export function levelFor(difficulty: Difficulty, levels: number): number {
  if (difficulty === 'easy') return 0
  if (difficulty === 'hard') return levels - 1
  return Math.floor((levels - 1) / 2)
}

/** Every problem of the playlist in order (entries without problems are left out). */
export function playlistPlan(entries: readonly PlaylistEntry[]): { entry: number; pos: number }[] {
  return entries.flatMap((e, entry) =>
    entrySkills(e.id).length ? Array.from({ length: e.count }, (_, pos) => ({ entry, pos })) : [],
  )
}

/** Problems done so far, in the order of `playlistPlan`. */
export function playlistDone(record: Pick<PlaylistRecord, 'entries' | 'done'>): number {
  return playlistPlan(record.entries).filter(({ entry, pos }) => pos < (record.done[entry] ?? 0))
    .length
}

/** The problem at a place of the playlist; `fresh` names the seed when there is no fixed seed. */
export function playlistItem(
  entries: readonly PlaylistEntry[],
  at: { entry: number; pos: number },
  seed: number | undefined,
  fresh: () => string,
): PlaylistItem | undefined {
  const e = entries[at.entry]
  if (!e) return undefined
  const skills = entrySkills(e.id)
  if (!skills.length) return undefined
  const key = seed === undefined ? fresh() : `${seed}:${at.entry}:${at.pos}`
  const rng = createRng(key)
  // Walk through the skills in order, so every skill of a topic comes up.
  const skill = skills[at.pos % skills.length]!
  const info = getCurriculum().skills.get(skill)!
  const generator = rng.pick(info.generators)
  const levels = getCurriculum().generators.get(generator)!.levels.length
  return {
    entry: at.entry,
    pos: at.pos,
    skill,
    generator,
    level: levelFor(e.difficulty, levels),
    ...(seed === undefined ? {} : { seed: key }),
  }
}

/** The record after one more problem at `at`. */
export function markDone(
  record: PlaylistRecord,
  at: { entry: number; pos: number },
): PlaylistRecord {
  const done = record.entries.map((_, i) => record.done[i] ?? 0)
  done[at.entry] = Math.max(done[at.entry] ?? 0, at.pos + 1)
  return { ...record, done }
}

export function isFinished(record: Pick<PlaylistRecord, 'entries' | 'done'>): boolean {
  return playlistDone(record) >= playlistPlan(record.entries).length
}
