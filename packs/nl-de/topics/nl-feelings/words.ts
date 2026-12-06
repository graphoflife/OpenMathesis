/**
 * The words of nl.feelings (theory.md sections 1.1 and 1.2): adjectives for
 * feelings and character with their German gloss, attributive form, picture
 * where the set has one and the known slips of section 6; the verbs and the
 * noun with a picture for the deck; and the noun phrases with an attributive
 * adjective (`words` level 5). Netherlands Dutch; unreviewed by a native
 * speaker (gate in PLAN.md phase 15).
 */
import { inLanguage } from '@openmathesis/pack-sdk'

/** The voice and language of the pack's Dutch words. */
export const NL = 'nl-NL'

/** Groups of the pictured words (cards, `same-group`). */
export type CardGroup = 'good' | 'bad' | 'tense'

export type WordKind = 'feeling' | 'character' | 'other'

export interface FeelWord {
  /** Stable id: the fact key and the card id's last part. */
  readonly id: string
  /** The Dutch word as the card names it (*blij*, *lachen*, *de traan*). */
  readonly dutch: string
  /** German gloss; a second meaning in brackets. */
  readonly german: string
  readonly kind: WordKind
  /** Level in the theory note: 1 common, 2 less common. */
  readonly level: 1 | 2
  /** Looks like its German relative (hint). */
  readonly lookAlike: boolean
  /** Picture name from the picture set; none for gloss-only words. */
  readonly picture?: string
  /** Group of a pictured word. */
  readonly group?: CardGroup
  /** One German sentence for the card and the solution (Dutch words in `*…*`). */
  readonly fact: string
  /** Further accepted answers. */
  readonly also?: readonly string[]
  /** The word in German spelling (`german-spelling`). */
  readonly spelling?: readonly string[]
}

