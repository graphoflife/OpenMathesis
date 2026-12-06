/**
 * Generators of nl.relative (theory.md sections 3, 6 and 7):
 * - nl.relative.diedat.basic: level 1 chooses die or dat for a noun with its
 *   article, singular or plural (`choice`); level 2 types the pronoun in a
 *   sentence (`text`); level 3 builds the sentence from tiles, the verb last;
 *   level 4 types wat or dat after alles, iets, het mooiste and a whole
 *   clause; level 5 writes the whole sentence from German.
 * - nl.relative.waar.basic: level 1 chooses waarmee, waarover … for a thing
 *   (`choice`); level 2 types it; level 3 chooses between waar- (thing),
 *   preposition + wie (person) and waar (place); level 4 builds the sentence
 *   from tiles; level 5 writes it from German (fused or split form).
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
  capital,
  DIEDAT,
  diedatById,
  germanPronoun,
  NL,
  NOUNS,
  nounById,
  particle,
  pronounOf,
  relWords,
  SPECIAL,
  specialById,
  splitWaar,
  WAAR,
  WAAR_FORMS,
  waarById,
  waarForm,
  waarSentence,
  type RelSentence,
  type WaarSentence,
} from './data.ts'

const D = 'nl.relative.diedat'
const W = 'nl.relative.waar'

const nl = (t: Toolkit, words: readonly string[] | string): Said =>
  t.foreign(NL, typeof words === 'string' ? words : words.join(' '))
const text = (s: string): AnswerValue => ({ kind: 'text', text: s })
const tilesValue = (words: readonly string[]): AnswerValue => ({ kind: 'tiles', words })

/** The Dutch words the messages name, marked for the Dutch voice. */
const common = (t: Toolkit) => ({
  die: nl(t, 'die'),
  dat: nl(t, 'dat'),
  wat: nl(t, 'wat'),
  wie: nl(t, 'wie'),
  waar: nl(t, 'waar'),
  de: nl(t, 'de'),
  het: nl(t, 'het'),
  alles: nl(t, 'alles, iets, niets'),
  metWie: nl(t, 'met wie'),
})

/** A message with the common Dutch words as arguments. */
const say = (t: Toolkit, key: string, args: Record<string, Said | string> = {}): Said =>
  t.say(key, { ...common(t), ...args })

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

/** Typed sentence forms: with and without the comma before the main clause. */
function typed(rel: readonly string[], main: readonly string[], end: string): string[] {
  if (main.length === 0) return [capital(rel.join(' ')) + end]
  return [
    `${capital(rel.join(' '))}, ${main.join(' ')}${end}`,
    `${capital([...rel, ...main].join(' '))}${end}`,
  ]
}

type Mistake = { readonly tag: string; readonly words: readonly string[] }

function choiceBugs(options: readonly string[], wrong: readonly { tag: string; text: string }[]) {
  // One bug per option: the first (most telling) tag wins.
  return wrong
    .filter((w) => w.tag !== '' && options.includes(w.text))
    .filter((w, i, all) => all.findIndex((v) => v.text === w.text) === i)
    .map((w): BugDef => ({
      tag: w.tag,
      answer: { kind: 'choice', index: options.indexOf(w.text) },
    }))
}

// die / dat -----------------------------------------------------------------------------

/** The wrong pronouns of theory.md section 6, by their rules, the most telling first. */
function pronounMistakes(
  art: 'de' | 'het',
  plural: boolean,
  gender: RelSentence['gender'],
  person: boolean,
): { tag: string; text: string }[] {
  const right = pronounOf(art, plural)
  const out: { tag: string; text: string }[] = []
  const add = (tag: string, s: string) => out.push({ tag: `${D}.${tag}`, text: s })
  const fromGerman = germanPronoun(plural ? 'pl' : gender)
  if (plural && art === 'het') add('plural-dat', 'dat')
  if (fromGerman !== right) add('german-gender', fromGerman)
  if (right === 'die') add('dat-for-die', 'dat')
  else add('die-for-dat', 'die')
  add('wat-for-die', 'wat')
  if (person) add('wie-for-die', 'wie')
  add('welke', right === 'dat' ? 'welk' : 'welke')
  add('welke', right === 'dat' ? 'welke' : 'welk')
  return out
}

