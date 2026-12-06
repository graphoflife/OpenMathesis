/**
 * The words of nl.false-friends (theory.md sections 1, 6 and 7): Dutch words
 * that look like German ones, with their true meaning, the German look-alike
 * meaning, an example sentence, and true friends as controls; and the
 * sentences where the German look-alike meaning needs another Dutch word
 * (Der Hund bellt → De hond blaft). Netherlands Dutch; unreviewed by a native
 * speaker (gate in PLAN.md phase 15).
 *
 * Left out after the theory note's open points: het bureau (marked check;
 * also "Dienststelle"), fijn (also "fein"), boos (German "böse sein auf" is
 * "wütend" too), de plaats ("Platz" is also a seat), het bord as its own word
 * (only as the Dutch word for the school Tafel). de kast is a true friend for
 * Swiss readers (Kasten = Schrank).
 */

/** The voice and language of the pack's Dutch words. */
export const NL = 'nl-NL'

/** False friend, partial friend (both meanings exist), reversed pair, true friend (control). */
export type FriendKind = 'false' | 'partial' | 'swapped' | 'true'
export type WordClass = 'verb' | 'adj' | 'noun'

export interface Friend {
  readonly id: string
  /** The Dutch word as shown, nouns with their article. */
  readonly word: string
  readonly cls: WordClass
  readonly kind: FriendKind
  /** Level group: 1 first false friends, 2 more, 3 partial, swapped and true friends. */
  readonly tier: 1 | 2 | 3
  /** The true German meaning here (an option). */
  readonly meaning: string
  /** The German word it looks like ("Zaun" for tuin). */
  readonly looksLike?: string
  /** The look-alike meaning as an option ("Zaun"); for partial friends the other meaning. */
  readonly lookalike?: string
  /** Example sentence, the asked word form in brackets: "Ik [bel] je morgen." */
  readonly example: string
  readonly german: string
  /** More accepted words for the gap. */
  readonly accept?: readonly string[]
  /** The Dutch word a learner may type for the gap from the look-alike pair (zee for meer). */
  readonly trap?: string
  /** Picture name from the picture set, shown on typed items. */
  readonly picture?: string
}

const f = (
  id: string,
  word: string,
  cls: WordClass,
  kind: FriendKind,
  tier: 1 | 2 | 3,
  meaning: string,
  looks: { looksLike: string; lookalike: string } | undefined,
  example: string,
  german: string,
  extra: Partial<Pick<Friend, 'accept' | 'trap' | 'picture'>> = {},
): Friend => ({ id, word, cls, kind, tier, meaning, ...looks, example, german, ...extra })

const looks = (looksLike: string, lookalike = looksLike) => ({ looksLike, lookalike })

