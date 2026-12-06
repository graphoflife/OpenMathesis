/**
 * The words and sentences of nl.adjectives (theory.md sections 1, 6 and 7):
 * adjectives with their -e form and spelling rule, nouns with the adjectives
 * that fit them, and the comparison sentences. Netherlands Dutch; unreviewed
 * by a native speaker (gate in PLAN.md phase 15).
 */

/** The voice and language of the pack's Dutch words. */
export const NL = 'nl-NL'

export const capital = (w: string) => w.charAt(0).toUpperCase() + w.slice(1)

/** The words with the first one capitalized, as tiles show a sentence's first word. */
export const capitalized = (words: readonly string[]) =>
  words.map((w, i) => (i === 0 ? capital(w) : w))

// Adjectives and the ending -e -----------------------------------------------------------

/**
 * How the stem is spelt before -e (theory.md section 1): a long vowel loses a
 * letter (groot → grote), a short vowel doubles the consonant (dik → dikke),
 * f → v, s → z, or no change.
 */
export type Spelling = 'long' | 'short' | 'fv' | 'sz' | 'plain'

/** What the adjective says about the thing; two adjectives of one sentence differ in this. */
type Dimension =
  | 'size'
  | 'age'
  | 'look'
  | 'quality'
  | 'price'
  | 'temp'
  | 'taste'
  | 'colour'
  | 'weight'
  | 'speed'
  | 'fill'
  | 'busy'
  | 'wealth'

export interface Adjective {
  readonly stem: string
  /** The form with -e. */
  readonly e: string
  readonly spelling: Spelling
  readonly dim: Dimension
  /** German, predicative (as after "ist"). */
  readonly german: string
  /** German stem for an ending when it differs (teuer → teur-, hoch → hoh-). */
  readonly germanStem?: string
  /** Natural after "erg" in a sentence (not colours, not nieuw). */
  readonly erg: boolean
}

const a = (
  stem: string,
  e: string,
  spelling: Spelling,
  dim: Dimension,
  german: string,
  extra: { germanStem?: string; erg?: false } = {},
): Adjective => ({ stem, e, spelling, dim, german, erg: extra.erg ?? true, ...extra })

export const ADJECTIVES: readonly Adjective[] = [
  a('groot', 'grote', 'long', 'size', 'gross'),
  a('klein', 'kleine', 'plain', 'size', 'klein'),
  a('lang', 'lange', 'plain', 'size', 'lang'),
  a('kort', 'korte', 'plain', 'size', 'kurz'),
  a('dik', 'dikke', 'short', 'size', 'dick'),
  a('dun', 'dunne', 'short', 'size', 'dünn'),
  a('oud', 'oude', 'plain', 'age', 'alt'),
  a('jong', 'jonge', 'plain', 'age', 'jung'),
  a('nieuw', 'nieuwe', 'plain', 'age', 'neu', { erg: false }),
  a('mooi', 'mooie', 'plain', 'look', 'schön'),
  a('lelijk', 'lelijke', 'plain', 'look', 'hässlich'),
  a('goed', 'goede', 'plain', 'quality', 'gut'),
  a('slecht', 'slechte', 'plain', 'quality', 'schlecht'),
  a('lekker', 'lekkere', 'plain', 'taste', 'fein'),
  a('leuk', 'leuke', 'plain', 'quality', 'lustig'),
  a('aardig', 'aardige', 'plain', 'quality', 'nett'),
  a('lief', 'lieve', 'fv', 'quality', 'lieb'),
  a('gezellig', 'gezellige', 'plain', 'quality', 'gemütlich'),
  a('goedkoop', 'goedkope', 'long', 'price', 'billig'),
  a('duur', 'dure', 'long', 'price', 'teuer', { germanStem: 'teur' }),
  a('warm', 'warme', 'plain', 'temp', 'warm'),
  a('koud', 'koude', 'plain', 'temp', 'kalt'),
  a('heet', 'hete', 'long', 'temp', 'heiss'),
  a('zoet', 'zoete', 'plain', 'taste', 'süss'),
  a('zuur', 'zure', 'long', 'taste', 'sauer', { germanStem: 'saur' }),
  a('vers', 'verse', 'plain', 'taste', 'frisch'),
  a('rood', 'rode', 'long', 'colour', 'rot', { erg: false }),
  a('blauw', 'blauwe', 'plain', 'colour', 'blau', { erg: false }),
  a('geel', 'gele', 'long', 'colour', 'gelb', { erg: false }),
  a('groen', 'groene', 'plain', 'colour', 'grün', { erg: false }),
  a('zwart', 'zwarte', 'plain', 'colour', 'schwarz', { erg: false }),
  a('wit', 'witte', 'short', 'colour', 'weiss', { erg: false }),
  a('bruin', 'bruine', 'plain', 'colour', 'braun', { erg: false }),
  a('grijs', 'grijze', 'sz', 'colour', 'grau', { erg: false }),
  a('zwaar', 'zware', 'long', 'weight', 'schwer'),
  a('licht', 'lichte', 'plain', 'weight', 'leicht'),
  a('hoog', 'hoge', 'long', 'size', 'hoch', { germanStem: 'hoh' }),
  a('laag', 'lage', 'long', 'size', 'niedrig'),
  a('snel', 'snelle', 'short', 'speed', 'schnell'),
  a('langzaam', 'langzame', 'long', 'speed', 'langsam'),
  a('vol', 'volle', 'short', 'fill', 'voll'),
  a('leeg', 'lege', 'long', 'fill', 'leer'),
  a('druk', 'drukke', 'short', 'busy', 'lebhaft'),
  a('stil', 'stille', 'short', 'busy', 'still'),
  a('rijk', 'rijke', 'plain', 'wealth', 'reich'),
  a('arm', 'arme', 'plain', 'wealth', 'arm'),
]