const pronounOfSentence = (x: RelSentence) => pronounOf(x.art, x.plural)
const relPart = (x: RelSentence, pronoun: string, clause = x.clause) => [
  ...x.ante,
  pronoun,
  ...clause,
]

/** The sentence's mistakes with the verb and the pronoun (tiles and typed). */
function sentenceMistakes(x: RelSentence): Mistake[] {
  const p = pronounOfSentence(x)
  const out: Mistake[] = []
  const add = (tag: string, words: readonly string[]) => out.push({ tag, words })
  for (const m of pronounMistakes(x.art, x.plural, x.gender, x.person))
    add(m.tag, [...relPart(x, m.text), ...x.main])
  const c = x.clause
  if (!x.alt && c.length > 1) {
    const moved = [c[x.finite]!, ...c.filter((_, i) => i !== x.finite)]
    add(`${D}.verb-second`, [...relPart(x, p, moved), ...x.main])
  }
  if (x.adverb !== undefined) {
    const early = [...c.filter((_, i) => i !== x.adverb), c[x.adverb]!]
    add(`${D}.verb-early`, [...relPart(x, p, early), ...x.main])
  }
  if (x.other) {
    add(`${D}.agreement`, [
      ...relPart(
        x,
        p,
        c.map((w, i) => (i === x.finite ? x.other! : w)),
      ),
      ...x.main,
    ])
  }
  if (x.personal) add(`${D}.pronoun-repeated`, [...relPart(x, p, [x.personal, ...c]), ...x.main])
  return out
}

export interface DiedatData {
  /** Level 1: the noun and whether it is plural. */
  readonly noun?: string
  readonly plural?: boolean
  /** Levels 2, 3, 5: the sentence. */
  readonly sentence?: string
  /** Level 4: the special sentence. */
  readonly special?: string
  /** Level 2: the pronoun typed in the sentence. */
  readonly gap?: boolean
  readonly options?: readonly string[]
  readonly tiles?: readonly string[]
}

interface DiedatLevel extends LevelDef {
  readonly form: 'choose' | 'gap' | 'tiles' | 'wat' | 'text'
}

const WITH_PLURAL = NOUNS.filter((n) => n.pl).map((n) => n.id)
const SENTENCES = DIEDAT.map((x) => x.id)
const SPECIALS = SPECIAL.map((x) => x.id)

/** The tiles' distractors: the other pronoun, wat, and the other verb form or welk(e). */
function diedatDistractors(x: RelSentence): string[] {
  const p = pronounOfSentence(x)
  return [p === 'die' ? 'dat' : 'die', 'wat', x.other ?? (p === 'dat' ? 'welk' : 'welke')]
}

const nounPhrase = (d: DiedatData) => {
  const n = nounById(d.noun!)
  return d.plural ? `de ${n.pl}` : `${n.art} ${n.sg}`
}

