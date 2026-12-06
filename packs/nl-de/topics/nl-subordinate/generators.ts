/**
 * Generators of nl.subordinate (theory.md sections 3, 6 and 7):
 * - nl.subordinate.conjunctions.basic (fact per conjunction): a Dutch sentence
 *   with a gap and its German, the conjunction chosen from three (`choice`):
 *   level 1 dat, omdat, want; level 2 als, toen, of; level 3 terwijl, tijdens,
 *   zodat, wanneer; level 4 (extension) hoewel, voordat, nadat; level 5 the
 *   word typed (`text`).
 * - nl.subordinate.order.basic: the subordinate clause built from tiles after
 *   its main clause (`tiles`): level 1 one verb, little in between; level 2 time
 *   and place before the verb; level 3 separable verbs and want (main-clause
 *   order); level 4 the clause in front, the whole sentence with inversion;
 *   level 5 typed (`text`).
 * - nl.subordinate.clusters.basic: two or three verbs at the end (`tiles`):
 *   level 1 modal + infinitive; level 2 the perfect, both orders; level 3 zal
 *   and gaan; level 4 three verbs (heeft moeten werken); level 5 typed.
 */
import type { AnswerValue } from '@openmathesis/core'
import {
  defineGenerator,
  distinctBugs,
  untranslated,
  type BugDef,
  type LevelDef,
  type Said,
  type Toolkit,
} from '@openmathesis/pack-sdk'
import {
  answerWords,
  asSentence,
  capital,
  clauseWords,
  clusterById,
  CLUSTERS,
  CONJ_ITEMS,
  CONJ_MEANING,
  CONJ_MISTAKES,
  CONJ_RULE,
  conjById,
  GERMAN_CONJ,
  isFronted,
  mainFirstWords,
  NL,
  ORDER,
  orderById,
  type Clause,
  type ClusterClause,
  type ClusterKind,
  type ConjGroup,
  type OrderGroup,
} from './data.ts'

const C = 'nl.subordinate.conjunctions'
const O = 'nl.subordinate.order'
const V = 'nl.subordinate.clusters'

const nl = (t: Toolkit, words: readonly string[] | string): Said =>
  t.foreign(NL, typeof words === 'string' ? words : words.join(' '))
const text = (s: string): AnswerValue => ({ kind: 'text', text: s })
const tilesValue = (words: readonly string[]): AnswerValue => ({ kind: 'tiles', words })

/** A word as tiles compare it: lower case, without a comma at the end. */
const bare = (w: string) => w.toLowerCase().replace(/,$/, '')

/** True when `words` can be laid with `tiles` (each tile once). */
function layable(words: readonly string[], tiles: readonly string[]): boolean {
  const pool = tiles.map(bare)
  for (const w of words) {
    const i = pool.indexOf(bare(w))
    if (i < 0) return false
    pool.splice(i, 1)
  }
  return true
}

/** Distinct candidates that are not already a word of the answer, the first `n`. */
function pickDistractors(answer: readonly string[], candidates: readonly string[], n: number) {
  const used = new Set(answer.map(bare))
  const out: string[] = []
  for (const x of candidates) {
    if (out.length >= n) break
    if (!used.has(bare(x))) {
      used.add(bare(x))
      out.push(x)
    }
  }
  return out
}

/** Bugs on the options of a choice item: each wrong option that is a known mistake. */
function choiceBugs(
  options: readonly string[],
  right: string,
  bugs: readonly { tag: string; text: string }[],
): BugDef[] {
  const out: BugDef[] = []
  for (const b of bugs) {
    const index = options.indexOf(b.text)
    if (
      index >= 0 &&
      b.text !== right &&
      !out.some((o) => o.answer.kind === 'choice' && o.answer.index === index)
    )
      out.push({ tag: b.tag, answer: { kind: 'choice', index } })
  }
  return out
}

// Conjunctions -------------------------------------------------------------------------

export interface ConjData {
  readonly item: string
  /** Choice levels: the three conjunctions in display order. */
  readonly options?: readonly string[]
}

interface ConjLevel extends LevelDef {
  readonly groups: readonly ConjGroup[]
  readonly choice: boolean
}

/** The known wrong answers of an item: the mixed-up conjunctions and the German word. */
function conjMistakes(conj: string): { tag: string; text: string }[] {
  const out = (CONJ_MISTAKES[conj] ?? []).map((m) => ({ tag: `${C}.${m.tag}`, text: m.word }))
  const german = GERMAN_CONJ[conj]
  if (german && german !== conj) out.push({ tag: `${C}.german-word`, text: german })
  return out
}

