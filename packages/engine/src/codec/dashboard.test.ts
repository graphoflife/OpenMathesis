import { describe, expect, it } from 'vitest'
import { CURRICULUM, DAY } from '../fixture.test-util.ts'
import type { Level } from '../types.ts'
import {
  activeDayCount,
  classCsv,
  classGrid,
  classView,
  groupSuggestions,
  studentSheet,
  type ScannedStudent,
} from './dashboard.ts'
import { codecIndex, type AttentionItem, type ExportData, type ExportTopic } from './export.ts'

const index = codecIndex(CURRICULUM)
const order = (id: string) => index.topics.findIndex((t) => t.id === id)

const topic = (
  level: Level,
  { help = 1, success = 3 }: { help?: ExportTopic['help']; success?: ExportTopic['success'] } = {},
): ExportTopic => ({ level, inferred: false, help, success })

function exportOf(
  id: string,
  topics: Record<string, ExportTopic>,
  attention: AttentionItem[] = [],
  extra: Partial<ExportData> = {},
): ExportData {
  return {
    v: 2,
    id,
    name: id,
    day: DAY,
    schoolYear: 3,
    challenge: 'balanced',
    locale: 'de-CH',
    activeDays: 0b101,
    minutes7: 30,
    items7: 40,
    rates: { hint: 1, solution: 0, guess: 0, skip: 0 },
    curriculum: index.hash,
    frontier: { numbers: 3 },
    topics,
    attention,
    ...extra,
  }
}

const student = (id: string, ...exports: ExportData[]): ScannedStudent => ({
  id,
  name: id.toUpperCase(),
  exports,
})

/**
 * Ten students of year 3, all still learning t2 (getting there). Six of them
 * struggle in it, three of those also lean on help. One struggles in t1. Skill
 * d is on three attention lists.
 */
function seededClass(): ScannedStudent[] {
  return Array.from({ length: 10 }, (_, i) => {
    const struggles = i < 6
    const attention: AttentionItem[] = i < 3 ? [{ skill: 'd', reason: 'stuck', bug: 77 }] : []
    return student(
      `s${i}`,
      exportOf(
        `s${i}`,
        {
          t1: topic('mastered', { success: i === 9 ? 1 : 3 }),
          t2: topic('gettingThere', {
            success: struggles ? 1 : 2,
            help: struggles && i % 2 === 0 ? 3 : 1,
          }),
          t3: topic('secure'),
        },
        attention,
        i === 8 ? { activeDays: 0 } : {},
      ),
    )
  })
}

describe('dashboard', () => {
  it('names the topic the seeded class struggles in first', () => {
    const view = classView(index, seededClass())
    expect(view.topics[0]!.topic).toBe('t2')
    expect(view.topics[0]!.struggling).toHaveLength(6)
    expect(view.topics[0]!.help).toEqual(['s0', 's2', 's4'])
    // Everybody is still learning t2, which is normal and not the sort key.
    expect(view.topics[0]!.notYet).toBe(10)
    // t1 is hard for one student only: not a class topic.
    expect(view.topics.map((t) => t.topic)).not.toContain('t1')
    expect(view.misconceptions).toEqual([{ skill: 'd', bug: 77, students: ['s0', 's1', 's2'] }])
    expect(view.skills[0]).toEqual({ skill: 'd', students: ['s0', 's1', 's2'], reasons: ['stuck'] })
  })

  it('sorts the grid by need, not by achievement', () => {
    const grid = classGrid(index, seededClass())
    expect(grid.topics).toEqual(['t1', 't2', 't3'].sort((a, b) => order(a) - order(b)))
    expect(
      grid.rows
        .slice(0, 3)
        .map((r) => r.id)
        .sort(),
    ).toEqual(['s0', 's1', 's2'])
    expect(grid.rows.find((r) => r.id === 's8')!.inactive).toBe(true)
  })

  it('suggests small groups that share a gap', () => {
    const groups = groupSuggestions(index, seededClass())
    expect(groups[0]).toEqual({ kind: 'skill', id: 'd', students: ['s0', 's1', 's2'] })
    expect(groups).toContainEqual({
      kind: 'topic',
      id: 't2',
      students: ['s0', 's1', 's2', 's3', 's4', 's5'],
    })
    expect(groupSuggestions(index, seededClass(), 5).some((g) => g.id === 't2')).toBe(false)
  })

  it('shows a student sheet with strengths, struggles and the change since the last scan', () => {
    const before = exportOf('a', { t1: topic('gettingThere'), t2: topic('started') }, [], {
      day: DAY - 7,
    })
    const now = exportOf('a', {
      t1: topic('secure'),
      t2: topic('started', { help: 3, success: 2 }),
      t3: topic('mastered'),
    })
    const sheet = studentSheet(index, student('a', before, now))!
    expect(sheet.strengths).toEqual(['t1', 't3'].sort((a, b) => order(b) - order(a)))
    expect(sheet.struggles).toEqual(['t2'])
    expect(sheet.notYet).toEqual([])
    expect(sheet.changes).toEqual([{ topic: 't1', from: 'gettingThere', to: 'secure' }])
    expect(sheet.active7).toBe(2)
    expect(sheet.scans).toBe(2)
  })

  it('keeps a student from another app version without their topics', () => {
    const other = exportOf('x', { t1: topic('secure') }, [], { curriculum: index.hash ^ 1 })
    const grid = classGrid(index, [student('x', other)])
    expect(grid.rows[0]!.readable).toBe(false)
    expect(grid.rows[0]!.topics).toEqual({})
    expect(studentSheet(index, student('x', other))!.readable).toBe(false)
  })

  it('writes CSV that a spreadsheet cannot run', () => {
    const grid = classGrid(index, [
      student('a', exportOf('a', { t1: topic('secure') })),
      student('b', exportOf('b', { t1: topic('started') })),
    ])
    const csv = classCsv(
      {
        ...grid,
        rows: grid.rows.map((r) => ({
          ...r,
          name: r.id === 'a' ? '=HYPERLINK("x")' : 'Anna, B.',
        })),
      },
      {
        topic: (id) => `Topic ${id}`,
        level: (l) => l,
        header: { name: 'Name', day: 'Day', attention: 'Attention' },
        day: () => '5.12.2026',
      },
    )
    expect(csv).toContain(`"'=HYPERLINK(""x"")"`)
    expect(csv).toContain('"Anna, B."')
    expect(csv.split('\r\n')[0]).toBe('Name,Day,Attention,Topic t1')
  })

  it('counts active days', () => {
    expect(activeDayCount(0b1000_0000_0101)).toBe(2)
    expect(activeDayCount(0b1000_0000_0101, 14)).toBe(3)
  })
})