export const FEEL_WORDS: readonly FeelWord[] = [
  // Feelings, level 1
  {
    id: 'blij',
    dutch: 'blij',
    german: 'froh',
    kind: 'feeling',
    level: 1,
    lookAlike: false,
    picture: 'happy',
    group: 'good',
    fact: '*blij* ist das Alltagswort für froh, und *ij* klingt wie «ei».',
    spelling: ['blei'],
  },
  {
    id: 'verdrietig',
    dutch: 'verdrietig',
    german: 'traurig',
    kind: 'feeling',
    level: 1,
    lookAlike: false,
    picture: 'sad',
    group: 'bad',
    fact: 'Darin steckt *het verdriet*, der Kummer.',
  },
  {
    id: 'boos',
    dutch: 'boos',
    german: 'wütend',
    kind: 'feeling',
    level: 1,
    lookAlike: false,
    picture: 'angry',
    group: 'bad',
    fact: '*boos* heisst wütend und nicht böse im Sinn von bösartig.',
    also: ['kwaad'],
    spelling: ['böse', 'bose'],
  },
  {
    id: 'bang',
    dutch: 'bang',
    german: 'ängstlich (Angst haben)',
    kind: 'feeling',
    level: 1,
    lookAlike: true,
    picture: 'scared',
    group: 'bad',
    fact: 'Angst haben heisst *bang zijn*, also *Ik ben bang*.',
    also: ['angstig'],
  },
  {
    id: 'moe',
    dutch: 'moe',
    german: 'müde',
    kind: 'feeling',
    level: 1,
    lookAlike: true,
    picture: 'sleepy',
    group: 'tense',
    fact: '*moe* hat kein «d» und kein «ü», das «oe» klingt wie «u».',
    spelling: ['mude', 'muede'],
  },
  {
    id: 'verrast',
    dutch: 'verrast',
    german: 'überrascht',
    kind: 'feeling',
    level: 1,
    lookAlike: false,
    picture: 'surprised',
    group: 'tense',
    fact: 'Eine Überraschung ist *een verrassing*, darum *verrast*.',
  },
  {
    id: 'verliefd',
    dutch: 'verliefd',
    german: 'verliebt',
    kind: 'feeling',
    level: 1,
    lookAlike: true,
    picture: 'in-love',
    group: 'good',
    fact: 'Man ist *verliefd op* jemanden, nicht «in».',
    spelling: ['verliebt'],
  },
  {
    id: 'zenuwachtig',
    dutch: 'zenuwachtig',
    german: 'nervös',
    kind: 'feeling',
    level: 1,
    lookAlike: false,
    picture: 'nervous',
    group: 'tense',
    fact: 'Darin steckt *de zenuw*, der Nerv.',
    also: ['nerveus'],
  },
  {
    id: 'verveeld',
    dutch: 'verveeld',
    german: 'gelangweilt',
    kind: 'feeling',
    level: 1,
    lookAlike: false,
    picture: 'bored',
    group: 'tense',
    fact: 'Mir ist langweilig heisst *Ik verveel me*.',
  },
  {
    id: 'verlegen',
    dutch: 'verlegen',
    german: 'schüchtern',
    kind: 'feeling',
    level: 1,
    lookAlike: true,
    picture: 'shy',
    group: 'tense',
    fact: '*verlegen* heisst schüchtern, verlegt heisst dagegen *kwijt*.',
  },
  {
    id: 'teleurgesteld',
    dutch: 'teleurgesteld',
    german: 'enttäuscht',
    kind: 'feeling',
    level: 1,
    lookAlike: false,
    picture: 'disappointed',
    group: 'bad',
    fact: 'Die Enttäuschung heisst *de teleurstelling*.',
  },
  {
    id: 'opgelucht',
    dutch: 'opgelucht',
    german: 'erleichtert',
    kind: 'feeling',
    level: 1,
    lookAlike: false,
    picture: 'relieved',
    group: 'good',
    fact: 'Darin steckt *de lucht*, die Luft, man atmet auf.',
  },
  {
    id: 'tevreden',
    dutch: 'tevreden',
    german: 'zufrieden',
    kind: 'feeling',
    level: 1,
    lookAlike: true,
    fact: 'Wie «zufrieden», nur mit *te* statt «zu».',
    spelling: ['zufrieden'],
  },
  {
    id: 'eenzaam',
    dutch: 'eenzaam',
    german: 'einsam',
    kind: 'feeling',
    level: 1,
    lookAlike: true,
    fact: 'Aus «ein» wird *een*, aus «-sam» wird *-zaam*.',
    spelling: ['einsam', 'eensaam'],
  },
  {
    id: 'jaloers',
    dutch: 'jaloers',
    german: 'eifersüchtig',
    kind: 'feeling',
    level: 1,
    lookAlike: false,
    fact: 'Man ist *jaloers op* jemanden, wie «eifersüchtig auf».',
  },
  {
    id: 'trots',
    dutch: 'trots',
    german: 'stolz',
    kind: 'feeling',
    level: 1,
    lookAlike: false,
    fact: 'Man ist *trots op* etwas, wie «stolz auf».',
  },
  {
    id: 'gelukkig',
    dutch: 'gelukkig',
    german: 'glücklich',
    kind: 'feeling',
    level: 1,
    lookAlike: true,
    fact: '*gelukkig* heisst auch zum Glück, etwa *Gelukkig is er niets gebeurd*.',
    spelling: ['glücklich', 'glucklich'],
  },
  // Feelings, level 2
  {
    id: 'ontspannen',
    dutch: 'ontspannen',
    german: 'entspannt',
    kind: 'feeling',
    level: 2,
    lookAlike: true,
    picture: 'relaxed',
    group: 'good',
    fact: 'Aus «ent-» wird *ont-*, wie bei *ontdekken* und entdecken.',
    spelling: ['entspannt', 'ontspant'],
  },
  {
    id: 'nieuwsgierig',
    dutch: 'nieuwsgierig',
    german: 'neugierig',
    kind: 'feeling',
    level: 2,
    lookAlike: true,
    picture: 'curious',
    group: 'tense',
    fact: 'Darin steckt *het nieuws*, die Neuigkeit.',
    spelling: ['neugierig'],
  },
  {
    id: 'ongerust',
    dutch: 'ongerust',
    german: 'beunruhigt',
    kind: 'feeling',
    level: 2,
    lookAlike: false,
    fact: '*ongerust* ist das Gegenteil von *gerust*, also beruhigt.',
    also: ['bezorgd'],
  },
  {
    id: 'bezorgd',
    dutch: 'bezorgd',
    german: 'besorgt',
    kind: 'feeling',
    level: 2,
    lookAlike: true,
    fact: 'Darin steckt *de zorg*, die Sorge.',
    also: ['ongerust'],
    spelling: ['besorgt'],
  },
  {
    id: 'gestrest',
    dutch: 'gestrest',
    german: 'gestresst',
    kind: 'feeling',
    level: 2,
    lookAlike: true,
    fact: 'Wie im Deutschen, aber mit einem «s» am Ende weniger.',
    spelling: ['gestresst'],
  },
  {
    id: 'verbaasd',
    dutch: 'verbaasd',
    german: 'erstaunt',
    kind: 'feeling',
    level: 2,
    lookAlike: false,
    fact: 'Man ist *verbaasd over* etwas, wie «erstaunt über».',
  },
  {
    id: 'kalm',
    dutch: 'kalm',
    german: 'gelassen',
    kind: 'feeling',
    level: 2,
    lookAlike: false,
    fact: '*Blijf kalm!* heisst bleib ruhig.',
    also: ['rustig'],
  },
  {
    id: 'ontevreden',
    dutch: 'ontevreden',
    german: 'unzufrieden',
    kind: 'feeling',
    level: 2,
    lookAlike: true,
    fact: 'Aus «un-» wird hier *on-*, also *ontevreden*.',
    spelling: ['untevreden', 'unzufrieden'],
  },
  {
    id: 'beschaamd',
    dutch: 'beschaamd',
    german: 'beschämt',
    kind: 'feeling',
    level: 2,
    lookAlike: true,
    fact: 'Das Verb ist reflexiv wie im Deutschen, *Ik schaam me*.',
    spelling: ['beschämt', 'beschamt'],
  },
  // Character
  {
    id: 'aardig',
    dutch: 'aardig',
    german: 'nett',
    kind: 'character',
    level: 1,
    lookAlike: false,
    fact: '*aardig* heisst nett und nicht artig, artig heisst *braaf*.',
    also: ['leuk', 'vriendelijk'],
  },
  {
    id: 'lief',
    dutch: 'lief',
    german: 'lieb',
    kind: 'character',
    level: 1,
    lookAlike: true,
    fact: 'Aus dem «b» am Ende wird ein «f», wie bei *lief* und lieb.',
    spelling: ['lieb'],
  },
  {
    id: 'vriendelijk',
    dutch: 'vriendelijk',
    german: 'freundlich',
    kind: 'character',
    level: 1,
    lookAlike: true,
    fact: 'Darin steckt *de vriend*, und die Endung *-lijk* spricht man «lek».',
    also: ['aardig'],
    spelling: ['freundlich', 'vriendlich'],
  },
  {
    id: 'grappig',
    dutch: 'grappig',
    german: 'witzig (lustig)',
    kind: 'character',
    level: 1,
    lookAlike: false,
    fact: 'Ein Witz heisst *een grap*, darum *grappig*.',
    also: ['leuk'],
  },
  {
    id: 'slim',
    dutch: 'slim',
    german: 'klug (schlau)',
    kind: 'character',
    level: 1,
    lookAlike: false,
    fact: '*slim* heisst klug und nicht schlimm, schlimm heisst *erg*.',
    also: ['verstandig', 'intelligent'],
  },
  {
    id: 'dom',
    dutch: 'dom',
    german: 'dumm',
    kind: 'character',
    level: 1,
    lookAlike: true,
    fact: 'Aus «u» wird oft «o», wie bei dumm und *dom*.',
    spelling: ['dumm'],
  },
  {
    id: 'lui',
    dutch: 'lui',
    german: 'faul',
    kind: 'character',
    level: 1,
    lookAlike: false,
    fact: '*lui* hat kein deutsches Verwandtes, das *ui* klingt etwa wie «öi».',
  },
  {
    id: 'eerlijk',
    dutch: 'eerlijk',
    german: 'ehrlich',
    kind: 'character',
    level: 1,
    lookAlike: true,
    fact: 'Das lange «e» steht doppelt, und aus «-lich» wird *-lijk*.',
    spelling: ['ehrlich', 'eerlich'],
  },
  {
    id: 'rustig',
    dutch: 'rustig',
    german: 'ruhig',
    kind: 'character',
    level: 1,
    lookAlike: true,
    fact: 'Darin steckt *de rust*, die Ruhe.',
    also: ['kalm', 'stil'],
  },
  {
    id: 'druk',
    dutch: 'druk',
    german: 'lebhaft (hektisch)',
    kind: 'character',
    level: 1,
    lookAlike: false,
    fact: '*Ik heb het druk* heisst ich habe viel zu tun.',
    also: ['levendig'],
  },
  {
    id: 'stil',
    dutch: 'stil',
    german: 'still (leise)',
    kind: 'character',
    level: 1,
    lookAlike: true,
    fact: 'Nur mit einem «l», aber vor «-e» wird es doppelt, *een stille straat*.',
    also: ['rustig'],
    spelling: ['still'],
  },
  {
    id: 'sterk',
    dutch: 'sterk',
    german: 'stark',
    kind: 'character',
    level: 1,
    lookAlike: true,
    fact: 'Aus dem «a» wird ein «e», wie bei stark und *sterk*.',
    spelling: ['stark'],
  },
  {
    id: 'gezellig',
    dutch: 'gezellig',
    german: 'gemütlich (gesellig)',
    kind: 'character',
    level: 1,
    lookAlike: true,
    fact: '*gezellig* ist ein Lieblingswort der Niederländer für alles Gemütliche.',
    also: ['knus'],
    spelling: ['gesellig'],
  },
  {
    id: 'eng',
    dutch: 'eng',
    german: 'unheimlich (gruselig)',
    kind: 'character',
    level: 1,
    lookAlike: false,
    fact: '*eng* heisst gruselig, eng im deutschen Sinn heisst *nauw* oder *smal*.',
    also: ['griezelig', 'spookachtig'],
  },
  {
    id: 'gek',
    dutch: 'gek',
    german: 'verrückt',
    kind: 'character',
    level: 1,
    lookAlike: false,
    fact: '*Je bent gek!* ist oft freundlich gemeint.',
  },
  {
    id: 'saai',
    dutch: 'saai',
    german: 'langweilig',
    kind: 'character',
    level: 1,
    lookAlike: false,
    fact: '*saai* sagt man von einer Sache, mir ist langweilig heisst *Ik verveel me*.',
  },
  {
    id: 'spannend',
    dutch: 'spannend',
    german: 'spannend',
    kind: 'character',
    level: 1,
    lookAlike: true,
    fact: 'Gleich wie im Deutschen, auch *een spannende film*.',
  },
  {
    id: 'brutaal',
    dutch: 'brutaal',
    german: 'frech',
    kind: 'character',
    level: 2,
    lookAlike: false,
    fact: '*brutaal* heisst frech, brutal heisst *wreed* oder *gewelddadig*.',
    also: ['ondeugend'],
  },
  {
    id: 'behulpzaam',
    dutch: 'behulpzaam',
    german: 'hilfsbereit',
    kind: 'character',
    level: 2,
    lookAlike: false,
    fact: 'Darin steckt *de hulp*, die Hilfe.',
  },
  {
    id: 'geduldig',
    dutch: 'geduldig',
    german: 'geduldig',
    kind: 'character',
    level: 2,
    lookAlike: true,
    fact: 'Gleich wie im Deutschen, aber das «g» ist weich.',
  },
  {
    id: 'ongeduldig',
    dutch: 'ongeduldig',
    german: 'ungeduldig',
    kind: 'character',
    level: 2,
    lookAlike: true,
    fact: 'Aus «un-» wird *on-*, wie bei *ontevreden*.',
    spelling: ['ungeduldig'],
  },
  {
    id: 'netjes',
    dutch: 'netjes',
    german: 'ordentlich',
    kind: 'character',
    level: 2,
    lookAlike: false,
    fact: '*netjes* heisst ordentlich und nicht nett, nett heisst *aardig*.',
  },
  {
    id: 'bescheiden',
    dutch: 'bescheiden',
    german: 'bescheiden',
    kind: 'character',
    level: 2,
    lookAlike: true,
    fact: 'Gleich geschrieben wie im Deutschen, das «ei» klingt hier wie *ij*.',
  },
  {
    id: 'vrolijk',
    dutch: 'vrolijk',
    german: 'fröhlich',
    kind: 'character',
    level: 2,
    lookAlike: true,
    fact: 'Aus «ö» wird «o», und aus «-lich» wird *-lijk*.',
    spelling: ['fröhlich', 'frolijk', 'vrolich'],
  },
  {
    id: 'serieus',
    dutch: 'serieus',
    german: 'ernst (seriös)',
    kind: 'character',
    level: 2,
    lookAlike: true,
    fact: 'Das *eu* klingt wie ein deutsches «ö».',
    spelling: ['seriös', 'serios'],
  },
  {
    id: 'vervelend',
    dutch: 'vervelend',
    german: 'lästig (mühsam)',
    kind: 'character',
    level: 2,
    lookAlike: false,
    fact: '*Wat vervelend!* heisst wie mühsam, wie ärgerlich.',
  },
  {
    id: 'sympathiek',
    dutch: 'sympathiek',
    german: 'sympathisch',
    kind: 'character',
    level: 2,
    lookAlike: true,
    fact: 'Aus «-isch» wird hier *-iek*, mit dem Ton auf der letzten Silbe.',
    spelling: ['sympathisch'],
  },
  {
    id: 'nuchter',
    dutch: 'nuchter',
    german: 'nüchtern (bodenständig)',
    kind: 'character',
    level: 2,
    lookAlike: true,
    fact: '*nuchter* heisst nüchtern und auch bodenständig, ein typisch niederländisches Lob.',
    spelling: ['nüchtern', 'nuchtern'],
  },
  // Verbs and nouns with a picture (cards only)
  {
    id: 'lachen',
    dutch: 'lachen',
    german: 'lachen',
    kind: 'other',
    level: 1,
    lookAlike: true,
    picture: 'laughing',
    group: 'good',
    fact: 'Gleich wie im Deutschen, aber mit weichem «ch».',
  },
  {
    id: 'traan',
    dutch: 'de traan',
    german: 'die Träne',
    kind: 'other',
    level: 1,
    lookAlike: true,
    picture: 'water',
    group: 'bad',
    fact: 'Die Mehrzahl heisst *tranen*, und weinen heisst *huilen*.',
  },
]