export function adjective(stem: string): Adjective {
  const x = ADJECTIVES.find((y) => y.stem === stem)
  if (!x) throw new Error(`unknown adjective ${stem}`)
  return x
}

/** The wrong form "stem + e" of a stem whose spelling changes (groote, dike, liefe, grijse). */
export const plainE = (x: Adjective) => `${x.stem}e`

export type Article = 'de' | 'het'
type Gender = 'm' | 'f' | 'n'

export interface Noun {
  readonly noun: string
  readonly article: Article
  /** Plural, or undefined for a mass noun (water, melk: only without article). */
  readonly plural?: string
  readonly german: string
  readonly gender: Gender
  readonly adjectives: readonly string[]
  /** Fits "Ik zie de … {noun}" and "De … {noun} is erg …" (not dag). */
  readonly see: boolean
  /** A person: no "mijn" (mijn vrouw is a wife, mijn meisje a girlfriend). */
  readonly person: boolean
}

const n = (
  article: Article,
  noun: string,
  plural: string | undefined,
  german: string,
  gender: Gender,
  adjectives: string,
  see = true,
): Noun => ({
  person: ['kind', 'meisje', 'man', 'vrouw'].includes(noun),
  noun,
  article,
  ...(plural ? { plural } : {}),
  german,
  gender,
  adjectives: adjectives.split(' '),
  see,
})

