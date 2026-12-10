/**
 * Generators of nl.word-order (theory.md sections 4, 6 and 7):
 * - nl.word-order.v2.basic: a German statement to build in Dutch from word
 *   tiles (`tiles`). Level 1 subject first with one distractor (the German
 *   word); level 2 another part in front, so the subject moves behind the verb,
 *   with a wrong verb form too; level 3 both, three distractors; level 4 time
 *   before place and two clauses joined by en/maar. The other order (subject
 *   first or fronted) is always accepted when it has the same words.
 * - nl.word-order.qwords.basic: question words, one fact per word. Levels 1–2
 *   typed (German word with an example question → Dutch word), level 3 a
 *   choice between wie, wat and hoe (the false friends), level 4 typed: the
 *   false friends and the two-part «waar ... vandaan/naartoe».
 * - nl.word-order.questions.basic: German question → Dutch question. Level 1
 *   yes/no questions (verb first), level 2 question word + verb + subject,
 *   level 3 with hoe + adjective, welke, hoeveel and vandaan/naartoe (all
 *   tiles); level 4 every question typed.
 */
import type { AnswerValue } from '@openmathesis/core'
import {
  defineGenerator,
  distinctBugs,
  inLanguage,
  untranslated,
  type BugDef,
  type LevelDef,
  type Said,
  type Toolkit,
} from '@openmathesis/pack-sdk'
import {
  FRAME_OPTIONS,
  frameById,
  FRAMES,
  questionById,
  questionWordById,
  questionWords,
  QUESTION_WORDS,
  SPLIT_QUESTIONS,
  splitQuestionById,
  statementById,
  STATEMENTS,
  typedAnswers,
  WH_HARD,
  WH_SIMPLE,
  YES_NO,
  type Question,
  type Statement,
} from './data.ts'
import { asSentence, capitalFirst as capitalized, NL } from '../../src/dutch.ts'

const V = 'nl.word-order.v2'
const Q = 'nl.word-order.qwords'
const F = 'nl.word-order.questions'

const nl = (t: Toolkit, words: readonly string[] | string) =>
  t.foreign(NL, typeof words === 'string' ? words : words.join(' '))

const tilesValue = (words: readonly string[]): AnswerValue => ({ kind: 'tiles', words })

// Verb second ------------------------------------------------------------------------

export interface V2Data {
  readonly statement: string
  /** True when the German sentence starts with another part than the subject. */
  readonly fronted: boolean
  /** The tiles in display order, distractors included. */
  readonly tiles: readonly string[]
}

interface V2Level extends LevelDef {
  readonly statements: readonly string[]
  readonly order: 'straight' | 'fronted' | 'either'
  /** Distractors besides the German word. */
  readonly others: 0 | 1 | 2
}

const plain = STATEMENTS.filter((s) => !s.timePlace && !s.coordination)
const SHORT = plain.filter((s) => s.straight.length <= 4).map((s) => s.id)
const LONG = STATEMENTS.filter((s) => s.timePlace || s.coordination).map((s) => s.id)

/** The order the item asks for. */
const asked = (s: Statement, fronted: boolean): readonly string[] =>
  capitalized(fronted && s.fronted ? s.fronted.words : s.straight)

/** Parts of a fronted sentence: what is in front, the verb, the subject, the rest. */
function frontParts(s: Statement) {
  const words = s.fronted!.words
  const verb = s.straight[s.subject]!
  const at = words.indexOf(verb)
  return {
    front: words.slice(0, at),
    verb,
    subject: words.slice(at + 1, at + 1 + s.subject),
    rest: words.slice(at + 1 + s.subject),
  }
}

