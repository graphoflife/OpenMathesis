/**
 * Packs in fewer languages and packs that teach a language
 * (docs/specs/pack-format.md, "Locales"; docs/architecture/dutch.md):
 * the locale a pack is shown in, what a level needs from the device (a
 * voice), and the built-in feedback of the `text` answer (article near miss,
 * accents note) in five languages.
 */
import {
  LOCALES,
  type AnswerNote,
  type Locale,
  type LocalizedText,
  type Verdict,
} from '@openmathesis/core'
import { inLanguage } from './rich.ts'
import type { Toolkit } from './toolkit.ts'
import type { AnyGenerator, LevelDef, Needs, PackDef, Said } from './types.ts'

/** The locales a pack is written in (all five unless it declares fewer). */
export function packLocales(pack: Pick<PackDef, 'locales'>): readonly Locale[] {
  return pack.locales?.length ? pack.locales : LOCALES
}

/** The locale a pack's texts are shown in: the app's, or the pack's first when it lacks the app's. */
export function packLocale(pack: Pick<PackDef, 'locales'>, locale: Locale): Locale {
  const locales = packLocales(pack)
  return locales.includes(locale) ? locale : locales[0]!
}

/**
 * A name in a pack written in one locale: the same text under every locale
 * key (the app shows such a pack in its own locale anyway).
 */
export function untranslated(text: string): LocalizedText {
  return Object.fromEntries(LOCALES.map((l) => [l, text])) as unknown as LocalizedText
}

/** What a level needs from the device, if anything. */
export function levelNeeds(gen: AnyGenerator, level: number): Needs | undefined {
  return (gen.levels as readonly LevelDef[])[level]?.needs
}

/** True if the device has what `needs` asks for; `hasVoice` tells whether a voice for a language is installed. */
export function needsMet(needs: Needs | undefined, hasVoice: (lang: string) => boolean): boolean {
  return needs?.voice === undefined || hasVoice(needs.voice)
}

/**
 * The level to ask instead of `level` when the device lacks what it needs:
 * the nearest easier level that works, else the nearest harder one;
 * undefined when no level of the generator works (the caller then takes
 * another generator of the skill).
 */
export function usableLevel(
  gen: AnyGenerator,
  level: number,
  hasVoice: (lang: string) => boolean,
): number | undefined {
  const count = gen.levels.length
  const ok = (l: number) => l >= 0 && l < count && needsMet(levelNeeds(gen, l), hasVoice)
  if (ok(level)) return level
  for (let d = 1; d < count; d++) {
    if (ok(level - d)) return level - d
    if (ok(level + d)) return level + d
  }
  return undefined
}

/** The languages whose voices a pack needs: its taught language and every level's `needs`. */
export function voicesNeeded(pack: PackDef): string[] {
  const langs = new Set<string>()
  if (pack.language) langs.add(pack.language.lang)
  for (const gen of pack.generators)
    for (const level of gen.levels as readonly LevelDef[])
      if (level.needs?.voice) langs.add(level.needs.voice)
  return [...langs]
}

const ARTICLE: Readonly<Record<Locale, (words: string) => string>> = {
  'de-CH': (w) => `Achte auf den Artikel: ${w}`,
  'fr-CH': (w) => `Attention à l’article\u00a0: ${w}`,
  'it-CH': (w) => `Attenzione all’articolo: ${w}`,
  en: (w) => `Mind the article: ${w}`,
  rm: (w) => `Fa attenziun a l’artitgel: ${w}`,
}

const ACCENTS: Readonly<Record<Locale, (words: string) => string>> = {
  'de-CH': (w) => `Mit Akzenten geschrieben: ${w}`,
  'fr-CH': (w) => `Avec les accents\u00a0: ${w}`,
  'it-CH': (w) => `Con gli accenti: ${w}`,
  en: (w) => `Written with accents: ${w}`,
  rm: (w) => `Scrit cun accents: ${w}`,
}

const said = (line: (words: string) => string, lang: string | undefined, words: string): Said => {
  const marked = lang ? inLanguage(lang, words) : words
  return { text: line(marked), spoken: line(marked) }
}

/** "Achte auf den Artikel: het huis", the words marked in `lang`. */
export function articleSaid(
  article: { readonly article: string; readonly word: string },
  lang: string | undefined,
  locale: Locale,
): Said {
  return said(ARTICLE[locale], lang, `${article.article} ${article.word}`)
}

/** "Mit Akzenten geschrieben: één", for a correct answer typed without its accents. */
export function noteSaid(note: AnswerNote, lang: string | undefined, locale: Locale): Said {
  return said(ACCENTS[locale], lang, note.expected)
}

/**
 * The feedback for a tagged wrong answer: the generator's own, else the
 * built-in line for an article near miss (`text` answers).
 */
export function feedbackFor(
  gen: AnyGenerator,
  verdict: Verdict,
  data: unknown,
  t: Toolkit,
  lang?: string,
): Said | undefined {
  if (verdict.verdict !== 'bug') return undefined
  const own = gen.feedback?.(verdict.tag, data, t)
  if (own) return own
  return verdict.article ? articleSaid(verdict.article, lang, t.locale) : undefined
}
