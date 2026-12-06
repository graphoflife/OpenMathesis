/**
 * Generators of nl.passive (theory.md sections 3, 6 and 7), both built the
 * same way, one per tense:
 * - nl.passive.present.basic: level 1 chooses wordt / worden / word / is for
 *   a gap (`choice`); level 2 types worden + participle after the subject
 *   (`text`); level 3 turns an active sentence into the passive (`text`, the
 *   agent with door or dropped for «ze»); level 4 builds the German sentence
 *   from tiles (`tiles`, with door and impersonal sentences, 2–3 distractors);
 *   level 5 types it.
 * - nl.passive.perfect.basic: level 1 chooses is / zijn / wordt / heeft
 *   (`choice`); level 2 types zijn + participle (`text`); level 3 turns the
 *   present passive into the perfect (`text`); level 4 builds the sentence
 *   from tiles (distractors: geworden, wordt, heeft, van); level 5 types it.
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
  auxOf,
  build,
  capital,
  frame,
  NL,
  orders,
  otherEnding,
  SENTENCES,
  sentenceById,
  verbByInf,
  withoutGe,
  written,
  type PassiveSentence,
  type Tense,
} from './data.ts'

const PRESENT = 'nl.passive.present'
const PERFECT = 'nl.passive.perfect'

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

const capitalFirst = (words: readonly string[]) => words.map((w, i) => (i === 0 ? capital(w) : w))

const isImpersonal = (x: PassiveSentence) => !x.subj || x.subj[0] === 'er'
const hasAgent = (x: PassiveSentence) => x.mid[0] === 'door'

/** The present mistakes of theory.md section 6 that apply to a sentence. */
function presentMistakes(x: PassiveSentence): Mistake[] {
  const verb = verbByInf(x.verb)
  const aux = [auxOf(x, 'present')]
  const part = verb.participle
  const out: Mistake[] = []
  const add = (tag: string, words: readonly string[]) =>
    out.push({ tag: `${PRESENT}.${tag}`, words })
  if (x.plural) add('wordt-for-worden', build(x, ['wordt'], [part]))
  add('word-for-wordt', build(x, ['word'], [part]))
  add('german-werden', build(x, [x.plural ? 'werden' : 'wird'], [part]))
  add('infinitive', build(x, aux, [verb.inf]))
  const ending = otherEnding(verb)
  if (ending) add('participle-form', build(x, aux, [ending]))
  const bare = withoutGe(verb)
  if (bare) add('ge-missing', build(x, aux, [bare]))
  if (verb.noGe) add('ge-after-prefix', build(x, aux, [`ge${part}`]))
  add('zijn-for-worden', build(x, [x.plural ? 'zijn' : 'is'], [part]))
  if (verb.t && !verb.intransitive && !isImpersonal(x))
    add('active', build(x, [x.plural ? verb.inf : verb.t], []))
  add('hebben', build(x, [x.plural ? 'hebben' : 'heeft'], [part]))
  if (hasAgent(x)) add('van-for-door', build(x, aux, [part], ['van', ...x.mid.slice(1)]))
  if (x.mid.length > 0 && !x.midPP)
    add('participle-early', [...build(x, aux, [part], []), ...x.mid])
  if (x.subj?.[0] === 'er' && !x.pre) add('er-missing', build(x, aux, [part]).slice(1))
  if (verb.germanParticiple && verb.germanParticiple !== part)
    add('german-participle', build(x, aux, [verb.germanParticiple]))
  return out
}

/** The perfect mistakes of theory.md section 6 that apply to a sentence. */
function perfectMistakes(x: PassiveSentence): Mistake[] {
  const verb = verbByInf(x.verb)
  const aux = [auxOf(x, 'perfect')]
  const part = verb.participle
  const out: Mistake[] = []
  const add = (tag: string, words: readonly string[]) =>
    out.push({ tag: `${PERFECT}.${tag}`, words })
  add('geworden', build(x, aux, [part, 'geworden']))
  add('worden-for-zijn', build(x, [x.plural ? 'worden' : 'wordt'], [part]))
  add('hebben', build(x, [x.plural ? 'hebben' : 'heeft'], [part]))
  if (x.plural) add('is-for-zijn', build(x, ['is'], [part]))
  else add('zijn-for-is', build(x, ['zijn'], [part]))
  const ending = otherEnding(verb)
  if (ending) add('participle-form', build(x, aux, [ending]))
  if (verb.noGe) add('ge-after-prefix', build(x, aux, [`ge${part}`]))
  add('worden-participle', build(x, aux, ['geworden', part]))
  if (hasAgent(x)) add('van-for-door', build(x, aux, [part], ['van', ...x.mid.slice(1)]))
  add('infinitive', build(x, aux, [verb.inf]))
  add('german-wordt', build(x, aux, [part, 'worden']))
  return out
}

