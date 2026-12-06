/**
 * Generators of nl.te (theory.md sections 3, 6 and 7):
 * - nl.te.omte.basic: level 1 chooses what fills the gap (om te, te, voor te,
 *   om; `choice`) in short sentences; level 2 types the infinitive clause after
 *   the given main clause (`text`); level 3 the same with separable verbs (op
 *   te staan) and modals (te kunnen werken); level 4 builds the German sentence
 *   in Dutch from tiles (`tiles`, 2–3 distractors: voor, um, zu, the unsplit
 *   verb, om); level 5 types the whole sentence.
 * - nl.te.positional.basic: level 1 chooses te + infinitive after a posture
 *   verb among the bare infinitive, the participle and the conjugated verb
 *   (`choice`); level 2 types te + infinitive in a gap (`text`); level 3 builds
 *   the sentence from tiles (`tiles`, distractors: participle, conjugated form,
 *   en, the wrong posture); level 4 types the sentence from German.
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
  activity,
  capital,
  clauseOf,
  GERMAN_SEIN,
  NL,
  OM,
  omById,
  otherClause,
  POSITIONAL,
  positionalById,
  postureForm,
  posWritten,
  sentenceOf,
  sentenceWith,
  wrongPersonForm,
  written,
  type OmSentence,
  type PosSentence,
} from './data.ts'

const O = 'nl.te.omte'
const P = 'nl.te.positional'

const nl = (t: Toolkit, s: string): Said => t.foreign(NL, s)
const text = (s: string): AnswerValue => ({ kind: 'text', text: s })
const tilesValue = (words: readonly string[]): AnswerValue => ({ kind: 'tiles', words })

type Mistake = { readonly tag: string; readonly words: readonly string[] }

/** True when `words` can be laid with `tiles` (each tile once). */
function layable(words: readonly string[], tiles: readonly string[]): boolean {
  const pool = tiles.map((x) => x.toLowerCase())
  for (const w of words) {
    const i = pool.indexOf(w.toLowerCase())
    if (i < 0) return false
    pool.splice(i, 1)
  }
  return true
}

/** Bugs on the options of a choice item: each wrong option that is a known mistake. */
function choiceBugs(options: readonly string[], bugs: readonly { tag: string; text: string }[]) {
  const out: BugDef[] = []
  for (const b of bugs) {
    const index = options.indexOf(b.text)
    if (index >= 0 && !out.some((o) => o.answer.kind === 'choice' && o.answer.index === index))
      out.push({ tag: b.tag, answer: { kind: 'choice', index } })
  }
  return out
}

/** The first word with a capital, as tiles and answers show it. */
const capitalFirst = (words: readonly string[]) => words.map((w, i) => (i === 0 ? capital(w) : w))

// om … te ---------------------------------------------------------------------------

export interface OmData {
  readonly sentence: string
  /** Level 1: the fillers of the gap, in display order. */
  readonly options?: readonly string[]
  /** Level 4: the tiles in display order, distractors included. */
  readonly tiles?: readonly string[]
  /** Levels 2 and 3: only the infinitive clause is typed. */
  readonly clause?: boolean
}

type OmForm = 'choice' | 'clause' | 'clauseHard' | 'tiles' | 'text'

interface OmLevel extends LevelDef {
  readonly form: OmForm
}

/** om is required (purpose, adjective, noun), so leaving it out is a mistake. */
const needsOm = (x: OmSentence) => x.intro[0] === 'om' && !x.omOptional
const hasOm = (x: OmSentence) => x.intro[0] === 'om'
const simple = (x: OmSentence) => !x.prefix && !x.after && !x.fronted

function omPool(form: OmForm): string[] {
  const pick = (f: (x: OmSentence) => boolean) => OM.filter(f).map((x) => x.id)
  switch (form) {
    case 'choice':
      return pick(
        (x) =>
          simple(x) &&
          x.mid.length === 0 &&
          !x.omOptional &&
          (x.intro.length === 0 || x.intro.length === 1),
      )
    case 'clause':
      return pick(simple)
    case 'clauseHard':
      return pick((x) => !x.fronted && Boolean(x.prefix || x.after))
    default:
      return OM.map((x) => x.id)
  }
}