export const NOUNS: readonly Noun[] = [
  n(
    'het',
    'huis',
    'huizen',
    'Haus',
    'n',
    'groot klein oud nieuw mooi lelijk duur goedkoop wit leeg stil gezellig hoog',
  ),
  n(
    'het',
    'boek',
    'boeken',
    'Buch',
    'n',
    'dik dun oud nieuw goed slecht leuk duur goedkoop zwaar mooi rood blauw',
  ),
  n('het', 'kind', 'kinderen', 'Kind', 'n', 'klein jong lief stil aardig leuk druk'),
  n('het', 'brood', undefined, 'Brot', 'n', 'vers oud lekker wit bruin warm'),
  n('het', 'water', undefined, 'Wasser', 'n', 'warm koud heet'),
  n('het', 'bier', undefined, 'Bier', 'n', 'koud lekker goedkoop'),
  n('het', 'bed', 'bedden', 'Bett', 'n', 'groot klein oud nieuw wit'),
  n('het', 'paard', 'paarden', 'Pferd', 'n', 'groot klein oud jong mooi snel bruin zwart wit lief'),
  n('het', 'raam', 'ramen', 'Fenster', 'n', 'groot klein oud nieuw hoog'),
  n('het', 'meisje', 'meisjes', 'Mädchen', 'n', 'klein jong lief aardig stil'),
  n(
    'de',
    'fiets',
    'fietsen',
    'Velo',
    'n',
    'nieuw oud snel duur goedkoop zwart rood blauw groen geel zwaar licht',
  ),
  n(
    'de',
    'auto',
    "auto's",
    'Auto',
    'n',
    'groot klein nieuw oud snel langzaam duur goedkoop rood blauw zwart wit geel',
  ),
  n(
    'de',
    'tas',
    'tassen',
    'Tasche',
    'f',
    'groot klein zwaar licht leeg vol nieuw rood bruin zwart',
  ),
  n('de', 'tafel', 'tafels', 'Tisch', 'm', 'groot klein lang oud nieuw wit bruin laag'),
  n('de', 'stoel', 'stoelen', 'Stuhl', 'm', 'oud nieuw zwaar licht wit laag hoog'),
  n('de', 'hond', 'honden', 'Hund', 'm', 'groot klein oud jong lief snel zwart bruin wit dik'),
  n('de', 'kat', 'katten', 'Katze', 'f', 'klein oud jong lief dik zwart wit grijs'),
  n('de', 'appel', 'appels', 'Apfel', 'm', 'groot klein rood groen geel zoet zuur lekker'),
  n('de', 'school', 'scholen', 'Schule', 'f', 'groot klein oud nieuw goed'),
  n('de', 'melk', undefined, 'Milch', 'f', 'warm koud vers'),
  n('de', 'soep', undefined, 'Suppe', 'f', 'warm heet koud lekker'),
  n('de', 'man', 'mannen', 'Mann', 'm', 'oud jong rijk arm aardig lang dik'),
  n('de', 'vrouw', 'vrouwen', 'Frau', 'f', 'oud jong rijk arm aardig lang'),
  n('de', 'jas', 'jassen', 'Jacke', 'f', 'nieuw oud warm dik dun rood blauw zwart grijs geel duur'),
  n('de', 'deur', 'deuren', 'Tür', 'f', 'groot klein oud rood groen zwaar'),
  n('de', 'kamer', 'kamers', 'Zimmer', 'n', 'groot klein stil warm koud leeg gezellig'),
  n('de', 'straat', 'straten', 'Strasse', 'f', 'lang kort stil druk'),
  n('de', 'dag', 'dagen', 'Tag', 'm', 'lang kort warm koud mooi goed leuk', false),
]

export function noun(id: string): Noun {
  const x = NOUNS.find((y) => y.noun === id)
  if (!x) throw new Error(`unknown noun ${id}`)
  return x
}

/** The German noun with its article: "das Haus". */
export const germanWithArticle = (x: Noun) =>
  `${x.gender === 'm' ? 'der' : x.gender === 'f' ? 'die' : 'das'} ${x.german}`

/**
 * Where the adjective stands (theory.md section 1): after zijn (`pred`), after
 * de/het/dit/deze/mijn (`def`), after een (`een`), without article (`bare`,
 * mass nouns), before a plural (`plural`).
 */
export type Situation = 'pred' | 'def' | 'een' | 'bare' | 'plural'

/** Does the adjective take -e here? Only een or no article with a het-word in the singular has none. */
export const takesE = (sit: Situation, x: Noun) =>
  sit === 'def' || sit === 'plural' || ((sit === 'een' || sit === 'bare') && x.article === 'de')

/** The words of a gap sentence: before the gap, after it (the noun phrase rest and the full stop). */
export interface GapSentence {
  readonly before: string
  readonly after: string
}

/**
 * The sentence for a situation and a determiner: "Het huis is ___.",
 * "Ik zie het ___ huis.", "Dat is een ___ huis.", "Ik wil ___ water.",
 * "Ik zie twee ___ huizen."
 */
export function gapSentence(sit: Situation, det: string, x: Noun): GapSentence {
  switch (sit) {
    case 'pred':
      return { before: `${capital(det)} ${x.noun} is`, after: '.' }
    case 'def':
      return { before: `Ik zie ${det}`, after: ` ${x.noun}.` }
    case 'een':
      return { before: 'Dat is een', after: ` ${x.noun}.` }
    case 'bare':
      return { before: 'Ik wil', after: ` ${x.noun}.` }
    case 'plural':
      return det
        ? { before: `Ik zie ${det}`, after: ` ${x.plural}.` }
        : { before: 'Dat zijn', after: ` ${x.plural}.` }
  }
}