/** The German prompt word without the word in brackets: "lebhaft". */
export const germanMain = (w: Pick<FeelWord, 'german'>) => w.german.replace(/\s*\(.*\)$/, '')

/** Dutch words written `*…*` in a German text, marked for the Dutch voice. */
export const markDutch = (s: string) =>
  s.replace(/\*([^*]+)\*/g, (_, w: string) => inLanguage(NL, w))

/** The same for plain text (a card's fact): Dutch words in guillemets. */
export const quoteDutch = (s: string) => s.replace(/\*([^*]+)\*/g, '«$1»')

export function feelWord(id: string): FeelWord {
  const w = FEEL_WORDS.find((x) => x.id === id)
  if (!w) throw new Error(`unknown word ${id}`)
  return w
}

/** The pictured words, in list order: the deck and the card choices. */
export const PICTURED = FEEL_WORDS.filter((w) => w.picture !== undefined)

/**
 * Near-meaning pairs (`cards.near-meaning`, theory.md section 6) whose
 * pictures tell them apart. *verrast / verbaasd* is left out: the open mouth
 * fits both.
 */
export const NEAR_MEANING: readonly (readonly [string, string])[] = [
  ['teleurgesteld', 'verdrietig'],
  ['bang', 'zenuwachtig'],
  ['boos', 'gestrest'],
]