export const FRIENDS: readonly Friend[] = [
  // First false friends (level 1)
  f(
    'bellen',
    'bellen',
    'verb',
    'false',
    1,
    'anrufen',
    looks('bellen', 'bellen (wie ein Hund)'),
    'Ik [bel] je morgen.',
    'Ich rufe dich morgen an.',
    { picture: 'telephone' },
  ),
  f(
    'durven',
    'durven',
    'verb',
    'false',
    1,
    'sich trauen',
    looks('dürfen'),
    '[Durf] je dat?',
    'Traust du dich das?',
  ),
  f(
    'raar',
    'raar',
    'adj',
    'false',
    1,
    'seltsam',
    looks('rar', 'selten'),
    'Dat is een [raar] verhaal.',
    'Das ist eine seltsame Geschichte.',
    { accept: ['vreemd'] },
  ),
  f(
    'eng',
    'eng',
    'adj',
    'false',
    1,
    'unheimlich',
    looks('eng', 'eng (schmal)'),
    'De film is erg [eng].',
    'Der Film ist sehr unheimlich.',
    { picture: 'scared' },
  ),
  f(
    'slim',
    'slim',
    'adj',
    'false',
    1,
    'klug',
    looks('schlimm'),
    'Hij is heel [slim].',
    'Er ist sehr klug.',
    { accept: ['knap'] },
  ),
  f(
    'kantoor',
    'het kantoor',
    'noun',
    'false',
    1,
    'Büro',
    looks('Kantor', 'Kantor (Kirchenmusiker)'),
    'Mijn [kantoor] is in Utrecht.',
    'Mein Büro ist in Utrecht.',
  ),
  f(
    'tuin',
    'de tuin',
    'noun',
    'false',
    1,
    'Garten',
    looks('Zaun'),
    'Wij zitten in de [tuin].',
    'Wir sitzen im Garten.',
    { trap: 'hek', picture: 'garden' },
  ),
  f(
    'winkel',
    'de winkel',
    'noun',
    'false',
    1,
    'Laden',
    looks('Winkel', 'Ecke'),
    'Zij werkt in een [winkel].',
    'Sie arbeitet in einem Laden.',
    { accept: ['zaak'], trap: 'hoek', picture: 'shop' },
  ),

  // More false friends (level 2)
  f(
    'huren',
    'huren',
    'verb',
    'false',
    2,
    'mieten',
    looks('heuern', 'anheuern'),
    'Ik [huur] een huis in Delft.',
    'Ich miete ein Haus in Delft.',
  ),
  f(
    'rijden',
    'rijden',
    'verb',
    'false',
    2,
    'fahren',
    looks('reiten'),
    'Hij [rijdt] naar zijn werk.',
    'Er fährt zur Arbeit.',
  ),
  f(
    'slagen',
    'slagen',
    'verb',
    'false',
    2,
    'bestehen (eine Prüfung)',
    looks('schlagen'),
    'Zij is [geslaagd] voor haar examen.',
    'Sie hat die Prüfung bestanden.',
  ),
  f(
    'aardig',
    'aardig',
    'adj',
    'false',
    2,
    'nett',
    looks('artig', 'artig (brav)'),
    'Zij is erg [aardig].',
    'Sie ist sehr nett.',
    { accept: ['vriendelijk', 'lief'], trap: 'braaf' },
  ),
  f(
    'knap',
    'knap',
    'adj',
    'false',
    2,
    'hübsch',
    looks('knapp'),
    'Wat een [knappe] man!',
    'Was für ein hübscher Mann!',
    { accept: ['mooie'] },
  ),
  f(
    'vers',
    'vers',
    'adj',
    'false',
    2,
    'frisch',
    looks('Vers', 'der Vers (im Gedicht)'),
    'Het brood is [vers].',
    'Das Brot ist frisch.',
  ),
  f(
    'laat',
    'laat',
    'adj',
    'false',
    2,
    'spät',
    looks('lässt'),
    'Hoe [laat] is het?',
    'Wie spät ist es?',
  ),
  f(
    'tafel',
    'de tafel',
    'noun',
    'false',
    2,
    'Tisch',
    looks('Tafel', 'Wandtafel'),
    'De [tafel] is groot.',
    'Der Tisch ist gross.',
  ),
  f(
    'raam',
    'het raam',
    'noun',
    'false',
    2,
    'Fenster',
    looks('Rahmen'),
    'Doe het [raam] open.',
    'Mach das Fenster auf.',
    { accept: ['venster'], trap: 'lijst', picture: 'window' },
  ),
  f(
    'bos',
    'het bos',
    'noun',
    'false',
    2,
    'Wald',
    looks('Busch'),
    'Wij wandelen in het [bos].',
    'Wir wandern im Wald.',
    { trap: 'struik', picture: 'evergreen' },
  ),
  f(
    'koek',
    'de koek',
    'noun',
    'false',
    2,
    'Keks',
    looks('Kuchen'),
    'Bij de koffie eet ik een [koek].',
    'Zum Kaffee esse ich einen Keks.',
    { accept: ['koekje'], trap: 'taart', picture: 'cookie' },
  ),
  f(
    'tas',
    'de tas',
    'noun',
    'false',
    2,
    'Tasche',
    looks('Tasse'),
    'Mijn [tas] is zwaar.',
    'Meine Tasche ist schwer.',
    { picture: 'handbag' },
  ),
  f(
    'kleed',
    'het kleed',
    'noun',
    'false',
    2,
    'Decke, Tuch',
    looks('Kleid'),
    'Het [kleed] ligt op de tafel.',
    'Die Decke liegt auf dem Tisch.',
    { accept: ['tafelkleed'], trap: 'jurk' },
  ),
  f(
    'uur',
    'het uur',
    'noun',
    'false',
    2,
    'Stunde',
    looks('Uhr'),
    'De film duurt een [uur].',
    'Der Film dauert eine Stunde.',
    { trap: 'klok' },
  ),
  f(
    'vloer',
    'de vloer',
    'noun',
    'false',
    2,
    'Fussboden',
    looks('Flur'),
    'De [vloer] is nat.',
    'Der Boden ist nass.',
    { trap: 'gang' },
  ),
  f(
    'kachel',
    'de kachel',
    'noun',
    'false',
    2,
    'Ofen, Heizung',
    looks('Kachel', 'Kachel (Fliese)'),
    'De [kachel] is aan.',
    'Der Ofen ist an.',
    { accept: ['verwarming'], trap: 'tegel' },
  ),
  f(
    'mist',
    'de mist',
    'noun',
    'false',
    2,
    'Nebel',
    looks('Mist', 'Mist (Dünger)'),
    'Er is veel [mist].',
    'Es hat viel Nebel.',
  ),
  f(
    'ramp',
    'de ramp',
    'noun',
    'false',
    2,
    'Katastrophe',
    looks('Rampe'),
    'Dat is een [ramp]!',
    'Das ist eine Katastrophe!',
    { accept: ['catastrofe'] },
  ),
  f(
    'mop',
    'de mop',
    'noun',
    'false',
    2,
    'Witz',
    looks('Mopp'),
    'Hij vertelt een [mop].',
    'Er erzählt einen Witz.',
    { accept: ['grap'] },
  ),

  // Partial friends, the reversed pair, week (level 3 and the mix)
  f(
    'mogen',
    'mogen',
    'verb',
    'partial',
    3,
    'dürfen',
    looks('mögen'),
    'Je [mag] hier niet roken.',
    'Hier darfst du nicht rauchen.',
  ),
  f(
    'zin',
    'de zin',
    'noun',
    'partial',
    3,
    'Satz',
    looks('Sinn'),
    'Deze [zin] is te lang.',
    'Dieser Satz ist zu lang.',
  ),
  f(
    'zin-lust',
    'de zin',
    'noun',
    'partial',
    3,
    'Lust',
    looks('Sinn'),
    'Ik heb [zin] in koffie.',
    'Ich habe Lust auf Kaffee.',
  ),
  f(
    'week',
    'de week',
    'noun',
    'false',
    3,
    'Woche',
    looks('weich'),
    'Volgende [week] ga ik naar huis.',
    'Nächste Woche gehe ich nach Hause.',
    { picture: 'calendar' },
  ),
  f(
    'meer',
    'het meer',
    'noun',
    'swapped',
    3,
    'See',
    looks('Meer'),
    'Wij zwemmen in het [meer].',
    'Wir schwimmen im See.',
    { trap: 'zee' },
  ),
  f(
    'zee',
    'de zee',
    'noun',
    'swapped',
    3,
    'Meer',
    looks('See'),
    'De [zee] is blauw.',
    'Das Meer ist blau.',
    { trap: 'meer' },
  ),

  // True friends (controls)
  f(
    'hoofd',
    'het hoofd',
    'noun',
    'true',
    3,
    'Kopf',
    undefined,
    'Mijn [hoofd] doet pijn.',
    'Mein Kopf tut weh.',
  ),
  f(
    'bril',
    'de bril',
    'noun',
    'true',
    3,
    'Brille',
    undefined,
    'Ik zoek mijn [bril].',
    'Ich suche meine Brille.',
  ),
  f(
    'kast',
    'de kast',
    'noun',
    'true',
    3,
    'Schrank',
    undefined,
    'De jas hangt in de [kast].',
    'Die Jacke hängt im Schrank.',
  ),
  f(
    'bekend',
    'bekend',
    'adj',
    'true',
    3,
    'bekannt',
    undefined,
    'Dat liedje is heel [bekend].',
    'Dieses Lied ist sehr bekannt.',
  ),
  f(
    'eerlijk',
    'eerlijk',
    'adj',
    'true',
    3,
    'ehrlich',
    undefined,
    'Hij is altijd [eerlijk].',
    'Er ist immer ehrlich.',
  ),
  f(
    'kopen',
    'kopen',
    'verb',
    'true',
    3,
    'kaufen',
    undefined,
    'Ik [koop] brood.',
    'Ich kaufe Brot.',
  ),
]

