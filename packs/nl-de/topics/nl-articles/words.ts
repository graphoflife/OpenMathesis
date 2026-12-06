/**
 * The nouns of nl.articles (theory.md sections 1 and 4): the de/het word
 * list, the rule words and the nouns for dit/dat/deze/die. Netherlands Dutch;
 * unreviewed by a native speaker (gate in PLAN.md phase 15).
 */

/** The voice and language of the pack's Dutch words. */
export const NL = 'nl-NL'

export const ARTICLES = ['de', 'het'] as const
export type Article = (typeof ARTICLES)[number]

/** The German article as the student might map it: das → het; der, die → de. */
export const fromGerman = (german: string): Article => (german.startsWith('das ') ? 'het' : 'de')

// de or het --------------------------------------------------------------------------

export interface Noun {
  readonly article: Article
  readonly noun: string
  /** German with its article, as a Swiss reader says it. */
  readonly german: string
  readonly picture?: string
}

const n = (article: Article, noun: string, german: string, picture?: string): Noun =>
  picture ? { article, noun, german, picture } : { article, noun, german }

export const NOUNS: readonly Noun[] = [
  n('het', 'huis', 'das Haus', 'house'),
  n('het', 'boek', 'das Buch', 'book'),
  n('het', 'brood', 'das Brot', 'bread'),
  n('het', 'water', 'das Wasser', 'water'),
  n('het', 'kind', 'das Kind', 'child'),
  n('het', 'paard', 'das Pferd', 'horse'),
  n('het', 'bed', 'das Bett', 'bed'),
  n('het', 'raam', 'das Fenster', 'window'),
  n('het', 'geld', 'das Geld', 'money'),
  n('het', 'bier', 'das Bier', 'beer'),
  n('het', 'land', 'das Land'),
  n('het', 'jaar', 'das Jahr'),
  n('het', 'woord', 'das Wort'),
  n('het', 'ei', 'das Ei', 'egg'),
  n('het', 'vlees', 'das Fleisch'),
  n('het', 'fruit', 'das Obst'),
  n('het', 'weer', 'das Wetter'),
  n('het', 'dorp', 'das Dorf'),
  n('het', 'hotel', 'das Hotel', 'hotel'),
  n('het', 'kantoor', 'das Büro'),
  n('het', 'oog', 'das Auge', 'eye'),
  n('het', 'oor', 'das Ohr', 'ear'),
  n('het', 'station', 'der Bahnhof'),
  n('het', 'bos', 'der Wald'),
  n('het', 'hoofd', 'der Kopf'),
  n('het', 'werk', 'die Arbeit'),
  n('het', 'uur', 'die Stunde'),
  n('het', 'meer', 'der See'),
  n('het', 'verschil', 'der Unterschied'),
  n('het', 'beroep', 'der Beruf'),
  n('het', 'verkeer', 'der Verkehr'),
  n('het', 'plein', 'der Platz'),
  n('de', 'fiets', 'das Velo', 'bicycle'),
  n('de', 'auto', 'das Auto', 'car'),
  n('de', 'kamer', 'das Zimmer'),
  n('de', 'telefoon', 'das Telefon', 'telephone'),
  n('de', 'foto', 'das Foto'),
  n('de', 'radio', 'das Radio', 'radio'),
  n('de', 'tafel', 'der Tisch'),
  n('de', 'stoel', 'der Stuhl', 'chair'),
  n('de', 'straat', 'die Strasse'),
  n('de', 'stad', 'die Stadt', 'city'),
  n('de', 'man', 'der Mann'),
  n('de', 'vrouw', 'die Frau'),
  n('de', 'jongen', 'der Junge', 'boy'),
  n('de', 'hond', 'der Hund', 'dog'),
  n('de', 'kat', 'die Katze', 'cat'),
  n('de', 'appel', 'der Apfel', 'apple'),
  n('de', 'melk', 'die Milch', 'milk'),
  n('de', 'school', 'die Schule', 'school'),
  n('de', 'tijd', 'die Zeit'),
  n('de', 'dag', 'der Tag'),
  n('de', 'week', 'die Woche'),
  n('de', 'tuin', 'der Garten', 'garden'),
  n('de', 'deur', 'die Tür', 'door'),
  n('de', 'keuken', 'die Küche', 'kitchen'),
  n('de', 'tas', 'die Tasche', 'handbag'),
  n('de', 'trein', 'der Zug', 'train'),
  n('de', 'kaas', 'der Käse', 'cheese'),
  n('de', 'wijn', 'der Wein', 'wine'),
  n('de', 'naam', 'der Name'),
  n('de', 'krant', 'die Zeitung', 'newspaper'),
]