/** The accepted typed words: als also as wanneer (wenn, theory.md section 1.1). */
const conjAccept = (conj: string) => (conj === 'als' ? ['als', 'wanneer'] : [conj])

const gapSentence = (before: string, after: string, gap: string) =>
  before === '' ? `${gap} ${after}` : `${before} ${gap} ${after}`

export const conjunctionsGenerator = defineGenerator<ConjData, ConjLevel>({
  id: `${C}.basic`,
  skill: C,
  levels: [
    {
      b: -1.2,
      groups: ['datOmdat'],
      choice: true,
      names: untranslated('dat, omdat oder want'),
    },
    { b: -0.5, groups: ['alsToenOf'], choice: true, names: untranslated('als, toen oder of') },
    {
      b: 0.1,
      groups: ['terwijl'],
      choice: true,
      names: untranslated('terwijl, tijdens, zodat, wanneer'),
    },
    {
      b: 0.7,
      groups: ['extra'],
      choice: true,
      extended: true,
      names: untranslated('hoewel, voordat, nadat'),
    },
    {
      b: 1.3,
      groups: ['datOmdat', 'alsToenOf', 'terwijl'],
      choice: false,
      names: untranslated('Das Wort schreiben'),
    },
  ],
  generate(level, rng) {
    const pool = CONJ_ITEMS.filter((x) => level.groups.includes(x.group)).map((x) => x.id)
    const x = conjById(rng.pick(pool))
    if (!level.choice) return { item: x.id }
    return { item: x.id, options: rng.shuffle([x.conj, ...x.wrong]) }
  },
  fact: (d) => conjById(d.item).conj,
  answer(d) {
    const x = conjById(d.item)
    if (d.options)
      return { kind: 'choice', count: d.options.length, correct: d.options.indexOf(x.conj) }
    return { kind: 'text', accept: conjAccept(x.conj) }
  },
  bugs(d): readonly BugDef[] {
    const x = conjById(d.item)
    const mistakes = conjMistakes(x.conj)
    if (d.options) return choiceBugs(d.options, x.conj, mistakes)
    return distinctBugs(
      text(x.conj),
      mistakes.map((m) => ({ tag: m.tag, answer: text(m.text) })),
    )
  },
  render(d, t) {
    const x = conjById(d.item)
    if (d.options) {
      const gap = gapSentence(x.before, x.after, '___')
      return {
        ...t.say(`${C}.prompt`, {
          german: x.german,
          gap: nl(t, gap),
          gapSpoken: nl(t, gapSentence(x.before, x.after, '…')),
        }),
        input: { kind: 'choice', options: d.options.map((o) => nl(t, o).text) },
      }
    }
    return {
      ...t.say(`${C}.prompt.text`, { german: x.german }),
      input: {
        kind: 'text',
        lang: NL,
        ...(x.before === '' ? {} : { before: nl(t, x.before).text }),
        after: nl(t, x.after).text,
      },
    }
  },
  hints(d, t) {
    const x = conjById(d.item)
    const args = {
      toen: nl(t, 'toen'),
      als: nl(t, 'als'),
      of: nl(t, 'of'),
      want: nl(t, 'want'),
      omdat: nl(t, 'omdat'),
      dat: nl(t, 'dat'),
      terwijl: nl(t, 'terwijl'),
      tijdens: nl(t, 'tijdens'),
    }
    const first =
      x.group === 'datOmdat' ? 'datOmdat' : x.group === 'alsToenOf' ? 'alsToenOf' : 'meaning'
    return [t.say(`${C}.hint1.${first}`, args), t.say(`${C}.hint2.${CONJ_RULE[x.conj]}`, args)]
  },
  feedback(tag, d, t) {
    const x = conjById(d.item)
    return t.say(`${C}.feedback.${tag.slice(C.length + 1)}`, {
      conj: nl(t, x.conj),
      german: GERMAN_CONJ[x.conj] ?? '',
      toen: nl(t, 'toen'),
      als: nl(t, 'als'),
      of: nl(t, 'of'),
      want: nl(t, 'want'),
      omdat: nl(t, 'omdat'),
      dat: nl(t, 'dat'),
      wanneer: nl(t, 'wanneer'),
      terwijl: nl(t, 'terwijl'),
      tijdens: nl(t, 'tijdens'),
    })
  },
  explain(d, t) {
    const x = conjById(d.item)
    return [
      t.say(`${C}.step.${CONJ_RULE[x.conj]}`, {
        conj: nl(t, x.conj),
        meaning: CONJ_MEANING[x.conj] ?? '',
      }),
      t.say(`${C}.step.answer`, {
        conj: nl(t, x.conj),
        german: x.german,
        dutch: nl(t, capital(gapSentence(x.before, x.after, x.conj))),
      }),
    ]
  },
  check(d, level) {
    const x = conjById(d.item)
    const problems: string[] = []
    if (!level.groups.includes(x.group)) problems.push(`${x.id} is not asked at this level`)
    if (level.choice !== Boolean(d.options)) problems.push('choice and level disagree')
    if (d.options && new Set(d.options).size !== 3) problems.push('options not distinct')
    return problems
  },
})

