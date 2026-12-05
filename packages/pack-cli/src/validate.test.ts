import { describe, expect, it } from 'vitest'
import { E, rat, type LocalizedText } from '@openmathesis/core'
import { defineGenerator, definePack, type Messages, type PackDef } from '@openmathesis/pack-sdk'
import { checkLatex } from './latex.ts'
import { parseTheoryNote, THEORY_HEADINGS } from './theory.ts'
import { checkInputUnits, validatePack } from './validate.ts'

const same = (s: string): LocalizedText => ({ 'de-CH': s, 'fr-CH': s, 'it-CH': s, en: s, rm: s })

const levels = [
  { b: -1, names: same('bis 10'), max: 5 },
  { b: 0, names: same('bis 20'), max: 10 },
  { b: 1, names: same('bis 100'), max: 50 },
]

const add = defineGenerator({
  id: 't.add.basic',
  skill: 't.add',
  levels,
  generate: (level, rng) => ({ a: rng.int(2, level.max), b: rng.int(2, level.max) }),
  answer: (d) => ({ kind: 'number', value: rat(d.a + d.b) }),
  bugs: (d) => [{ tag: 't.add.one-more', answer: { kind: 'number', value: rat(d.a + d.b + 1) } }],
  render: (d, t) => ({
    ...t.say('add', { expr: E.add(E.num(d.a), E.num(d.b)) }),
    input: { kind: 'number' },
  }),
  explain: (d, t) => [
    {
      ...t.say('double', { n: d.a }),
      sub: { skill: 't.double', generator: 't.double.basic', data: { n: d.a } },
    },
    {
      ...t.say('result', { expr: E.add(E.num(d.a), E.num(d.b)), r: d.a + d.b }),
      math: t.latex(E.num(d.a + d.b)),
    },
  ],
  hints: (_d, t) => [t.say('hint')],
  feedback: (_tag, _d, t) => t.say('hint'),
})

const double = defineGenerator({
  id: 't.double.basic',
  skill: 't.double',
  levels,
  generate: (level, rng) => ({ n: rng.int(2, level.max) }),
  answer: (d) => ({ kind: 'number', value: rat(2 * d.n) }),
  render: (d, t) => ({ ...t.say('double', { n: d.n }), input: { kind: 'number' } }),
  explain: (d, t) => [t.say('result', { expr: E.add(E.num(d.n), E.num(d.n)), r: 2 * d.n })],
})

const messages: Messages = {
  'de-CH': {
    add: 'Rechne {expr}.',
    double: 'Verdopple {n}.',
    result: '{expr} = {r}',
    hint: 'Zähle weiter.',
  },
  'fr-CH': {
    add: 'Calcule {expr}.',
    double: 'Double {n}.',
    result: '{expr} = {r}',
    hint: 'Compte.',
  },
  'it-CH': {
    add: 'Calcola {expr}.',
    double: 'Raddoppia {n}.',
    result: '{expr} = {r}',
    hint: 'Conta.',
  },
  en: { add: 'Work out {expr}.', double: 'Double {n}.', result: '{expr} = {r}', hint: 'Count on.' },
  rm: { add: 'Quinta {expr}.', double: 'Dubla {n}.', result: '{expr} = {r}', hint: 'Dumbra.' },
}

