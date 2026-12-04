import { describe, expect, it } from 'vitest'
import { E, rat, type LocalizedText } from '@openmathesis/core'
import { defineGenerator, definePack, type Messages } from '@openmathesis/pack-sdk'
import { reviewSheet } from './review.ts'

const text = (de: string, fr: string): LocalizedText => ({
  'de-CH': de,
  'fr-CH': fr,
  'it-CH': de,
  en: de,
  rm: de,
})

const add = defineGenerator({
  id: 't.add.basic',
  skill: 't.add',
  levels: [
    { b: -1, names: text('bis 10', 'jusqu’à 10') },
    { b: 0, names: text('bis 20', 'jusqu’à 20') },
    { b: 1, names: text('bis 100', 'jusqu’à 100'), extended: true },
  ],
  generate: (_level, rng) => ({ a: rng.int(2, 9), b: rng.int(2, 9) }),
  answer: (d) => ({ kind: 'number', value: rat(d.a + d.b) }),
  bugs: (d) => [{ tag: 't.add.one-more', answer: { kind: 'number', value: rat(d.a + d.b + 1) } }],
  render: (d, t) => ({
    ...t.say('add', { expr: E.add(E.num(d.a), E.num(d.b)) }),
    input: { kind: 'number' },
  }),
  explain: (d, t) => [t.say('result', { r: d.a + d.b })],
  hints: (_d, t) => [t.say('hint')],
  feedback: (_tag, _d, t) => t.say('hint'),
})

const de = { add: 'Rechne {expr}.', result: 'Das gibt {r}.', hint: 'Zähle weiter.' }
const fr = { add: 'Calcule {expr}.', result: 'Cela fait {r}.', hint: 'Continue à compter.' }
const messages: Messages = { 'de-CH': de, 'fr-CH': fr, 'it-CH': de, en: de, rm: de }

const pack = definePack({
  id: 'test-pack',
  version: '1.0.0',
  kind: 'content',
  subject: 'math',
  names: text('Test', 'Test'),
  areas: [{ id: 'numbers', code: 'MA.1', icon: 'x', names: text('Zahlen', 'Nombres') }],
  topics: [
    {
      id: 't.topic',
      icon: 'plus',
      area: 'numbers',
      names: text('Addieren', 'Additionner'),
      years: [1, 2],
      skills: ['t.add'],
    },
  ],
  skills: [
    {
      id: 't.add',
      index: 1,
      topic: 't.topic',
      names: text('Plus', 'Plus'),
      year: 1.2,
      tier: 'basic',
      kind: 'procedure',
      prerequisites: [],
    },
  ],
  generators: [add],
  lessons: [
    {
      id: 't.add.count-on',
      skill: 't.add',
      names: text('Weiterzählen', 'Compter plus loin'),
      cards: (t) => [
        { kind: 'explain', said: t.say('hint') },
        { kind: 'example', generator: 't.add.basic', level: 0, seed: 'x' },
      ],
    },
  ],
  summaries: [
    { topic: 't.topic', blocks: (t) => [{ kind: 'rule', said: t.say('hint'), math: '2+3=5' }] },
  ],
  uses: [
    {
      id: 't.topic.market',
      topic: 't.topic',
      years: [1, 2],
      perspective: 'everyday',
      field: 'money',
      card: (t) => ({ who: t.say('hint'), said: t.say('hint') }),
    },
  ],
  messages,
})

describe('review sheet', () => {
  const html = reviewSheet(pack, {
    locale: 'fr-CH',
    ui: { locale: { 'common.back': 'Retour' }, compare: { 'common.back': 'Zurück' } },
  })

  it('is a complete document in the reviewed language', () => {
    expect(html.startsWith('<!doctype html><html lang="fr-CH">')).toBe(true)
    expect(html.endsWith('</body></html>')).toBe(true)
    expect(html).toContain('fr-CH ↔ de-CH')
  })

  it('shows every level, the lesson, the summary, the uses card and both catalogs', () => {
    expect(html).toContain('jusqu’à 10')
    expect(html).toContain('jusqu’à 100 *')
    expect(html).toContain('Calcule')
    expect(html).toContain('Rechne')
    expect(html).toContain('t.add.count-on')
    expect(html).toContain('<h3>Summary</h3>')
    expect(html).toContain('everyday · money · 1–2')
    expect(html).toContain('Continue à compter.')
    expect(html).toContain('<code>common.back</code>')
  })

  it('renders math as MathML and escapes text', () => {
    expect(html).toContain('<math')
    expect(html).not.toContain('$')
  })

  it('compares German with English', () => {
    expect(reviewSheet(pack, { locale: 'de-CH' })).toContain('de-CH ↔ en')
  })
})