export const diedatGenerator = defineGenerator<DiedatData, DiedatLevel>({
  id: `${D}.basic`,
  skill: D,
  levels: [
    { b: -1.2, form: 'choose', names: untranslated('die oder dat?') },
    { b: -0.5, form: 'gap', names: untranslated('Das Relativpronomen im Satz') },
    { b: 0.1, form: 'tiles', names: untranslated('Relativsätze bauen: das Verb ans Ende') },
    { b: 0.7, form: 'wat', names: untranslated('alles wat, het mooiste dat') },
    { b: 1.3, form: 'text', names: untranslated('Den Satz schreiben') },
  ],
  generate(level, rng) {
    if (level.form === 'choose') {
      const plural = rng.chance(0.4)
      const noun = plural ? rng.pick(WITH_PLURAL) : rng.pick(NOUNS).id
      return { noun, plural, options: ['die', 'dat'] }
    }
    if (level.form === 'wat') return { special: rng.pick(SPECIALS) }
    const x = diedatById(rng.pick(SENTENCES))
    if (level.form === 'tiles')
      return {
        sentence: x.id,
        tiles: rng.shuffle([
          ...capitalFirst([...relPart(x, pronounOfSentence(x)), ...x.main]),
          ...diedatDistractors(x),
        ]),
      }
    if (level.form === 'gap') return { sentence: x.id, gap: true }
    return { sentence: x.id }
  },
  answer(d) {
    if (d.noun) {
      const n = nounById(d.noun)
      return { kind: 'choice', count: 2, correct: d.options!.indexOf(pronounOf(n.art, d.plural!)) }
    }
    if (d.special) return { kind: 'text', accept: specialById(d.special).accept }
    const x = diedatById(d.sentence!)
    const p = pronounOfSentence(x)
    if (d.tiles) {
      const accept = [capitalFirst([...relPart(x, p), ...x.main])]
      if (x.alt) accept.push([...relPart(x, p, x.alt), ...x.main])
      return { kind: 'tiles', tiles: d.tiles, accept }
    }
    if (d.gap) return { kind: 'text', accept: [p] }
    const accept = typed(relPart(x, p), x.main, '.')
    if (x.alt) accept.push(...typed(relPart(x, p, x.alt), x.main, '.'))
    return { kind: 'text', accept }
  },
  bugs(d): readonly BugDef[] {
    if (d.noun) {
      const n = nounById(d.noun)
      return choiceBugs(d.options!, pronounMistakes(n.art, d.plural!, n.gender, false))
    }
    if (d.special) {
      const x = specialById(d.special)
      if (!x.word) return []
      return distinctBugs(text(x.accept[0]!), [
        { tag: `${D}.die-after-alles`, answer: text('die') },
      ])
    }
    const x = diedatById(d.sentence!)
    const p = pronounOfSentence(x)
    if (d.tiles)
      return distinctBugs(
        tilesValue(capitalFirst([...relPart(x, p), ...x.main])),
        sentenceMistakes(x)
          .filter((m) => layable(m.words, d.tiles!))
          .map((m) => ({ tag: m.tag, answer: tilesValue(m.words) })),
      )
    if (d.gap)
      return distinctBugs(
        text(p),
        pronounMistakes(x.art, x.plural, x.gender, x.person).map((m) => ({
          tag: m.tag,
          answer: text(m.text),
        })),
      )
    const right = typed(relPart(x, p), x.main, '.')[0]!
    return distinctBugs(
      text(right),
      sentenceMistakes(x).flatMap((m) => {
        const rel = m.words.slice(0, m.words.length - x.main.length)
        return typed(rel, x.main, '.').map((s) => ({ tag: m.tag, answer: text(s) }))
      }),
    )
  },
  render(d, t) {
    if (d.noun) {
      const n = nounById(d.noun)
      const phrase = nounPhrase(d)
      const german = d.plural ? n.germanPlural! : n.german
      return {
        ...say(t, `${D}.prompt.choose`, {
          gap: nl(t, `${phrase} ___ ik bedoel`),
          gapSpoken: nl(t, `${phrase} … ik bedoel`),
          german,
          germanRel: d.plural ? 'die' : { m: 'den', f: 'die', n: 'das' }[n.gender],
        }),
        input: { kind: 'choice', options: d.options!.map((o) => nl(t, o).text) },
      }
    }
    if (d.special) {
      const x = specialById(d.special)
      return {
        ...say(t, `${D}.prompt.wat`, { german: x.german }),
        input: { kind: 'text', lang: NL, before: nl(t, x.before).text, after: nl(t, x.after).text },
      }
    }
    const x = diedatById(d.sentence!)
    if (d.tiles)
      return {
        ...say(t, `${D}.prompt.tiles`, { german: x.german }),
        input: { kind: 'tiles', tiles: d.tiles, lang: NL },
      }
    if (d.gap)
      return {
        ...say(t, `${D}.prompt.gap`, { german: x.german }),
        input: {
          kind: 'text',
          lang: NL,
          before: nl(t, capital(x.ante.join(' '))).text,
          after: nl(t, `${x.clause.join(' ')}, ${x.main.join(' ')}.`).text,
        },
      }
    return {
      ...say(t, `${D}.prompt.text`, { german: x.german, lemmas: nl(t, x.lemmas) }),
      input: { kind: 'text', lang: NL },
    }
  },
  hints(d, t) {
    if (d.special) {
      const x = specialById(d.special)
      return x.word
        ? [say(t, `${D}.hint1.alles`), say(t, `${D}.hint2.alles`, { word: nl(t, x.word) })]
        : [say(t, `${D}.hint1.clause`), say(t, `${D}.hint2.clause`)]
    }
    const art = d.noun ? nounById(d.noun).art : diedatById(d.sentence!).art
    const plural = d.noun ? d.plural! : diedatById(d.sentence!).plural
    const first = say(t, `${D}.hint1`)
    if (d.tiles || (d.sentence && !d.gap)) return [first, say(t, `${D}.hint2.order`)]
    if (plural) return [first, say(t, `${D}.hint2.plural`)]
    return [first, say(t, art === 'de' ? `${D}.hint2.de` : `${D}.hint2.het`)]
  },
  feedback(tag, d, t) {
    const key = tag.slice(D.length + 1)
    const x = d.sentence ? diedatById(d.sentence) : undefined
    const phrase = d.noun ? nounPhrase(d) : x ? x.ante.join(' ') : ''
    const german = d.noun
      ? d.plural
        ? nounById(d.noun).germanPlural!
        : nounById(d.noun).german
      : (x?.german.split(',')[0] ?? '')
    return say(t, `${D}.feedback.${key}`, {
      noun: nl(t, phrase),
      german,
      finite: nl(t, x ? x.clause[x.finite]! : ''),
    })
  },
  explain(d, t) {
    if (d.special) {
      const x = specialById(d.special)
      const full = `${x.before} ${x.accept[0]} ${x.after}`
      return [
        x.word ? say(t, `${D}.step.alles`, { word: nl(t, x.word) }) : say(t, `${D}.step.clause`),
        say(t, `${D}.step.answer`, { german: x.german, dutch: nl(t, full) }),
      ]
    }
    if (d.noun) {
      const n = nounById(d.noun)
      const p = pronounOf(n.art, d.plural!)
      return [
        say(t, d.plural ? `${D}.step.plural` : n.art === 'de' ? `${D}.step.de` : `${D}.step.het`, {
          noun: nl(t, nounPhrase(d)),
          pronoun: nl(t, p),
        }),
        say(t, `${D}.step.phrase`, { dutch: nl(t, `${nounPhrase(d)} ${p} ik bedoel`) }),
      ]
    }
    const x = diedatById(d.sentence!)
    const p = pronounOfSentence(x)
    return [
      say(t, x.plural ? `${D}.step.plural` : x.art === 'de' ? `${D}.step.de` : `${D}.step.het`, {
        noun: nl(t, x.ante.join(' ')),
        pronoun: nl(t, p),
      }),
      say(t, `${D}.step.verb`, { finite: nl(t, x.clause[x.finite]!) }),
      d.tiles
        ? say(t, `${D}.step.answer.tiles`, {
            german: x.german,
            tiles: nl(t, `${capitalFirst([...relPart(x, p), ...x.main]).join(' ')}.`),
            dutch: nl(t, typed(relPart(x, p), x.main, '.')[0]!),
          })
        : say(t, `${D}.step.answer`, {
            german: x.german,
            dutch: nl(t, typed(relPart(x, p), x.main, '.')[0]!),
          }),
    ]
  },
  check(d, level) {
    const problems: string[] = []
    const fits: Record<DiedatLevel['form'], boolean> = {
      choose: Boolean(d.noun && d.options),
      gap: Boolean(d.sentence && d.gap),
      tiles: Boolean(d.sentence && d.tiles),
      wat: Boolean(d.special),
      text: Boolean(d.sentence && !d.tiles && !d.gap),
    }
    if (!fits[level.form]) problems.push(`data does not fit the level ${level.form}`)
    if (d.plural && d.noun && !nounById(d.noun).pl) problems.push('no plural')
    return problems
  },
})