/** The clause mistakes of theory.md section 6, as clause words. */
function clauseMistakes(x: OmSentence): Mistake[] {
  const out: Mistake[] = []
  const add = (tag: string, words: readonly string[]) => out.push({ tag: `${O}.${tag}`, words })
  const rest = clauseOf(x, [])
  const te = rest.indexOf('te')
  const tail = rest.slice(te + 1)
  const head = rest.slice(0, te)
  if (needsOm(x)) add(x.cls === 'purpose' ? 'om-missing' : 'adjective-no-om', rest)
  if (hasOm(x)) {
    add('voor-for-om', ['voor', ...rest])
    add('german-um', ['um', ...rest])
  }
  if (x.intro[0] === 'zonder') add('om-with-zonder', ['zonder', 'om', ...rest])
  add('te-missing', [...x.intro, ...head, ...tail])
  add('german-zu', [...x.intro, ...head, 'zu', ...tail])
  if (x.prefix) {
    const before = head.slice(0, -1)
    add('separable-zu', [...x.intro, ...before, `${x.prefix}te`, x.verb])
    add('separable-zu', [...x.intro, ...before, `${x.prefix}${x.verb}`, 'te'])
    add('separable-te-before', [...x.intro, ...before, 'te', x.prefix, x.verb])
  } else if (!x.after) {
    add('te-after-verb', [...x.intro, ...head, x.verb, 'te'])
    if (x.mid.length > 0) add('object-after', [...x.intro, 'te', x.verb, ...x.mid])
  }
  add('te-doubled', [...x.intro, ...head, 'te', 'te', ...tail])
  return out
}

/** Every mistake as whole sentence words. */
function sentenceMistakes(x: OmSentence): Mistake[] {
  const out = clauseMistakes(x).map((m) => ({ tag: m.tag, words: sentenceWith(x, m.words) }))
  if (x.mainModal !== undefined) {
    const main = [...x.main.slice(0, x.mainModal), 'te', ...x.main.slice(x.mainModal)]
    out.push({ tag: `${O}.te-with-modal`, words: [...main, ...clauseOf(x)] })
  }
  return out
}

/** The accepted clauses (with and without om where the verb leaves it open). */
const clauses = (x: OmSentence) => [clauseOf(x), ...(otherClause(x) ? [otherClause(x)!] : [])]

/** The gap item: the fillers and the sentence with ___ (om and te, or te alone). */
function gapOf(x: OmSentence): { right: string; wrong: { tag?: string; text: string }[] } {
  if (hasOm(x))
    return {
      right: 'om te',
      wrong: [
        { tag: `${O}.${x.cls === 'purpose' ? 'om-missing' : 'adjective-no-om'}`, text: 'te' },
        { tag: `${O}.voor-for-om`, text: 'voor te' },
        { tag: `${O}.te-missing`, text: 'om' },
      ],
    }
  return {
    right: 'te',
    wrong: [
      x.intro[0] === 'zonder' ? { tag: `${O}.om-with-zonder`, text: 'om te' } : { text: 'om te' },
      { tag: `${O}.german-zu`, text: 'zu' },
    ],
  }
}

function gapSentence(x: OmSentence, gap: string): string {
  const after = [...x.mid, x.verb]
  return `${capital([...x.main, ...x.intro.filter((w) => w !== 'om'), gap, ...after].join(' '))}.`
}

/** The tile distractors of an item, in a fixed order (generate picks from them). */
function omDistractors(x: OmSentence): string[] {
  const out: string[] = ['zu']
  if (hasOm(x)) out.push('voor', 'um')
  else out.push('om')
  if (x.prefix) out.push(`${x.prefix}${x.verb}`)
  return out
}

const omSentence = (x: OmSentence) => written(x, sentenceOf(x), Boolean(x.fronted))

