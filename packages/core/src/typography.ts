/**
 * French typography for running text (the rule the app's own catalogs follow,
 * apps/app/src/i18n/catalogs.test.ts): a narrow no-break space (U+202F) before
 * ? ! ; and inside « », a no-break space (U+00A0) before :.
 */

const NBSP = '\u00a0'
const NNBSP = '\u202f'

/**
 * Inline math (`$…$`, a literal dollar written `\$`) and words in a target
 * language (`⟦nl-NL|…⟧`, pack-sdk rich.ts) are kept as they are.
 */
const KEPT = /\\\$|\$[^$]*\$|⟦[^⟧]*⟧/g

const MARKS = /[?!;:«»]/

/** One kept part: a private-use character with the part's index, so the rules see a non-space. */
const HOLE = /\uE000(\d+)\uE001/g

/**
 * French spacing in a text, idempotent: any space before ? ! ; becomes U+202F,
 * any space before : becomes U+00A0, and « » get U+202F inside (inserted where
 * missing). A space is only replaced, never inserted before punctuation, so
 * "n!" or "1:100" stay as they are. Math and marked foreign words are untouched.
 */
export function frenchTypography(text: string): string {
  // Most texts have none of the marks: return them at once (the toolkit runs this on every message).
  if (!MARKS.test(text)) return text
  const kept: string[] = []
  const open = text.replace(KEPT, (part) => `\uE000${kept.push(part) - 1}\uE001`)
  const spaced = open
    .replace(/[ \u00a0\u202f]+([?!;])/g, `${NNBSP}$1`)
    .replace(/[ \u00a0\u202f]+:/g, `${NBSP}:`)
    .replace(/«[ \u00a0\u202f]*/g, `«${NNBSP}`)
    .replace(/[ \u00a0\u202f]*»/g, `${NNBSP}»`)
  return kept.length ? spaced.replace(HOLE, (_, i: string) => kept[Number(i)]!) : spaced
}
