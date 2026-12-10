/**
 * Generators of nl.possessives (theory.md sections 6 and 7):
 * - nl.possessives.possessive.basic: the possessive in a sentence with its
 *   German translation and the owner ("Dit is ___ huis.", Besitzer: ich).
 *   Level 1: mijn, jouw, zijn, haar, choice of four; level 2: typed, all
 *   owners but wij; level 3: ons or onze, choice of two; level 4: whose is it
 *   (zijn, haar, hun by the owner named in the first sentence), typed;
 *   level 5: typed, all owners and also "Ik zoek ___ …"; level 6: build the
 *   sentence from tiles with the German possessive and a wrong Dutch form.
 * - nl.possessives.object.basic: the object pronoun after a verb or a
 *   preposition, cued by the German sentence. Level 1: subject or object form,
 *   choice of two; level 2: typed after a verb; level 3: typed after a
 *   preposition (mij, jou); level 4: object, subject or possessive, choice of
 *   three or four; level 5: tiles with the German pronoun as distractor.
 */
import {
  defineGenerator,
  inLanguage,
  untranslated,
  type BugDef,
  type LevelDef,
  type Said,
} from '@openmathesis/pack-sdk'
import {
  ALSO,
  germanPossessive,
  NOUNS,
  nounById,
  OBJ_FRAMES,
  OBJECTS,
  objById,
  objFrameById,
  ownerById,
  possessive,
  possFrameById,
  WHOSE_OWNERS,
  WHOSE_THINGS,
  whoseOwnerById,
  whoseThingById,
  type Noun,
  type Obj,
  type ObjFrame,
  type Owner,
} from './data.ts'
import { capital as cap, NL } from '../../src/dutch.ts'

const norm = (s: string) => s.toLowerCase()

interface Wrong {
  readonly key: string
  readonly tag: string
}

/** Wrong forms without the accepted ones and without repeats (first rule wins). */
function distinctWrong(accepted: readonly string[], list: readonly (Wrong | undefined)[]): Wrong[] {
  const seen = new Set(accepted.map(norm))
  const out: Wrong[] = []
  for (const w of list) {
    if (!w || seen.has(norm(w.key))) continue
    seen.add(norm(w.key))
    out.push(w)
  }
  return out
}

/** True if the words can be laid with the tiles, each tile once. */
function layable(words: readonly string[], tiles: readonly string[]): boolean {
  const pool = tiles.map(norm)
  for (const w of words) {
    const i = pool.indexOf(norm(w))
    if (i < 0) return false
    pool.splice(i, 1)
  }
  return true
}

// Possessive -----------------------------------------------------------------------------

const P = 'nl.possessives.possessive'

type PossForm = 'gap' | 'pair' | 'whose' | 'tiles'

export interface PossData {
  readonly form: PossForm
  readonly owner: Owner
  readonly noun: string
  /** A frame of POSS_FRAMES, or the owner of WHOSE_OWNERS (whose). */
  readonly frame: string
  /** Choice options in display order (Dutch forms). */
  readonly options?: readonly string[]
  /** Tiles in display order. */
  readonly tiles?: readonly string[]
}

interface PossLevel extends LevelDef {
  readonly form: PossForm
  readonly owners: readonly Owner[]
  readonly choice: boolean
  readonly frames: readonly string[]
  readonly plural: boolean
}

const FIRST_OWNERS: readonly Owner[] = ['ik', 'jij', 'hij', 'zij']
const ALL_OWNERS: readonly Owner[] = ['ik', 'jij', 'u', 'hij', 'zij', 'wij', 'jullie', 'zij-pl']

const possLevels: readonly PossLevel[] = [
  {
    b: -1.1,
    form: 'gap',
    owners: FIRST_OWNERS,
    choice: true,
    frames: ['dit', 'waar'],
    plural: false,
    names: untranslated('mijn, jouw, zijn, haar: wählen'),
  },
  {
    b: -0.5,
    form: 'gap',
    owners: ALL_OWNERS.filter((o) => o !== 'wij'),
    choice: false,
    frames: ['dit', 'waar'],
    plural: true,
    names: untranslated('Mit uw, jullie, hun: schreiben'),
  },
  {
    b: -0.1,
    form: 'pair',
    owners: ['wij'],
    choice: true,
    frames: ['dit', 'waar'],
    plural: true,
    names: untranslated('ons oder onze?'),
  },
  {
    b: 0.4,
    form: 'whose',
    owners: ['hij', 'zij', 'zij-pl'],
    choice: false,
    frames: [],
    plural: true,
    names: untranslated('Wem gehört es? zijn, haar, hun'),
  },
  {
    b: 0.8,
    form: 'gap',
    owners: ALL_OWNERS,
    choice: false,
    frames: ['dit', 'waar', 'zoek'],
    plural: true,
    names: untranslated('Alle Personen: schreiben'),
  },
  {
    b: 1.2,
    form: 'tiles',
    owners: ALL_OWNERS,
    choice: false,
    frames: ['dit', 'waar', 'zoek'],
    plural: true,
    names: untranslated('Ganze Sätze bauen'),
  },
]

