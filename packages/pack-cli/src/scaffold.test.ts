import type { PackDef } from '@openmathesis/pack-sdk'
import { describe, expect, it } from 'vitest'
import { scaffoldTopic, topicFolder, topicGenerators } from './scaffold.ts'

const names = { 'de-CH': 'x', 'fr-CH': 'x', 'it-CH': 'x', en: 'x', rm: 'x' }
const pack = {
  topics: [
    { id: 'geo.angles', area: 'shapes', names, icon: 'x', years: [4, 5], skills: ['geo.angle'] },
  ],
  skills: [
    {
      id: 'geo.angle',
      index: 1,
      topic: 'geo.angles',
      names,
      year: 4.5,
      tier: 'basic',
      kind: 'concept',
      prerequisites: [],
    },
  ],
  generators: [],
} as unknown as PackDef

describe('omp scaffold', () => {
  it('writes a skeleton for every skill of the topic', () => {
    const files = scaffoldTopic(pack, 'geo.angles')
    expect(Object.keys(files).sort()).toEqual([
      'content.ts',
      'generators.ts',
      'lessons.ts',
      'messages.ts',
      'summary.ts',
      'uses.ts',
    ])
    expect(files['generators.ts']).toContain("id: 'geo.angle.basic'")
    expect(files['messages.ts']).toContain("'geo.angle.hint1': 'TODO")
    expect(topicFolder('geo.angles')).toBe('geo-angles')
  })

  it('refuses unknown topics and topics with content', () => {
    expect(() => scaffoldTopic(pack, 'geo.none')).toThrow(/not in the curriculum/)
    const built = {
      ...pack,
      generators: [{ id: 'geo.angle.basic', skill: 'geo.angle' }],
    } as unknown as PackDef
    expect(() => scaffoldTopic(built, 'geo.angles')).toThrow(/already has generators/)
    expect(topicGenerators(built, 'geo-angles')).toEqual(['geo.angle.basic'])
  })
})