// waar + preposition ----------------------------------------------------------------------

/** «met dat»: the preposition with the German-style pronoun. */
const germanStyle = (x: WaarSentence) => [x.prep!, x.art === 'het' ? 'dat' : 'die']

/** The relative-part mistakes of theory.md section 6 (words that replace waarmee / met wie / waar). */
function relMistakes(x: WaarSentence): { tag: string; words: string[] }[] {
  const out: { tag: string; words: string[] }[] = []
  const add = (tag: string, words: string[]) => out.push({ tag: `${W}.${tag}`, words })
  if (x.kind === 'place') {
    add('wat-for-waar', ['wat'])
    return out
  }
  const prep = x.prep!
  const part = particle(prep)
  if (x.kind === 'person') {
    add('person-waar', [waarForm(prep)])
    return out
  }
  if (x.kind === 'alles') add('dat-after-alles', ['dat'])
  add(x.kind === 'alles' ? 'dat-after-alles' : 'preposition-het', germanStyle(x))
  add('preposition-het', [prep, 'het'])
  add('thing-wie', [prep, 'wie'])
  add('er-for-waar', [`er${part}`])
  if (prep === 'met') add('met-spelling', ['waarmet'])
  add('order', [`${part}waar`])
  for (const f of WAAR_FORMS) add('wrong-prep', [f])
  return out
}

