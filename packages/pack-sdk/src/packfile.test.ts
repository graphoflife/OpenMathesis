import { describe, expect, it } from 'vitest'
import { rat } from '@openmathesis/core'
import { defineGenerator, definePack } from './define.ts'
import { packFileOf, packFromFile, type GeneratorRuntime, type PackFile } from './packfile.ts'
import { packToolkit } from './instance.ts'

const text = (s: string) => ({ 'de-CH': s, 'fr-CH': s, 'it-CH': s, en: s, rm: s })
const said = (s: string) => ({ text: s, spoken: s })

const gen = defineGenerator({
  id: 'test.one',
  skill: 'test.one',
  levels: [{ b: 0, names: text('L') }],
  generate: () => ({ n: 1 }),
  answer: (d) => ({ kind: 'number', value: rat(d.n) }),
  hints: () => [],
  render: () => ({ ...said('1?'), input: { kind: 'number' } }),
  explain: () => [],
})

// Every optional plain field set, so a field the file drops shows up here.
const pack = definePack({
  id: 'roundtrip',
  version: '1.2.3',
  kind: 'content',
  subject: 'dutch',
  names: text('Round trip'),
  locales: ['de-CH', 'en'],
  language: { lang: 'nl-NL', autoSpeak: true },
  areas: [{ id: 'a', code: 'NL.1', names: text('A'), icon: 'chat' }],
  topics: [
    { id: 't', area: 'a', names: text('T'), icon: 'chat', years: [1, 2], skills: ['test.one'] },
  ],
  skills: [
    {
      id: 'test.one',
      index: 1,
      topic: 't',
      names: text('S'),
      year: 1,
      tier: 'basic',
      kind: 'procedure',
      prerequisites: [],
    },
  ],
  generators: [gen],
  lessons: [{ id: 'test.one.lesson', skill: 'test.one', names: text('Les'), cards: () => [] }],
  summaries: [{ topic: 't', blocks: () => [] }],
  uses: [
    {
      id: 'test.use',
      topic: 't',
      years: [1, 2],
      perspective: 'everyday',
      field: 'home',
      card: (t) => ({ who: said(t.locale), said: said('x') }),
    },
  ],
  decks: [
    {
      id: 'test.deck',
      topic: 't',
      skill: 'test.one',
      cards: ['a', 'b', 'c'].map((c) => ({
        id: `test.card.${c}`,
        picture: c,
        names: text(c),
        fact: text(c),
      })),
    },
  ],
  messages: { 'de-CH': {}, 'fr-CH': {}, 'it-CH': {}, en: {}, rm: {} },
})

const runtime: GeneratorRuntime = { generate: () => ({ n: 1 }), call: () => null }

describe('pack files (phase 18 E)', () => {
  it('keep every plain field of the pack on the way there and back', () => {
    const file = JSON.parse(JSON.stringify(packFileOf(pack, { license: 'CC-BY-4.0' }))) as PackFile
    const back = packFromFile(file, runtime)
    const { generators, lessons, summaries, uses, ...data } = pack
    const {
      generators: backGenerators,
      lessons: backLessons,
      summaries: backSummaries,
      uses: backUses,
      ...backData
    } = back
    expect(backData).toEqual(data)
    expect(backGenerators.map((g) => [g.id, g.skill, g.levels, typeof g.hints])).toEqual(
      generators.map((g) => [g.id, g.skill, g.levels, typeof g.hints]),
    )
    const t = packToolkit(back, 'en')
    expect(backLessons.map((l) => ({ ...l, cards: l.cards(t) }))).toEqual(
      lessons.map((l) => ({ ...l, cards: l.cards(t) })),
    )
    expect(backSummaries?.map((s) => s.topic)).toEqual(summaries?.map((s) => s.topic))
    expect(backUses?.map((u) => ({ ...u, card: u.card(t) }))).toEqual(
      uses?.map((u) => ({ ...u, card: u.card(t) })),
    )
  })
})