const right = (d: PossData) => possessive(d.owner, nounById(d.noun))
/** The accepted forms; capitalised when the gap starts the sentence (whose). */
const accepted = (d: PossData) => {
  const forms = [right(d), ...(ALSO[right(d)] ?? [])]
  return d.form === 'whose' ? forms.map(cap) : forms
}

/** The wrong possessives of theory.md section 6, by their rules. */
function possWrong(d: PossData, withArticle: boolean): Wrong[] {
  const x = nounById(d.noun)
  const owner = ownerById(d.owner)
  const r = right(d)
  const c = d.form === 'whose' ? 'nom' : possFrameById(d.frame).c
  const declined = germanPossessive(owner, x.gender, c)
  const w: (Wrong | undefined)[] = [
    { key: declined, tag: `${P}.german-word` },
    { key: owner.stem, tag: `${P}.german-word` },
  ]
  if (d.owner === 'wij') {
    if (r === 'ons') w.push({ key: 'onze', tag: `${P}.onze-for-het` })
    else w.push({ key: 'ons', tag: x.plural ? `${P}.onze-for-plural` : `${P}.ons-for-de` })
  }
  if (d.owner === 'hij') w.push({ key: 'haar', tag: `${P}.zijn-haar` })
  if (d.owner === 'zij') w.push({ key: 'zijn', tag: `${P}.zijn-haar` })
  if (d.owner === 'u') {
    w.push({ key: 'jouw', tag: `${P}.jouw-for-u` })
    w.push({ key: 'je', tag: `${P}.jouw-for-u` })
  }
  if (d.owner === 'zij') w.push({ key: 'hun', tag: `${P}.hun-for-haar` })
  if (d.owner === 'zij-pl') w.push({ key: 'haar', tag: `${P}.hun-for-haar` })
  if (withArticle && d.form !== 'whose')
    w.push({ key: `${x.article} ${r}`, tag: `${P}.article-added` })
  return distinctWrong(accepted(d), w)
}

/** The Dutch sentence: words, the possessive's index, German. */
function possSentence(d: PossData, form: string) {
  const x = nounById(d.noun)
  if (d.form === 'whose') {
    const o = whoseOwnerById(d.frame)
    const thing = whoseThingById(d.noun)
    const first = `${o.dutch} ${o.has} ${thing.has}.`
    const words = [cap(form), ...thing.rest]
    return { first, words, at: 0, end: '.', german: '' }
  }
  const f = possFrameById(d.frame)
  const owner = ownerById(d.owner)
  const words = f.dutch.map((w) =>
    w === '_' ? form : w === 'N' ? x.id : w === 'V' ? (x.plural ? 'zijn' : 'is') : w,
  )
  const german = f.german
    .replace('{v}', x.plural ? 'sind' : 'ist')
    .replace('{p}', germanPossessive(owner, x.gender, f.c))
    .replace('{n}', x.german)
  return { first: '', words, at: f.dutch.indexOf('_'), end: f.end, german }
}

const possDutch = (d: PossData, form: string) => {
  const s = possSentence(d, form)
  return `${s.first ? `${s.first} ` : ''}${s.words.join(' ')}${s.end}`
}

/** Nouns of a level: singular only at level 1, nouns that fit "Ik zoek". */
const nounsFor = (level: PossLevel, frame: string): readonly Noun[] =>
  NOUNS.filter((x) => (level.plural || !x.plural) && (!possFrameById(frame).findOnly || x.find))

/** The whose items: the owner and the thing differ in natural gender where it has one. */
const whoseThingsFor = (owner: Owner) =>
  WHOSE_THINGS.filter((t) => {
    const sex = nounById(t.id).sex
    return !sex || (owner === 'hij' ? sex === 'f' : owner === 'zij' ? sex === 'm' : true)
  })