export const v2Generator = defineGenerator<V2Data, V2Level>({
  id: `${V}.basic`,
  skill: V,
  levels: [
    {
      b: -1.2,
      statements: SHORT,
      order: 'straight',
      others: 0,
      names: untranslated('Subjekt vorn'),
    },
    {
      b: -0.4,
      statements: plain.map((s) => s.id),
      order: 'fronted',
      others: 1,
      names: untranslated('Etwas anderes vorn'),
    },
    {
      b: 0.4,
      statements: plain.map((s) => s.id),
      order: 'either',
      others: 2,
      names: untranslated('Gemischt, drei falsche Wörter'),
    },
    {
      b: 1.2,
      statements: LONG,
      order: 'either',
      others: 2,
      names: untranslated('Zeit vor Ort, en und maar'),
    },
  ],
  generate(level, rng) {
    const s = statementById(rng.pick(level.statements))
    const fronted =
      s.fronted !== undefined &&
      (level.order === 'fronted' || (level.order === 'either' && rng.chance(0.5)))
    return {
      statement: s.id,
      fronted,
      tiles: rng.shuffle([
        ...asked(s, fronted),
        s.germanWord.word,
        ...s.others.slice(0, level.others),
      ]),
    }
  },
  answer(d) {
    const s = statementById(d.statement)
    const first = asked(s, d.fronted)
    const accept = [first]
    if (s.fronted) accept.push(d.fronted ? s.straight : s.fronted.words)
    return { kind: 'tiles', tiles: d.tiles, accept }
  },
  bugs(d): readonly BugDef[] {
    const s = statementById(d.statement)
    const words = asked(s, d.fronted)
    const bugs: (BugDef | undefined)[] = []
    if (d.fronted) {
      // «Morgen ik werk»: the subject stayed in front of the verb.
      const p = frontParts(s)
      bugs.push({
        tag: `${V}.no-inversion`,
        answer: tilesValue([...p.front, ...p.subject, p.verb, ...p.rest]),
      })
    } else if (s.coordination) {
      // «..., maar werk ik»: the second clause turned round as if en/maar were a position.
      const c = s.coordination
      const second = s.straight.slice(c.conj + 1)
      bugs.push({
        tag: `${V}.inverted-without-front`,
        answer: tilesValue([
          ...s.straight.slice(0, c.conj + 1),
          second[c.subject]!,
          ...second.slice(0, c.subject),
          ...second.slice(c.subject + 1),
        ]),
      })
    } else {
      // «Werk ik morgen»: verb first, as in a question.
      const subject = s.straight.slice(0, s.subject)
      bugs.push({
        tag: `${V}.inverted-without-front`,
        answer: tilesValue([
          s.straight[s.subject]!,
          ...subject,
          ...s.straight.slice(s.subject + 1),
        ]),
      })
    }
    // The German word in place of its Dutch one.
    const i = words.findIndex((w) => w.toLowerCase() === s.germanWord.dutch)
    bugs.push({
      tag: `${V}.german-word`,
      answer: tilesValue(words.map((w, k) => (k === i ? s.germanWord.word : w))),
    })
    if (s.timePlace && !d.fronted) {
      // «Ik ga naar school morgen»: place before time.
      const head = s.straight.slice(0, s.subject + 1)
      bugs.push({
        tag: `${V}.place-before-time`,
        answer: tilesValue([...head, ...s.timePlace.place, ...s.timePlace.time]),
      })
    }
    return distinctBugs(tilesValue(words), bugs)
  },
  render(d, t) {
    const s = statementById(d.statement)
    const german = d.fronted && s.fronted ? s.fronted.german : s.german
    return {
      ...t.say(`${V}.prompt`, { german }),
      input: { kind: 'tiles', tiles: d.tiles, lang: NL },
    }
  },
  hints(d, t) {
    const s = statementById(d.statement)
    const verb = nl(t, s.straight[s.subject]!)
    const second = d.fronted
      ? t.say(`${V}.hint.fronted`, {
          front: nl(t, frontParts(s).front),
          verb,
          subject: nl(t, s.straight.slice(0, s.subject)),
        })
      : s.coordination
        ? t.say(`${V}.hint.coordination`, { conj: nl(t, s.straight[s.coordination.conj]!) })
        : t.say(`${V}.hint.straight`, { subject: nl(t, s.straight.slice(0, s.subject)), verb })
    return [t.say(`${V}.hint.second`), second]
  },
  feedback(tag, d, t) {
    const s = statementById(d.statement)
    switch (tag) {
      case `${V}.no-inversion`:
        return t.say(`${V}.feedback.no-inversion`, { front: nl(t, frontParts(s).front) })
      case `${V}.inverted-without-front`:
        return s.coordination
          ? t.say(`${V}.feedback.inverted-coordination`, {
              conj: nl(t, s.straight[s.coordination.conj]!),
            })
          : t.say(`${V}.feedback.inverted`)
      case `${V}.german-word`:
        return t.say(`${V}.feedback.german`, {
          word: s.germanWord.word,
          dutch: nl(t, s.germanWord.dutch),
        })
      case `${V}.place-before-time`:
        return t.say(`${V}.feedback.place-before-time`, {
          time: nl(t, s.timePlace!.time),
          place: nl(t, s.timePlace!.place),
        })
      default:
        return undefined
    }
  },
  explain(d, t) {
    const s = statementById(d.statement)
    const words = asked(s, d.fronted)
    const verb = nl(t, s.straight[s.subject]!)
    const steps: Said[] = []
    if (d.fronted) {
      const p = frontParts(s)
      steps.push(
        t.say(`${V}.step.fronted`, { front: nl(t, p.front), verb, subject: nl(t, p.subject) }),
      )
    } else {
      steps.push(
        t.say(`${V}.step.straight`, { subject: nl(t, s.straight.slice(0, s.subject)), verb }),
      )
    }
    if (s.coordination)
      steps.push(t.say(`${V}.step.coordination`, { conj: nl(t, s.straight[s.coordination.conj]!) }))
    if (s.timePlace && !d.fronted)
      steps.push(
        t.say(`${V}.step.time-place`, {
          time: nl(t, s.timePlace.time),
          place: nl(t, s.timePlace.place),
        }),
      )
    const dutch = asSentence(words, '.')
    const german = d.fronted && s.fronted ? s.fronted.german : s.german
    steps.push(t.say(`${V}.step.answer`, { german, dutch: nl(t, dutch) }))
    return steps
  },
  check(d, level) {
    const s = statementById(d.statement)
    const problems: string[] = []
    if (!level.statements.includes(s.id)) problems.push(`${s.id} is not asked at this level`)
    if (level.order === 'fronted' && !d.fronted) problems.push('not fronted')
    if (level.order === 'straight' && d.fronted) problems.push('fronted at a straight level')
    const distractors = d.tiles.length - asked(s, d.fronted).length
    if (distractors !== 1 + level.others) problems.push(`${distractors} distractors`)
    return problems
  },
})