// Shared: clauses as tiles or typed --------------------------------------------------------

type Mistake = { readonly tag: string; readonly words: readonly string[] }

/** One accepted word order with the positions of single-word subjects and the comma. */
interface Order {
  readonly words: readonly string[]
  readonly subjects: readonly number[]
  /** A comma may follow this word (between the two clauses). */
  readonly comma?: number
}

const SUBJECT_SWAP: Record<string, string> = {
  wij: 'we',
  we: 'wij',
  zij: 'ze',
  ze: 'zij',
  jij: 'je',
  je: 'jij',
}

/** The accepted orders of an item: the asked one first, the main clause first for a fronted one. */
function ordersOf(x: Clause): Order[] {
  const clause = clauseWords(x)
  const subj = x.subject.length === 1 ? [1] : []
  if (!x.front) return [{ words: clause, subjects: subj }]
  const f = x.front
  const mainSubj = f.subject.length === 1
  return [
    {
      words: answerWords(x),
      subjects: [...subj, ...(mainSubj ? [clause.length + 1] : [])],
      comma: clause.length - 1,
    },
    {
      words: mainFirstWords(x),
      subjects: [
        ...(mainSubj ? [0] : []),
        ...(subj.length ? [f.subject.length + 1 + f.rest.length + 1] : []),
      ],
      comma: f.subject.length + f.rest.length,
    },
  ]
}

/** Written forms of words: with and without the comma between the clauses. */
function withCommas(words: readonly string[], comma: number | undefined): string[] {
  const plain = words.join(' ')
  if (comma === undefined) return [plain]
  const withComma = words.map((w, i) => (i === comma ? `${w},` : w)).join(' ')
  return [withComma, plain]
}

/** How a typed answer is written in the key: a fronted sentence or a clause before its main clause capitalized. */
const keyForm = (x: Clause, s: string) =>
  x.front ? asSentence([s]) : x.after ? capital(s) : `${s}.`

/** Every accepted typed form: orders, subject pronoun forms, comma or not. */
function typedAccept(x: Clause, orders: readonly Order[]): string[] {
  const out: string[] = []
  for (const order of orders) {
    let variants: string[][] = [[...order.words]]
    for (const i of order.subjects) {
      const other = SUBJECT_SWAP[order.words[i]!.toLowerCase()]
      if (other) variants = variants.flatMap((v) => [v, v.map((w, k) => (k === i ? other : w))])
    }
    for (const v of variants)
      for (const s of withCommas(v, order.comma)) {
        const form = keyForm(x, s)
        if (!out.includes(form)) out.push(form)
      }
  }
  return out
}

/** The first word capitalized, as the tiles show it, where the item starts a sentence. */
/**
 * The asked order as the tiles show it: the first word capitalized where the
 * item starts a sentence, the comma on the last word of a fronted clause.
 */
const shown = (x: Clause, words: readonly string[]) => {
  const comma = x.front ? clauseWords(x).length - 1 : -1
  return words.map((w, i) => {
    const word = i === 0 && (x.front || x.after) ? capital(w) : w
    return i === comma ? `${word},` : word
  })
}

/** True when the tiles are the answer's words plus `n` new, distinct distractors. */
const tilesOk = (tiles: readonly string[], answer: readonly string[], n: number) =>
  tiles.length === answer.length + n &&
  new Set(tiles.map(bare)).size === new Set(answer.map(bare)).size + n