/** Whole-sentence mistakes (tiles and typed). */
function waarMistakes(x: WaarSentence): Mistake[] {
  const out: Mistake[] = relMistakes(x).map((m) => ({
    tag: m.tag,
    words: waarSentence(x, m.words),
  }))
  if (x.kind === 'thing' || x.kind === 'alles') {
    // «het mes ik waarmee snij»: the relative word behind the clause's subject.
    const c = x.clause
    out.push({
      tag: `${W}.order`,
      words: [...x.pre, ...x.ante, c[0]!, waarForm(x.prep!), ...c.slice(1), ...x.main],
    })
  }
  if (x.kind === 'person') {
    // «de man waar ik mee werk»: the split form, right for things only.
    out.push({
      tag: `${W}.waar-for-wie`,
      words: splitWaar(x),
    })
  }
  return out
}

/** Accepted relative parts for a gap (waar or waarin for a town). */
function gapAccept(x: WaarSentence): string[] {
  const main = relWords(x).join(' ')
  if (x.kind === 'place' && (x.id === 'stad' || x.id === 'dorp')) return [main, 'waarin']
  return [main]
}

/** Choice options for levels 1 and 3, the right one first. */
function waarOptions(x: WaarSentence, level: 'thing' | 'mixed') {
  const right = relWords(x).join(' ')
  if (x.kind === 'place')
    return {
      right,
      wrong: [
        { tag: `${W}.wat-for-waar`, text: 'wat' },
        { tag: '', text: x.art === 'het' ? 'dat' : 'die' },
      ],
    }
  const prep = x.prep!
  if (x.kind === 'person')
    return {
      right,
      wrong: [
        { tag: `${W}.person-waar`, text: waarForm(prep) },
        { tag: '', text: `${prep} die` },
      ],
    }
  const wrong = [
    {
      tag: x.kind === 'alles' ? `${W}.dat-after-alles` : `${W}.preposition-het`,
      text: germanStyle(x).join(' '),
    },
    { tag: `${W}.thing-wie`, text: `${prep} wie` },
  ]
  if (level === 'thing') wrong.push({ tag: `${W}.er-for-waar`, text: `er${particle(prep)}` })
  return { right, wrong }
}

export interface WaarData {
  readonly sentence: string
  readonly options?: readonly string[]
  /** Level 3: the options mix things, people and places. */
  readonly mixed?: boolean
  readonly tiles?: readonly string[]
  /** Level 2: typed gap (the relative word only). */
  readonly gap?: boolean
}

interface WaarLevel extends LevelDef {
  readonly form: 'choose' | 'gap' | 'mixed' | 'tiles' | 'text'
}

const THINGS = WAAR.filter((x) => x.kind === 'thing' || x.kind === 'alles').map((x) => x.id)
const ALL_WAAR = WAAR.map((x) => x.id)
const TILE_WAAR = WAAR.filter((x) => x.kind === 'thing' || x.kind === 'person').map((x) => x.id)

function waarDistractors(x: WaarSentence): string[] {
  const prep = x.prep!
  if (x.kind === 'person') return [waarForm(prep), 'die']
  return [`er${particle(prep)}`, prep, 'wie']
}

/** The usual sentence, first word capitalised, without the comma. */
const tileWords = (x: WaarSentence) => capitalFirst(waarSentence(x, relWords(x)))

