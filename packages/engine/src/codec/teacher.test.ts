import fc from 'fast-check'
import { encode } from 'uqr'
import { describe, expect, it } from 'vitest'
import { CURRICULUM } from '../fixture.test-util.ts'
import { CodecError } from './errors.ts'
import { codecIndex } from './export.ts'
import { MAX_CODE_CHARS, QR_ECC, QR_MAX_VERSION } from './frame.ts'
import {
  ANIMAL_COLORS,
  checkAnimal,
  codeAnimalKey,
  decodeTeacherCode,
  encodeTeacherCode,
  playlistAnimalKey,
  readSessionShortCode,
  sessionShortCode,
  teacherMessage,
  type TeacherCode,
} from './teacher.ts'

const index = codecIndex(CURRICULUM)
const topics = index.topics.map((t) => t.id)
const skills = index.skills
const key = Uint8Array.from({ length: 32 }, (_, i) => i * 7)
/** n ids, repeating the list when it is shorter (sizes as with the full curriculum). */
const fill = (list: readonly string[], n: number) =>
  Array.from({ length: n }, (_, i) => list[i % list.length]!)
const signature = Uint8Array.from({ length: 64 }, (_, i) => 255 - i)

const examples: TeacherCode[] = [
  { kind: 'R', classId: 3, student: '0a1b2c3d4e5f', skipLimit: 2 },
  { kind: 'R', classId: 3, student: 'ffffffffffff', skipLimit: 0 },
  {
    kind: 'C',
    classId: 0xdeadbeef,
    label: '5b Schulhaus',
    schoolYear: 5,
    publicKey: key,
    start: { [index.areas[0]!]: 4.75 },
  },
  { kind: 'C', classId: 1, label: '', schoolYear: 0, start: {} },
  {
    kind: 'S',
    classId: 7,
    mode: 'timed',
    amount: 20,
    exportAtEnd: true,
    topics: topics.slice(0, 2),
  },
  { kind: 'S', classId: 7, mode: 'endless', amount: 0, exportAtEnd: false, topics: [] },
  {
    kind: 'G',
    classId: 9,
    goals: [
      { due: 20600, topics: topics.slice(0, 1) },
      { due: 20650, topics: topics.slice(1, 3), skills: skills.slice(0, 2) },
    ],
  },
  {
    kind: 'P',
    classId: 9,
    name: 'Wochenplan 12',
    seed: 123456,
    entries: [
      { id: topics[0]!, difficulty: 'easy', count: 5 },
      { id: skills[3]!, difficulty: 'hard', count: 31 },
    ],
  },
  {
    kind: 'Q',
    classId: 9,
    template: 'village.quest.birthday-cake',
    seed: 0xfeedbeef,
    policy: 'same',
    goal: 20,
    picture: 3,
  },
  { kind: 'Q', classId: 9, template: 'a.b', seed: 0, policy: 'own', goal: 0, picture: 0 },
]