export function friend(id: string): Friend {
  const x = FRIENDS.find((y) => y.id === id)
  if (!x) throw new Error(`unknown false friend ${id}`)
  return x
}

/** The family of an entry: zin and zin-lust are one word. */
export const family = (id: string) => id.split('-')[0]!

/** The example sentence without brackets. */
export const exampleText = (x: Friend) => x.example.replace(/[[\]]/g, '')

/** The asked word form of the example (the bracketed word). */
export const gapWord = (x: Friend) => /\[([^\]]+)\]/.exec(x.example)![1]!

/** The example with the bracketed word replaced. */
export const exampleWith = (x: Friend, word: string) => x.example.replace(/\[[^\]]+\]/, word)

// German → Dutch where the German look-alike meaning needs another word -------------------

export interface Reverse {
  /** The false friend this sentence trains. */
  readonly friend: string
  readonly german: string
  /** The Dutch sentence as words, without final punctuation. */
  readonly words: readonly string[]
  /** The index of the word the false friend would wrongly take. */
  readonly at: number
  /** The false friend in the form that would stand there. */
  readonly wrong: string
  /** The German word itself as a tile, when it differs from every Dutch tile. */
  readonly germanWord?: string
  readonly tag: 'used-as-german' | 'swapped-pair'
  /** The meaning of the right word (for the explanation). */
  readonly rightMeaning: string
}