export const possessiveGenerator = defineGenerator<PossData, PossLevel>({
  id: `${P}.basic`,
  skill: P,
  levels: possLevels,
  generate(level, rng) {
    if (level.form === 'whose') {
      const o = rng.pick(WHOSE_OWNERS)
      const thing = rng.pick(whoseThingsFor(o.owner))
      return { form: 'whose', owner: o.owner, noun: thing.id, frame: o.id }
    }
    const owner = rng.pick(level.owners)
    const frame = rng.pick(level.frames)
    const noun = rng.pick(nounsFor(level, frame)).id
    const d: PossData = { form: level.form, owner, noun, frame }
    if (level.form === 'pair') return { ...d, options: ['ons', 'onze'] }
    if (level.form === 'gap' && level.choice)
      return { ...d, options: rng.shuffle(['mijn', 'jouw', 'zijn', 'haar']) }
    if (level.form !== 'tiles') return d
    const s = possSentence(d, right(d))
    const wrong = possWrong(d, false)
    const german = wrong.find((w) => w.tag === `${P}.german-word`)!
    const dutch = wrong.filter((w) => w.tag !== `${P}.german-word`)
    const extra = dutch.length
      ? [german.key, rng.pick(dutch).key]
      : [german.key, nounById(noun).article]
    return { ...d, tiles: rng.shuffle([...s.words, ...extra]) }
  },
  fact: (d) => right(d),
  answer(d) {
    if (d.options)
      return { kind: 'choice', count: d.options.length, correct: d.options.indexOf(right(d)) }
    if (d.tiles) return { kind: 'tiles', tiles: d.tiles, accept: [possSentence(d, right(d)).words] }
    return { kind: 'text', accept: accepted(d) }
  },
  bugs(d): readonly BugDef[] {
    if (d.options) {
      const wrong = possWrong(d, false)
      return d.options.flatMap((o, index) => {
        const w = wrong.find((x) => x.key === o)
        return w ? [{ tag: w.tag, answer: { kind: 'choice' as const, index } }] : []
      })
    }
    if (d.tiles) {
      const s = possSentence(d, right(d))
      const article = nounById(d.noun).article
      const withArticle = [...s.words.slice(0, s.at), article, ...s.words.slice(s.at)]
      return [
        ...possWrong(d, false).map((w) => ({ tag: w.tag, words: possSentence(d, w.key).words })),
        { tag: `${P}.article-added`, words: withArticle },
      ]
        .filter((b) => layable(b.words, d.tiles!))
        .map((b) => ({ tag: b.tag, answer: { kind: 'tiles', words: b.words } }))
    }
    return possWrong(d, true).map((w) => ({ tag: w.tag, answer: { kind: 'text', text: w.key } }))
  },
  render(d, t) {
    if (d.form === 'whose') {
      const s = possSentence(d, '___')
      return {
        ...t.say(`${P}.prompt.whose`),
        input: {
          kind: 'text',
          lang: NL,
          before: inLanguage(NL, s.first),
          after: inLanguage(NL, `${s.words.slice(1).join(' ')}${s.end}`),
        },
      }
    }
    const s = possSentence(d, '___')
    const owner = ownerById(d.owner).german
    if (d.tiles)
      return {
        ...t.say(`${P}.prompt.tiles`, { german: s.german, owner }),
        input: { kind: 'tiles', tiles: d.tiles, lang: NL },
      }
    const before = s.words.slice(0, s.at).join(' ')
    const after = `${s.words.slice(s.at + 1).join(' ')}${s.end}`
    if (d.options)
      return {
        ...t.say(`${P}.prompt.choice`, {
          german: s.german,
          owner,
          sentence: t.foreign(NL, `${before} ___ ${after}`),
        }),
        input: { kind: 'choice', options: d.options.map((o) => inLanguage(NL, o)) },
      }
    return {
      ...t.say(`${P}.prompt.gap`, { german: s.german, owner }),
      input: {
        kind: 'text',
        lang: NL,
        ...(before ? { before: inLanguage(NL, before) } : {}),
        after: inLanguage(NL, after),
      },
    }
  },
  hints(d, t) {
    const x = nounById(d.noun)
    if (d.form === 'whose') return [t.say(`${P}.hint.whose`), t.say(`${P}.hint.whose.table`)]
    if (d.owner === 'wij')
      return [
        t.say(`${P}.hint.wij`),
        t.say(x.plural ? `${P}.hint.wij.plural` : `${P}.hint.wij.article`, {
          noun: t.foreign(NL, `${x.article} ${x.id}`),
        }),
      ]
    const owner = ownerById(d.owner)
    return [
      t.say(`${P}.hint.owner`, { owner: owner.german }),
      t.say(`${P}.hint.german`, { german: owner.stem, subject: t.foreign(NL, owner.subject) }),
    ]
  },
  feedback(tag, d, t) {
    const x = nounById(d.noun)
    const r = t.foreign(NL, right(d))
    const name = tag.slice(P.length + 1)
    if (!t.has(`${P}.feedback.${name}`)) return undefined
    return t.say(`${P}.feedback.${name}`, {
      right: r,
      noun: t.foreign(NL, `${x.article} ${x.id}`),
      phrase: t.foreign(NL, `${right(d)} ${x.id}`),
    })
  },
  explain(d, t) {
    const x = nounById(d.noun)
    const r = right(d)
    const steps: Said[] = []
    if (d.form === 'whose') {
      const o = whoseOwnerById(d.frame)
      steps.push(
        t.say(`${P}.step.whose`, {
          owner: o.german,
          right: t.foreign(NL, r),
          thing: t.foreign(NL, x.id),
        }),
      )
    } else {
      const owner = ownerById(d.owner)
      steps.push(
        t.say(`${P}.step.owner`, {
          owner: owner.german,
          subject: t.foreign(NL, owner.subject),
          right: t.foreign(NL, r),
        }),
      )
      if (d.owner === 'wij')
        steps.push(
          t.say(x.plural ? `${P}.step.wij.plural` : `${P}.step.wij.${x.article}`, {
            noun: t.foreign(NL, `${x.article} ${x.id}`),
            right: t.foreign(NL, r),
          }),
        )
      if (d.owner === 'jij') steps.push(t.say(`${P}.step.je`))
    }
    steps.push(t.say(`${P}.step.answer`, { dutch: t.foreign(NL, possDutch(d, r)) }))
    return steps
  },
  check(d, level) {
    const problems: string[] = []
    if (d.form !== level.form) problems.push(`form ${d.form} at a ${level.form} level`)
    if (!level.owners.includes(d.owner)) problems.push(`${d.owner} is not asked at this level`)
    const x = nounById(d.noun)
    if (d.form === 'whose') {
      const o = whoseOwnerById(d.frame)
      if (o.owner !== d.owner) problems.push('owner and sentence differ')
      if (!whoseThingsFor(d.owner).some((th) => th.id === d.noun))
        problems.push(`${d.noun} has the owner's gender`)
    } else {
      if (!level.frames.includes(d.frame)) problems.push(`frame ${d.frame} not at this level`)
      if (!nounsFor(level, d.frame).includes(x)) problems.push(`${d.noun} does not fit`)
    }
    if (level.choice !== !!d.options) problems.push('choice and typed mixed up')
    if (d.options && !d.options.includes(right(d))) problems.push('the answer is not an option')
    if (d.tiles) {
      const extra = d.tiles.length - possSentence(d, right(d)).words.length
      if (extra < 1 || extra > 3) problems.push(`${extra} distractors`)
    }
    return problems
  },
})