/** True where the German gender gives the wrong Dutch article (the **!** words of the note). */
export const misleads = (x: Noun): boolean => fromGerman(x.german) !== x.article

export function nounById(noun: string): Noun {
  const found = NOUNS.find((x) => x.noun === noun)
  if (!found) throw new Error(`unknown noun ${noun}`)
  return found
}

export const withArticle = (x: { article: string; noun: string }) => `${x.article} ${x.noun}`

// Rules ------------------------------------------------------------------------------

export const RULES = ['diminutive', 'language', 'infinitive', 'plural', 'suffix'] as const
export type Rule = (typeof RULES)[number]

/** The article each rule gives. */
export const RULE_ARTICLE: Readonly<Record<Rule, Article>> = {
  diminutive: 'het',
  language: 'het',
  infinitive: 'het',
  plural: 'de',
  suffix: 'de',
}

/** The mistake tag of a rule (theory.md section 6): the other article. */
export const RULE_TAG: Readonly<Record<Rule, string>> = {
  diminutive: 'diminutive-de',
  language: 'language-de',
  infinitive: 'infinitive-de',
  plural: 'plural-het',
  suffix: 'suffix-het',
}

export interface RuleWord {
  readonly noun: string
  readonly rule: Rule
  readonly german: string
  /** The word it is made from, with its article, where that article differs or helps (huis → huisje). */
  readonly base?: { readonly article: Article; readonly noun: string }
}

const r = (
  rule: Rule,
  noun: string,
  german: string,
  base?: { article: Article; noun: string },
): RuleWord => (base ? { rule, noun, german, base } : { rule, noun, german })

export const RULE_WORDS: readonly RuleWord[] = [
  r('diminutive', 'meisje', 'das Mädchen'),
  r('diminutive', 'huisje', 'das Häuschen', { article: 'het', noun: 'huis' }),
  r('diminutive', 'boekje', 'das Büchlein', { article: 'het', noun: 'boek' }),
  r('diminutive', 'kaartje', 'das Billett', { article: 'de', noun: 'kaart' }),
  r('diminutive', 'tafeltje', 'das Tischchen', { article: 'de', noun: 'tafel' }),
  r('diminutive', 'kopje', 'das Tässchen', { article: 'de', noun: 'kop' }),
  r('diminutive', 'biertje', 'das kleine Bier', { article: 'het', noun: 'bier' }),
  r('diminutive', 'koekje', 'das Guetzli', { article: 'de', noun: 'koek' }),
  r('diminutive', 'hondje', 'das Hündchen', { article: 'de', noun: 'hond' }),
  r('diminutive', 'katje', 'das Kätzchen', { article: 'de', noun: 'kat' }),
  r('diminutive', 'stoeltje', 'das Stühlchen', { article: 'de', noun: 'stoel' }),
  r('diminutive', 'balletje', 'das Bällchen', { article: 'de', noun: 'bal' }),
  r('language', 'Nederlands', 'Niederländisch'),
  r('language', 'Duits', 'Deutsch'),
  r('language', 'Engels', 'Englisch'),
  r('language', 'Frans', 'Französisch'),
  r('language', 'Italiaans', 'Italienisch'),
  r('language', 'Spaans', 'Spanisch'),
  r('infinitive', 'eten', 'das Essen'),
  r('infinitive', 'drinken', 'das Trinken'),
  r('infinitive', 'wonen', 'das Wohnen'),
  r('infinitive', 'werken', 'das Arbeiten'),
  r('infinitive', 'zwemmen', 'das Schwimmen'),
  r('plural', 'huizen', 'die Häuser', { article: 'het', noun: 'huis' }),
  r('plural', 'kinderen', 'die Kinder', { article: 'het', noun: 'kind' }),
  r('plural', 'meisjes', 'die Mädchen', { article: 'het', noun: 'meisje' }),
  r('plural', 'boeken', 'die Bücher', { article: 'het', noun: 'boek' }),
  r('plural', 'broden', 'die Brote', { article: 'het', noun: 'brood' }),
  r('plural', 'paarden', 'die Pferde', { article: 'het', noun: 'paard' }),
  r('plural', 'jaren', 'die Jahre', { article: 'het', noun: 'jaar' }),
  r('plural', 'woorden', 'die Wörter', { article: 'het', noun: 'woord' }),
  r('plural', 'eieren', 'die Eier', { article: 'het', noun: 'ei' }),
  r('plural', 'bedden', 'die Betten', { article: 'het', noun: 'bed' }),
  r('suffix', 'woning', 'die Wohnung'),
  r('suffix', 'oefening', 'die Übung'),
  r('suffix', 'regering', 'die Regierung'),
  r('suffix', 'gezondheid', 'die Gesundheit'),
  r('suffix', 'vrijheid', 'die Freiheit'),
  r('suffix', 'universiteit', 'die Universität'),
  r('suffix', 'kwaliteit', 'die Qualität'),
  r('suffix', 'politie', 'die Polizei'),
  r('suffix', 'informatie', 'die Information'),
]