/** False friends (`words.false-friend`): the Dutch word, its meaning and the German look-alike's. */
export interface FalseFriend {
  readonly word: string
  readonly right: string
  readonly wrong: string
  /** What the look-alike means in German, said in the feedback. */
  readonly note: string
  /** A Dutch sentence with the word, the second hint. */
  readonly example: string
}

export const FALSE_FRIENDS: readonly FalseFriend[] = [
  {
    word: 'brutaal',
    right: 'frech',
    wrong: 'brutal',
    note: 'Brutal heisst *wreed* oder *gewelddadig*.',
    example: 'Wat een brutaal kind!',
  },
  {
    word: 'eng',
    right: 'unheimlich',
    wrong: 'eng (schmal)',
    note: 'Eng im deutschen Sinn heisst *nauw* oder *smal*.',
    example: 'Die film is eng.',
  },
  {
    word: 'aardig',
    right: 'nett',
    wrong: 'artig',
    note: 'Artig heisst *braaf*.',
    example: 'Mijn buurman is heel aardig.',
  },
  {
    word: 'druk',
    right: 'hektisch, lebhaft',
    wrong: 'unter Druck',
    note: 'Unter Druck heisst *onder druk*, mit dem Nomen *de druk*.',
    example: 'Het is druk in de stad.',
  },
  {
    word: 'netjes',
    right: 'ordentlich',
    wrong: 'nett',
    note: 'Nett heisst *aardig* oder *leuk*.',
    example: 'Haar kamer is altijd netjes.',
  },
  {
    word: 'boos',
    right: 'wütend',
    wrong: 'bösartig',
    note: 'Bösartig heisst *kwaadaardig* oder *slecht*.',
    example: 'Ik ben boos op hem.',
  },
  {
    word: 'slim',
    right: 'klug',
    wrong: 'schlimm',
    note: 'Schlimm heisst *erg*.',
    example: 'Zij is heel slim.',
  },
]