/** The determiners for a situation (theory.md section 1): de/het, dit/deze, dat/die, mijn. */
export function determiners(sit: Situation, x: Noun): readonly string[] {
  switch (sit) {
    case 'pred':
      return x.person ? [x.article] : [x.article, 'mijn']
    case 'def': {
      const dets = x.article === 'het' ? ['het', 'dit', 'dat'] : ['de', 'deze', 'die']
      return x.person ? dets : [...dets, 'mijn']
    }
    case 'plural':
      return x.person ? ['', 'de', 'twee'] : ['', 'de', 'twee', 'mijn']
    default:
      return ['']
  }
}

/** Does the noun fit the situation? Mass nouns only after zijn and without article. */
export const fits = (sit: Situation, x: Noun) =>
  x.plural === undefined
    ? sit === 'pred' || sit === 'bare'
    : sit !== 'bare' && (sit !== 'def' || x.see)

// Tiles: the German sentence -----------------------------------------------------------

/** How the subject of a tiles sentence starts: De/Het, Mijn or Een. */
export type TilesDet = 'def' | 'mijn' | 'een'

/** The Dutch tiles sentence: "Het grote huis is erg oud". */
export function tilesWords(det: TilesDet, x: Noun, adj1: string, adj2: string): string[] {
  const first = det === 'def' ? x.article : det === 'mijn' ? 'mijn' : 'een'
  return capitalized([first, adj1, x.noun, 'is', 'erg', adj2])
}

/** The right first adjective form in a tiles sentence. */
export const tilesAdjective = (det: TilesDet, x: Noun, adj: Adjective) =>
  det === 'een' && x.article === 'het' ? adj.stem : adj.e

/** The German attributive form: das grosse Haus, ein grosses Haus, mein grosser Hund. */
export function germanAttributive(det: TilesDet, x: Noun, adj: Adjective): string {
  const stem = adj.germanStem ?? adj.german
  if (det === 'def') return `${stem}e`
  return `${stem}${x.gender === 'm' ? 'er' : x.gender === 'f' ? 'e' : 'es'}`
}

/** The German sentence: "Das grosse Haus ist sehr alt." */
export function germanTilesSentence(
  det: TilesDet,
  x: Noun,
  adj1: Adjective,
  adj2: Adjective,
): string {
  const article =
    det === 'def'
      ? { m: 'Der', f: 'Die', n: 'Das' }[x.gender]
      : det === 'mijn'
        ? x.gender === 'f'
          ? 'Meine'
          : 'Mein'
        : x.gender === 'f'
          ? 'Eine'
          : 'Ein'
  return `${article} ${germanAttributive(det, x, adj1)} ${x.german} ist sehr ${adj2.german}.`
}

// Comparison --------------------------------------------------------------------------

/**
 * How the comparative is spelt (theory.md section 1): as before -e (long
 * vowel groter, doubling dikker), -der after r (duurder), or irregular.
 */
export type CompSpelling = 'plain' | 'long' | 'short' | 'r' | 'irregular'

export interface Comparable {
  readonly stem: string
  readonly comp: string
  readonly sup: string
  readonly spelling: CompSpelling
  /** The German comparative (grösser), a tile and a typed mistake when it differs. */
  readonly germanComp: string
  /** The Dutch stem with a German umlaut (länger), only lang, warm, kort, jong. */
  readonly umlaut?: string
}

const c = (
  stem: string,
  comp: string,
  sup: string,
  spelling: CompSpelling,
  germanComp: string,
  umlaut?: string,
): Comparable => ({ stem, comp, sup, spelling, germanComp, ...(umlaut ? { umlaut } : {}) })

