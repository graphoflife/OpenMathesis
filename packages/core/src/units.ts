/**
 * Units of measure per locale: the symbol and the spoken word in singular and
 * plural, for the units the packs use (docs/curriculum-notes.md section 2,
 * "Units by cycle"). Packs write quantities through the toolkit's `t.unit`,
 * so a unit looks and reads the same in every topic.
 *
 * The wording comes from the topic catalogs it replaces (the Italian and
 * Romansh words were written by hand there). Symbols follow SI and are the
 * same in every locale, except the day (d, j, g) and money: "Fr." / "Rp."
 * in de-CH, "Fr." / "ct." in fr-CH and it-CH, "CHF" / "Rp." in en, "Fr." /
 * "rp." in rm (curriculum notes section 5; rm writes "Fr." rather than "fr.",
 * because an amount often starts a sentence; the native reviewer confirms, G4).
 */
import { pluralCategory, type Locale } from './locale.ts'

/**
 * The space between a number and its unit, and between "Fr." and the amount:
 * a no-break space, so "2.5 kg" and "Fr. 3.50" never break across lines.
 */
export const UNIT_SPACE = '\u00a0'

export const UNIT_IDS = [
  'mm',
  'cm',
  'dm',
  'm',
  'km',
  'mm2',
  'cm2',
  'dm2',
  'm2',
  'a',
  'ha',
  'km2',
  'mm3',
  'cm3',
  'dm3',
  'm3',
  'km3',
  'ml',
  'cl',
  'dl',
  'l',
  'mg',
  'g',
  'kg',
  't',
  's',
  'min',
  'h',
  'd',
  'km/h',
  'm/s',
  'fr',
  'rp',
] as const

/** A unit of the table: `cm2` is cm², `km/h` is km/h, `fr` and `rp` are francs and rappen. */
export type UnitId = (typeof UNIT_IDS)[number]

export interface UnitWords {
  readonly symbol: string
  /** Spoken word for one ("Stunde", "mètre carré"). */
  readonly one: string
  /** Spoken word for other numbers ("Stunden", "mètres carrés"); also the unit's name alone. */
  readonly other: string
}

/** [symbol, one, other]; `other` defaults to `one`. */
type Row = readonly [string, string, string?]
type Table = Readonly<Record<UnitId, Row>>

const SQ = '²'
const CU = '³'

const DE: Table = {
  mm: ['mm', 'Millimeter'],
  cm: ['cm', 'Zentimeter'],
  dm: ['dm', 'Dezimeter'],
  m: ['m', 'Meter'],
  km: ['km', 'Kilometer'],
  mm2: [`mm${SQ}`, 'Quadratmillimeter'],
  cm2: [`cm${SQ}`, 'Quadratzentimeter'],
  dm2: [`dm${SQ}`, 'Quadratdezimeter'],
  m2: [`m${SQ}`, 'Quadratmeter'],
  a: ['a', 'Are', 'Aren'],
  ha: ['ha', 'Hektare', 'Hektaren'],
  km2: [`km${SQ}`, 'Quadratkilometer'],
  mm3: [`mm${CU}`, 'Kubikmillimeter'],
  cm3: [`cm${CU}`, 'Kubikzentimeter'],
  dm3: [`dm${CU}`, 'Kubikdezimeter'],
  m3: [`m${CU}`, 'Kubikmeter'],
  km3: [`km${CU}`, 'Kubikkilometer'],
  ml: ['ml', 'Milliliter'],
  cl: ['cl', 'Zentiliter'],
  dl: ['dl', 'Deziliter'],
  l: ['l', 'Liter'],
  mg: ['mg', 'Milligramm'],
  g: ['g', 'Gramm'],
  kg: ['kg', 'Kilogramm'],
  t: ['t', 'Tonne', 'Tonnen'],
  s: ['s', 'Sekunde', 'Sekunden'],
  min: ['min', 'Minute', 'Minuten'],
  h: ['h', 'Stunde', 'Stunden'],
  d: ['d', 'Tag', 'Tage'],
  'km/h': ['km/h', 'Kilometer pro Stunde'],
  'm/s': ['m/s', 'Meter pro Sekunde'],
  fr: ['Fr.', 'Franken'],
  rp: ['Rp.', 'Rappen'],
}