/** A noun phrase with an attributive adjective (`words` level 5). */
export interface AttributivePhrase {
  readonly id: string
  /** The German phrase (the prompt). */
  readonly german: string
  /** The determiner: *een*, *de*, *het* or *mijn*. */
  readonly det: 'een' | 'de' | 'het' | 'mijn'
  /** The adjective, its predicative form. */
  readonly adj: string
  /** The adjective with *-e*. */
  readonly inflected: string
  readonly noun: string
  readonly nounArticle: 'de' | 'het'
  /** Further accepted phrases. */
  readonly also?: readonly string[]
}

export const PHRASES: readonly AttributivePhrase[] = [
  {
    id: 'blije-vrouw',
    german: 'eine frohe Frau',
    det: 'een',
    adj: 'blij',
    inflected: 'blije',
    noun: 'vrouw',
    nounArticle: 'de',
  },
  {
    id: 'blij-kind',
    german: 'ein frohes Kind',
    det: 'een',
    adj: 'blij',
    inflected: 'blije',
    noun: 'kind',
    nounArticle: 'het',
  },
  {
    id: 'boze-man',
    german: 'der wütende Mann',
    det: 'de',
    adj: 'boos',
    inflected: 'boze',
    noun: 'man',
    nounArticle: 'de',
    also: ['de kwade man'],
  },
  {
    id: 'boze-klant',
    german: 'ein wütender Kunde',
    det: 'een',
    adj: 'boos',
    inflected: 'boze',
    noun: 'klant',
    nounArticle: 'de',
    also: ['een kwade klant'],
  },
  {
    id: 'lieve-zus',
    german: 'meine liebe Schwester',
    det: 'mijn',
    adj: 'lief',
    inflected: 'lieve',
    noun: 'zus',
    nounArticle: 'de',
  },
  {
    id: 'lieve-hond',
    german: 'der liebe Hund',
    det: 'de',
    adj: 'lief',
    inflected: 'lieve',
    noun: 'hond',
    nounArticle: 'de',
  },
  {
    id: 'domme-vraag',
    german: 'eine dumme Frage',
    det: 'een',
    adj: 'dom',
    inflected: 'domme',
    noun: 'vraag',
    nounArticle: 'de',
  },
  {
    id: 'gekke-man',
    german: 'ein verrückter Mann',
    det: 'een',
    adj: 'gek',
    inflected: 'gekke',
    noun: 'man',
    nounArticle: 'de',
  },
  {
    id: 'slimme-vrouw',
    german: 'eine kluge Frau',
    det: 'een',
    adj: 'slim',
    inflected: 'slimme',
    noun: 'vrouw',
    nounArticle: 'de',
    also: ['een verstandige vrouw', 'een intelligente vrouw'],
  },
  {
    id: 'drukke-straat',
    german: 'eine belebte Strasse',
    det: 'een',
    adj: 'druk',
    inflected: 'drukke',
    noun: 'straat',
    nounArticle: 'de',
    also: ['een levendige straat'],
  },
  {
    id: 'stille-buurt',
    german: 'eine stille Gegend',
    det: 'een',
    adj: 'stil',
    inflected: 'stille',
    noun: 'buurt',
    nounArticle: 'de',
    also: ['een rustige buurt', 'een stille omgeving', 'een rustige omgeving'],
  },
  {
    id: 'leuk-kind',
    german: 'ein nettes Kind',
    det: 'een',
    adj: 'leuk',
    inflected: 'leuke',
    noun: 'kind',
    nounArticle: 'het',
    also: ['een lief kind', 'een aardig kind'],
  },
  {
    id: 'eerlijk-antwoord',
    german: 'eine ehrliche Antwort',
    det: 'een',
    adj: 'eerlijk',
    inflected: 'eerlijke',
    noun: 'antwoord',
    nounArticle: 'het',
  },
  {
    id: 'vrolijk-liedje',
    german: 'ein fröhliches Lied',
    det: 'een',
    adj: 'vrolijk',
    inflected: 'vrolijke',
    noun: 'liedje',
    nounArticle: 'het',
    also: ['een vrolijk lied'],
  },
  {
    id: 'saaie-dag',
    german: 'ein langweiliger Tag',
    det: 'een',
    adj: 'saai',
    inflected: 'saaie',
    noun: 'dag',
    nounArticle: 'de',
  },
  {
    id: 'trotse-vader',
    german: 'ein stolzer Vater',
    det: 'een',
    adj: 'trots',
    inflected: 'trotse',
    noun: 'vader',
    nounArticle: 'de',
  },
  {
    id: 'verdrietige-meisje',
    german: 'das traurige Mädchen',
    det: 'het',
    adj: 'verdrietig',
    inflected: 'verdrietige',
    noun: 'meisje',
    nounArticle: 'het',
  },
  {
    id: 'spannende-film',
    german: 'ein spannender Film',
    det: 'een',
    adj: 'spannend',
    inflected: 'spannende',
    noun: 'film',
    nounArticle: 'de',
  },
  {
    id: 'aardige-buurman',
    german: 'ein netter Nachbar',
    det: 'een',
    adj: 'aardig',
    inflected: 'aardige',
    noun: 'buurman',
    nounArticle: 'de',
    also: ['een leuke buurman', 'een vriendelijke buurman'],
  },
  {
    id: 'luie-kat',
    german: 'eine faule Katze',
    det: 'een',
    adj: 'lui',
    inflected: 'luie',
    noun: 'kat',
    nounArticle: 'de',
  },
]

/** No *-e* after *een* with a *het* word. */
export const takesE = (p: AttributivePhrase) => !(p.det === 'een' && p.nounArticle === 'het')

/** The right phrase: *een blije vrouw*, *een blij kind*. */
export const phraseAnswer = (p: AttributivePhrase) =>
  `${p.det} ${takesE(p) ? p.inflected : p.adj} ${p.noun}`

export function phraseById(id: string): AttributivePhrase {
  const p = PHRASES.find((x) => x.id === id)
  if (!p) throw new Error(`unknown phrase ${id}`)
  return p
}