// Object pronouns ------------------------------------------------------------------------

const O = 'nl.possessives.object'

type ObjForm = 'pick' | 'gap' | 'mixed' | 'tiles'

export interface ObjData {
  readonly form: ObjForm
  readonly obj: Obj
  readonly frame: string
  readonly options?: readonly string[]
  readonly tiles?: readonly string[]
}

interface ObjLevel extends LevelDef {
  readonly form: ObjForm
  readonly objs: readonly Obj[]
  /** Verb frames, preposition frames, or both. */
  readonly frames: 'verb' | 'prep' | 'all'
}

/** The objects whose subject form differs (subject or object?). */
const CONTRAST: readonly Obj[] = ['me', 'je', 'hem', 'haar', 'ons', 'ze']
const ALL_OBJS: readonly Obj[] = OBJECTS.map((o) => o.id)

const objLevels: readonly ObjLevel[] = [
  {
    b: -1.1,
    form: 'pick',
    objs: CONTRAST,
    frames: 'verb',
    names: untranslated('hij oder hem? wählen'),
  },
  {
    b: -0.5,
    form: 'gap',
    objs: ALL_OBJS,
    frames: 'verb',
    names: untranslated('Nach dem Verb: schreiben'),
  },
  {
    b: 0,
    form: 'gap',
    objs: ALL_OBJS,
    frames: 'prep',
    names: untranslated('Nach voor, op, bij, met'),
  },
  {
    b: 0.5,
    form: 'mixed',
    objs: CONTRAST,
    frames: 'all',
    names: untranslated('Subjekt, Objekt oder Possessiv?'),
  },
  {
    b: 1.0,
    form: 'tiles',
    objs: ALL_OBJS,
    frames: 'all',
    names: untranslated('Ganze Sätze bauen'),
  },
]

