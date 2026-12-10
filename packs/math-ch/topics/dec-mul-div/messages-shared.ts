/**
 * Messages shared by the generators of dec.mul-div: the estimate and rounded
 * results. `unitName` writes a select over the units of `Unit` for spoken
 * forms, with the words of core's unit table (written forms use the symbols).
 * Romansh is AI-written and unreviewed (gate G4).
 */
import { unitWords, type Locale } from '@openmathesis/core'
import type { Messages } from '@openmathesis/pack-sdk'
import type { Unit } from './shared.ts'
import { NBSP } from '@openmathesis/pack-sdk'

const UNITS: readonly Unit[] = ['km', 'm', 'cm', 'mm', 'kg', 'g', 'l', 'ml', 's']

/**
 * A select over the unit in `arg`: the singular ('one'), the plural ('other')
 * or a plural by the number in `count`. Seconds are the select's other branch.
 */
export function unitName(locale: Locale, arg: string, form: 'one' | 'other' | { count: string }) {
  const branches = UNITS.map((u) => {
    const { one, other } = unitWords(u, locale)
    const body =
      form === 'one'
        ? one
        : form === 'other'
          ? other
          : `{${form.count}, plural, one {${one}} other {${other}}}`
    return `${u === 's' ? 'other' : u} {${body}}`
  })
  return `{${arg}, select, ${branches.join(' ')}}`
}

export const sharedMessages: Messages = {
  'de-CH': {
    'dec.muldiv.approx': '{a} ist ungefähr {b}',
    'dec.muldiv.rounded': '{a} ist gerundet {b}',
    'dec.muldiv.step.estimate': 'Überschlag: {est}.',
    'dec.mulw.rappen': '{n} Rappen',
  },
  'fr-CH': {
    'dec.muldiv.approx': '{a} est environ {b}',
    'dec.muldiv.rounded': '{a} vaut environ {b}',
    'dec.muldiv.step.estimate': `Estimation${NBSP}: {est}.`,
    'dec.mulw.rappen': '{n, plural, one {# centime} other {# centimes}}',
  },
  'it-CH': {
    'dec.muldiv.approx': '{a} è circa {b}',
    'dec.muldiv.rounded': '{a} arrotondato è {b}',
    'dec.muldiv.step.estimate': 'Stima: {est}.',
    'dec.mulw.rappen': '{n, plural, one {# centesimo} other {# centesimi}}',
  },
  en: {
    'dec.muldiv.approx': '{a} is about {b}',
    'dec.muldiv.rounded': '{a} rounded is {b}',
    'dec.muldiv.step.estimate': 'Estimate: {est}.',
    'dec.mulw.rappen': '{n, plural, one {# centime} other {# centimes}}',
  },
  rm: {
    'dec.muldiv.approx': '{a} è var {b}',
    'dec.muldiv.rounded': '{a} arrundà è {b}',
    'dec.muldiv.step.estimate': 'Stima: {est}.',
    'dec.mulw.rappen': '{n} raps',
  },
}
