/**
 * The Dutch basics every topic of the pack shares (docs/architecture/dutch.md):
 * the voice, the two articles, the vocabulary word, how Dutch words are marked
 * in German text, sentence case, typed answers, the long-vowel slip and texts
 * compared as the checker compares them. Netherlands Dutch.
 */
import { normalizeWords, type AnswerValue } from '@openmathesis/core'
import { inLanguage, type BugDef } from '@openmathesis/pack-sdk'

/** The voice and language of the pack's Dutch words. */
export const NL = 'nl-NL'

/** The articles of Dutch: a noun takes `de` or `het`. */
export const ARTICLES = ['de', 'het'] as const
export type Article = (typeof ARTICLES)[number]

export const otherArticle = (a: Article): Article => (a === 'de' ? 'het' : 'de')

/** A word of a vocabulary topic: a noun with its article, or a bare word (a colour, an adjective). */
export interface Word {
  /** Stable id: the fact key and the card id's last part. */
  readonly id: string
  /** None for a word asked without article (a colour, an adjective, a verb). */
  readonly article?: Article
  readonly noun: string
  /** The plural without article; none for a word without a normal plural. */
  readonly plural?: string
  /** Further accepted plurals (*keuzen* beside *keuzes*). */
  readonly pluralAlso?: readonly string[]
  /** German with its article; the first one is the prompt, a clarification in brackets. */
  readonly german: string
  /** Level in the theory note: 1 common, 2 less common. */
  readonly level: 1 | 2
  /** Looks like its German relative (asked first). */
  readonly lookAlike: boolean
  /** Picture name from the picture set; none for gloss-only words. */
  readonly picture?: string
  /** One German sentence for the card and the solution (Dutch words in `*…*`). */
  readonly fact: string
  /** A tight set (colours, left and right): its words are not asked one right after another. */
  readonly set?: string
  /** Further accepted answers with article. */
  readonly also?: readonly string[]
  /** German class differs from Dutch: the article German suggests (`german-gender`). */
  readonly germanGender?: boolean
  /** The noun in German spelling (`german-spelling`), bare. */
  readonly spelling?: readonly string[]
  /** No `vowel-length` slip for this word. */
  readonly noVowelSlip?: boolean
  /** False friend for the meaning item (`false-friend`): the German word it looks like. */
  readonly lookalike?: string
  /** A look-alike word a student may write instead (`false-friend`), bare. */
  readonly falseFriend?: string
  /** A Dutch answer with article it is mixed up with (*het meer* for *de zee*). */
  readonly confusable?: string
  /** A compound written apart as German students do (`compound-split`): *eerste hulp*. */
  readonly split?: string
  /** Used in the plural only (*de hersenen*). */
  readonly pluralOnly?: boolean
}

/** "het scherm"; a bare word as it is. */
export const withArticle = (w: Pick<Word, 'article' | 'noun'>) =>
  w.article ? `${w.article} ${w.noun}` : w.noun

/** The Dutch article the German one suggests: `das` → `het`, `der`/`die` → `de`. */
export const germanArticle = (w: Pick<Word, 'german'>): Article =>
  w.german.startsWith('das ') ? 'het' : 'de'

/** The German prompt word without the clarification in brackets: "der Bildschirm". */
export const germanMain = (w: Pick<Word, 'german'>) => w.german.replace(/\s*\(.*\)$/, '')

/** Dutch words written `*…*` in a German text, marked for the Dutch voice. */
export const markDutch = (s: string) =>
  s.replace(/\*([^*]+)\*/g, (_, w: string) => inLanguage(NL, w))

/** The same for plain text (a card's fact): Dutch words in guillemets. */
export const quoteDutch = (s: string) => s.replace(/\*([^*]+)\*/g, '«$1»')

/** The first letter upper case: the start of a sentence. */
export const capital = (s: string) => s.charAt(0).toUpperCase() + s.slice(1)

/** The words with the first one capitalized, as tiles show a sentence's first word. */
export const capitalFirst = (list: readonly string[]) =>
  list.map((w, i) => (i === 0 ? capital(w) : w))

/** A word list as a sentence: a capital at the start and `end` (punctuation) after it. */
export const asSentence = (list: readonly string[], end = '.') => capital(list.join(' ')) + end

/** A typed answer. */
export const text = (s: string): AnswerValue => ({ kind: 'text', text: s })

/** "Ik wil koffie" → ["Ik", "wil", "koffie"] */
export const words = (s: string) => s.split(' ')

/** The entry of `list` with this id; an unknown id is an authoring error. */
export function byId<T extends { readonly id: string }>(list: readonly T[], id: string): T {
  const x = list.find((y) => y.id === id)
  if (!x) throw new Error(`unknown id ${id}`)
  return x
}

// Vowels -----------------------------------------------------------------------------

/** The doubled long vowels and their single spelling. */
export const LONG_VOWELS: Readonly<Record<string, string>> = { aa: 'a', ee: 'e', oo: 'o', uu: 'u' }

/**
 * Which spellings a topic's `vowel-length` slip writes single: each doubled vowel or
 * digraph with its single form, and spellings that stay (*eeuw*: *ee* before *uw*).
 */
export interface VowelRule {
  readonly pairs: Readonly<Record<string, string>>
  readonly except?: readonly string[]
}

/** The first doubled vowel of the rule written single (*maan* → *man*), or undefined. */
export function shortVowel(
  word: string,
  rule: VowelRule = { pairs: LONG_VOWELS },
): string | undefined {
  const pairs = Object.entries(rule.pairs)
  for (let i = 0; i < word.length - 1; i++) {
    const hit = pairs.find(
      ([pair]) =>
        word.startsWith(pair, i) &&
        !(rule.except ?? []).some((e) => e.startsWith(pair) && word.startsWith(e, i)),
    )
    if (hit) return word.slice(0, i) + hit[1] + word.slice(i + hit[0].length)
  }
  return undefined
}

// Compared as the checker compares --------------------------------------------------

/**
 * A typed text as the checker compares it (core's `normalizeWords`), and without
 * accents: the checker accepts a missing accent, so two texts with this key are one
 * answer to the student.
 */
export const asChecked = (s: string) => normalizeWords(s).normalize('NFD').replace(/\p{M}/gu, '')

/** The texts without repeats as the checker compares them, the first one kept. */
export function distinctTexts(list: readonly string[]): string[] {
  const seen = new Set<string>()
  return list.filter((a) => {
    const k = asChecked(a)
    if (seen.has(k)) return false
    seen.add(k)
    return true
  })
}

/**
 * Typed bugs that differ from the accepted answers and from earlier bugs as the checker
 * compares (`asChecked`). The SDK's `distinctBugs` compares accents and one right answer;
 * a bug that differs from an accepted answer only in its accents is never reached.
 */
export function distinctTextBugs(bugs: readonly BugDef[], accept: readonly string[]): BugDef[] {
  const seen = new Set(accept.map(asChecked))
  return bugs.filter((b) => {
    if (b.answer.kind !== 'text') return false
    const k = asChecked(b.answer.text)
    if (seen.has(k)) return false
    seen.add(k)
    return true
  })
}