const r = (
  friend: string,
  german: string,
  dutch: string,
  at: number,
  wrong: string,
  rightMeaning: string,
  germanWord?: string,
  tag: Reverse['tag'] = 'used-as-german',
): Reverse => ({
  friend,
  german,
  words: dutch.split(' '),
  at,
  wrong,
  rightMeaning,
  ...(germanWord ? { germanWord } : {}),
  tag,
})

export const REVERSES: readonly Reverse[] = [
  r('bellen', 'Der Hund bellt.', 'De hond blaft', 2, 'belt', 'bellen (Hund)', 'bellt'),
  r('durven', 'Darf ich hier rauchen?', 'Mag ik hier roken', 0, 'Durf', 'dürfen', 'Darf'),
  r(
    'raar',
    'Diese Blume ist sehr selten.',
    'Deze bloem is heel zeldzaam',
    4,
    'raar',
    'selten',
    'selten',
  ),
  r('eng', 'Die Strasse ist eng.', 'De straat is smal', 3, 'eng', 'schmal'),
  r('slim', 'Das ist nicht schlimm.', 'Dat is niet erg', 3, 'slim', 'schlimm', 'schlimm'),
  r(
    'winkel',
    'Der Stuhl steht in der Ecke.',
    'De stoel staat in de hoek',
    5,
    'winkel',
    'Ecke',
    'Ecke',
  ),
  r(
    'tafel',
    'Die Lehrerin schreibt an die Wandtafel.',
    'De lerares schrijft op het bord',
    5,
    'tafel',
    'Wandtafel',
  ),
  r('tuin', 'Der Zaun ist hoch.', 'Het hek is hoog', 1, 'tuin', 'Zaun', 'Zaun'),
  r('week', 'Das Brot ist weich.', 'Het brood is zacht', 3, 'week', 'weich', 'weich'),
  r('koek', 'Ich esse ein Stück Kuchen.', 'Ik eet een stuk taart', 4, 'koek', 'Kuchen', 'Kuchen'),
  r('tas', 'Ich trinke eine Tasse Tee.', 'Ik drink een kopje thee', 3, 'tas', 'Tasse', 'Tasse'),
  r(
    'kleed',
    'Sie trägt ein rotes Kleid.',
    'Zij draagt een rode jurk',
    4,
    'kleed',
    'Kleid',
    'Kleid',
  ),
  r('uur', 'Die Uhr hängt an der Wand.', 'De klok hangt aan de muur', 1, 'uur', 'Uhr', 'Uhr'),
  r('vloer', 'Der Flur ist lang.', 'De gang is lang', 1, 'vloer', 'Flur', 'Flur'),
  r('bos', 'Der Busch ist grün.', 'De struik is groen', 1, 'bos', 'Busch', 'Busch'),
  r('aardig', 'Das Kind ist artig.', 'Het kind is braaf', 3, 'aardig', 'artig', 'artig'),
  r('kachel', 'Die Kacheln sind weiss.', 'De tegels zijn wit', 1, 'kachels', 'Kacheln', 'Kacheln'),
  r(
    'zee',
    'Wir schwimmen im Meer.',
    'Wij zwemmen in de zee',
    4,
    'meer',
    'Meer',
    undefined,
    'swapped-pair',
  ),
  r('meer', 'Der See ist kalt.', 'Het meer is koud', 1, 'zee', 'See', undefined, 'swapped-pair'),
]

export function reverse(id: string): Reverse {
  const x = REVERSES.find((y) => y.friend === id)
  if (!x) throw new Error(`unknown reverse sentence ${id}`)
  return x
}

/** The reverse sentence's words with one word replaced. */
export const reverseWith = (x: Reverse, word: string) =>
  x.words.map((w, i) => (i === x.at ? word : w))