// Question words ---------------------------------------------------------------------

export interface QwordsData {
  readonly form: 'word' | 'split' | 'choice'
  /** A question word, a split question or a frame id. */
  readonly id: string
  /** Choice only: wie, wat, hoe in display order. */
  readonly options?: readonly string[]
}

interface QwordsLevel extends LevelDef {
  readonly items: readonly { readonly form: QwordsData['form']; readonly id: string }[]
}

const words = (ids: readonly string[]) => ids.map((id) => ({ form: 'word' as const, id }))

export const qwordsGenerator = defineGenerator<QwordsData, QwordsLevel>({
  id: `${Q}.basic`,
  skill: Q,
  levels: [
    {
      b: -1.2,
      items: words(['wat', 'waar', 'wanneer', 'waarom']),
      names: untranslated('Vier Fragewörter wie im Deutschen'),
    },
    {
      b: -0.4,
      items: words(QUESTION_WORDS.map((w) => w.id)),
      names: untranslated('Alle acht Fragewörter'),
    },
    {
      b: 0.4,
      items: FRAMES.map((f) => ({ form: 'choice' as const, id: f.id })),
      names: untranslated('wie, wat oder hoe?'),
    },
    {
      b: 1.2,
      items: [
        ...words(['wie', 'hoe', 'hoeveel']),
        ...SPLIT_QUESTIONS.map((x) => ({ form: 'split' as const, id: x.id })),
      ],
      names: untranslated('Falsche Freunde und waar ... vandaan'),
    },
  ],
  generate(level, rng) {
    const item = rng.pick(level.items)
    if (item.form !== 'choice') return { form: item.form, id: item.id }
    return { form: 'choice', id: item.id, options: rng.shuffle(FRAME_OPTIONS) }
  },
  fact(d) {
    return d.form === 'choice' ? frameById(d.id).answer : d.id
  },
  answer(d) {
    if (d.form === 'word') return { kind: 'text', accept: questionWordById(d.id).accept }
    if (d.form === 'split') return { kind: 'text', accept: splitQuestionById(d.id).accept }
    return { kind: 'choice', count: 3, correct: d.options!.indexOf(frameById(d.id).answer) }
  },
  bugs(d): readonly BugDef[] {
    const text = (tag: string, s: string): BugDef => ({
      tag: `${Q}.${tag}`,
      answer: { kind: 'text', text: s },
    })
    if (d.form === 'split') return [text('woher-no-vandaan', splitQuestionById(d.id).withoutPart)]
    if (d.form === 'choice') {
      const answer = frameById(d.id).answer
      const pick = (tag: string, option: string): BugDef => ({
        tag: `${Q}.${tag}`,
        answer: { kind: 'choice', index: d.options!.indexOf(option) },
      })
      if (answer === 'hoe') return [pick('german-wie', 'wie')]
      if (answer === 'wie') return [pick('wie-for-who', 'hoe'), pick('wat-for-wie', 'wat')]
      return []
    }
    const w = questionWordById(d.id)
    const bugs: BugDef[] = []
    if (w.id === 'hoe') bugs.push(text('german-wie', 'wie'))
    else if (w.id === 'hoeveel')
      bugs.push(text('german-wie', 'wie veel'), text('german-wie', 'wieveel'))
    else if (w.id === 'wie') bugs.push(text('wie-for-who', 'hoe'), text('wat-for-wie', 'wat'))
    bugs.push(text('german-word', w.german))
    return distinctBugs({ kind: 'text', text: w.accept[0]! }, bugs)
  },
  render(d, t) {
    if (d.form === 'word') {
      const w = questionWordById(d.id)
      return {
        ...t.say(`${Q}.prompt.word`, { german: w.german, example: w.example }),
        input: { kind: 'text', lang: NL },
      }
    }
    if (d.form === 'split') {
      return {
        ...t.say(`${Q}.prompt.split`, { german: splitQuestionById(d.id).german }),
        input: { kind: 'text', lang: NL },
      }
    }
    const f = frameById(d.id)
    const gap: Said = {
      text: inLanguage(NL, `___ ${f.rest}`),
      spoken: inLanguage(NL, `… ${f.rest}`),
    }
    return {
      ...t.say(`${Q}.prompt.choice`, { gap, german: f.german }),
      input: { kind: 'choice', options: d.options!.map((o) => inLanguage(NL, o)) },
    }
  },
  hints(d, t) {
    if (d.form === 'split') {
      const x = splitQuestionById(d.id)
      return [
        t.say(`${Q}.hint.split`),
        t.say(`${Q}.hint.split-parts`, { waar: nl(t, 'waar'), part: nl(t, x.part) }),
      ]
    }
    if (d.form === 'choice') {
      const answer = frameById(d.id).answer
      return [
        t.say(`${Q}.hint.false-friends`, { wie: nl(t, 'wie'), hoe: nl(t, 'hoe') }),
        t.say(`${Q}.hint.asks-${answer}`),
      ]
    }
    const w = questionWordById(d.id)
    const first = w.id === 'hoe' || w.id === 'wie' ? 'false-friends' : 'related'
    return [
      t.say(`${Q}.hint.${first}`, { wie: nl(t, 'wie'), hoe: nl(t, 'hoe') }),
      t.say(`${Q}.hint.letters`, { count: w.accept[0]!.length, first: w.accept[0]!.charAt(0) }),
    ]
  },
  feedback(tag, d, t) {
    const args = { wie: nl(t, 'wie'), hoe: nl(t, 'hoe'), wat: nl(t, 'wat') }
    switch (tag) {
      case `${Q}.german-word`:
        return t.say(`${Q}.feedback.german`)
      case `${Q}.german-wie`:
        return t.say(`${Q}.feedback.german-wie`, args)
      case `${Q}.wie-for-who`:
        return t.say(`${Q}.feedback.wie-for-who`, args)
      case `${Q}.wat-for-wie`:
        return t.say(`${Q}.feedback.wat-for-wie`, args)
      case `${Q}.woher-no-vandaan`:
        return t.say(`${Q}.feedback.woher`, { part: nl(t, splitQuestionById(d.id).part) })
      default:
        return undefined
    }
  },
  explain(d, t) {
    if (d.form === 'split') {
      const x = splitQuestionById(d.id)
      return [
        t.say(`${Q}.step.split`, { waar: nl(t, 'waar'), part: nl(t, x.part) }),
        t.say(`${Q}.step.answer`, { german: x.german, dutch: nl(t, x.accept[0]!) }),
      ]
    }
    if (d.form === 'choice') {
      const f = frameById(d.id)
      return [
        t.say(`${Q}.step.asks-${f.answer}`, { word: nl(t, f.answer) }),
        t.say(`${Q}.step.answer`, {
          german: f.german,
          dutch: nl(t, `${asSentence([f.answer], '')} ${f.rest}`),
        }),
      ]
    }
    const w = questionWordById(d.id)
    const steps: Said[] = []
    if (w.id === 'hoe' || w.id === 'wie' || w.id === 'hoeveel')
      steps.push(t.say(`${Q}.step.false-friends`, { wie: nl(t, 'wie'), hoe: nl(t, 'hoe') }))
    steps.push(
      t.say(`${Q}.step.word`, {
        german: w.german,
        example: nl(t, w.dutchExample),
        dutch: nl(t, w.accept[0]!),
      }),
    )
    return steps
  },
  check(d, level) {
    const problems: string[] = []
    if (!level.items.some((i) => i.form === d.form && i.id === d.id))
      problems.push(`${d.form} ${d.id} is not asked at this level`)
    if (d.form === 'choice' && [...(d.options ?? [])].sort().join() !== 'hoe,wat,wie')
      problems.push('the options are not wie, wat, hoe')
    return problems
  },
})