const mistakesOf = (x: PassiveSentence, tense: Tense) =>
  tense === 'present' ? presentMistakes(x) : perfectMistakes(x)

/** The choice options: the right auxiliary and three wrong ones, each a known mistake. */
function auxOptions(x: PassiveSentence, tense: Tense): string[] {
  if (tense === 'present')
    return x.plural ? ['worden', 'wordt', 'word', 'zijn'] : ['wordt', 'worden', 'word', 'is']
  return x.plural ? ['zijn', 'worden', 'hebben', 'is'] : ['is', 'wordt', 'heeft', 'zijn']
}

/** The tile distractors of a sentence, in a fixed order (generate picks from them). */
function distractors(x: PassiveSentence, tense: Tense): string[] {
  const verb = verbByInf(x.verb)
  const out =
    tense === 'present'
      ? [x.plural ? 'wordt' : 'worden', x.plural ? 'zijn' : 'is', verb.inf]
      : ['geworden', x.plural ? 'worden' : 'wordt', x.plural ? 'hebben' : 'heeft']
  if (tense === 'present' && verb.germanParticiple && verb.germanParticiple !== verb.participle)
    out.push(verb.germanParticiple)
  if (hasAgent(x)) out.push('van')
  return out
}

export interface PassiveData {
  readonly sentence: string
  /** Level 1: the auxiliaries in display order. */
  readonly options?: readonly string[]
  /** Level 2: only the auxiliary and the participle are typed. */
  readonly gap?: boolean
  /** Level 3: from the active (present) or the present passive (perfect). */
  readonly convert?: boolean
  /** Level 4: the tiles in display order, distractors included. */
  readonly tiles?: readonly string[]
}

type Form = 'choice' | 'gap' | 'convert' | 'tiles' | 'text'

interface PassiveLevel extends LevelDef {
  readonly form: Form
}

function poolOf(tense: Tense, form: Form): string[] {
  const asked = SENTENCES.filter((x) => tense === 'present' || x.perfect)
  const pick = (f: (x: PassiveSentence) => boolean) => asked.filter(f).map((x) => x.id)
  switch (form) {
    case 'gap':
      return pick((x) => !x.pre && x.mid.length === 0 && Boolean(x.subj))
    case 'convert':
      return pick((x) => tense === 'perfect' || Boolean(x.active))
    default:
      return pick(() => true)
  }
}