export const omteGenerator = defineGenerator<OmData, OmLevel>({
  id: `${O}.basic`,
  skill: O,
  levels: [
    { b: -1.2, form: 'choice', names: untranslated('om te, te oder voor? Auswählen') },
    { b: -0.5, form: 'clause', names: untranslated('om … te ergänzen') },
    { b: 0.1, form: 'clauseHard', names: untranslated('Trennbare Verben und Modalverben') },
    { b: 0.7, form: 'tiles', names: untranslated('Sätze bauen') },
    { b: 1.3, form: 'text', names: untranslated('Den Satz schreiben') },
  ],
  generate(level, rng) {
    const x = omById(rng.pick(omPool(level.form)))
    switch (level.form) {
      case 'choice': {
        const g = gapOf(x)
        return { sentence: x.id, options: rng.shuffle([g.right, ...g.wrong.map((w) => w.text)]) }
      }
      case 'clause':
      case 'clauseHard':
        return { sentence: x.id, clause: true }
      case 'tiles': {
        const pool = omDistractors(x)
        const extra = rng.sample(pool, Math.min(pool.length, rng.int(2, 3)))
        return { sentence: x.id, tiles: rng.shuffle([...capitalFirst(sentenceOf(x)), ...extra]) }
      }
      case 'text':
        return { sentence: x.id }
    }
  },
  answer(d) {
    const x = omById(d.sentence)
    if (d.options)
      return { kind: 'choice', count: d.options.length, correct: d.options.indexOf(gapOf(x).right) }
    if (d.clause) return { kind: 'text', accept: clauses(x).map((c) => c.join(' ')) }
    const orders = clauses(x).map((c) => sentenceWith(x, c))
    if (d.tiles) return { kind: 'tiles', tiles: d.tiles, accept: orders.map(capitalFirst) }
    const first = Boolean(x.fronted)
    return {
      kind: 'text',
      accept: orders.flatMap((w) => [written(x, w, first), written(x, w, !first)]),
    }
  },
  bugs(d): readonly BugDef[] {
    const x = omById(d.sentence)
    if (d.options) {
      const wrong = gapOf(x).wrong.filter((w): w is { tag: string; text: string } => !!w.tag)
      return choiceBugs(d.options, wrong)
    }
    if (d.clause)
      return distinctBugs(
        text(clauseOf(x).join(' ')),
        clauseMistakes(x).map((m) => ({ tag: m.tag, answer: text(m.words.join(' ')) })),
      )
    const mistakes = sentenceMistakes(x)
    if (d.tiles)
      return distinctBugs(
        tilesValue(capitalFirst(sentenceOf(x))),
        mistakes
          .filter((m) => layable(m.words, d.tiles!))
          .map((m) => ({ tag: m.tag, answer: tilesValue(m.words) })),
      )
    return distinctBugs(
      text(omSentence(x)),
      mistakes.flatMap((m) => [
        { tag: m.tag, answer: text(written(x, m.words, false)) },
        { tag: m.tag, answer: text(written(x, m.words, true)) },
      ]),
    )
  },
  render(d, t) {
    const x = omById(d.sentence)
    const args = { german: x.german, inf: nl(t, x.inf) }
    if (d.options) {
      const gap = gapSentence(x, '___')
      return {
        ...t.say(`${O}.prompt.choice`, {
          german: x.german,
          gap: nl(t, gap),
          gapSpoken: nl(t, gapSentence(x, '…')),
        }),
        input: { kind: 'choice', options: d.options.map((o) => nl(t, o).text) },
      }
    }
    if (d.clause)
      return {
        ...t.say(`${O}.prompt.clause`, args),
        input: {
          kind: 'text',
          lang: NL,
          before: nl(t, capital(x.main.join(' '))).text,
          after: '.',
        },
      }
    if (d.tiles)
      return {
        ...t.say(`${O}.prompt.tiles`, args),
        input: { kind: 'tiles', tiles: d.tiles, lang: NL },
      }
    return { ...t.say(`${O}.prompt.text`, args), input: { kind: 'text', lang: NL } }
  },
  hints(d, t) {
    const x = omById(d.sentence)
    const args = {
      om: nl(t, 'om … te'),
      te: nl(t, 'te'),
      verb: nl(t, x.verb),
      after: nl(t, x.after ?? ''),
      split: nl(t, `${x.prefix ?? ''} te ${x.verb}`),
      inf: nl(t, x.inf),
      intro: nl(t, x.intro.join(' ')),
    }
    const second = x.prefix ? 'separable' : x.after ? 'modal' : 'place'
    return [t.say(`${O}.hint1.${x.cls}`, args), t.say(`${O}.hint2.${second}`, args)]
  },
  feedback(tag, d, t) {
    const x = omById(d.sentence)
    const key = tag.slice(O.length + 1)
    return t.say(`${O}.feedback.${key}`, {
      om: nl(t, 'om'),
      te: nl(t, 'te'),
      clause: nl(t, clauseOf(x).join(' ')),
      verb: nl(t, x.verb),
      split: nl(t, `${x.prefix ?? ''} te ${x.verb}`),
      modal: nl(t, x.mainModal !== undefined ? x.main.slice(1, x.mainModal).join(' ') : ''),
      intro: nl(t, x.intro.join(' ')),
    })
  },
  explain(d, t) {
    const x = omById(d.sentence)
    const args = {
      om: nl(t, 'om'),
      te: nl(t, 'te'),
      intro: nl(t, x.intro.join(' ')),
      verb: nl(t, x.verb),
      after: nl(t, x.after ?? ''),
      prefix: nl(t, x.prefix ?? ''),
      split: nl(t, `${x.prefix ?? ''} te ${x.verb}`),
      inf: nl(t, x.inf),
    }
    const steps: Said[] = [t.say(`${O}.step.${x.cls}`, args)]
    steps.push(
      t.say(
        x.prefix ? `${O}.step.separable` : x.after ? `${O}.step.modal` : `${O}.step.place`,
        args,
      ),
    )
    if (x.fronted) steps.push(t.say(`${O}.step.fronted`, args))
    steps.push(
      t.say(`${O}.step.answer`, {
        german: x.german,
        dutch: nl(t, written(x, sentenceOf(x), Boolean(x.fronted && !d.tiles))),
      }),
    )
    return steps
  },
  check(d, level) {
    const problems: string[] = []
    if (!omPool(level.form).includes(d.sentence)) problems.push(`${d.sentence} not at this level`)
    if ((level.form === 'choice') !== Boolean(d.options)) problems.push('choice and level disagree')
    if ((level.form === 'tiles') !== Boolean(d.tiles)) problems.push('tiles and level disagree')
    if (d.options && new Set(d.options).size !== d.options.length) problems.push('repeated options')
    if (d.tiles) {
      const extra = d.tiles.length - sentenceOf(omById(d.sentence)).length
      if (extra < 1 || extra > 3) problems.push(`${extra} distractors`)
      if (new Set(d.tiles.map((w) => w.toLowerCase())).size !== d.tiles.length)
        problems.push('repeated tiles')
    }
    return problems
  },
})