const framesFor = (level: ObjLevel, obj: Obj): readonly ObjFrame[] =>
  OBJ_FRAMES.filter(
    (f) => !f.not.includes(obj) && (level.frames === 'all' || (level.frames === 'prep') === f.prep),
  )

const objAccepted = (d: ObjData) => {
  const o = objById(d.obj)
  return objFrameById(d.frame).prep ? o.afterPrep : o.accept
}
const objRight = (d: ObjData) => objAccepted(d)[0]!

/** The wrong objects of theory.md section 6, by their rules. */
function objWrong(d: ObjData): Wrong[] {
  const o = objById(d.obj)
  const w: (Wrong | undefined)[] = [
    { key: o.subject, tag: o.plural ? `${O}.ons-wij` : `${O}.subject-form` },
    o.possessive ? { key: o.possessive, tag: `${O}.possessive-form` } : undefined,
    { key: o.germanAcc, tag: `${O}.german-case` },
    { key: o.germanDat, tag: `${O}.german-case` },
    o.sex === 'm' ? { key: 'haar', tag: `${O}.hem-haar` } : undefined,
    o.sex === 'f' ? { key: 'hem', tag: `${O}.hem-haar` } : undefined,
  ]
  return distinctWrong(objAccepted(d), w)
}

function objSentence(d: ObjData, form: string) {
  const f = objFrameById(d.frame)
  const o = objById(d.obj)
  const words = f.dutch.map((w) => (w === '_' ? form : w))
  const german = f.german.replace('{o}', f.c === 'acc' ? o.germanAcc : o.germanDat)
  return {
    words,
    at: f.dutch.indexOf('_'),
    end: f.end,
    german,
    note: o.note ?? (o.id === 'u' ? 'höflich' : undefined),
  }
}

