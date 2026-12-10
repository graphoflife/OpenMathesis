/**
 * Generator of nl.diminutives (theory.md sections 6 and 7). Each item shows
 * a noun with its article and German gloss ("de kat (die Katze)") and asks
 * for the diminutive with het, or for its ending.
 * - nl.diminutives.form.basic: level 1 -je words, choice of four forms;
 *   level 2 -je words typed; level 3 which ending (-je, -tje, -pje, -etje),
 *   choice; level 4 typed -je, -tje, -pje mixed; level 5 typed -etje with
 *   doubling next to -tje (man → mannetje, maan → maantje); level 6 typed
 *   -kje and the irregular words (koninkje, glaasje).
 */
import {
  defineGenerator,
  inLanguage,
  untranslated,
  type BugDef,
  type LevelDef,
  type Said,
  type Toolkit,
} from '@openmathesis/pack-sdk'
import { bases, REGULAR, wordByBase, type DimWord, type Shape } from './words.ts'
import { NL } from '../../src/dutch.ts'

const F = 'nl.diminutives.form'

type ItemForm = 'forms' | 'typed' | 'ending'

/** What a typed item asks: the diminutive with het, its plural, or the word in "Kijk, een ___!". */
type Ask = 'dim' | 'plural' | 'kijk'
const ASKS: readonly Ask[] = ['dim', 'plural', 'kijk']

export interface DimData {
  readonly form: ItemForm
  readonly word: string
  /** Typed items only. */
  readonly ask?: Ask
  /** Choice options in display order: diminutives (forms) or endings. */
  readonly options?: readonly string[]
}

interface DimLevel extends LevelDef {
  readonly form: ItemForm
  readonly words: readonly string[]
}

const ENDINGS = ['je', 'tje', 'pje', 'etje'] as const

const lower = (s: string) => s.toLowerCase()
const last = (s: string) => s.charAt(s.length - 1)
const endsLnr = (s: string) => ['l', 'n', 'r'].includes(last(s))
const endsLnrm = (s: string) => ['l', 'n', 'r', 'm'].includes(last(s))

interface Wrong {
  readonly key: string
  readonly tag: string
}

/** The wrong diminutives of theory.md section 6, by their rules; first rule wins. */
function wrongForms(x: DimWord): Wrong[] {
  const b = x.base
  const list: (Wrong | undefined)[] = [
    x.shape === 'tje' || x.shape === 'pje' ? { key: `${b}je`, tag: `${F}.je-for-tje` } : undefined,
    x.shape === 'je' ? { key: `${b}tje`, tag: `${F}.tje-for-je` } : undefined,
    x.shape === 'etje' ? { key: `${b}je`, tag: `${F}.je-for-etje` } : undefined,
    x.shape === 'etje' && endsLnrm(b) ? { key: `${b}etje`, tag: `${F}.no-doubling` } : undefined,
    x.shape === 'pje' ? { key: `${b}tje`, tag: `${F}.tje-for-pje` } : undefined,
    x.shape === 'tje' && endsLnr(b) ? { key: `${b}etje`, tag: `${F}.etje-for-tje` } : undefined,
    x.shape === 'kje' ? { key: `${b}je`, tag: `${F}.je-for-kje` } : undefined,
    { key: `${b}chen`, tag: `${F}.german-suffix` },
    { key: `${x.dim}n`, tag: `${F}.plural-en` },
    x.shape === 'irregular' && REGULAR[b]
      ? { key: REGULAR[b], tag: `${F}.no-vowel-change` }
      : undefined,
  ]
  const seen = new Set([x.dim, ...(x.also ?? [])].map(lower))
  const out: Wrong[] = []
  for (const w of list) {
    if (!w || seen.has(lower(w.key))) continue
    seen.add(lower(w.key))
    out.push(w)
  }
  return out
}

/** The tag for choosing ending `chosen` when `right` is correct (ending test). */
function endingTag(chosen: string, right: Shape): string | undefined {
  if (chosen === 'je' && (right === 'tje' || right === 'pje')) return `${F}.je-for-tje`
  if (chosen === 'tje' && right === 'je') return `${F}.tje-for-je`
  if (chosen === 'je' && right === 'etje') return `${F}.je-for-etje`
  if (chosen === 'tje' && right === 'pje') return `${F}.tje-for-pje`
  if (chosen === 'etje' && right === 'tje') return `${F}.etje-for-tje`
  return undefined
}

