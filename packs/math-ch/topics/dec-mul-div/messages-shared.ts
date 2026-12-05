/**
 * Messages shared by the generators of dec.mul-div: the estimate, rounded
 * results and amounts with units. `unitName` writes a select over the units
 * of `Unit` for spoken forms (written forms use the symbols). Romansh is
 * AI-written and unreviewed (gate G4).
 */
import type { Locale } from '@openmathesis/core'
import type { Messages } from '@openmathesis/pack-sdk'
import { NBSP } from '../../src/lib.ts'
import type { Unit } from './shared.ts'

type Forms = Readonly<Record<Unit, readonly [one: string, other: string]>>

const UNIT_NAMES: Readonly<Record<Locale, Forms>> = {
  'de-CH': {
    km: ['Kilometer', 'Kilometer'],
    m: ['Meter', 'Meter'],
    cm: ['Zentimeter', 'Zentimeter'],
    mm: ['Millimeter', 'Millimeter'],
    kg: ['Kilogramm', 'Kilogramm'],
    g: ['Gramm', 'Gramm'],
    l: ['Liter', 'Liter'],
    ml: ['Milliliter', 'Milliliter'],
    s: ['Sekunde', 'Sekunden'],
  },
  'fr-CH': {
    km: ['kilomètre', 'kilomètres'],
    m: ['mètre', 'mètres'],
    cm: ['centimètre', 'centimètres'],
    mm: ['millimètre', 'millimètres'],
    kg: ['kilogramme', 'kilogrammes'],
    g: ['gramme', 'grammes'],
    l: ['litre', 'litres'],
    ml: ['millilitre', 'millilitres'],
    s: ['seconde', 'secondes'],
  },
  'it-CH': {
    km: ['chilometro', 'chilometri'],
    m: ['metro', 'metri'],
    cm: ['centimetro', 'centimetri'],
    mm: ['millimetro', 'millimetri'],
    kg: ['chilogrammo', 'chilogrammi'],
    g: ['grammo', 'grammi'],
    l: ['litro', 'litri'],
    ml: ['millilitro', 'millilitri'],
    s: ['secondo', 'secondi'],
  },
  en: {
    km: ['kilometre', 'kilometres'],
    m: ['metre', 'metres'],
    cm: ['centimetre', 'centimetres'],
    mm: ['millimetre', 'millimetres'],
    kg: ['kilogram', 'kilograms'],
    g: ['gram', 'grams'],
    l: ['litre', 'litres'],
    ml: ['millilitre', 'millilitres'],
    s: ['second', 'seconds'],
  },
  rm: {
    km: ['kilometer', 'kilometers'],
    m: ['meter', 'meters'],
    cm: ['centimeter', 'centimeters'],
    mm: ['millimeter', 'millimeters'],
    kg: ['kilogram', 'kilograms'],
    g: ['gram', 'grams'],
    l: ['liter', 'liters'],
    ml: ['milliliter', 'milliliters'],
    s: ['secunda', 'secundas'],
  },
}

/**
 * A select over the unit in `arg`: the singular ('one'), the plural ('other')
 * or a plural by the number in `count`. Seconds are the select's other branch.
 */
export function unitName(locale: Locale, arg: string, form: 'one' | 'other' | { count: string }) {
  const branches = Object.entries(UNIT_NAMES[locale]).map(([u, [one, other]]) => {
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

const qty = (locale: Locale) => ({
  'dec.qty': `{v}${NBSP}{u}`,
  'dec.qty.spoken': `{v} ${unitName(locale, 'u', { count: 'v' })}`,
})

export const sharedMessages: Messages = {
  'de-CH': {
    'dec.muldiv.approx': '{a} ist ungefähr {b}',
    'dec.muldiv.rounded': '{a} ist gerundet {b}',
    'dec.muldiv.step.estimate': 'Überschlag: {est}.',
    'dec.mulw.rappen': '{n} Rappen',
    ...qty('de-CH'),
  },
  'fr-CH': {
    'dec.muldiv.approx': '{a} est environ {b}',
    'dec.muldiv.rounded': '{a} vaut environ {b}',
    'dec.muldiv.step.estimate': `Estimation${NBSP}: {est}.`,
    'dec.mulw.rappen': '{n, plural, one {# centime} other {# centimes}}',
    ...qty('fr-CH'),
  },
  'it-CH': {
    'dec.muldiv.approx': '{a} è circa {b}',
    'dec.muldiv.rounded': '{a} arrotondato è {b}',
    'dec.muldiv.step.estimate': 'Stima: {est}.',
    'dec.mulw.rappen': '{n, plural, one {# centesimo} other {# centesimi}}',
    ...qty('it-CH'),
  },
  en: {
    'dec.muldiv.approx': '{a} is about {b}',
    'dec.muldiv.rounded': '{a} rounded is {b}',
    'dec.muldiv.step.estimate': 'Estimate: {est}.',
    'dec.mulw.rappen': '{n, plural, one {# centime} other {# centimes}}',
    ...qty('en'),
  },
  rm: {
    'dec.muldiv.approx': '{a} è var {b}',
    'dec.muldiv.rounded': '{a} arrundà è {b}',
    'dec.muldiv.step.estimate': 'Stima: {est}.',
    'dec.mulw.rappen': '{n} raps',
    ...qty('rm'),
  },
}