const FR: Table = {
  mm: ['mm', 'millimètre', 'millimètres'],
  cm: ['cm', 'centimètre', 'centimètres'],
  dm: ['dm', 'décimètre', 'décimètres'],
  m: ['m', 'mètre', 'mètres'],
  km: ['km', 'kilomètre', 'kilomètres'],
  mm2: [`mm${SQ}`, 'millimètre carré', 'millimètres carrés'],
  cm2: [`cm${SQ}`, 'centimètre carré', 'centimètres carrés'],
  dm2: [`dm${SQ}`, 'décimètre carré', 'décimètres carrés'],
  m2: [`m${SQ}`, 'mètre carré', 'mètres carrés'],
  a: ['a', 'are', 'ares'],
  ha: ['ha', 'hectare', 'hectares'],
  km2: [`km${SQ}`, 'kilomètre carré', 'kilomètres carrés'],
  mm3: [`mm${CU}`, 'millimètre cube', 'millimètres cubes'],
  cm3: [`cm${CU}`, 'centimètre cube', 'centimètres cubes'],
  dm3: [`dm${CU}`, 'décimètre cube', 'décimètres cubes'],
  m3: [`m${CU}`, 'mètre cube', 'mètres cubes'],
  km3: [`km${CU}`, 'kilomètre cube', 'kilomètres cubes'],
  ml: ['ml', 'millilitre', 'millilitres'],
  cl: ['cl', 'centilitre', 'centilitres'],
  dl: ['dl', 'décilitre', 'décilitres'],
  l: ['l', 'litre', 'litres'],
  mg: ['mg', 'milligramme', 'milligrammes'],
  g: ['g', 'gramme', 'grammes'],
  kg: ['kg', 'kilogramme', 'kilogrammes'],
  t: ['t', 'tonne', 'tonnes'],
  s: ['s', 'seconde', 'secondes'],
  min: ['min', 'minute', 'minutes'],
  h: ['h', 'heure', 'heures'],
  d: ['j', 'jour', 'jours'],
  'km/h': ['km/h', 'kilomètre par heure', 'kilomètres par heure'],
  'm/s': ['m/s', 'mètre par seconde', 'mètres par seconde'],
  fr: ['Fr.', 'franc', 'francs'],
  rp: ['ct.', 'centime', 'centimes'],
}

const IT: Table = {
  mm: ['mm', 'millimetro', 'millimetri'],
  cm: ['cm', 'centimetro', 'centimetri'],
  dm: ['dm', 'decimetro', 'decimetri'],
  m: ['m', 'metro', 'metri'],
  km: ['km', 'chilometro', 'chilometri'],
  mm2: [`mm${SQ}`, 'millimetro quadrato', 'millimetri quadrati'],
  cm2: [`cm${SQ}`, 'centimetro quadrato', 'centimetri quadrati'],
  dm2: [`dm${SQ}`, 'decimetro quadrato', 'decimetri quadrati'],
  m2: [`m${SQ}`, 'metro quadrato', 'metri quadrati'],
  a: ['a', 'ara', 'are'],
  ha: ['ha', 'ettaro', 'ettari'],
  km2: [`km${SQ}`, 'chilometro quadrato', 'chilometri quadrati'],
  mm3: [`mm${CU}`, 'millimetro cubo', 'millimetri cubi'],
  cm3: [`cm${CU}`, 'centimetro cubo', 'centimetri cubi'],
  dm3: [`dm${CU}`, 'decimetro cubo', 'decimetri cubi'],
  m3: [`m${CU}`, 'metro cubo', 'metri cubi'],
  km3: [`km${CU}`, 'chilometro cubo', 'chilometri cubi'],
  ml: ['ml', 'millilitro', 'millilitri'],
  cl: ['cl', 'centilitro', 'centilitri'],
  dl: ['dl', 'decilitro', 'decilitri'],
  l: ['l', 'litro', 'litri'],
  mg: ['mg', 'milligrammo', 'milligrammi'],
  g: ['g', 'grammo', 'grammi'],
  kg: ['kg', 'chilogrammo', 'chilogrammi'],
  t: ['t', 'tonnellata', 'tonnellate'],
  s: ['s', 'secondo', 'secondi'],
  min: ['min', 'minuto', 'minuti'],
  h: ['h', 'ora', 'ore'],
  d: ['g', 'giorno', 'giorni'],
  'km/h': ['km/h', 'chilometro all’ora', 'chilometri all’ora'],
  'm/s': ['m/s', 'metro al secondo', 'metri al secondo'],
  fr: ['Fr.', 'franco', 'franchi'],
  rp: ['ct.', 'centesimo', 'centesimi'],
}