// zitten / staan / liggen / lopen te ----------------------------------------------------

export interface PosData {
  readonly sentence: string
  /** Level 1: the endings in display order. */
  readonly options?: readonly string[]
  /** Level 2: only te + infinitive is typed. */
  readonly gap?: boolean
  /** Level 3: the tiles in display order, distractors included. */
  readonly tiles?: readonly string[]
}

type PosForm = 'choice' | 'gap' | 'tiles' | 'text'

interface PosLevel extends LevelDef {
  readonly form: PosForm
}

const posPool = (form: PosForm) =>
  POSITIONAL.filter((x) => form !== 'choice' || x.shape === 'straight').map((x) => x.id)

/** The activity verb's form after a subject (with-und: «Hij zit en leest»). */
function activityForm(x: PosSentence): string {
  const a = activity(x.verb)
  if (x.person === 'pl') return a.inf
  if (x.person === 't') return a.t
  return a.stem
}

/** The posture verb, te and the infinitive: the accepted word orders. */
function posOrders(x: PosSentence): string[][] {
  const words = [...x.words]
  if (x.shape !== 'sub') return [words]
  // «dat hij zit te lezen» and «dat hij te lezen zit»: both are heard.
  const body = words.slice(0, x.at)
  return [words, [...body, 'te', x.verb, words[x.at]!]]
}