function makePack(extra: Partial<PackDef> = {}): PackDef {
  return definePack({
    id: 'test-pack',
    version: '1.0.0',
    kind: 'content',
    subject: 'math',
    names: same('Test'),
    areas: [{ id: 'numbers', code: 'MA.1', icon: 'x', names: same('Zahlen') }],
    topics: [
      {
        id: 't.add-topic',
        icon: 'plus',
        area: 'numbers',
        names: same('Addition'),
        years: [1, 2],
        skills: ['t.add', 't.double'],
      },
    ],
    skills: [
      {
        id: 't.double',
        index: 1,
        topic: 't.add-topic',
        names: same('Verdoppeln'),
        year: 1.2,
        tier: 'basic',
        kind: 'fact',
        prerequisites: [],
      },
      {
        id: 't.add',
        index: 2,
        topic: 't.add-topic',
        names: same('Addieren'),
        year: 1.5,
        tier: 'basic',
        kind: 'procedure',
        prerequisites: ['t.double'],
      },
    ],
    generators: [add, double],
    lessons: [
      {
        id: 't.add.lesson',
        skill: 't.add',
        names: same('Addieren'),
        cards: (t) => [
          {
            kind: 'explain',
            said: t.say('hint'),
            scene: { type: 'twenty-frame', counters: [{ count: 5, tone: 'a' }] },
          },
          { kind: 'example', generator: 't.add.basic', level: 0, seed: 'x' },
          { kind: 'practice', generator: 't.add.basic', level: 0, said: t.say('hint') },
        ],
      },
      {
        id: 't.double.lesson',
        skill: 't.double',
        names: same('Verdoppeln'),
        cards: (t) => [
          { kind: 'practice', generator: 't.double.basic', level: 0, said: t.say('hint') },
        ],
      },
    ],
    summaries: [
      {
        topic: 't.add-topic',
        blocks: (t) => [
          { kind: 'heading', said: t.say('hint') },
          { kind: 'rule', said: t.say('hint'), math: '2+3=5' },
          { kind: 'picture', scene: { type: 'twenty-frame', counters: [{ count: 5, tone: 'a' }] } },
          { kind: 'example', generator: 't.add.basic', level: 1, seed: 's' },
          { kind: 'words', items: [{ word: t.say('hint'), meaning: t.say('hint') }] },
        ],
      },
    ],
    uses: [
      {
        id: 't.add-topic.market',
        topic: 't.add-topic',
        years: [1, 2],
        perspective: 'everyday',
        field: 'money',
        card: (t) => ({ who: t.say('hint'), said: t.say('hint') }),
      },
      {
        id: 't.add-topic.baker',
        topic: 't.add-topic',
        years: [1, 9],
        perspective: 'trade',
        field: 'food',
        card: (t) => ({
          who: t.say('hint'),
          said: t.say('hint'),
          model: {
            variable: 'n',
            label: t.say('hint'),
            min: 1,
            max: 10,
            step: 1,
            start: 2,
            lines: [{ label: t.say('hint'), expr: '500 * n', unit: 'g' }],
          },
        }),
      },
    ],
    messages,
    ...extra,
  })
}

const note = [
  '---',
  'topic: t.add-topic',
  'skills: [t.add, t.double]',
  'status: draft',
  '---',
  ...THEORY_HEADINGS.map((h) => `\n## ${h}\n\nText.`),
]
  .join('\n')
  .replace(
    '## 6. Typical mistakes\n\nText.',
    '## 6. Typical mistakes\n\n| Tag | Example |\n|---|---|\n| `t.add.one-more` | 2 + 3 = 6 |',
  )

const notes = new Map([['t-add-topic', note]])