export const COMPARABLES: readonly Comparable[] = [
  c('groot', 'groter', 'grootst', 'long', 'grösser'),
  c('klein', 'kleiner', 'kleinst', 'plain', 'kleiner'),
  c('lang', 'langer', 'langst', 'plain', 'länger', 'länger'),
  c('kort', 'korter', 'kortst', 'plain', 'kürzer', 'körter'),
  c('dik', 'dikker', 'dikst', 'short', 'dicker'),
  c('dun', 'dunner', 'dunst', 'short', 'dünner'),
  c('oud', 'ouder', 'oudst', 'plain', 'älter'),
  c('jong', 'jonger', 'jongst', 'plain', 'jünger', 'jönger'),
  c('nieuw', 'nieuwer', 'nieuwst', 'plain', 'neuer'),
  c('mooi', 'mooier', 'mooist', 'plain', 'schöner'),
  c('snel', 'sneller', 'snelst', 'short', 'schneller'),
  c('warm', 'warmer', 'warmst', 'plain', 'wärmer', 'wärmer'),
  c('koud', 'kouder', 'koudst', 'plain', 'kälter'),
  c('zoet', 'zoeter', 'zoetst', 'plain', 'süsser'),
  c('vol', 'voller', 'volst', 'short', 'voller'),
  c('hoog', 'hoger', 'hoogst', 'long', 'höher'),
  c('laag', 'lager', 'laagst', 'long', 'tiefer'),
  c('goedkoop', 'goedkoper', 'goedkoopst', 'long', 'billiger'),
  c('duur', 'duurder', 'duurst', 'r', 'teurer'),
  c('zwaar', 'zwaarder', 'zwaarst', 'r', 'schwerer'),
  c('lekker', 'lekkerder', 'lekkerst', 'r', 'feiner'),
  c('leuk', 'leuker', 'leukst', 'plain', 'lustiger'),
  c('rijk', 'rijker', 'rijkst', 'plain', 'reicher'),
  c('vers', 'verser', 'verst', 'plain', 'frischer'),
  c('goed', 'beter', 'best', 'irregular', 'besser'),
  c('veel', 'meer', 'meest', 'irregular', 'mehr'),
  c('weinig', 'minder', 'minst', 'irregular', 'weniger'),
  c('graag', 'liever', 'liefst', 'irregular', 'lieber'),
]

export function comparable(stem: string): Comparable {
  const x = COMPARABLES.find((y) => y.stem === stem)
  if (!x) throw new Error(`unknown comparable ${stem}`)
  return x
}

/**
 * The kinds of comparison sentence: comparative with dan (`comp`), equal with
 * net zo … als (`equal`), superlative after a verb with het (`supVerb`),
 * superlative -ste before a noun (`supNoun`).
 */
export type CompKind = 'comp' | 'equal' | 'supVerb' | 'supNoun'

export interface CompSentence {
  readonly id: string
  readonly kind: CompKind
  readonly stem: string
  /** Dutch, {x} for the asked form (the comparative, the adjective, het + superlative, the -ste form). */
  readonly dutch: string
  readonly german: string
}

const s = (
  kind: CompKind,
  stem: string,
  dutch: string,
  german: string,
  id = stem,
): CompSentence => ({
  id: `${kind}-${id}`,
  kind,
  stem,
  dutch,
  german,
})