/** A typed text as compared (docs/specs/answers.md 1g), without accents handling. */
const normal = (s: string) =>
  s
    .replace(/\s+/g, ' ')
    .trim()
    .replace(/[\s.!?…;:,]+$/, '')
    .toLowerCase()

/** Sentence bugs as tiles (only those the tiles allow) or as typed text. */
function clauseBugs(
  x: Clause,
  mistakes: readonly Mistake[],
  tiles: readonly string[] | undefined,
  accept: readonly string[],
) {
  const right = answerWords(x)
  if (tiles)
    return distinctBugs(
      tilesValue(right),
      mistakes
        .filter((m) => layable(m.words, tiles))
        .map((m) => ({ tag: m.tag, answer: tilesValue(m.words) })),
    )
  const comma = x.front ? clauseWords(x).length - 1 : undefined
  const accepted = new Set(accept.map(normal))
  return distinctBugs(
    text(right.join(' ')),
    mistakes.flatMap((m) =>
      withCommas(m.words, m.words.length === right.length ? comma : undefined)
        .filter((s) => !accepted.has(normal(s)))
        .map((s) => ({ tag: m.tag, answer: text(s) })),
    ),
  )
}

/** The main clause shown with the gap: «Ik weet …» or «…, drinken we koffie.». */
function mainGap(x: Clause): string {
  if (x.after) return `…, ${x.after}`
  return `${capital(x.main.join(' '))}${x.conj === 'want' ? ',' : ''} …`
}

/** Typed input around the clause: the main clause before it, or after it. */
function typedInput(t: Toolkit, x: Clause) {
  if (x.after) return { kind: 'text' as const, lang: NL, after: nl(t, `, ${x.after}`).text }
  if (x.front) return { kind: 'text' as const, lang: NL }
  const main = capital(x.main.join(' ')) + (x.conj === 'want' ? ',' : '')
  return { kind: 'text' as const, lang: NL, before: nl(t, main).text }
}

// Verb last ------------------------------------------------------------------------------

export interface OrderData {
  readonly clause: string
  /** Tiles in display order, distractors included; absent when typed. */
  readonly tiles?: readonly string[]
}

interface OrderLevel extends LevelDef {
  readonly groups: readonly OrderGroup[]
  /** Number of distractor tiles; 0: typed. */
  readonly distractors: number
}

/** The German word for the conjunction, as a distractor tile. */
const germanTile = (conj: string) => GERMAN_CONJ[conj] ?? 'als'

function orderDistractors(x: Clause): string[] {
  if (x.sep) return [x.sep.finite, x.sep.prefix, germanTile(x.conj)]
  return [germanTile(x.conj), ...(x.form ? [x.form] : [])]
}

/** Every mistake of theory.md section 6 for verb-last items, by its rule. */
function orderMistakes(x: Clause): Mistake[] {
  const S = x.subject
  const mid = x.middle.flat()
  const verb = x.verbs.join(' ')
  const out: Mistake[] = []
  const main = x.front ? [x.front.verb, ...x.front.subject, ...x.front.rest] : []
  const add = (tag: string, clause: readonly string[]) =>
    out.push({ tag: `${O}.${tag}`, words: [...clause, ...main] })
  if (x.wantOrder) {
    add('want-verb-last', [x.conj, ...S, ...mid, verb])
    return out
  }
  add('verb-second', [x.conj, ...S, verb, ...mid])
  if (x.middle.length >= 2) {
    const last = x.middle[x.middle.length - 1]!
    add('verb-before-rest', [x.conj, ...S, ...x.middle.slice(0, -1).flat(), verb, ...last])
  }
  add('subject-after-verb', [x.conj, verb, ...S, ...mid])
  if (x.sep) {
    add('separable-split', [x.conj, ...S, x.sep.finite, ...mid, x.sep.prefix])
    add('separable-split', [x.conj, ...S, ...mid, x.sep.prefix, x.sep.finite])
  }
  if (x.conj === 'dat' && !x.front) add('dat-dropped', [...S, verb, ...mid])
  if (x.front)
    out.push({
      tag: `${O}.no-inversion`,
      words: [...clauseWords(x), ...x.front.subject, x.front.verb, ...x.front.rest],
    })
  return out
}