// Questions --------------------------------------------------------------------------

export interface QuestionsData {
  readonly question: string
  readonly form: 'tiles' | 'text'
  /** Tiles only: the tiles in display order. */
  readonly tiles?: readonly string[]
}

interface QuestionsLevel extends LevelDef {
  readonly questions: readonly string[]
  readonly form: QuestionsData['form']
  readonly distractors: number
}

/** Distractor tiles: the statement verb form first, then the German words. */
function distractors(x: Question): string[] {
  const words = questionWords(x)
  const out: string[] = []
  for (const w of [x.statementVerb, ...x.others])
    if (!words.includes(w) && !out.includes(w)) out.push(w)
  return out
}

/** The tagged wrong orders of a question, as word lists. */
function wrongOrders(x: Question): { tag: string; words: string[] }[] {
  const out: { tag: string; words: string[] }[] = []
  if (x.qword.length === 0) {
    out.push({
      tag: `${F}.statement-order`,
      words: [...x.subject, x.statementVerb, ...x.rest],
    })
  } else {
    out.push(
      { tag: `${F}.qword-subject-first`, words: [...x.qword, ...x.subject, x.verb, ...x.rest] },
      { tag: `${F}.verb-last`, words: [...x.qword, ...x.subject, ...x.rest, x.statementVerb] },
    )
    if (x.qword[0] === 'hoe')
      out.push({ tag: `${F}.german-wie`, words: ['wie', ...questionWords(x).slice(1)] })
  }
  return out
}