/** One generator per tense: the two skills share their item forms. */
function passiveGenerator(tense: Tense) {
  const S = tense === 'present' ? PRESENT : PERFECT
  const germanOf = (x: PassiveSentence) =>
    tense === 'present' ? x.german : (x.germanPerfect ?? x.german)
  const ending = (x: PassiveSentence) => `${auxOf(x, tense)} ${verbByInf(x.verb).participle}`
  const answerText = (x: PassiveSentence) => written(orders(x, tense)[0]!)

  /** Gap mistakes: the sentence mistakes that keep the words before the auxiliary. */
  function gapMistakes(x: PassiveSentence): { tag: string; text: string }[] {
    const head = frame(x).head
    return mistakesOf(x, tense)
      .filter((m) => m.words.slice(0, head.length).join(' ') === head.join(' '))
      .map((m) => ({ tag: m.tag, text: m.words.slice(head.length).join(' ') }))
  }

  return defineGenerator<PassiveData, PassiveLevel>({
    id: `${S}.basic`,
    skill: S,
    levels:
      tense === 'present'
        ? [
            { b: -1.2, form: 'choice', names: untranslated('wordt oder worden? Auswählen') },
            { b: -0.5, form: 'gap', names: untranslated('wordt/worden + Partizip schreiben') },
            { b: 0.1, form: 'convert', names: untranslated('Aktiv → Passiv') },
            { b: 0.7, form: 'tiles', names: untranslated('Sätze bauen, mit door und er') },
            { b: 1.3, form: 'text', names: untranslated('Den Satz schreiben') },
          ]
        : [
            { b: -1.2, form: 'choice', names: untranslated('is, wordt oder heeft? Auswählen') },
            { b: -0.5, form: 'gap', names: untranslated('is/zijn + Partizip schreiben') },
            { b: 0.1, form: 'convert', names: untranslated('wordt gebouwd → is gebouwd') },
            { b: 0.7, form: 'tiles', names: untranslated('Sätze bauen, ohne geworden') },
            { b: 1.3, form: 'text', names: untranslated('Den Satz schreiben') },
          ],
    generate(level, rng) {
      const x = sentenceById(rng.pick(poolOf(tense, level.form)))
      switch (level.form) {
        case 'choice':
          return { sentence: x.id, options: rng.shuffle(auxOptions(x, tense)) }
        case 'gap':
          return { sentence: x.id, gap: true }
        case 'convert':
          return { sentence: x.id, convert: true }
        case 'tiles': {
          const pool = distractors(x, tense)
          const extra = rng.sample(pool, Math.min(pool.length, rng.int(2, 3)))
          const words = capitalFirst(orders(x, tense)[0]!)
          return { sentence: x.id, tiles: rng.shuffle([...words, ...extra]) }
        }
        case 'text':
          return { sentence: x.id }
      }
    },
    answer(d) {
      const x = sentenceById(d.sentence)
      if (d.options)
        return {
          kind: 'choice',
          count: d.options.length,
          correct: d.options.indexOf(auxOf(x, tense)),
        }
      if (d.gap) return { kind: 'text', accept: [ending(x)] }
      if (d.tiles)
        return { kind: 'tiles', tiles: d.tiles, accept: orders(x, tense).map(capitalFirst) }
      return { kind: 'text', accept: orders(x, tense).map(written) }
    },
    bugs(d): readonly BugDef[] {
      const x = sentenceById(d.sentence)
      if (d.options) {
        const out: BugDef[] = []
        for (const m of gapMistakes(x)) {
          const index = d.options.indexOf(m.text.split(' ')[0]!)
          const sameParticiple =
            m.text.split(' ').slice(1).join(' ') === verbByInf(x.verb).participle
          if (
            index >= 0 &&
            sameParticiple &&
            !out.some((o) => o.answer.kind === 'choice' && o.answer.index === index)
          )
            out.push({ tag: m.tag, answer: { kind: 'choice', index } })
        }
        return out
      }
      if (d.gap)
        return distinctBugs(
          text(ending(x)),
          gapMistakes(x).map((m) => ({ tag: m.tag, answer: text(m.text) })),
        )
      const mistakes = mistakesOf(x, tense)
      if (d.tiles)
        return distinctBugs(
          tilesValue(capitalFirst(orders(x, tense)[0]!)),
          mistakes
            .filter((m) => layable(m.words, d.tiles!))
            .map((m) => ({ tag: m.tag, answer: tilesValue(m.words) })),
        )
      return distinctBugs(
        text(answerText(x)),
        mistakes.map((m) => ({ tag: m.tag, answer: text(written(m.words)) })),
      )
    },
    render(d, t) {
      const x = sentenceById(d.sentence)
      const verb = verbByInf(x.verb)
      const args = { german: germanOf(x), inf: nl(t, verb.inf) }
      if (d.options) {
        const gap = (g: string) => written(build(x, [g], [verb.participle]))
        return {
          ...t.say(`${S}.prompt.choice`, {
            german: germanOf(x),
            gap: nl(t, gap('___')),
            gapSpoken: nl(t, gap('…')),
          }),
          input: { kind: 'choice', options: d.options.map((o) => nl(t, o).text) },
        }
      }
      if (d.gap)
        return {
          ...t.say(`${S}.prompt.gap`, args),
          input: {
            kind: 'text',
            lang: NL,
            before: nl(t, capital(frame(x).head.join(' '))).text,
            after: '.',
          },
        }
      if (d.convert) {
        if (tense === 'perfect')
          return {
            ...t.say(`${S}.prompt.convert`, {
              source: nl(t, written(orders(x, 'present')[0]!)),
            }),
            input: { kind: 'text', lang: NL },
          }
        const key = hasAgent(x) ? 'agent' : 'ze'
        return {
          ...t.say(`${S}.prompt.convert.${key}`, {
            source: nl(t, written(x.active!.split(' '))),
            ze: nl(t, 'ze'),
            door: nl(t, 'door'),
          }),
          input: { kind: 'text', lang: NL },
        }
      }
      if (d.tiles)
        return {
          ...t.say(`${S}.prompt.tiles`, args),
          input: { kind: 'tiles', tiles: d.tiles, lang: NL },
        }
      return { ...t.say(`${S}.prompt.text`, args), input: { kind: 'text', lang: NL } }
    },
    hints(d, t) {
      const x = sentenceById(d.sentence)
      const verb = verbByInf(x.verb)
      const args = {
        worden: nl(t, 'worden'),
        zijn: nl(t, 'zijn'),
        aux: nl(t, auxOf(x, tense)),
        subj: nl(t, (x.subj ?? []).join(' ')),
        inf: nl(t, verb.inf),
        door: nl(t, 'door'),
        agent: nl(t, x.mid.join(' ')),
        ze: nl(t, 'ze'),
      }
      const number = isImpersonal(x) ? 'impersonal' : x.plural ? 'plural' : 'singular'
      if (tense === 'present' && d.convert)
        return [
          t.say(`${S}.hint1.convert`, args),
          t.say(hasAgent(x) ? `${S}.hint2.agent` : `${S}.hint2.ze`, args),
        ]
      return [t.say(`${S}.hint1`, args), t.say(`${S}.hint2.${number}`, args)]
    },
    feedback(tag, d, t) {
      const x = sentenceById(d.sentence)
      const verb = verbByInf(x.verb)
      const key = tag.slice(S.length + 1)
      return t.say(`${S}.feedback.${key}`, {
        aux: nl(t, auxOf(x, tense)),
        part: nl(t, verb.participle),
        inf: nl(t, verb.inf),
        ending: nl(t, ending(x)),
        subj: nl(t, (x.subj ?? []).join(' ')),
        door: nl(t, 'door'),
        er: nl(t, 'er'),
        geworden: nl(t, 'geworden'),
        worden: nl(t, 'worden'),
        zijn: nl(t, 'zijn'),
        word: nl(t, 'word'),
        kofschip: nl(t, "'t kofschip"),
        sentence: nl(t, answerText(x)),
      })
    },
    explain(d, t) {
      const x = sentenceById(d.sentence)
      const verb = verbByInf(x.verb)
      const args = {
        aux: nl(t, auxOf(x, tense)),
        presentAux: nl(t, auxOf(x, 'present')),
        subj: nl(t, (x.subj ?? []).join(' ')),
        inf: nl(t, verb.inf),
        part: nl(t, verb.participle),
        german: verb.german,
        prefix: nl(t, verb.prefix ?? ''),
        worden: nl(t, 'worden'),
        door: nl(t, 'door'),
        agent: nl(t, x.mid.join(' ')),
        er: nl(t, 'er'),
      }
      const number = isImpersonal(x) ? 'impersonal' : x.plural ? 'plural' : 'singular'
      const steps: Said[] = []
      if (tense === 'present' && d.convert) steps.push(t.say(`${S}.step.convert`, args))
      steps.push(t.say(`${S}.step.${number}`, args))
      steps.push(
        t.say(
          verb.noGe
            ? `${S}.step.no-ge`
            : verb.prefix
              ? `${S}.step.separable`
              : `${S}.step.participle`,
          args,
        ),
      )
      if (hasAgent(x)) steps.push(t.say(`${S}.step.agent`, args))
      steps.push(t.say(`${S}.step.answer`, { german: germanOf(x), dutch: nl(t, answerText(x)) }))
      return steps
    },
    check(d, level) {
      const problems: string[] = []
      if (!poolOf(tense, level.form).includes(d.sentence))
        problems.push(`${d.sentence} not at this level`)
      if ((level.form === 'choice') !== Boolean(d.options))
        problems.push('choice and level disagree')
      if ((level.form === 'tiles') !== Boolean(d.tiles)) problems.push('tiles and level disagree')
      if (d.tiles) {
        const extra = d.tiles.length - orders(sentenceById(d.sentence), tense)[0]!.length
        if (extra < 2 || extra > 3) problems.push(`${extra} distractors`)
        const words = new Set(orders(sentenceById(d.sentence), tense)[0])
        if (distractors(sentenceById(d.sentence), tense).some((w) => words.has(w)))
          problems.push('a distractor is in the sentence')
      }
      return problems
    },
  })
}

export const presentGenerator = passiveGenerator('present')
export const perfectGenerator = passiveGenerator('perfect')

export const generators = [presentGenerator, perfectGenerator]