export const orderGenerator = defineGenerator<OrderData, OrderLevel>({
  id: `${O}.basic`,
  skill: O,
  levels: [
    { b: -1.2, groups: ['basic'], distractors: 1, names: untranslated('Ein Verb am Ende') },
    {
      b: -0.5,
      groups: ['middle'],
      distractors: 2,
      names: untranslated('Zeit und Ort vor dem Verb'),
    },
    {
      b: 0.2,
      groups: ['separable'],
      distractors: 2,
      names: untranslated('Trennbare Verben; want'),
    },
    {
      b: 0.8,
      groups: ['front'],
      distractors: 2,
      names: untranslated('Der Nebensatz vorn: Verb, dann Subjekt'),
    },
    {
      b: 1.3,
      groups: ['basic', 'middle', 'separable', 'front'],
      distractors: 0,
      names: untranslated('Den Satz schreiben'),
    },
  ],
  generate(level, rng) {
    const pool = ORDER.filter((x) => level.groups.includes(x.group)).map((x) => x.id)
    const x = orderById(rng.pick(pool))
    if (level.distractors === 0) return { clause: x.id }
    const right = shown(x, answerWords(x))
    const extra = pickDistractors(right, orderDistractors(x), level.distractors)
    return { clause: x.id, tiles: rng.shuffle([...right, ...extra]) }
  },
  answer(d) {
    const x = orderById(d.clause)
    const orders = ordersOf(x)
    if (d.tiles)
      return {
        kind: 'tiles',
        tiles: d.tiles,
        accept: [shown(x, orders[0]!.words), ...orders.slice(1).map((o) => [...o.words])],
      }
    return { kind: 'text', accept: typedAccept(x, orders) }
  },
  bugs(d): readonly BugDef[] {
    const x = orderById(d.clause)
    return clauseBugs(x, orderMistakes(x), d.tiles, typedAccept(x, ordersOf(x)))
  },
  render(d, t) {
    const x = orderById(d.clause)
    if (d.tiles) {
      if (isFronted(x))
        return {
          ...t.say(`${O}.prompt.front`, { german: x.german }),
          input: { kind: 'tiles', tiles: d.tiles, lang: NL },
        }
      return {
        ...t.say(`${O}.prompt`, { german: x.german, gap: nl(t, mainGap(x)) }),
        input: { kind: 'tiles', tiles: d.tiles, lang: NL },
      }
    }
    return {
      ...t.say(isFronted(x) ? `${O}.prompt.text.front` : `${O}.prompt.text`, {
        german: x.german,
      }),
      input: typedInput(t, x),
    }
  },
  hints(d, t) {
    const x = orderById(d.clause)
    const args = {
      conj: nl(t, x.conj),
      subject: nl(t, x.subject),
      verb: nl(t, x.verbs),
      mainVerb: nl(t, x.front?.verb ?? ''),
      mainSubject: nl(t, x.front?.subject ?? []),
    }
    if (x.wantOrder) return [t.say(`${O}.hint1.want`, args), t.say(`${O}.hint2.want`, args)]
    const second = x.front ? 'front' : x.sep ? 'sep' : 'end'
    return [t.say(`${O}.hint1`, args), t.say(`${O}.hint2.${second}`, args)]
  },
  feedback(tag, d, t) {
    const x = orderById(d.clause)
    return t.say(`${O}.feedback.${tag.slice(O.length + 1)}`, {
      conj: nl(t, x.conj),
      subject: nl(t, x.subject),
      verb: nl(t, x.verbs),
      mainVerb: nl(t, x.front?.verb ?? ''),
      mainSubject: nl(t, x.front?.subject ?? []),
      clause: nl(t, clauseWords(x)),
    })
  },
  explain(d, t) {
    const x = orderById(d.clause)
    const args = {
      conj: nl(t, x.conj),
      meaning: CONJ_MEANING[x.conj] ?? 'bis',
      subject: nl(t, x.subject),
      middle: nl(t, x.middle.flat()),
      verb: nl(t, x.verbs),
      mainVerb: nl(t, x.front?.verb ?? ''),
      mainSubject: nl(t, x.front?.subject ?? []),
    }
    const steps: Said[] = []
    if (x.wantOrder) steps.push(t.say(`${O}.step.want`, args))
    else {
      steps.push(t.say(`${O}.step.conj`, args))
      if (x.middle.length) steps.push(t.say(`${O}.step.middle`, args))
      steps.push(t.say(x.sep ? `${O}.step.sep` : `${O}.step.verb`, args))
      if (x.front) steps.push(t.say(`${O}.step.front`, args))
    }
    const dutch = x.front
      ? asSentence([
          clauseWords(x).join(' ') + ',',
          x.front.verb,
          ...x.front.subject,
          ...x.front.rest,
        ])
      : asSentence([...x.main, ...(x.conj === 'want' ? [','] : []), ...clauseWords(x)]).replace(
          ' ,',
          ',',
        )
    steps.push(t.say(`${O}.step.answer`, { german: x.german, dutch: nl(t, dutch) }))
    return steps
  },
  check(d, level) {
    const x = orderById(d.clause)
    const problems: string[] = []
    if (!level.groups.includes(x.group)) problems.push(`${x.id} is not asked at this level`)
    if (d.tiles && !tilesOk(d.tiles, answerWords(x), level.distractors))
      problems.push(`not ${level.distractors} new distractors`)
    if (Boolean(d.tiles) !== level.distractors > 0) problems.push('tiles and level disagree')
    return problems
  },
})