describe('validatePack', () => {
  it('passes a correct pack', () => {
    const report = validatePack(makePack(), {
      seeds: 40,
      checkLatex,
      theory: { notes, required: true },
    })
    expect(report.issues).toEqual([])
    expect(report.counts.instances).toBe(2 * 3 * 40)
    expect(
      report.stats.find((s) => s.generator === 't.double.basic' && s.level === 0)?.distinct,
    ).toBe(4)
  })

  it('finds broken generators', () => {
    const broken = defineGenerator({
      id: 't.add.broken',
      skill: 't.add',
      levels: [{ b: 0, names: same('x') }],
      generate: (_level, rng) => ({
        a: rng.int(1, 3),
        extra: undefined,
        when: rng.next(),
      }),
      answer: (d) => ({ kind: 'number', value: rat(d.a, 3) }),
      bugs: (d) => [
        { tag: 't.add.same', answer: { kind: 'number', value: rat(d.a, 3) } },
        { tag: 'nonsense', answer: { kind: 'number', value: rat(99) } },
      ],
      render: (d, t) => ({ ...t.say('missing.key', { a: d.a }), input: { kind: 'fraction' } }),
      explain: (_d, t) => [
        { text: 'Bad $\\frac{1}$', spoken: '$x$' },
        { ...t.say('hint'), uses: 't.nope' },
      ],
    })
    const report = validatePack(makePack({ generators: [add, double, broken] }), {
      seeds: 5,
      locales: ['de-CH'],
      checkLatex,
      generators: ['t.add.broken'],
    })
    const messagesOf = report.issues.map((i) => i.message)
    expect(messagesOf).toEqual(
      expect.arrayContaining([
        'generated data is not plain JSON',
        'a number answer must be a terminating decimal (use kind "fraction")',
        'bug t.add.same gives the correct answer',
        'bug tag "nonsense" is not <skill id>.<kebab-case description>',
        'render threw: message "missing.key" is missing in de-CH',
        'spoken text contains LaTeX: "$x$"',
        'step uses unknown skill t.nope',
        'has fewer than 3 levels',
      ]),
    )
    expect(messagesOf.some((m) => m.startsWith('LaTeX "\\frac{1}"'))).toBe(true)
  })

  it('checks points, compound answers and units', () => {
    const point = defineGenerator({
      id: 't.add.point',
      skill: 't.add',
      levels,
      generate: (level, rng) => ({ x: rng.int(-level.max, level.max), y: rng.int(1, level.max) }),
      answer: (d) => ({ kind: 'point', x: d.x, y: d.y + 0.5 }),
      bugs: (d) =>
        d.x === d.y + 0.5
          ? []
          : [{ tag: 't.add.swapped', answer: { kind: 'point', x: d.y + 0.5, y: d.x } }],
      render: (d, t) => ({ ...t.say('double', { n: d.x }), input: { kind: 'point' } }),
      explain: (d, t) => [
        { text: `(${t.num(d.x)} | ${t.num(d.y + 0.5)})`, spoken: t.say('hint').spoken },
      ],
    })
    const length = defineGenerator({
      id: 't.add.length',
      skill: 't.add',
      levels,
      generate: (level, rng) => ({ m: rng.int(1, level.max), cm: rng.int(1, 99) }),
      answer: (d) => ({
        kind: 'compound',
        parts: [
          { value: d.m, unit: 'm' },
          { value: d.cm, unit: 'cm' },
        ],
      }),
      render: (d, t) => ({
        ...t.say('double', { n: d.m }),
        input: { kind: 'compound', units: ['m', 'cm'] },
      }),
      explain: (d, t) => [
        { text: `${t.num(d.m)} m ${t.num(d.cm)} cm`, spoken: t.say('hint').spoken },
      ],
    })
    const report = validatePack(makePack({ generators: [add, double, point, length] }), {
      seeds: 20,
      checkLatex,
      generators: ['t.add.point', 't.add.length'],
    })
    expect(report.issues.filter((i) => i.level === 'error')).toEqual([])
    expect(report.issues.map((i) => i.message)).not.toContain(
      'the last step does not show the answer',
    )

    const answer = { kind: 'number', value: rat(5) } as const
    expect(checkInputUnits({ kind: 'number', unit: { text: 'cm' } }, answer)).toEqual([])
    expect(checkInputUnits({ kind: 'number', unit: { text: ' ' } }, answer)).toEqual([
      'the unit must be non-empty plain text',
    ])
    expect(checkInputUnits({ kind: 'fraction', unit: { text: '$m$' } }, answer)).toEqual([
      'the unit must be non-empty plain text',
    ])
    const compound = {
      kind: 'compound',
      parts: [
        { value: 2, unit: 'h' },
        { value: 15, unit: 'min' },
      ],
    } as const
    expect(checkInputUnits({ kind: 'compound', units: ['h', 'min'] }, compound)).toEqual([])
    expect(checkInputUnits({ kind: 'compound', units: ['h'] }, compound)).toEqual([
      'number of compound units differs from the answer parts',
    ])
  })

  it('checks summaries and uses cards', () => {
    const report = validatePack(
      makePack({
        summaries: [
          { topic: 't.add-topic', blocks: () => [] },
          {
            topic: 't.add-topic',
            blocks: () => [{ kind: 'heading', said: { text: 'Addition', spoken: 'Addition' } }],
          },
          {
            topic: 't.nowhere',
            blocks: () => [{ kind: 'example', generator: 't.nope', level: 0, seed: 'x' }],
          },
        ],
        uses: [
          {
            id: 't.add-topic.cook',
            topic: 't.add-topic',
            years: [1, 2],
            perspective: 'everyday',
            field: 'kitchen' as 'food',
            card: (t) => ({
              who: t.say('hint'),
              said: { text: '', spoken: 'x' },
              model: {
                variable: 'n',
                label: t.say('hint'),
                min: 1,
                max: 10,
                step: 4,
                start: 0,
                lines: [
                  { label: t.say('hint'), expr: '3 * m' },
                  { label: t.say('hint'), expr: '1 / (n - 1)' },
                ],
              },
            }),
          },
        ],
      }),
      { seeds: 5, locales: ['de-CH'], checkLatex },
    )
    const lines = report.issues.map((i) => `${i.where}: ${i.message}`)
    expect(lines).toEqual(
      expect.arrayContaining([
        'summary t.add-topic · de-CH: has no blocks',
        'summary t.add-topic: a topic has one summary',
        'summary t.add-topic · de-CH: the first heading repeats the topic name, which is the page title',
        'summary t.nowhere: unknown topic t.nowhere',
        'summary t.nowhere · de-CH: example names unknown generator t.nope',
        'use t.add-topic.cook: unknown field kitchen (see USE_FIELDS)',
        'use t.add-topic.cook · de-CH: text is empty',
        'use t.add-topic.cook · de-CH: model: max − min must be a multiple of step',
        'use t.add-topic.cook · de-CH: model: start must be a slider position',
        'use t.add-topic.cook · de-CH: model: "3 * m" uses m',
        expect.stringMatching(
          /^use t\.add-topic\.cook · de-CH: model: "1 \/ \(n - 1\)" fails at 1/,
        ),
        'topic t.add-topic: has no trade uses card',
      ]),
    )
  })

  it('checks curriculum data and theory notes', () => {
    const pack = makePack({
      skills: [
        {
          id: 't.double',
          index: 1,
          topic: 't.add-topic',
          names: same('x'),
          year: 1.2,
          tier: 'basic',
          kind: 'fact',
          prerequisites: ['t.add'],
        },
        {
          id: 't.add',
          index: 1,
          topic: 't.add-topic',
          names: same('x'),
          year: 1.5,
          tier: 'basic',
          kind: 'procedure',
          prerequisites: ['t.double'],
        },
      ],
    })
    const badNote = note
      .replace('status: draft', 'status: final')
      .replace('## 9. Vocabulary', '## Vocabulary')
    const report = validatePack(pack, {
      seeds: 3,
      locales: ['en'],
      checkLatex,
      theory: {
        notes: new Map([
          ['t-add-topic', badNote],
          ['stray', note],
        ]),
        required: true,
      },
    })
    const lines = report.issues.map((i) => `${i.where}: ${i.message}`)
    expect(lines).toEqual(
      expect.arrayContaining([
        'skill t.add: index 1 is also used by t.double',
        expect.stringMatching(/prerequisite cycle/),
        'theory t-add-topic/theory.md: status must be draft or reviewed',
        'theory t-add-topic/theory.md: heading "## 9. Vocabulary" is missing or out of order',
        'theory stray/theory.md: belongs to no topic of the pack',
      ]),
    )
  })
})

describe('parseTheoryNote', () => {
  it('reads front matter, headings and tags', () => {
    const parsed = parseTheoryNote(note)
    expect(parsed.problems).toEqual([])
    expect(parsed.front).toMatchObject({ topic: 't.add-topic', skills: ['t.add', 't.double'] })
    expect(parsed.tags).toEqual(['t.add.one-more'])
  })
})