describe('teacher codes', () => {
  it('round-trip, signed and unsigned', () => {
    for (const code of examples) {
      const plain = decodeTeacherCode(encodeTeacherCode(code, index), index)
      expect(plain.code).toEqual(code)
      expect(plain.signature).toBeUndefined()
      const signed = decodeTeacherCode(encodeTeacherCode(code, index, signature), index)
      expect(signed.code).toEqual(code)
      expect(signed.signature).toEqual(signature)
      expect(signed.message).toEqual(teacherMessage(code, index))
    }
  })

  it('round-trip random sessions and playlists', () => {
    const topic = fc.constantFrom(...topics)
    fc.assert(
      fc.property(
        fc.uniqueArray(topic, { maxLength: 15 }),
        fc.integer({ min: 5, max: 45 }),
        fc.boolean(),
        (ts, amount, exportAtEnd) => {
          const code: TeacherCode = {
            kind: 'S',
            classId: 3,
            mode: 'timed',
            amount,
            exportAtEnd,
            topics: ts,
          }
          expect(decodeTeacherCode(encodeTeacherCode(code, index), index).code).toEqual(code)
        },
      ),
    )
  })

  it('the largest codes still fit one QR code of version 12', () => {
    const big: TeacherCode[] = [
      {
        kind: 'G',
        classId: 0xffffffff,
        goals: Array.from({ length: 7 }, (_, i) => ({
          due: 20600 + i,
          topics: fill(topics, 15),
          skills: fill(skills, 31),
        })),
      },
      {
        kind: 'P',
        classId: 0xffffffff,
        name: 'ÄÖÜäöüéèàç',
        seed: 0xffffffff,
        entries: Array.from({ length: 31 }, (_, i) => ({
          id: fill(skills, 31)[i]!,
          difficulty: 'medium' as const,
          count: 31,
        })),
      },
    ]
    for (const code of big) {
      let text: string
      try {
        text = encodeTeacherCode(code, index, signature)
      } catch {
        // Too many goals with every skill do not fit signed: the composer limits them.
        text = encodeTeacherCode(code, index)
      }
      expect(text.length).toBeLessThanOrEqual(MAX_CODE_CHARS)
      expect(encode(text, { ecc: QR_ECC }).version).toBeLessThanOrEqual(QR_MAX_VERSION)
    }
    // A typical signed goal code is small.
    const goal = encodeTeacherCode(examples[4]!, index, signature)
    expect(goal.length).toBeLessThan(160)
  })

  it('refuse other app versions, other kinds and damaged codes', () => {
    const text = encodeTeacherCode(examples[2]!, index)
    const other = { ...index, hash: index.hash ^ 1 }
    expect(() => decodeTeacherCode(text, other)).toThrow(CodecError)
    expect(() => decodeTeacherCode(text, index, ['G'])).toThrow(/kind/)
    const broken = text.slice(0, -2) + (text.endsWith('00') ? '11' : '00')
    expect(() => decodeTeacherCode(broken, index)).toThrow(CodecError)
  })
})

describe('short session code', () => {
  it('round-trips and reads with typos in the grouping', () => {
    const session = {
      mode: 'rounds' as const,
      amount: 12,
      exportAtEnd: true,
      topics: topics.slice(2, 5),
    }
    const short = sessionShortCode(session, index)!
    expect(short).toMatch(/^[0-9A-Z]{4}-[0-9A-Z]{4}$/)
    expect(readSessionShortCode(short, index)).toEqual(session)
    expect(readSessionShortCode(short.toLowerCase().replace('-', ' '), index)).toEqual(session)
  })

  it('catches a wrong character and another app version', () => {
    const short = sessionShortCode(
      { mode: 'timed', amount: 15, exportAtEnd: false, topics: [] },
      index,
    )!
    const typo = (short[0] === 'A' ? 'B' : 'A') + short.slice(1)
    expect(() => readSessionShortCode(typo, index)).toThrow(CodecError)
    expect(() => readSessionShortCode(short, { ...index, hash: index.hash + 1 })).toThrow(
      CodecError,
    )
  })

  it('has no room for more than three topics', () => {
    expect(
      sessionShortCode(
        { mode: 'timed', amount: 15, exportAtEnd: false, topics: fill(topics, 4) },
        index,
      ),
    ).toBeUndefined()
  })
})

describe('check animal', () => {
  it('is the same for the same code and varies between codes', () => {
    const read = decodeTeacherCode(encodeTeacherCode(examples[2]!, index), index)
    expect(checkAnimal(codeAnimalKey(read))).toEqual(checkAnimal(codeAnimalKey(read)))
    const animals = new Set(
      Array.from({ length: 200 }, (_, i) => JSON.stringify(checkAnimal(`code ${i}`))),
    )
    expect(animals.size).toBeGreaterThan(150)
    for (let i = 0; i < 50; i++) {
      const a = checkAnimal(`x${i}`)
      expect(a.accent).not.toBe(a.body)
      expect(a.body).toBeLessThan(ANIMAL_COLORS)
    }
  })

  it('of a playlist ignores its name and seed', () => {
    const p = examples.find((e) => e.kind === 'P') as Extract<TeacherCode, { kind: 'P' }>
    expect(playlistAnimalKey(p.entries)).toBe(playlistAnimalKey([...p.entries]))
    expect(playlistAnimalKey(p.entries)).not.toBe(playlistAnimalKey(p.entries.slice(1)))
  })
})
