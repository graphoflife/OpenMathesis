import { describe, expect, it } from 'vitest'
import {
  encodeTeacherCode,
  sessionShortCode,
  teacherMessage,
  type TeacherCode,
} from '@openmathesis/engine'
import type { ClassLink, PlaylistRecord } from '../data/model.ts'
import { getCodecIndex } from './exportCode.ts'
import { levelFor, markDone, playlistDone, playlistItem, playlistPlan } from './playlist.ts'
import { newKeyPair, sign, type KeyPair } from './signing.ts'
import { classLinkOf, lessonPlan, readTeacherCode, withTeacherGoals } from './teacherCode.ts'
import { getCurriculum, engineContext } from './engine.ts'
import { newLearner } from '@openmathesis/engine'

const index = getCodecIndex()
const session: TeacherCode = {
  kind: 'S',
  classId: 42,
  mode: 'rounds',
  amount: 10,
  exportAtEnd: true,
  topics: [],
}

async function signed(code: TeacherCode, key: KeyPair) {
  return encodeTeacherCode(code, index, await sign(key, teacherMessage(code, index)))
}

function link(key?: KeyPair, classId = 42): ClassLink {
  return {
    classId,
    label: '5b',
    schoolYear: 5,
    ...(key ? { publicKey: key.publicKey } : {}),
    joinedAt: 0,
  }
}

describe('reading teacher codes', () => {
  it('takes a class code and makes the class link from it', async () => {
    const key = (await newKeyPair())!
    const code: TeacherCode = {
      kind: 'C',
      classId: 42,
      label: '5b',
      schoolYear: 5,
      publicKey: Uint8Array.from(key.publicKey),
      start: { numbers: 4.5 },
    }
    const read = await readTeacherCode(await signed(code, key))
    expect(read.ok).toBe(true)
    if (!read.ok || read.code.kind !== 'C') throw new Error('not a class code')
    expect(read.animal).toBeDefined()
    expect(classLinkOf(read.code, 7)).toEqual({
      classId: 42,
      label: '5b',
      schoolYear: 5,
      publicKey: key.publicKey,
      start: { numbers: 4.5 },
      joinedAt: 7,
    })
  })

  it('needs the class key once the class has one', async () => {
    const key = (await newKeyPair())!
    const other = (await newKeyPair())!
    expect((await readTeacherCode(await signed(session, key), link(key))).ok).toBe(true)
    expect(await readTeacherCode(await signed(session, other), link(key))).toEqual({
      ok: false,
      reason: 'signature',
    })
    expect(await readTeacherCode(encodeTeacherCode(session, index), link(key))).toEqual({
      ok: false,
      reason: 'signature',
    })
    // Without a key in the class, unsigned codes of the class are fine.
    expect((await readTeacherCode(encodeTeacherCode(session, index), link())).ok).toBe(true)
  })

  it('refuses a code of another class, but reads it without a class', async () => {
    const text = encodeTeacherCode(session, index)
    expect(await readTeacherCode(text, link(undefined, 7))).toEqual({
      ok: false,
      reason: 'otherClass',
    })
    expect((await readTeacherCode(text)).ok).toBe(true)
  })

  it('reads the typed short code, without an animal', async () => {
    const short = sessionShortCode(session, index)!
    const read = await readTeacherCode(short.toLowerCase())
    expect(read).toMatchObject({ ok: true, code: { kind: 'S', mode: 'rounds', amount: 10 } })
    expect(read.ok && read.animal).toBeFalsy()
    expect(await readTeacherCode('ZZZZ-ZZZZ')).toEqual({ ok: false, reason: 'misread' })
  })

  it('names what went wrong with other texts', async () => {
    expect(await readTeacherCode('OM1:E0000')).toEqual({ ok: false, reason: 'export' })
    expect(await readTeacherCode('https://example.org')).toEqual({ ok: false, reason: 'notOurs' })
    const text = encodeTeacherCode(session, index)
    const broken = text.slice(0, -2) + (text.endsWith('AA') ? 'BB' : 'AA')
    expect(await readTeacherCode(broken)).toEqual({ ok: false, reason: 'misread' })
  })
})

describe('applying teacher codes', () => {
  it('adds goals once, however often the code is scanned', () => {
    const learner = newLearner(getCurriculum(), engineContext(5))
    const topic = 'frac.add-sub'
    const code: Extract<TeacherCode, { kind: 'G' }> = {
      kind: 'G',
      classId: 42,
      goals: [{ due: 400, topics: [topic] }],
    }
    const once = withTeacherGoals(learner, code, 300)
    const twice = withTeacherGoals(once, code, 301)
    expect(twice.goals).toHaveLength(1)
    expect(twice.goals[0]).toMatchObject({ source: 'teacher', due: 400, topics: [topic] })
  })

  it('turns a session code into the engine plan', () => {
    expect(lessonPlan({ mode: 'timed', amount: 20, topics: [] })).toEqual({
      mode: 'timed',
      minutes: 20,
    })
    const plan = lessonPlan({ mode: 'rounds', amount: 5, topics: ['frac.add-sub'] })
    expect(plan.items).toBe(5)
    expect(plan.skills?.length).toBeGreaterThan(0)
  })
})

describe('playlists', () => {
  const entries = [
    { id: 'frac.add-sub', difficulty: 'easy' as const, count: 3 },
    { id: 'frac.add-sub', difficulty: 'hard' as const, count: 2 },
  ]

  it('maps difficulties to levels', () => {
    expect([levelFor('easy', 4), levelFor('medium', 4), levelFor('hard', 4)]).toEqual([0, 1, 3])
    expect(levelFor('medium', 1)).toBe(0)
  })

  it('gives every device the same problems with the teacher seed', () => {
    const fresh = () => String(Math.random())
    const a = playlistPlan(entries).map((at) => playlistItem(entries, at, 99, fresh))
    const b = playlistPlan(entries).map((at) => playlistItem(entries, at, 99, fresh))
    expect(a).toEqual(b)
    expect(a).toHaveLength(5)
    expect(a[0]!.seed).toBe('99:0:0')
    expect(a[4]!.level).toBeGreaterThanOrEqual(a[0]!.level)
  })

  it('counts progress per entry', () => {
    let record: PlaylistRecord = {
      id: 'p',
      profileId: 'x',
      name: '',
      entries,
      done: [0, 0],
      createdAt: 0,
      updatedAt: 0,
    }
    for (const at of playlistPlan(entries).slice(0, 4)) record = markDone(record, at)
    expect(record.done).toEqual([3, 1])
    expect(playlistDone(record)).toBe(4)
  })
})