// Verb clusters ---------------------------------------------------------------------------

export interface ClusterData {
  readonly clause: string
  /** Tiles in display order, distractors included; absent when typed. */
  readonly tiles?: readonly string[]
}

interface ClusterLevel extends LevelDef {
  readonly kinds: readonly ClusterKind[]
  readonly typed?: boolean
}

function clusterDistractors(x: ClusterClause): string[] {
  switch (x.kind) {
    case 'modal':
    case 'future':
      return ['te', x.finiteInf, germanTile(x.conj)]
    case 'perfect':
      return [x.otherAux!, x.finiteInf, germanTile(x.conj)]
    case 'ipp':
      return [...(x.modalParticiple ? [x.modalParticiple] : []), x.finiteInf, 'te']
  }
}

/**
 * The accepted orders: the asked one, and for two verbs (perfect, modal + infinitive) also the
 * other order: dat ik moet werken and dat ik werken moet are both standard Dutch (ANS).
 */
function clusterOrders(x: ClusterClause): Order[] {
  const first = ordersOf(x)
  if (x.kind !== 'perfect' && x.kind !== 'modal') return first
  const other: Clause = { ...x, verbs: [...x.verbs].reverse() }
  return [...first, ...ordersOf(other)]
}

/** The participle of a perfect cluster, and the index of the auxiliary next to it. */
const participleOf = (x: ClusterClause) =>
  x.verbs.find((w) => w.startsWith('ge') || w.startsWith('ver'))!
const auxIndex = (x: ClusterClause) => (x.verbs[0] === participleOf(x) ? 1 : 0)

/** Every cluster mistake of theory.md section 6 that applies, by its rule. */
function clusterMistakes(x: ClusterClause): Mistake[] {
  const head = [x.conj, ...x.subject]
  const mid = x.middle.flat()
  const vs = x.verbs
  const out: Mistake[] = []
  const add = (tag: string, verbs: readonly string[], middle: readonly string[] = mid) =>
    out.push({ tag: `${V}.${tag}`, words: [...head, ...middle, ...verbs] })
  const finite = vs[0]!
  if (x.kind === 'ipp') {
    add('german-modal-order', [vs[0]!, vs[2]!, vs[1]!])
    if (x.modalParticiple) add('ipp-participle', [vs[0]!, x.modalParticiple, vs[2]!])
    add('ipp-order', [vs[2]!, vs[1]!, vs[0]!])
    add('ipp-order', [vs[1]!, vs[2]!, vs[0]!])
  }
  if (x.kind === 'modal' || x.kind === 'future')
    add('te-infinitive', [finite, 'te', ...vs.slice(1)])
  if (x.kind !== 'perfect' && mid.length > 0)
    out.push({ tag: `${V}.cluster-split`, words: [...head, finite, ...mid, ...vs.slice(1)] })
  if (x.kind === 'perfect') {
    const aux = auxIndex(x)
    add(
      'wrong-auxiliary',
      vs.map((w, i) => (i === aux ? x.otherAux! : w)),
    )
    add(
      'finite-not-conjugated',
      vs.map((w, i) => (i === aux ? x.finiteInf : w)),
    )
  } else add('finite-not-conjugated', [x.finiteInf, ...vs.slice(1)])
  if (x.kind === 'modal' || x.kind === 'future') add('verb-missing', [finite])
  return out
}