const EN: Table = {
  mm: ['mm', 'millimetre', 'millimetres'],
  cm: ['cm', 'centimetre', 'centimetres'],
  dm: ['dm', 'decimetre', 'decimetres'],
  m: ['m', 'metre', 'metres'],
  km: ['km', 'kilometre', 'kilometres'],
  mm2: [`mm${SQ}`, 'square millimetre', 'square millimetres'],
  cm2: [`cm${SQ}`, 'square centimetre', 'square centimetres'],
  dm2: [`dm${SQ}`, 'square decimetre', 'square decimetres'],
  m2: [`m${SQ}`, 'square metre', 'square metres'],
  a: ['a', 'are', 'ares'],
  ha: ['ha', 'hectare', 'hectares'],
  km2: [`km${SQ}`, 'square kilometre', 'square kilometres'],
  mm3: [`mm${CU}`, 'cubic millimetre', 'cubic millimetres'],
  cm3: [`cm${CU}`, 'cubic centimetre', 'cubic centimetres'],
  dm3: [`dm${CU}`, 'cubic decimetre', 'cubic decimetres'],
  m3: [`m${CU}`, 'cubic metre', 'cubic metres'],
  km3: [`km${CU}`, 'cubic kilometre', 'cubic kilometres'],
  ml: ['ml', 'millilitre', 'millilitres'],
  cl: ['cl', 'centilitre', 'centilitres'],
  dl: ['dl', 'decilitre', 'decilitres'],
  l: ['l', 'litre', 'litres'],
  mg: ['mg', 'milligram', 'milligrams'],
  g: ['g', 'gram', 'grams'],
  kg: ['kg', 'kilogram', 'kilograms'],
  t: ['t', 'tonne', 'tonnes'],
  s: ['s', 'second', 'seconds'],
  min: ['min', 'minute', 'minutes'],
  h: ['h', 'hour', 'hours'],
  d: ['d', 'day', 'days'],
  'km/h': ['km/h', 'kilometre per hour', 'kilometres per hour'],
  'm/s': ['m/s', 'metre per second', 'metres per second'],
  fr: ['CHF', 'franc', 'francs'],
  rp: ['Rp.', 'rappen'],
}

const RM: Table = {
  mm: ['mm', 'millimeter', 'millimeters'],
  cm: ['cm', 'centimeter', 'centimeters'],
  dm: ['dm', 'decimeter', 'decimeters'],
  m: ['m', 'meter', 'meters'],
  km: ['km', 'kilometer', 'kilometers'],
  mm2: [`mm${SQ}`, 'millimeter quadrat', 'millimeters quadrats'],
  cm2: [`cm${SQ}`, 'centimeter quadrat', 'centimeters quadrats'],
  dm2: [`dm${SQ}`, 'decimeter quadrat', 'decimeters quadrats'],
  m2: [`m${SQ}`, 'meter quadrat', 'meters quadrats'],
  a: ['a', 'ara', 'aras'],
  ha: ['ha', 'hectara', 'hectaras'],
  km2: [`km${SQ}`, 'kilometer quadrat', 'kilometers quadrats'],
  mm3: [`mm${CU}`, 'millimeter cubic', 'millimeters cubics'],
  cm3: [`cm${CU}`, 'centimeter cubic', 'centimeters cubics'],
  dm3: [`dm${CU}`, 'decimeter cubic', 'decimeters cubics'],
  m3: [`m${CU}`, 'meter cubic', 'meters cubics'],
  km3: [`km${CU}`, 'kilometer cubic', 'kilometers cubics'],
  ml: ['ml', 'milliliter', 'milliliters'],
  cl: ['cl', 'centiliter', 'centiliters'],
  dl: ['dl', 'deciliter', 'deciliters'],
  l: ['l', 'liter', 'liters'],
  mg: ['mg', 'milligram', 'milligrams'],
  g: ['g', 'gram', 'grams'],
  kg: ['kg', 'kilogram', 'kilograms'],
  t: ['t', 'tonna', 'tonnas'],
  s: ['s', 'secunda', 'secundas'],
  min: ['min', 'minuta', 'minutas'],
  h: ['h', 'ura', 'uras'],
  d: ['d', 'di', 'dis'],
  'km/h': ['km/h', 'kilometer per ura', 'kilometers per ura'],
  'm/s': ['m/s', 'meter per secunda', 'meters per secunda'],
  fr: ['Fr.', 'franc', 'francs'],
  rp: ['rp.', 'rap', 'raps'],
}

const TABLES: Readonly<Record<Locale, Table>> = {
  'de-CH': DE,
  'fr-CH': FR,
  'it-CH': IT,
  en: EN,
  rm: RM,
}

export function isUnitId(value: unknown): value is UnitId {
  return typeof value === 'string' && (UNIT_IDS as readonly string[]).includes(value)
}

/** Symbol and spoken words of a unit in a locale. */
export function unitWords(unit: UnitId, locale: Locale): UnitWords {
  const [symbol, one, other = one] = TABLES[locale][unit]
  return { symbol, one, other }
}

/** The unit's symbol, e.g. "cm²", "km/h", "Fr." (de-CH) or "j" (the day in fr-CH). */
export const unitSymbol = (unit: UnitId, locale: Locale): string => unitWords(unit, locale).symbol

/**
 * The spoken word of a unit after a number ("1 Stunde", "2 Stunden"; fr:
 * "1,5 mètre"), or alone, as its name in the plural ("Stunden", "mètres").
 */
export function unitWord(unit: UnitId, locale: Locale, value?: number): string {
  const words = unitWords(unit, locale)
  return value !== undefined && pluralCategory(locale, value) === 'one' ? words.one : words.other
}