const ALL = [...YES_NO, ...WH_SIMPLE, ...WH_HARD].map((x) => x.id)

export const questionsGenerator = defineGenerator<QuestionsData, QuestionsLevel>({
  id: `${F}.basic`,
  skill: F,
  levels: [
    {
      b: -1.2,
      questions: YES_NO.map((x) => x.id),
      form: 'tiles',
      distractors: 1,
      names: untranslated('Ja/Nein-Fragen: Verb vorn'),
    },
    {
      b: -0.4,
      questions: WH_SIMPLE.map((x) => x.id),
      form: 'tiles',
      distractors: 2,
      names: untranslated('Fragewort, Verb, Subjekt'),
    },
    {
      b: 0.4,
      questions: WH_HARD.map((x) => x.id),
      form: 'tiles',
      distractors: 3,
      names: untranslated('hoe oud, welke, waar ... vandaan'),
    },
    {
      b: 1.2,
      questions: ALL,
      form: 'text',
      distractors: 0,
      names: untranslated('Fragen schreiben'),
    },
  ],
  generate(level, rng) {
    const x = questionById(rng.pick(level.questions))
    if (level.form === 'text') return { question: x.id, form: 'text' }
    return {
      question: x.id,
      form: 'tiles',
      tiles: rng.shuffle([
        ...capitalized(questionWords(x)),
        ...distractors(x).slice(0, level.distractors),
      ]),
    }
  },
  answer(d) {
    const x = questionById(d.question)
    if (d.form === 'text') return { kind: 'text', accept: typedAnswers(x) }
    return {
      kind: 'tiles',
      tiles: d.tiles!,
      accept: [capitalized(questionWords(x)), ...(x.alsoTiles ?? [])],
    }
  },
  bugs(d): readonly BugDef[] {
    const x = questionById(d.question)
    const value = (words: readonly string[]): AnswerValue =>
      d.form === 'text' ? { kind: 'text', text: asSentence(words, '?') } : tilesValue(words)
    return distinctBugs(
      value(questionWords(x)),
      wrongOrders(x).map((b) => ({ tag: b.tag, answer: value(b.words) })),
    )
  },
  render(d, t) {
    const x = questionById(d.question)
    if (d.form === 'text')
      return {
        ...t.say(`${F}.prompt.text`, { german: x.german }),
        input: { kind: 'text', lang: NL },
      }
    return {
      ...t.say(`${F}.prompt.tiles`, { german: x.german }),
      input: { kind: 'tiles', tiles: d.tiles!, lang: NL },
    }
  },
  hints(d, t) {
    const x = questionById(d.question)
    const verb = nl(t, x.verb)
    if (x.qword.length === 0)
      return [t.say(`${F}.hint.yes-no`), t.say(`${F}.hint.start-verb`, { verb })]
    return [t.say(`${F}.hint.wh`), t.say(`${F}.hint.start-qword`, { qword: nl(t, x.qword), verb })]
  },
  feedback(tag, d, t) {
    const x = questionById(d.question)
    switch (tag) {
      case `${F}.statement-order`:
        return t.say(`${F}.feedback.statement-order`, { verb: nl(t, x.verb) })
      case `${F}.qword-subject-first`:
        return t.say(`${F}.feedback.qword-subject-first`, {
          qword: nl(t, x.qword),
          verb: nl(t, x.verb),
        })
      case `${F}.verb-last`:
        return t.say(`${F}.feedback.verb-last`)
      case `${F}.german-wie`:
        return t.say(`${F}.feedback.german-wie`, { wie: nl(t, 'wie'), hoe: nl(t, 'hoe') })
      default:
        return undefined
    }
  },
  explain(d, t) {
    const x = questionById(d.question)
    const steps: Said[] = []
    const verb = nl(t, x.verb)
    const subject = nl(t, x.subject)
    if (x.qword.length === 0) steps.push(t.say(`${F}.step.yes-no`, { verb, subject }))
    else steps.push(t.say(`${F}.step.wh`, { qword: nl(t, x.qword), verb, subject }))
    if (x.subject.join(' ') === 'je' && x.verb !== x.statementVerb)
      steps.push(t.say(`${F}.step.no-t`, { verb, statement: nl(t, `je ${x.statementVerb}`) }))
    if (x.rest.includes('vandaan') || x.rest.includes('naartoe'))
      steps.push(t.say(`${F}.step.split`, { part: nl(t, x.rest[x.rest.length - 1]!) }))
    steps.push(t.say(`${F}.step.answer`, { german: x.german, dutch: nl(t, typedAnswers(x)[0]!) }))
    return steps
  },
  check(d, level) {
    const x = questionById(d.question)
    const problems: string[] = []
    if (!level.questions.includes(x.id)) problems.push(`${x.id} is not asked at this level`)
    if (d.form !== level.form) problems.push(`form ${d.form}`)
    if (d.form === 'tiles') {
      const extra = d.tiles!.length - questionWords(x).length
      if (extra !== level.distractors) problems.push(`${extra} distractors`)
    }
    return problems
  },
})

export const generators = [v2Generator, qwordsGenerator, questionsGenerator]