export const clustersGenerator = defineGenerator<ClusterData, ClusterLevel>({
  id: `${V}.basic`,
  skill: V,
  levels: [
    { b: -1.0, kinds: ['modal'], names: untranslated('Modalverb + Infinitiv: moet werken') },
    { b: -0.4, kinds: ['perfect'], names: untranslated('Perfekt: heeft gewerkt, gewerkt heeft') },
    { b: 0.2, kinds: ['future'], names: untranslated('Zukunft: zal komen, gaat regenen') },
    { b: 0.8, kinds: ['ipp'], names: untranslated('Drei Verben: heeft moeten werken') },
    {
      b: 1.3,
      kinds: ['modal', 'perfect', 'future', 'ipp'],
      typed: true,
      names: untranslated('Den Nebensatz schreiben'),
    },
  ],
  generate(level, rng) {
    const pool = CLUSTERS.filter((x) => level.kinds.includes(x.kind)).map((x) => x.id)
    const x = clusterById(rng.pick(pool))
    if (level.typed) return { clause: x.id }
    const right = shown(x, answerWords(x))
    const extra = pickDistractors(right, clusterDistractors(x), 2)
    return { clause: x.id, tiles: rng.shuffle([...right, ...extra]) }
  },
  answer(d) {
    const x = clusterById(d.clause)
    const orders = clusterOrders(x)
    if (d.tiles)
      return { kind: 'tiles', tiles: d.tiles, accept: orders.map((o) => shown(x, o.words)) }
    return { kind: 'text', accept: typedAccept(x, orders) }
  },
  bugs(d): readonly BugDef[] {
    const x = clusterById(d.clause)
    return clauseBugs(x, clusterMistakes(x), d.tiles, typedAccept(x, clusterOrders(x)))
  },
  render(d, t) {
    const x = clusterById(d.clause)
    if (d.tiles)
      return {
        ...t.say(`${V}.prompt`, { german: x.german, gap: nl(t, mainGap(x)) }),
        input: { kind: 'tiles', tiles: d.tiles, lang: NL },
      }
    return { ...t.say(`${V}.prompt.text`, { german: x.german }), input: typedInput(t, x) }
  },
  hints(d, t) {
    const x = clusterById(d.clause)
    const args = clusterArgs(t, x)
    return [t.say(`${V}.hint1.${x.kind}`, args), t.say(`${V}.hint2.${x.kind}`, args)]
  },
  feedback(tag, d, t) {
    const x = clusterById(d.clause)
    return t.say(`${V}.feedback.${tag.slice(V.length + 1)}`, clusterArgs(t, x))
  },
  explain(d, t) {
    const x = clusterById(d.clause)
    const args = clusterArgs(t, x)
    const dutch = x.after
      ? `${capital(clauseWords(x).join(' '))}, ${x.after}`
      : asSentence([...x.main, ...clauseWords(x)])
    return [
      t.say(x.middle.length ? `${V}.step.frame` : `${V}.step.frame.short`, args),
      t.say(`${V}.step.${x.kind}`, args),
      t.say(`${V}.step.answer`, { german: x.german, dutch: nl(t, dutch) }),
    ]
  },
  check(d, level) {
    const x = clusterById(d.clause)
    const problems: string[] = []
    if (!level.kinds.includes(x.kind)) problems.push(`${x.id} is not asked at this level`)
    if (Boolean(level.typed) === Boolean(d.tiles)) problems.push('tiles and level disagree')
    if (d.tiles) {
      if (!tilesOk(d.tiles, answerWords(x), 2)) problems.push('not 2 new distractors')
    }
    return problems
  },
})

/** The Dutch words the cluster messages name. */
function clusterArgs(t: Toolkit, x: ClusterClause) {
  const vs = x.verbs
  const perfect = x.kind === 'perfect'
  const aux = perfect ? vs[auxIndex(x)]! : vs[0]!
  return {
    conj: nl(t, x.conj),
    subject: nl(t, x.subject),
    middle: nl(t, x.middle.flat()),
    cluster: nl(t, vs),
    other: nl(t, [...vs].reverse()),
    finite: nl(t, aux),
    finiteInf: nl(t, x.finiteInf),
    inf: nl(t, vs[vs.length - 1]!),
    modal: nl(t, vs.length === 3 ? vs[1]! : vs[0]!),
    participle: nl(t, perfect ? participleOf(x) : (x.modalParticiple ?? '')),
    otherAux: nl(t, x.otherAux ?? ''),
    te: nl(t, 'te'),
    hebben: nl(t, 'hebben'),
    zijn: nl(t, 'zijn'),
  }
}

export const generators = [conjunctionsGenerator, orderGenerator, clustersGenerator]
