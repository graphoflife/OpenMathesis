/**
 * The entry points of the scene catalog: `checkScene` for a scene's data and `describeScene` for
 * its text alternative (screen readers, read-aloud). What a kind checks and says is in `kinds/`,
 * the words and sentence patterns of each locale in `words/`.
 */
import { formatNumber, NOTATION, rat, type Locale } from '@openmathesis/core'
import { kindOf } from './kinds/index.ts'
import type { Speech } from './kinds/kind.ts'
import { ASKED, type Scene } from './types.ts'
import { deCH } from './words/de-CH.ts'
import { en } from './words/en.ts'
import { frCH } from './words/fr-CH.ts'
import { itCH } from './words/it-CH.ts'
import { rm } from './words/rm.ts'
import type { SceneWords } from './words/types.ts'

const WORDS: Record<Locale, SceneWords> = {
  'de-CH': deCH,
  'fr-CH': frCH,
  'it-CH': itCH,
  en,
  rm,
}

function speechOf(locale: Locale): Speech {
  const w = WORDS[locale]
  const notation = NOTATION[locale]
  const n = (x: number) => formatNumber(rat(Math.round(x * 1000), 1000), notation)
  return {
    locale,
    notation,
    w,
    n,
    field: (v) =>
      v === null || v === undefined
        ? w.empty
        : v === ASKED
          ? w.asked
          : typeof v === 'number'
            ? n(v)
            : v,
    coords: (p) => w.coords(n(p[0]), n(p[1])),
    op: (o) => (o === '·' ? notation.times : o === ':' ? notation.divide : o),
  }
}

/** Problems with a scene's data (negative counts, too many counters, …). */
export function checkScene(scene: Scene): string[] {
  const problems = new Set<string>()
  kindOf(scene)?.check(scene, (problem) => {
    if (problem !== undefined) problems.add(`${scene.type}: ${problem}`)
  })
  return [...problems]
}

/** The text alternative of a scene in a locale; empty for a type outside the catalog. */
export function describeScene(scene: Scene, locale: Locale): string {
  const kind = kindOf(scene)
  if (!kind) return ''
  const speech = speechOf(locale)
  const text = scene.conceal ? kind.concealed(scene, speech) : kind.describe(scene, speech)
  return speech.w.typeset?.(text) ?? text
}