/** The mistakes of theory.md section 6 that apply to a sentence, as whole sentences. */
function posMistakes(x: PosSentence): Mistake[] {
  const a = activity(x.verb)
  const body = x.words.slice(0, -2)
  const out: Mistake[] = []
  const add = (tag: string, words: readonly string[]) => out.push({ tag: `${P}.${tag}`, words })
  add('te-missing', [...body, x.verb])
  add('aan-het', [...body, 'aan', 'het', x.verb])
  add('participle', [...body, 'te', a.participle])
  add('conjugated', [...body, 'te', a.t])
  add('te-after', [...body, x.verb, 'te'])
  if (x.shape === 'straight' && x.at > 0)
    add('german-am', [
      ...body.map((w, i) => (i === x.at ? GERMAN_SEIN[x.person] : w)),
      'am',
      x.verb,
    ])
  if (x.misfit)
    add(
      'wrong-posture',
      x.words.map((w, i) => (i === x.at ? postureForm(x.misfit!, x.person) : w)),
    )
  add(
    'verb-agreement',
    x.words.map((w, i) => (i === x.at ? wrongPersonForm(x.posture, x.person) : w)),
  )
  add('ing', [...body, 'te', `${x.verb}d`])
  if (x.shape !== 'question') add('with-und', [...body, 'en', activityForm(x)])
  return out
}

/** The ending mistakes as typed gap text (te + infinitive). */
function gapMistakes(x: PosSentence): { tag: string; text: string }[] {
  const n = x.words.length - 2
  return posMistakes(x)
    .filter((m) => m.words.slice(0, n).join(' ') === x.words.slice(0, n).join(' '))
    .map((m) => ({ tag: m.tag, text: m.words.slice(n).join(' ') }))
}

const posDistractors = (x: PosSentence): string[] => {
  const a = activity(x.verb)
  const out = [a.participle, a.t, 'en']
  if (x.misfit) out.push(postureForm(x.misfit, x.person))
  return out
}