export const objectGenerator = defineGenerator<ObjData, ObjLevel>({
  id: `${O}.basic`,
  skill: O,
  levels: objLevels,
  generate(level, rng) {
    const obj = rng.pick(level.objs)
    const frame = rng.pick(framesFor(level, obj)).id
    const d: ObjData = { form: level.form, obj, frame }
    const r = objRight(d)
    const o = objById(obj)
    if (level.form === 'pick') return { ...d, options: rng.shuffle([r, o.subject]) }
    if (level.form === 'mixed') {
      const wrong = objWrong(d).filter((w) => w.tag !== `${O}.german-case`)
      return { ...d, options: rng.shuffle([r, ...wrong.slice(0, 3).map((w) => w.key)]) }
    }
    if (level.form !== 'tiles') return d
    const s = objSentence(d, r)
    const f = objFrameById(frame)
    const german = f.c === 'acc' ? o.germanAcc : o.germanDat
    const inSentence = new Set(s.words.map(norm))
    const second = objWrong(d).find(
      (w) => w.tag !== `${O}.german-case` && !inSentence.has(norm(w.key)),
    )
    const extra = [german, ...(second ? [second.key] : [])].filter((x) => !inSentence.has(norm(x)))
    return { ...d, tiles: rng.shuffle([...s.words, ...extra]) }
  },
  fact: (d) => d.obj,
  answer(d) {
    if (d.options)
      return { kind: 'choice', count: d.options.length, correct: d.options.indexOf(objRight(d)) }
    if (d.tiles)
      return { kind: 'tiles', tiles: d.tiles, accept: [objSentence(d, objRight(d)).words] }
    return { kind: 'text', accept: objAccepted(d) }
  },
  bugs(d): readonly BugDef[] {
    const wrong = objWrong(d)
    if (d.options)
      return d.options.flatMap((opt, index) => {
        const w = wrong.find((x) => x.key === opt)
        return w ? [{ tag: w.tag, answer: { kind: 'choice' as const, index } }] : []
      })
    if (d.tiles) {
      return wrong
        .map((w) => ({ tag: w.tag, words: objSentence(d, w.key).words }))
        .filter((b) => layable(b.words, d.tiles!))
        .map((b) => ({ tag: b.tag, answer: { kind: 'tiles', words: b.words } }))
    }
    return wrong.map((w) => ({ tag: w.tag, answer: { kind: 'text', text: w.key } }))
  },
  render(d, t) {
    const s = objSentence(d, '___')
    const args = { german: s.german }
    const key = s.note ? 'note' : 'plain'
    if (d.tiles)
      return {
        ...t.say(`${O}.prompt.tiles.${key}`, { ...args, note: s.note ?? '' }),
        input: { kind: 'tiles', tiles: d.tiles, lang: NL },
      }
    const before = s.words.slice(0, s.at).join(' ')
    const after = `${s.words.slice(s.at + 1).join(' ')}${s.end}`
    if (d.options)
      return {
        ...t.say(`${O}.prompt.choice.${key}`, {
          ...args,
          note: s.note ?? '',
          sentence: t.foreign(NL, `${before} ___${after.length > 1 ? ' ' : ''}${after}`),
        }),
        input: { kind: 'choice', options: d.options.map((o) => inLanguage(NL, o)) },
      }
    return {
      ...t.say(`${O}.prompt.gap.${key}`, { ...args, note: s.note ?? '' }),
      input: {
        kind: 'text',
        lang: NL,
        before: inLanguage(NL, before),
        after: inLanguage(NL, after),
      },
    }
  },
  hints(d, t) {
    const o = objById(d.obj)
    const f = objFrameById(d.frame)
    const first = f.prep
      ? t.say(`${O}.hint.prep`, { prep: t.foreign(NL, f.dutch[f.dutch.indexOf('_') - 1]!) })
      : t.say(`${O}.hint.role`, { subject: t.foreign(NL, f.dutch[0]!) })
    const second =
      o.germanAcc === o.germanDat
        ? t.say(`${O}.hint.same`, { german: o.germanAcc })
        : t.say(`${O}.hint.one`, { acc: o.germanAcc, dat: o.germanDat })
    return [first, second]
  },
  feedback(tag, d, t) {
    const o = objById(d.obj)
    const name =
      tag === `${O}.german-case` && o.germanAcc === o.germanDat
        ? 'german-case.same'
        : tag.slice(O.length + 1)
    if (!t.has(`${O}.feedback.${name}`)) return undefined
    return t.say(`${O}.feedback.${name}`, {
      right: t.foreign(NL, objRight(d)),
      subject: t.foreign(NL, o.subject),
      acc: o.germanAcc,
      dat: o.germanDat,
    })
  },
  explain(d, t) {
    const o = objById(d.obj)
    const f = objFrameById(d.frame)
    const r = objRight(d)
    const steps: Said[] = [
      t.say(f.prep ? `${O}.step.prep` : `${O}.step.verb`, {
        subject: t.foreign(NL, o.subject),
        right: t.foreign(NL, r),
        german: f.c === 'acc' ? o.germanAcc : o.germanDat,
      }),
    ]
    const other = objAccepted(d)[1]
    if (other) steps.push(t.say(`${O}.step.also.${d.obj}`, { other: t.foreign(NL, other) }))
    steps.push(
      t.say(`${O}.step.answer`, {
        dutch: t.foreign(NL, `${objSentence(d, r).words.join(' ')}${f.end}`),
      }),
    )
    return steps
  },
  check(d, level) {
    const problems: string[] = []
    if (d.form !== level.form) problems.push(`form ${d.form} at a ${level.form} level`)
    if (!level.objs.includes(d.obj)) problems.push(`${d.obj} is not asked at this level`)
    if (!framesFor(level, d.obj).some((f) => f.id === d.frame))
      problems.push(`frame ${d.frame} does not fit ${d.obj}`)
    const choice = level.form === 'pick' || level.form === 'mixed'
    if (choice !== !!d.options) problems.push('choice and typed mixed up')
    if (d.options) {
      if (new Set(d.options).size !== d.options.length) problems.push('two options are the same')
      const want = level.form === 'pick' ? [2, 2] : [3, 4]
      if (d.options.length < want[0]! || d.options.length > want[1]!)
        problems.push(`${d.options.length} options`)
    }
    if (d.tiles) {
      const extra = d.tiles.length - objSentence(d, objRight(d)).words.length
      if (extra < 1 || extra > 3) problems.push(`${extra} distractors`)
    }
    return problems
  },
})

export const generators = [possessiveGenerator, objectGenerator]