/** Words with one accepted form only for the ending test (not popje/poppetje, bloempje/bloemetje). */
const endingWords = bases('je', 'tje', 'pje', 'etje').filter((b) => !wordByBase(b).also)

const levels: readonly DimLevel[] = [
  { b: -1.2, form: 'forms', words: bases('je'), names: untranslated('-je: wählen') },
  { b: -0.7, form: 'typed', words: bases('je'), names: untranslated('-je: schreiben') },
  {
    b: -0.2,
    form: 'ending',
    words: endingWords,
    names: untranslated('Welche Endung? -je, -tje, -pje, -etje'),
  },
  {
    b: 0.3,
    form: 'typed',
    words: bases('je', 'tje', 'pje'),
    names: untranslated('-je, -tje, -pje gemischt'),
  },
  {
    b: 0.8,
    form: 'typed',
    words: [...bases('etje').filter((b) => b !== 'ding'), 'stoel', 'deur', 'been', 'tuin', 'maan'],
    names: untranslated('Verdoppeln: mannetje, maantje'),
  },
  {
    b: 1.2,
    form: 'typed',
    // ring and ding beside koning: stressed -ing gets -etje, unstressed -ing -kje.
    words: [...bases('kje', 'irregular'), 'ring', 'ding'],
    names: untranslated('-kje und Sonderfälle'),
  },
]

const baseSaid = (t: Toolkit, x: DimWord) => t.foreign(NL, `${x.article} ${x.base}`)
const dimSaid = (t: Toolkit, x: DimWord) => t.foreign(NL, `het ${x.dim}`)

/** An example word of a shape other than the asked one. */
const EXAMPLES: Readonly<Record<Shape, readonly string[]>> = {
  je: ['huis', 'hond'],
  tje: ['stoel', 'tafel'],
  pje: ['boom', 'raam'],
  etje: ['man', 'bal'],
  kje: ['koning', 'woning'],
  irregular: ['glas', 'schip'],
}

const example = (t: Toolkit, shape: Shape, not: string) => {
  const x = wordByBase(EXAMPLES[shape].find((b) => b !== not)!)
  return t.foreign(NL, `${x.base} → ${x.dim}`)
}