export function ruleWord(noun: string): RuleWord {
  const found = RULE_WORDS.find((x) => x.noun === noun)
  if (!found) throw new Error(`unknown rule word ${noun}`)
  return found
}

/** A rule word whose base has the other article: de hond → het hondje, het huis → de huizen. */
export const contrasts = (x: RuleWord): boolean =>
  x.base !== undefined && x.base.article !== RULE_ARTICLE[x.rule]

// Demonstratives ---------------------------------------------------------------------

export const DEMONSTRATIVES = ['dit', 'dat', 'deze', 'die'] as const
export type Demonstrative = (typeof DEMONSTRATIVES)[number]

/** dit/dat with het-words in the singular, deze/die with de-words and every plural. */
export function demonstrative(article: Article, plural: boolean, near: boolean): Demonstrative {
  const het = article === 'het' && !plural
  if (het) return near ? 'dit' : 'dat'
  return near ? 'deze' : 'die'
}

export interface DemoNoun {
  readonly article: Article
  readonly noun: string
  readonly plural: string
  /** German: the gender's article (der, die, das), the singular and the plural. */
  readonly gender: 'der' | 'die' | 'das'
  readonly german: string
  readonly germanPlural: string
  /** Dutch adjective and its German gloss for "… is groot". */
  readonly adjective: string
  readonly germanAdjective: string
  /** Something to buy: "Wat kost deze kaas?" */
  readonly buy: boolean
}

const d = (
  article: Article,
  noun: string,
  plural: string,
  gender: 'der' | 'die' | 'das',
  german: string,
  germanPlural: string,
  adjective: string,
  germanAdjective: string,
  buy: boolean,
): DemoNoun => ({
  article,
  noun,
  plural,
  gender,
  german,
  germanPlural,
  adjective,
  germanAdjective,
  buy,
})

export const DEMO_NOUNS: readonly DemoNoun[] = [
  d('het', 'huis', 'huizen', 'das', 'Haus', 'Häuser', 'groot', 'gross', false),
  d('het', 'boek', 'boeken', 'das', 'Buch', 'Bücher', 'oud', 'alt', true),
  d('het', 'brood', 'broden', 'das', 'Brot', 'Brote', 'vers', 'frisch', true),
  d('het', 'kind', 'kinderen', 'das', 'Kind', 'Kinder', 'moe', 'müde', false),
  d('het', 'raam', 'ramen', 'das', 'Fenster', 'Fenster', 'open', 'offen', false),
  d('het', 'bed', 'bedden', 'das', 'Bett', 'Betten', 'groot', 'gross', true),
  d('de', 'fiets', 'fietsen', 'das', 'Velo', 'Velos', 'nieuw', 'neu', true),
  d('de', 'kamer', 'kamers', 'das', 'Zimmer', 'Zimmer', 'klein', 'klein', false),
  d('de', 'auto', "auto's", 'das', 'Auto', 'Autos', 'duur', 'teuer', true),
  d('de', 'tafel', 'tafels', 'der', 'Tisch', 'Tische', 'rond', 'rund', true),
  d('de', 'stoel', 'stoelen', 'der', 'Stuhl', 'Stühle', 'oud', 'alt', true),
  d('de', 'appel', 'appels', 'der', 'Apfel', 'Äpfel', 'rood', 'rot', true),
  d('de', 'hond', 'honden', 'der', 'Hund', 'Hunde', 'lief', 'lieb', false),
  d('de', 'tas', 'tassen', 'die', 'Tasche', 'Taschen', 'zwaar', 'schwer', true),
  d('de', 'deur', 'deuren', 'die', 'Tür', 'Türen', 'open', 'offen', false),
]

export function demoNoun(noun: string): DemoNoun {
  const found = DEMO_NOUNS.find((x) => x.noun === noun)
  if (!found) throw new Error(`unknown noun ${noun}`)
  return found
}

/** German "dieses Haus" (near) or "das Haus dort" (far), and the plural forms. */
export function germanPhrase(x: DemoNoun, plural: boolean, near: boolean): string {
  const noun = plural ? x.germanPlural : x.german
  if (near) {
    const dieser = plural ? 'diese' : { der: 'dieser', die: 'diese', das: 'dieses' }[x.gender]
    return `${dieser} ${noun}`
  }
  return `${plural ? 'die' : x.gender} ${noun} dort`
}