export const COMP_SENTENCES: readonly CompSentence[] = [
  s('comp', 'groot', 'Mijn huis is {x} dan jouw huis.', 'Mein Haus ist grösser als dein Haus.'),
  s('comp', 'klein', 'Een kat is {x} dan een hond.', 'Eine Katze ist kleiner als ein Hund.'),
  s('comp', 'lang', 'De Rijn is {x} dan de Maas.', 'Der Rhein ist länger als die Maas.'),
  s('comp', 'kort', 'Februari is {x} dan maart.', 'Der Februar ist kürzer als der März.'),
  s('comp', 'dik', 'Dit boek is {x} dan dat boek.', 'Dieses Buch ist dicker als jenes Buch.'),
  s('comp', 'dun', 'Mijn jas is {x} dan jouw jas.', 'Meine Jacke ist dünner als deine Jacke.'),
  s('comp', 'oud', 'Mijn zus is {x} dan ik.', 'Meine Schwester ist älter als ich.'),
  s('comp', 'jong', 'Mijn broer is {x} dan ik.', 'Mein Bruder ist jünger als ich.'),
  s('comp', 'nieuw', 'Jouw fiets is {x} dan mijn fiets.', 'Dein Velo ist neuer als mein Velo.'),
  s(
    'comp',
    'mooi',
    'Het weer is vandaag {x} dan gisteren.',
    'Das Wetter ist heute schöner als gestern.',
  ),
  s('comp', 'snel', 'De trein is {x} dan de bus.', 'Der Zug ist schneller als der Bus.'),
  s('comp', 'warm', 'In juli is het {x} dan in mei.', 'Im Juli ist es wärmer als im Mai.'),
  s('comp', 'koud', 'In januari is het {x} dan in maart.', 'Im Januar ist es kälter als im März.'),
  s('comp', 'zoet', 'Een appel is {x} dan een citroen.', 'Ein Apfel ist süsser als eine Zitrone.'),
  s(
    'comp',
    'vol',
    'De trein is vandaag {x} dan gisteren.',
    'Der Zug ist heute voller als gestern.',
  ),
  s('comp', 'hoog', 'Deze berg is {x} dan die berg.', 'Dieser Berg ist höher als jener Berg.'),
  s(
    'comp',
    'laag',
    'Nederland ligt {x} dan Zwitserland.',
    'Die Niederlande liegen tiefer als die Schweiz.',
  ),
  s('comp', 'goedkoop', 'De bus is {x} dan de taxi.', 'Der Bus ist billiger als das Taxi.'),
  s('comp', 'duur', 'Deze fiets is {x} dan die fiets.', 'Dieses Velo ist teurer als jenes Velo.'),
  s(
    'comp',
    'zwaar',
    'Mijn tas is {x} dan jouw tas.',
    'Meine Tasche ist schwerer als deine Tasche.',
  ),
  s(
    'comp',
    'lekker',
    'De soep is vandaag {x} dan gisteren.',
    'Die Suppe ist heute feiner als gestern.',
  ),
  s('comp', 'leuk', 'Dit spel is {x} dan dat spel.', 'Dieses Spiel ist lustiger als jenes Spiel.'),
  s('comp', 'rijk', 'Hij is {x} dan zijn broer.', 'Er ist reicher als sein Bruder.'),
  s(
    'comp',
    'vers',
    'Het brood van de bakker is {x} dan het brood van de supermarkt.',
    'Das Brot vom Bäcker ist frischer als das Brot aus dem Supermarkt.',
  ),
  s('comp', 'goed', 'Dit boek is {x} dan dat boek.', 'Dieses Buch ist besser als jenes Buch.'),
  s('comp', 'veel', 'Ik heb {x} geld dan jij.', 'Ich habe mehr Geld als du.'),
  s('comp', 'weinig', 'Jij hebt {x} tijd dan ik.', 'Du hast weniger Zeit als ich.'),
  s('comp', 'graag', 'Ik drink {x} thee dan koffie.', 'Ich trinke lieber Tee als Kaffee.'),
  s(
    'comp',
    'goed',
    'Jouw Nederlands is {x} dan mijn Nederlands.',
    'Dein Niederländisch ist besser als mein Niederländisch.',
    'goed2',
  ),
  s('comp', 'veel', 'Zij heeft {x} boeken dan ik.', 'Sie hat mehr Bücher als ich.', 'veel2'),
  s('comp', 'weinig', 'Ik eet {x} vlees dan jij.', 'Ich esse weniger Fleisch als du.', 'weinig2'),
  s(
    'comp',
    'graag',
    'Ik ga {x} met de fiets dan met de bus.',
    'Ich fahre lieber mit dem Velo als mit dem Bus.',
    'graag2',
  ),

  s('equal', 'oud', 'Hij is net zo {x} als ik.', 'Er ist so alt wie ich.'),
  s(
    'equal',
    'groot',
    'Mijn zus is net zo {x} als mijn broer.',
    'Meine Schwester ist so gross wie mein Bruder.',
  ),
  s('equal', 'snel', 'De trein is net zo {x} als de auto.', 'Der Zug ist so schnell wie das Auto.'),
  s('equal', 'duur', 'Deze tas is net zo {x} als die tas.', 'Diese Tasche ist so teuer wie jene.'),
  s(
    'equal',
    'koud',
    'Het water is net zo {x} als gisteren.',
    'Das Wasser ist so kalt wie gestern.',
  ),
  s(
    'equal',
    'klein',
    'Mijn kamer is net zo {x} als jouw kamer.',
    'Mein Zimmer ist so klein wie dein Zimmer.',
  ),
  s('equal', 'lang', 'Zij is net zo {x} als haar vader.', 'Sie ist so gross wie ihr Vater.'),

  s(
    'supVerb',
    'groot',
    'Van de drie huizen is dit huis {x}.',
    'Von den drei Häusern ist dieses am grössten.',
  ),
  s('supVerb', 'warm', 'In juli is het hier {x}.', 'Im Juli ist es hier am wärmsten.'),
  s('supVerb', 'koud', 'In januari is het {x}.', 'Im Januar ist es am kältesten.'),
  s(
    'supVerb',
    'snel',
    'Van alle treinen is deze trein {x}.',
    'Von allen Zügen ist dieser am schnellsten.',
  ),
  s(
    'supVerb',
    'duur',
    'Van de drie fietsen is deze {x}.',
    'Von den drei Velos ist dieses am teuersten.',
  ),
  s('supVerb', 'goedkoop', 'De bus is {x}.', 'Der Bus ist am billigsten.'),
  s('supVerb', 'oud', 'In onze familie is opa {x}.', 'In unserer Familie ist Opa am ältesten.'),
  s('supVerb', 'jong', 'Mijn zusje is {x}.', 'Meine kleine Schwester ist am jüngsten.'),
  s(
    'supVerb',
    'zwaar',
    'Van alle tassen is deze {x}.',
    'Von allen Taschen ist diese am schwersten.',
  ),
  s('supVerb', 'mooi', 'In mei is het park {x}.', 'Im Mai ist der Park am schönsten.'),
  s('supVerb', 'lekker', 'De soep van oma is {x}.', 'Die Suppe von Oma ist am feinsten.'),
  s(
    'supVerb',
    'goed',
    'Van alle boeken is dit boek {x}.',
    'Von allen Büchern ist dieses am besten.',
  ),
  s('supVerb', 'graag', 'Ik drink {x} thee.', 'Am liebsten trinke ich Tee.'),
  s('supVerb', 'veel', 'Wie werkt er {x}?', 'Wer arbeitet am meisten?'),
  s('supVerb', 'weinig', 'Mijn broer slaapt {x}.', 'Mein Bruder schläft am wenigsten.'),

  s('supNoun', 'lang', 'Zij is de {x} van de klas.', 'Sie ist die Grösste der Klasse.'),
  s(
    'supNoun',
    'groot',
    'Amsterdam is de {x} stad van Nederland.',
    'Amsterdam ist die grösste Stadt der Niederlande.',
  ),
  s('supNoun', 'hoog', 'Dit is de {x} toren van de stad.', 'Das ist der höchste Turm der Stadt.'),
  s(
    'supNoun',
    'klein',
    'Dit is het {x} huis van de straat.',
    'Das ist das kleinste Haus der Strasse.',
  ),
  s('supNoun', 'dik', 'Dit is het {x} boek van de winkel.', 'Das ist das dickste Buch im Laden.'),
  s('supNoun', 'duur', 'Dat is de {x} fiets van de winkel.', 'Das ist das teuerste Velo im Laden.'),
  s(
    'supNoun',
    'snel',
    'Dit is de {x} trein van Nederland.',
    'Das ist der schnellste Zug der Niederlande.',
  ),
  s('supNoun', 'oud', 'Opa is de {x} van de familie.', 'Opa ist der Älteste der Familie.'),
  s(
    'supNoun',
    'goedkoop',
    'Dit is het {x} hotel van de stad.',
    'Das ist das billigste Hotel der Stadt.',
  ),
  s('supNoun', 'nieuw', 'Dit is de {x} auto van de winkel.', 'Das ist das neuste Auto im Laden.'),
  s('supNoun', 'mooi', 'Dat was de {x} dag van het jaar.', 'Das war der schönste Tag des Jahres.'),
  s(
    'supNoun',
    'goed',
    'Dit is het {x} restaurant van de stad.',
    'Das ist das beste Restaurant der Stadt.',
  ),
  s('supNoun', 'veel', 'Wie heeft het {x} geld?', 'Wer hat das meiste Geld?'),
]

export function compSentence(id: string): CompSentence {
  const x = COMP_SENTENCES.find((y) => y.id === id)
  if (!x) throw new Error(`unknown comparison sentence ${id}`)
  return x
}

/** The asked form of a sentence: groter, oud (equal), het grootst, grootste. */
export function askedForm(x: CompSentence): string {
  const y = comparable(x.stem)
  switch (x.kind) {
    case 'comp':
      return y.comp
    case 'equal':
      return y.stem
    case 'supVerb':
      return `het ${y.sup}`
    case 'supNoun':
      return `${y.sup}e`
  }
}

/** The sentence with a form in place of {x}. */
export const fill = (x: CompSentence, form: string) => x.dutch.replace('{x}', form)

/** The sentence as tiles: words without the final punctuation. */
export const sentenceWords = (text: string) => text.replace(/[.?!]$/, '').split(' ')
