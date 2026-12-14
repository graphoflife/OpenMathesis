import { describe, expect, it } from 'vitest'
import { E, rat, type LocalizedText } from '@openmathesis/core'
import {
  deckGenerator,
  defineDeck,
  defineGenerator,
  definePack,
  localized,
  NO_MESSAGES,
  type CardDef,
  type DeckDef,
  type Messages,
  type PackDef,
} from '@openmathesis/pack-sdk'
import { checkLatex } from '../latex.ts'
import { parseTheoryNote, THEORY_HEADINGS } from '../theory.ts'
import { checkInputUnits, checkPictureInput, validatePack } from './index.ts'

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
    hint: 'Compte : combien ?',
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

  it('checks that factOrder names every fact a level asks (phase 18 C)', () => {
    const ordered = defineGenerator({
      ...add,
      fact: (d: { a: number; b: number }) => `${d.a}+${d.b}`,
      factOrder: () => ['2+2'],
    })
    const pack = makePack()
    const report = validatePack(
      { ...pack, generators: pack.generators.map((g) => (g.id === add.id ? ordered : g)) },
      { seeds: 20, checkLatex, theory: { notes, required: true } },
    )
    expect(report.issues.map((i) => i.message)).toContainEqual(
      expect.stringMatching(/^factOrder lacks /),
    )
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

  it('reports French spacing that text put together outside the messages misses', () => {
    const glued = defineGenerator({
      ...double,
      id: 't.double.glued',
      explain: (d, t) => [
        t.say('hint'),
        { text: `${t.num(2 * d.n)} ?`, spoken: `${t.num(2 * d.n)} ?` },
      ],
    })
    const report = validatePack(makePack({ generators: [add, double, glued] }), {
      seeds: 5,
      locales: ['de-CH', 'fr-CH'],
      checkLatex,
      generators: ['t.double.glued'],
    })
    const french = report.issues.filter((i) => i.message.startsWith('French spacing'))
    expect(french).toHaveLength(1)
    expect(french[0]!.where).toContain('fr-CH')
    expect(french[0]!.level).toBe('warning')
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

  it('checks sort, order, picture options and picture names', () => {
    const fruit = [
      { label: 'Karotte', picture: 'carrot', ground: true },
      { label: 'Apfel', picture: 'apple', ground: false },
      { label: 'Kartoffel', picture: 'potato', ground: true },
      { label: 'Kirschen', picture: 'cherries', ground: false },
    ]
    const sort = defineGenerator({
      id: 't.add.sort',
      skill: 't.add',
      levels,
      generate: (_level, rng) => ({ items: rng.shuffle([0, 1, 2, 3]) }),
      answer: (d) => ({ kind: 'sort', groups: d.items.map((i) => (fruit[i]!.ground ? 0 : 1)) }),
      bugs: (d) => [
        {
          tag: 't.add.swapped',
          answer: { kind: 'sort', groups: d.items.map((i) => (fruit[i]!.ground ? 1 : 0)) },
        },
      ],
      render: (d, t) => ({
        ...t.say('hint'),
        scenes: [{ type: 'picture', pictures: [{ picture: 'seedling' }], label: 'Pflanze' }],
        input: {
          kind: 'sort',
          items: d.items.map((i) => ({ label: fruit[i]!.label, picture: fruit[i]!.picture })),
          groups: [{ label: 'Boden' }, { label: 'Baum', picture: 'tree' }],
        },
      }),
      explain: (_d, t) => [t.say('hint')],
    })
    const order = defineGenerator({
      id: 't.add.order',
      skill: 't.add',
      levels,
      generate: (_level, rng) => ({ shown: rng.shuffle([0, 1, 2]) }),
      // shown[k] is the step at position k; the answer lists positions in step order.
      answer: (d) => ({ kind: 'order', order: [0, 1, 2].map((step) => d.shown.indexOf(step)) }),
      render: (d, t) => ({
        ...t.say('hint'),
        input: {
          kind: 'order',
          items: d.shown.map((step) => ({
            label: ['Ei', 'Küken', 'Huhn'][step]!,
            picture: ['egg', 'chick', 'hen'][step]!,
          })),
        },
      }),
      explain: (_d, t) => [t.say('hint')],
    })
    const choice = defineGenerator({
      id: 't.add.which',
      skill: 't.add',
      levels,
      generate: (_level, rng) => ({ right: rng.int(0, 2) }),
      answer: (d) => ({ kind: 'choice', count: 3, correct: d.right }),
      render: (_d, t) => ({
        ...t.say('hint'),
        input: {
          kind: 'choice',
          options: ['Kuh', 'Huhn', 'Biene'],
          pictures: ['cow', 'hen', 'bee'],
        },
      }),
      explain: (_d, t) => [t.say('hint')],
    })
    const generators = ['t.add.sort', 't.add.order', 't.add.which']
    const good = validatePack(makePack({ generators: [add, double, sort, order, choice] }), {
      seeds: 20,
      checkLatex,
      generators,
    })
    expect(good.issues.filter((i) => i.level === 'error')).toEqual([])

    const broken = defineGenerator({
      ...choice,
      id: 't.add.unicorn',
      render: (_d, t) => ({
        ...t.say('hint'),
        scenes: [{ type: 'picture', pictures: [{ picture: 'unicorn' }], label: 'Einhorn' }],
        input: { kind: 'choice', options: ['Kuh', 'Huhn', 'Biene'], pictures: ['cow', 'hen'] },
      }),
    })
    const bad = validatePack(makePack({ generators: [add, double, broken] }), {
      seeds: 3,
      checkLatex,
      generators: ['t.add.unicorn'],
    })
    const messages = bad.issues.filter((i) => i.level === 'error').map((i) => i.message)
    expect(messages).toContain('picture: "unicorn" is not in the picture set')
    expect(messages).toContain('choice pictures must be parallel to the options')

    const items = [{ label: 'a' }, { label: 'b' }, { label: 'c' }]
    const groups = [{ label: 'x' }, { label: 'y', picture: 'tree' }]
    expect(
      checkPictureInput({ kind: 'sort', items, groups }, { kind: 'sort', groups: [0, 1, 1] }),
    ).toEqual([])
    expect(
      checkPictureInput({ kind: 'sort', items, groups }, { kind: 'sort', groups: [0, 2, 1] }),
    ).toEqual(['a sort answer names a group the input does not have'])
    expect(
      checkPictureInput(
        { kind: 'sort', items: [...items, { label: 'd', picture: 'dragon' }], groups },
        { kind: 'sort', groups: [0, 1, 1] },
      ),
    ).toEqual([
      'sort items: "dragon" is not in the picture set',
      'number of sort items differs from the answer',
    ])
    expect(
      checkPictureInput(
        { kind: 'order', items: items.slice(0, 2) },
        { kind: 'order', order: [1, 0] },
      ),
    ).toEqual(['order items: 3 to 8 needed'])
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

describe('sampling generators (phase 18 E)', () => {
  it('checks that a writing skill follows the cards of a prerequisite deck (phase 18 C)', () => {
    const skill = (id: string, kind: 'fact' | 'procedure', prerequisites: string[]) => ({
      id,
      index: id.length,
      topic: 't.add-topic',
      names: same('x'),
      year: 1.2,
      tier: 'basic' as const,
      kind,
      prerequisites,
    })
    const pack = makePack({
      skills: [
        { ...skill('t.double', 'fact', []) },
        {
          ...skill('t.add', 'procedure', ['t.double']),
          follows: { skill: 't.double', cardPrefix: 'card.' },
        },
      ],
    })
    const report = validatePack(pack, { seeds: 3, locales: ['en'], checkLatex })
    const lines = report.issues.map((i) => `${i.where}: ${i.message}`)
    expect(lines).toEqual(
      expect.arrayContaining([
        'skill t.add: follows: only a fact skill follows the cards of another',
        'skill t.add: follows t.double, but none of its cards starts with "card."',
      ]),
    )
  })

  it("checks every level's fallback", () => {
    const base = makePack()
    const gen = base.generators[0]!
    const pack = makePack({
      generators: [
        {
          ...gen,
          fallback: () => ({ a: 0, b: 0 }),
          check: (d: { a: number }) => (d.a > 0 ? [] : ['a must be positive']),
        },
        ...base.generators.slice(1),
      ],
    })
    const lines = validatePack(pack, { seeds: 2, locales: ['en'] }).issues.map(
      (i) => `${i.where}: ${i.message}`,
    )
    expect(lines).toContain(`generator ${gen.id} · level 0: fallback: a must be positive`)
  })
})

describe('ids and issue kinds (phase 18 E)', () => {
  it('checks every id with the rules of pack-sdk ids.ts', () => {
    const base = makePack()
    const pack = makePack({
      id: 'p',
      areas: [{ ...base.areas[0]!, id: 'Numbers' }],
      topics: [{ ...base.topics[0]!, id: 'NoDots', area: 'Numbers' }],
    })
    const lines = validatePack(pack, { seeds: 1, locales: ['en'] }).issues.map(
      (i) => `${i.where}: ${i.message}`,
    )
    expect(lines).toEqual(
      expect.arrayContaining([
        'pack p: id must be 2–40 lowercase letters, digits and hyphens',
        'area Numbers: id must be lowercase letters, digits and hyphens',
        'topic NoDots: id must be dotted lowercase words',
      ]),
    )
  })

  it('tells what is missing from what is wrong', () => {
    const report = validatePack(makePack(), {
      seeds: 1,
      locales: ['en'],
      theory: { notes: new Map(), required: false },
    })
    const coverage = report.issues.filter((i) => i.kind === 'coverage').map((i) => i.message)
    expect(coverage).toEqual(expect.arrayContaining(['topic t.add-topic has no theory note']))
    expect(report.issues.filter((i) => i.kind === 'content')).toEqual([])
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

describe('decks', () => {
  const card = (id: string, de: string, fact = `${de} lebt auf dem Hof.`): CardDef => ({
    id: `t.card.${id}`,
    picture: id,
    names: localized(de, `${id} fr`, `${id} it`, id, `${id} rm`),
    fact: localized(
      fact,
      'Elle vit à la ferme.',
      'Vive in fattoria.',
      'It lives on the farm.',
      'El viva sin il bain.',
    ),
    village: { item: 'village.item.milk' },
  })
  const deckPack = (deck: DeckDef, extra: Partial<PackDef> = {}) =>
    makePack({
      topics: [
        ...makePack().topics,
        {
          id: 't.animals',
          icon: 'paw',
          area: 'numbers',
          names: same('Tiere'),
          years: [1, 1],
          skills: ['t.animals.names'],
        },
      ],
      skills: [
        ...makePack().skills,
        {
          id: 't.animals.names',
          index: 3,
          topic: 't.animals',
          names: same('Tiere benennen'),
          year: 1.1,
          tier: 'basic',
          kind: 'fact',
          prerequisites: [],
        },
      ],
      generators: [add, double, deckGenerator(deck)],
      decks: [deck],
      ...extra,
    })
  const good = defineDeck({
    id: 't.animals.deck',
    topic: 't.animals',
    skill: 't.animals.names',
    cards: [card('cow', 'Kuh'), card('pig', 'Schwein'), card('hen', 'Huhn')],
  })
  const deckIssues = (pack: PackDef) =>
    validatePack(pack, { seeds: 20, checkLatex })
      .issues.filter((i) => i.level === 'error')
      .map((i) => `${i.where}: ${i.message}`)

  it('accepts a good deck and runs its generator like any other', () => {
    const report = validatePack(deckPack(good), { seeds: 20, checkLatex })
    expect(report.issues.filter((i) => i.level === 'error')).toEqual([])
    expect(report.counts).toMatchObject({ decks: 1, cards: 3 })
    expect(report.stats.filter((s) => s.generator === 't.animals.names.cards')).toHaveLength(3)
  })

  it('finds what is wrong with a deck and its cards', () => {
    const bad = defineDeck({
      id: 't.animals.deck',
      topic: 't.animals',
      skill: 't.add',
      cards: [
        card('cow', 'Kuh', 'Die Kuh gibt Milch, und aus der Milch macht man Käse und Butter.'),
        { ...card('cow', 'Kuh'), id: 't.card.cow' },
        { ...card('unicorn', 'Einhorn'), names: { ...card('x', 'y').names, en: '' } },
      ],
    })
    const pigOnly = defineDeck({ ...good, cards: [card('pig', 'Schwein'), card('hen', 'Schwein')] })
    expect(deckIssues(deckPack(bad))).toEqual(
      expect.arrayContaining([
        'deck t.animals.deck: skill t.add must be of kind fact',
        'deck t.animals.deck: skill t.add is not in topic t.animals',
        'card t.card.cow: duplicate id',
        'card t.card.cow: has the same picture as t.card.cow',
        'card t.card.cow: has the same name in de-CH as t.card.cow: "Kuh"',
        'card t.card.unicorn: picture "unicorn" is not in the picture set',
        'card t.card.unicorn: names: en: empty',
        expect.stringMatching(/^card t\.card\.cow · fact · de-CH: too long for young readers/),
      ]),
    )
    expect(deckIssues(deckPack(pigOnly))).toEqual(
      expect.arrayContaining([
        'deck t.animals.deck: needs at least 3 cards (the wrong options come from the deck)',
        'card t.card.hen: has the same name in de-CH as t.card.pig: "Schwein"',
      ]),
    )
    expect(deckIssues(deckPack(good, { generators: [add, double] }))).toEqual(
      expect.arrayContaining([
        'deck t.animals.deck: has no generator: add deckGenerator(deck) (id t.animals.names.cards)',
      ]),
    )
    const twoSentences = defineDeck({
      ...good,
      cards: [...good.cards.slice(1), card('cow', 'Kuh', 'Die Kuh frisst Gras. Sie gibt Milch.')],
    })
    expect(deckIssues(deckPack(twoSentences))).toEqual(
      expect.arrayContaining([
        expect.stringMatching(/^card t\.card\.cow · fact · de-CH: must be one sentence/),
      ]),
    )
  })
})

describe('language packs', () => {
  const de = (s: string): LocalizedText => ({ 'de-CH': s }) as LocalizedText
  const word = defineGenerator({
    id: 'nl.w.translate',
    skill: 'nl.w',
    levels: [{ b: 0, names: de('Wörter'), needs: { voice: 'nl-NL' } }],
    generate: (_level, rng) => ({ i: rng.int(0, 1) }),
    answer: (d) => ({
      kind: 'text',
      accept: [['het huis', 'de hond'][d.i]!],
      article: {
        article: ['het', 'de'][d.i]!,
        word: ['huis', 'hond'][d.i]!,
        tag: 'nl.w.article',
      },
    }),
    render: (_d, t) => ({ ...t.say('word'), input: { kind: 'text', lang: 'nl-NL' } }),
    explain: (_d, t) => [t.say('word')],
    feedback: (_tag, _d, t) => t.say('word'),
  })
  const tiles = ['Ik', 'heet', 'Anna', 'heisse']
  const sentence = (accept: string[][], input = tiles) =>
    defineGenerator({
      id: 'nl.w.build',
      skill: 'nl.w',
      levels: [{ b: 0, names: de('Sätze') }],
      generate: () => ({}),
      answer: () => ({ kind: 'tiles', tiles, accept }),
      render: (_d, t) => ({ ...t.say('word'), input: { kind: 'tiles', tiles: input, lang: 'nl' } }),
      explain: (_d, t) => [t.say('word')],
    })
  const nlPack = (generators: PackDef['generators'], extra: Partial<PackDef> = {}) =>
    definePack({
      id: 'nl-test',
      version: '1.0.0',
      kind: 'content',
      subject: 'nl',
      locales: ['de-CH'],
      language: { lang: 'nl-NL', autoSpeak: true },
      names: de('Niederländisch'),
      areas: [{ id: 'w', code: 'NL.W', icon: 'x', names: de('Wortschatz') }],
      topics: [
        {
          id: 'nl.t',
          icon: 'chat',
          area: 'w',
          names: de('Wörter'),
          years: [3, 3],
          skills: ['nl.w'],
        },
      ],
      skills: [
        {
          id: 'nl.w',
          index: 1,
          topic: 'nl.t',
          names: de('Wörter'),
          year: 3,
          tier: 'basic',
          kind: 'fact',
          prerequisites: [],
        },
      ],
      generators,
      lessons: [],
      messages: { ...NO_MESSAGES, 'de-CH': { word: 'Übersetze.' } },
      ...extra,
    })
  const errors = (pack: PackDef) =>
    validatePack(pack, { seeds: 10, checkLatex })
      .issues.filter((i) => i.level === 'error')
      .map((i) => `${i.where}: ${i.message}`)

  it('checks only the declared locales and accepts text and tiles answers', () => {
    expect(errors(nlPack([word, sentence([['Ik', 'heet', 'Anna']])]))).toEqual([])
  })

  it('finds broken text, tiles and language declarations', () => {
    const found = errors(
      nlPack([word, sentence([['Ik', 'heet', 'Piet']], ['Ik', 'heet', 'Anna'])], {
        locales: ['de-CH', 'de-CH'],
        language: { lang: 'Dutch' },
      }),
    ).join('\n')
    expect(found).toContain('locales must be distinct app locales')
    expect(found).toContain('language.lang must be a language tag')
    expect(found).toContain('the sentence "Ik heet Piet" cannot be built from the tiles')
  })

  it('rejects input tiles that differ from the answer tiles', () => {
    const many = errors(nlPack([sentence([['Ik', 'heet']], tiles.concat(['a', 'b']))])).join('\n')
    expect(many).toContain('the input tiles differ from the answer tiles')
  })
})