export const formGenerator = defineGenerator<DimData, DimLevel>({
  id: `${F}.basic`,
  skill: F,
  levels,
  generate(level, rng) {
    const word = rng.pick(level.words)
    const x = wordByBase(word)
    if (level.form === 'typed') return { form: 'typed', word, ask: rng.pick(ASKS) }
    if (level.form === 'ending') return { form: 'ending', word, options: [...ENDINGS] }
    const wrong = wrongForms(x).slice(0, 3)
    return { form: 'forms', word, options: rng.shuffle([x.dim, ...wrong.map((w) => w.key)]) }
  },
  answer(d) {
    const x = wordByBase(d.word)
    if (d.form === 'ending')
      return { kind: 'choice', count: 4, correct: ENDINGS.indexOf(x.shape as 'je') }
    if (d.options)
      return { kind: 'choice', count: d.options.length, correct: d.options.indexOf(x.dim) }
    const forms = [x.dim, ...(x.also ?? [])]
    if (d.ask === 'plural')
      return {
        kind: 'text',
        accept: [...forms.map((f) => `${f}s`), ...forms.map((f) => `de ${f}s`)],
      }
    if (d.ask === 'kijk') return { kind: 'text', accept: forms }
    return {
      kind: 'text',
      accept: forms.map((f) => `het ${f}`),
      article: { article: 'het', word: x.dim, articles: ['de', 'het'], tag: `${F}.article-de` },
    }
  },
  bugs(d): readonly BugDef[] {
    const x = wordByBase(d.word)
    if (d.form === 'ending')
      return ENDINGS.flatMap((e, index) => {
        const tag = endingTag(e, x.shape)
        return tag ? [{ tag, answer: { kind: 'choice' as const, index } }] : []
      })
    const wrong = wrongForms(x)
    if (d.options)
      return d.options.flatMap((o, index) => {
        const w = wrong.find((y) => y.key === o)
        return w ? [{ tag: w.tag, answer: { kind: 'choice' as const, index } }] : []
      })
    const text = (tag: string, s: string) => ({ tag, answer: { kind: 'text' as const, text: s } })
    if (d.ask === 'plural')
      return wrong.flatMap((w) =>
        w.tag === `${F}.plural-en`
          ? [text(w.tag, w.key), text(w.tag, `de ${w.key}`)]
          : [text(w.tag, `${w.key}s`), text(w.tag, `de ${w.key}s`)],
      )
    if (d.ask === 'kijk') return wrong.map((w) => text(w.tag, w.key))
    return wrong.flatMap((w) => [text(w.tag, `het ${w.key}`), text(w.tag, w.key)])
  },
  render(d, t) {
    const x = wordByBase(d.word)
    const args = { base: baseSaid(t, x), german: x.german }
    const scenes = x.picture
      ? [{ type: 'picture' as const, pictures: [{ picture: x.picture }], label: x.german }]
      : []
    if (d.form === 'ending')
      return {
        ...t.say(`${F}.prompt.ending`, args),
        scenes,
        input: { kind: 'choice', options: ENDINGS.map((e) => `-${e}`) },
      }
    if (d.options)
      return {
        ...t.say(`${F}.prompt.choice`, args),
        scenes,
        input: { kind: 'choice', options: d.options.map((o) => inLanguage(NL, `het ${o}`)) },
      }
    if (d.ask === 'plural')
      return {
        ...t.say(`${F}.prompt.plural`, args),
        scenes,
        input: { kind: 'text', lang: NL },
      }
    if (d.ask === 'kijk')
      return {
        ...t.say(`${F}.prompt.kijk`, args),
        scenes,
        input: {
          kind: 'text',
          lang: NL,
          before: inLanguage(NL, 'Kijk, een'),
          after: inLanguage(NL, '!'),
        },
      }
    return {
      ...t.say(`${F}.prompt.typed`, args),
      scenes,
      input: { kind: 'text', lang: NL },
    }
  },
  hints(d, t) {
    const x = wordByBase(d.word)
    return [
      t.say(`${F}.hint.ending`, { base: t.foreign(NL, x.base) }),
      t.say(`${F}.hint.${x.shape}`, { example: example(t, x.shape, x.base) }),
    ]
  },
  feedback(tag, d, t) {
    const x = wordByBase(d.word)
    const base = tag.slice(F.length + 1)
    const name = base === 'plural-en' && d.ask === 'plural' ? 'plural-en.plural' : base
    if (!t.has(`${F}.feedback.${name}`)) return undefined
    return t.say(`${F}.feedback.${name}`, {
      base: t.foreign(NL, x.base),
      right: dimSaid(t, x),
      plural: t.foreign(NL, `de ${x.dim}s`),
    })
  },
  explain(d, t) {
    const x = wordByBase(d.word)
    const steps: Said[] = [
      t.say(`${F}.step.${x.shape}`, {
        base: t.foreign(NL, x.base),
        right: t.foreign(NL, x.dim),
        regular: t.foreign(NL, REGULAR[x.base] ?? ''),
      }),
    ]
    if (x.also?.length)
      steps.push(t.say(`${F}.step.also`, { other: t.foreign(NL, `het ${x.also[0]}`) }))
    steps.push(t.say(`${F}.step.answer`, { base: baseSaid(t, x), right: dimSaid(t, x) }))
    if (d.ask === 'plural')
      steps.push(t.say(`${F}.step.plural`, { plural: t.foreign(NL, `de ${x.dim}s`) }))
    if (d.ask === 'kijk')
      steps.push(t.say(`${F}.step.kijk`, { sentence: t.foreign(NL, `Kijk, een ${x.dim}!`) }))
    return steps
  },
  check(d, level) {
    const problems: string[] = []
    if (d.form !== level.form) problems.push(`form ${d.form} at a ${level.form} level`)
    if (!level.words.includes(d.word)) problems.push(`${d.word} is not asked at this level`)
    if ((d.form === 'typed') !== !d.options) problems.push('choice and typed mixed up')
    if ((d.form === 'typed') !== !!d.ask) problems.push('typed items need an ask')
    if (d.form === 'forms' && d.options?.length !== 4) problems.push('four options expected')
    if (d.form === 'ending' && !(ENDINGS as readonly string[]).includes(wordByBase(d.word).shape))
      problems.push(`${d.word} has no regular ending`)
    return problems
  },
})

export const generators = [formGenerator]