function waarTyped(x: WaarSentence, words: readonly string[]): string[] {
  const rel = words.slice(0, words.length - x.main.length)
  return typed(rel, x.main, x.end)
}

export const waarGenerator = defineGenerator<WaarData, WaarLevel>({
  id: `${W}.basic`,
  skill: W,
  levels: [
    { b: -1.2, form: 'choose', names: untranslated('waarmee, waarover: welche Form?') },
    { b: -0.5, form: 'gap', names: untranslated('waar + Präposition schreiben') },
    { b: 0.1, form: 'mixed', names: untranslated('Sache, Person oder Ort?') },
    { b: 0.7, form: 'tiles', names: untranslated('Sätze mit waarmee und met wie bauen') },
    { b: 1.3, form: 'text', names: untranslated('Den Satz schreiben') },
  ],
  generate(level, rng) {
    if (level.form === 'choose' || level.form === 'gap') {
      const x = waarById(rng.pick(THINGS))
      if (level.form === 'gap') return { sentence: x.id, gap: true }
      const o = waarOptions(x, 'thing')
      return { sentence: x.id, options: rng.shuffle([o.right, ...o.wrong.map((w) => w.text)]) }
    }
    if (level.form === 'mixed') {
      const x = waarById(rng.pick(ALL_WAAR))
      const o = waarOptions(x, 'mixed')
      return {
        sentence: x.id,
        mixed: true,
        options: rng.shuffle([o.right, ...o.wrong.map((w) => w.text)]),
      }
    }
    if (level.form === 'tiles') {
      const x = waarById(rng.pick(TILE_WAAR))
      return { sentence: x.id, tiles: rng.shuffle([...tileWords(x), ...waarDistractors(x)]) }
    }
    return { sentence: rng.pick(ALL_WAAR) }
  },
  answer(d) {
    const x = waarById(d.sentence)
    if (d.options) {
      const o = waarOptions(x, d.mixed ? 'mixed' : 'thing')
      return { kind: 'choice', count: d.options.length, correct: d.options.indexOf(o.right) }
    }
    if (d.gap) return { kind: 'text', accept: gapAccept(x) }
    if (d.tiles) return { kind: 'tiles', tiles: d.tiles, accept: [tileWords(x)] }
    const accept = waarTyped(x, waarSentence(x, relWords(x)))
    if (x.kind === 'thing' || x.kind === 'alles') accept.push(...waarTyped(x, splitWaar(x)))
    if (x.kind === 'place' && gapAccept(x).length > 1)
      accept.push(...waarTyped(x, waarSentence(x, ['waarin'])))
    return { kind: 'text', accept }
  },
  bugs(d): readonly BugDef[] {
    const x = waarById(d.sentence)
    if (d.options) return choiceBugs(d.options, waarOptions(x, d.mixed ? 'mixed' : 'thing').wrong)
    if (d.gap)
      return distinctBugs(
        text(gapAccept(x)[0]!),
        relMistakes(x).map((m) => ({ tag: m.tag, answer: text(m.words.join(' ')) })),
      )
    const right = waarSentence(x, relWords(x))
    if (d.tiles)
      return distinctBugs(
        tilesValue(tileWords(x)),
        waarMistakes(x)
          .filter((m) => layable(m.words, d.tiles!))
          .map((m) => ({ tag: m.tag, answer: tilesValue(m.words) })),
      )
    return distinctBugs(
      text(waarTyped(x, right)[0]!),
      waarMistakes(x)
        .filter((m) => m.tag !== `${W}.wrong-prep`)
        .flatMap((m) => waarTyped(x, m.words).map((s) => ({ tag: m.tag, answer: text(s) }))),
    )
  },
  render(d, t) {
    const x = waarById(d.sentence)
    const before = capital([...x.pre, ...x.ante].join(' '))
    const after = x.main.length
      ? `${x.clause.join(' ')}, ${x.main.join(' ')}${x.end}`
      : `${x.clause.join(' ')}${x.end}`
    if (d.options)
      return {
        ...say(t, `${W}.prompt.choose`, {
          gap: nl(t, `${before} ___ ${after}`),
          gapSpoken: nl(t, `${before} … ${after}`),
          german: x.german,
        }),
        input: { kind: 'choice', options: d.options.map((o) => nl(t, o).text) },
      }
    if (d.gap)
      return {
        ...say(t, `${W}.prompt.gap`, { german: x.german }),
        input: { kind: 'text', lang: NL, before: nl(t, before).text, after: nl(t, after).text },
      }
    if (d.tiles)
      return {
        ...say(t, `${W}.prompt.tiles`, { german: x.german }),
        input: { kind: 'tiles', tiles: d.tiles, lang: NL },
      }
    return {
      ...say(t, `${W}.prompt.text`, { german: x.german, lemmas: nl(t, x.lemmas) }),
      input: { kind: 'text', lang: NL },
    }
  },
  hints(d, t) {
    const x = waarById(d.sentence)
    const first = say(t, `${W}.hint1`, { waarmee: nl(t, 'waarmee'), metWie: nl(t, 'met wie') })
    if (x.kind === 'place') return [first, say(t, `${W}.hint2.place`)]
    const args = {
      prep: nl(t, x.prep!),
      form: nl(t, waarForm(x.prep!)),
      mee: nl(t, 'mee'),
      metWie: nl(t, `${x.prep} wie`),
    }
    if (x.kind === 'person') return [first, say(t, `${W}.hint2.person`, args)]
    return [first, say(t, x.prep === 'met' ? `${W}.hint2.met` : `${W}.hint2.thing`, args)]
  },
  feedback(tag, d, t) {
    const x = waarById(d.sentence)
    const key = tag.slice(W.length + 1)
    const prep = x.prep ?? 'in'
    return say(t, `${W}.feedback.${key}`, {
      prep: nl(t, prep),
      form: nl(t, waarForm(prep)),
      person: nl(t, `${prep} wie`),
      verb: nl(t, `${x.clause[x.clause.length - 1]} ${prep}`),
      er: nl(t, `er${particle(prep)}`),
      mee: nl(t, 'mee'),
      met: nl(t, 'met'),
    })
  },
  explain(d, t) {
    const x = waarById(d.sentence)
    const words = waarSentence(x, relWords(x))
    const answer = d.tiles
      ? say(t, `${W}.step.answer.tiles`, {
          german: x.german,
          tiles: nl(t, `${tileWords(x).join(' ')}${x.end}`),
          dutch: nl(t, waarTyped(x, words)[0]!),
        })
      : say(t, `${W}.step.answer`, {
          german: x.german,
          dutch: nl(t, waarTyped(x, words)[0]!),
        })
    const noun = nl(t, x.ante.join(' '))
    if (x.kind === 'place') return [say(t, `${W}.step.place`, { noun }), answer]
    const args = {
      noun,
      prep: nl(t, x.prep!),
      form: nl(t, waarForm(x.prep!)),
      person: nl(t, `${x.prep} wie`),
      split: nl(t, waarTyped(x, splitWaar(x))[0]!),
    }
    if (x.kind === 'person') return [say(t, `${W}.step.person`, args), answer]
    const steps = [say(t, `${W}.step.thing`, args)]
    if (x.prep === 'met')
      steps.push(say(t, `${W}.step.met`, { met: nl(t, 'met'), mee: nl(t, 'mee') }))
    if (!d.options && !d.gap && !d.tiles) steps.push(say(t, `${W}.step.split`, args))
    steps.push(answer)
    return steps
  },
  check(d, level) {
    const x = waarById(d.sentence)
    const problems: string[] = []
    const fits: Record<WaarLevel['form'], boolean> = {
      choose: Boolean(d.options && !d.mixed),
      gap: Boolean(d.gap),
      mixed: Boolean(d.options && d.mixed),
      tiles: Boolean(d.tiles),
      text: !d.options && !d.gap && !d.tiles,
    }
    if (!fits[level.form]) problems.push(`data does not fit the level ${level.form}`)
    if (
      (level.form === 'choose' || level.form === 'gap') &&
      x.kind !== 'thing' &&
      x.kind !== 'alles'
    )
      problems.push('things only')
    if (d.options && new Set(d.options).size !== d.options.length) problems.push('repeated options')
    return problems
  },
})

export const generators = [diedatGenerator, waarGenerator]