export const positionalGenerator = defineGenerator<PosData, PosLevel>({
  id: `${P}.basic`,
  skill: P,
  levels: [
    { b: -1.2, form: 'choice', names: untranslated('zit te lezen: auswählen') },
    { b: -0.3, form: 'gap', names: untranslated('te + Infinitiv ergänzen') },
    { b: 0.5, form: 'tiles', names: untranslated('Sätze bauen, auch Fragen') },
    { b: 1.3, form: 'text', names: untranslated('Den Satz schreiben') },
  ],
  generate(level, rng) {
    const x = positionalById(rng.pick(posPool(level.form)))
    const a = activity(x.verb)
    switch (level.form) {
      case 'choice': {
        const third = rng.chance(0.5) ? `te ${a.participle}` : `te ${a.t}`
        return { sentence: x.id, options: rng.shuffle([`te ${x.verb}`, x.verb, third]) }
      }
      case 'gap':
        return { sentence: x.id, gap: true }
      case 'tiles': {
        const extra = rng.sample(posDistractors(x), rng.int(2, 3))
        return { sentence: x.id, tiles: rng.shuffle([...capitalFirst(x.words), ...extra]) }
      }
      case 'text':
        return { sentence: x.id }
    }
  },
  answer(d) {
    const x = positionalById(d.sentence)
    if (d.options)
      return { kind: 'choice', count: d.options.length, correct: d.options.indexOf(`te ${x.verb}`) }
    if (d.gap) return { kind: 'text', accept: [`te ${x.verb}`] }
    if (d.tiles) return { kind: 'tiles', tiles: d.tiles, accept: posOrders(x).map(capitalFirst) }
    return { kind: 'text', accept: posOrders(x).map((w) => posWritten(x, w)) }
  },
  bugs(d): readonly BugDef[] {
    const x = positionalById(d.sentence)
    if (d.options) return choiceBugs(d.options, gapMistakes(x))
    if (d.gap)
      return distinctBugs(
        text(`te ${x.verb}`),
        gapMistakes(x).map((m) => ({ tag: m.tag, answer: text(m.text) })),
      )
    if (d.tiles)
      return distinctBugs(
        tilesValue(capitalFirst(x.words)),
        posMistakes(x)
          .filter((m) => layable(m.words, d.tiles!))
          .map((m) => ({ tag: m.tag, answer: tilesValue(m.words) })),
      )
    return distinctBugs(
      text(posWritten(x, x.words)),
      posMistakes(x).map((m) => ({ tag: m.tag, answer: text(posWritten(x, m.words)) })),
    )
  },
  render(d, t) {
    const x = positionalById(d.sentence)
    const args = { german: x.german, posture: nl(t, x.posture), inf: nl(t, x.verb) }
    if (d.options) {
      const gap = (g: string) => posWritten(x, [...x.words.slice(0, -2), g])
      return {
        ...t.say(`${P}.prompt.choice`, {
          german: x.german,
          gap: nl(t, gap('___')),
          gapSpoken: nl(t, `${capital(x.words.slice(0, -2).join(' '))} …`),
        }),
        input: { kind: 'choice', options: d.options.map((o) => nl(t, o).text) },
      }
    }
    if (d.gap)
      return {
        ...t.say(`${P}.prompt.gap`, args),
        input: {
          kind: 'text',
          lang: NL,
          before: nl(t, capital(x.words.slice(0, -2).join(' '))).text,
          after: x.shape === 'question' ? '?' : '.',
        },
      }
    if (d.tiles)
      return {
        ...t.say(`${P}.prompt.tiles`, args),
        input: { kind: 'tiles', tiles: d.tiles, lang: NL },
      }
    return { ...t.say(`${P}.prompt.text`, args), input: { kind: 'text', lang: NL } }
  },
  hints(d, t) {
    const x = positionalById(d.sentence)
    const args = {
      posture: nl(t, x.posture),
      form: nl(t, x.words[x.at]!),
      ending: nl(t, `te ${x.verb}`),
      inf: nl(t, x.verb),
      te: nl(t, 'te'),
    }
    return [t.say(`${P}.hint1`, args), t.say(`${P}.hint2.${x.shape}`, args)]
  },
  feedback(tag, d, t) {
    const x = positionalById(d.sentence)
    const key = tag.slice(P.length + 1)
    return t.say(`${P}.feedback.${key}`, {
      ending: nl(t, `te ${x.verb}`),
      inf: nl(t, x.verb),
      form: nl(t, x.words[x.at]!),
      posture: nl(t, x.posture),
      aanHet: nl(t, `aan het ${x.verb} zijn`),
      te: nl(t, 'te'),
    })
  },
  explain(d, t) {
    const x = positionalById(d.sentence)
    const args = {
      posture: nl(t, x.posture),
      form: nl(t, x.words[x.at]!),
      ending: nl(t, `te ${x.verb}`),
      inf: nl(t, x.verb),
      german: activity(x.verb).german,
    }
    return [
      t.say(`${P}.step.posture`, args),
      t.say(`${P}.step.${x.shape}`, args),
      t.say(`${P}.step.answer`, { german: x.german, dutch: nl(t, posWritten(x, x.words)) }),
    ]
  },
  check(d, level) {
    const problems: string[] = []
    if (!posPool(level.form).includes(d.sentence)) problems.push(`${d.sentence} not at this level`)
    if ((level.form === 'choice') !== Boolean(d.options)) problems.push('choice and level disagree')
    if ((level.form === 'tiles') !== Boolean(d.tiles)) problems.push('tiles and level disagree')
    if (d.tiles) {
      const extra = d.tiles.length - positionalById(d.sentence).words.length
      if (extra < 2 || extra > 3) problems.push(`${extra} distractors`)
      if (new Set(d.tiles.map((w) => w.toLowerCase())).size !== d.tiles.length)
        problems.push('repeated tiles')
    }
    return problems
  },
})

export const generators = [omteGenerator, positionalGenerator]
