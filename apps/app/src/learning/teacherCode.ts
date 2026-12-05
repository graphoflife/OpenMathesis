/**
 * A teacher's code on the student's device (PLAN.md 10.1, 8.4, 8.9, 8.10).
 *
 * Rules: a class code (C) is the anchor and is always read (the student
 * confirms it after comparing the animal). A session, goal or playlist code
 * of the class the profile belongs to must carry a valid signature when the
 * class code brought the teacher's key; a code of another class is refused
 * while the profile belongs to a class. Without a class, such codes are read
 * unsigned: they can only start practice or add goals, and the animal shows
 * whether it is the code on the projector.
 */
import {
  checkAnimal,
  CodecError,
  codeAnimalKey,
  decodeTeacherCode,
  kindOf,
  playlistAnimalKey,
  readSessionShortCode,
  type CheckAnimal,
  type Goal,
  type LearnerState,
  type SessionPlan,
  type TeacherCode,
} from '@openmathesis/engine'
import type { ClassLink } from '../data/model.ts'
import { getCodecIndex } from './exportCode.ts'
import { entrySkills } from './playlist.ts'
import { verify } from './signing.ts'

export type ReadFailure =
  /** A student's export code, held under the wrong camera. */
  | 'export'
  /** Not one of our codes. */
  | 'notOurs'
  /** Damaged or misread. */
  | 'misread'
  /** From a newer app or another curriculum. */
  | 'version'
  /** A code of another class than the profile's. */
  | 'otherClass'
  /** Unsigned or wrongly signed although the class has a key. */
  | 'signature'
  /** A personal code for another student, or without a class. */
  | 'otherStudent'

export type Received =
  | {
      readonly ok: true
      readonly code: TeacherCode
      /** The check animal; absent for a typed short code (its check characters do that job). */
      readonly animal?: CheckAnimal
    }
  | { readonly ok: false; readonly reason: ReadFailure }

/** A code that looks like a typed short session code ("2J00-06NK"). */
export function looksShort(text: string): boolean {
  return /^[0-9A-Za-z]{4}[\s-]?[0-9A-Za-z]{4}$/.test(text.trim())
}

/** Reads a scanned or pasted code, or a typed short session code, for this profile. */
export async function readTeacherCode(
  text: string,
  link?: ClassLink,
  profileId?: string,
): Promise<Received> {
  const index = getCodecIndex()
  const clean = text.trim()
  if (looksShort(clean)) {
    try {
      const session = readSessionShortCode(clean, index)
      return { ok: true, code: { kind: 'S', classId: link?.classId ?? 0, ...session } }
    } catch (error) {
      if (error instanceof CodecError) return { ok: false, reason: 'misread' }
      throw error
    }
  }
  const kind = kindOf(clean)
  if (kind === 'E') return { ok: false, reason: 'export' }
  if (!kind) return { ok: false, reason: 'notOurs' }
  let read
  try {
    read = decodeTeacherCode(clean, index)
  } catch (error) {
    if (error instanceof CodecError) {
      return { ok: false, reason: error.reason === 'version' ? 'version' : 'misread' }
    }
    throw error
  }
  const { code } = read
  // A personal code needs the class (and its key) and this very profile.
  if (code.kind === 'R' && (!link || code.student !== profileId)) {
    return { ok: false, reason: link ? 'otherStudent' : 'otherClass' }
  }
  if (code.kind === 'C') {
    // A signed class code must be signed with the key it carries.
    if (read.signature && code.publicKey) {
      const ok = await verify([...code.publicKey], read.message, read.signature)
      if (!ok) return { ok: false, reason: 'signature' }
    }
  } else if (link) {
    if (code.classId !== link.classId) return { ok: false, reason: 'otherClass' }
    if (link.publicKey) {
      if (!read.signature) return { ok: false, reason: 'signature' }
      if (!(await verify(link.publicKey, read.message, read.signature))) {
        return { ok: false, reason: 'signature' }
      }
    }
  }
  const animal = checkAnimal(
    code.kind === 'P' ? playlistAnimalKey(code.entries) : codeAnimalKey(read),
  )
  return { ok: true, code, animal }
}

/** The class link a class code sets. */
export function classLinkOf(code: Extract<TeacherCode, { kind: 'C' }>, at: number): ClassLink {
  return {
    classId: code.classId,
    label: code.label,
    schoolYear: code.schoolYear,
    ...(code.publicKey ? { publicKey: [...code.publicKey] } : {}),
    ...(Object.keys(code.start).length ? { start: { ...code.start } } : {}),
    joinedAt: at,
  }
}

/** The learner with the goals of a goal code (replacing earlier ones of the same topics and day). */
export function withTeacherGoals(
  learner: LearnerState,
  code: Extract<TeacherCode, { kind: 'G' }>,
  day: number,
): LearnerState {
  const goals: Goal[] = code.goals.map((g) => ({
    id: `teacher.${code.classId}.${g.topics.join('+')}.${g.due}`,
    topics: [...g.topics],
    ...(g.skills ? { skills: [...g.skills] } : {}),
    due: g.due,
    source: 'teacher',
    created: day,
  }))
  const ids = new Set(goals.map((g) => g.id))
  return { ...learner, goals: [...learner.goals.filter((g) => !ids.has(g.id)), ...goals] }
}

/** The engine's plan for a class session. */
export function lessonPlan(
  code: Pick<Extract<TeacherCode, { kind: 'S' }>, 'mode' | 'amount' | 'topics'>,
): SessionPlan {
  const skills = [...new Set(code.topics.flatMap(entrySkills))]
  return {
    mode: code.mode,
    ...(code.mode === 'timed' ? { minutes: code.amount } : {}),
    ...(code.mode === 'rounds' ? { items: code.amount } : {}),
    ...(skills.length ? { skills } : {}),
  }
}
