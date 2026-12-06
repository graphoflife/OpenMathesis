/**
 * The sentences of nl.te (theory.md sections 1 and 7): om … te, te alone,
 * zonder/door/in plaats van te, and the posture verbs with te. Words are
 * lowercase except names, so a tile's capital letter does not give away the
 * first word. Netherlands Dutch; unreviewed by a native speaker (gate in
 * PLAN.md phase 15).
 */

/** The voice and language of the pack's Dutch words. */
export const NL = 'nl-NL'

export const capital = (s: string) => s.charAt(0).toUpperCase() + s.slice(1)

const split = (s: string) => (s ? s.split(' ') : [])

// om … te ---------------------------------------------------------------------------

/**
 * purpose: om obligatory (um … zu); adjective / noun: om after «het is leuk»,
 * «zin», «tijd»; verb: om optional (proberen, besluiten); teonly: never om
 * (hoeven, durven, lijken); prep: zonder / door / in plaats van te.
 */
export type OmClass = 'purpose' | 'adjective' | 'noun' | 'verb' | 'teonly' | 'prep'

export interface OmSentence {
  readonly id: string
  readonly cls: OmClass
  /** The main clause's words; when `fronted`, the words after the infinitive clause. */
  readonly main: readonly string[]
  /** The word(s) in front of the clause: om, zonder, door, in plaats van, or none. */
  readonly intro: readonly string[]
  /** Objects and adverbs between the intro and te. */
  readonly mid: readonly string[]
  /** The separable prefix in front of te (op te staan). */
  readonly prefix?: string
  /** The infinitive directly after te (staan; kunnen with a modal). */
  readonly verb: string
  /** The last infinitive after a modal (te kunnen werken). */
  readonly after?: string
  /** The infinitive clause comes first (Om geld te verdienen, werkt zij veel). */
  readonly fronted?: boolean
  /** Verb class: om may be left out (true) or added (false: target without om). */
  readonly omOptional?: 'with' | 'without'
  /** Index in `main` of an infinitive after a modal (Ik moet werken): te-with-modal. */
  readonly mainModal?: number
  /** The citation infinitive shown in the prompt (opstaan, kunnen werken). */
  readonly inf: string
  readonly german: string
}

const INTRO: Record<string, readonly string[]> = {
  om: ['om'],
  zonder: ['zonder'],
  door: ['door'],
  ipv: ['in', 'plaats', 'van'],
  none: [],
}

/**
 * One sentence: `clause` is the infinitive clause written out («om vroeg op te
 * staan»); the first word(s) are the intro, a separable prefix stands right
 * before te.
 */
function om(
  id: string,
  cls: OmClass,
  main: string,
  clause: string,
  german: string,
  extra: {
    sep?: boolean
    fronted?: boolean
    omOptional?: 'with' | 'without'
    mainModal?: number
    intro?: keyof typeof INTRO
  } = {},
): OmSentence {
  const words = split(clause)
  const introKey =
    extra.intro ?? (cls === 'teonly' || extra.omOptional === 'without' ? 'none' : 'om')
  const intro = INTRO[introKey]!
  const te = words.indexOf('te')
  const before = words.slice(intro.length, te)
  const prefix = extra.sep ? before[before.length - 1] : undefined
  const mid = extra.sep ? before.slice(0, -1) : before
  const verb = words[te + 1]!
  const after = words[te + 2]
  const inf = after ? `${verb} ${after}` : `${prefix ?? ''}${verb}`
  return {
    id,
    cls,
    main: split(main),
    intro,
    mid,
    ...(prefix ? { prefix } : {}),
    verb,
    ...(after ? { after } : {}),
    ...(extra.fronted ? { fronted: true } : {}),
    ...(extra.omOptional ? { omOptional: extra.omOptional } : {}),
    ...(extra.mainModal !== undefined ? { mainModal: extra.mainModal } : {}),
    inf,
    german,
  }
}

export const OM: readonly OmSentence[] = [
  // Purpose: um … zu
  om('huis', 'purpose', 'ik ga naar huis', 'om te slapen', 'Ich gehe nach Hause, um zu schlafen.'),
  om(
    'geld',
    'purpose',
    'zij werkt veel',
    'om geld te verdienen',
    'Sie arbeitet viel, um Geld zu verdienen.',
  ),
  om(
    'trein',
    'purpose',
    'wij nemen de trein',
    'om op tijd te zijn',
    'Wir nehmen den Zug, um pünktlich zu sein.',
  ),
  om(
    'brood',
    'purpose',
    'hij gaat naar de winkel',
    'om brood te kopen',
    'Er geht in den Laden, um Brot zu kaufen.',
  ),
  om(
    'moeder',
    'purpose',
    'ik bel mijn moeder',
    'om haar iets te vragen',
    'Ich rufe meine Mutter an, um sie etwas zu fragen.',
  ),
  om(
    'utrecht',
    'purpose',
    'zij leert Nederlands',
    'om in Utrecht te werken',
    'Sie lernt Niederländisch, um in Utrecht zu arbeiten.',
  ),
  om(
    'bieb',
    'purpose',
    'ik ga naar de bibliotheek',
    'om een boek te lezen',
    'Ich gehe in die Bibliothek, um ein Buch zu lesen.',
  ),
  om(
    'bus',
    'purpose',
    'hij staat vroeg op',
    'om de bus te halen',
    'Er steht früh auf, um den Bus zu erwischen.',
  ),
  om(
    'park',
    'purpose',
    'wij fietsen naar het park',
    'om te wandelen',
    'Wir fahren mit dem Velo in den Park, um zu spazieren.',
  ),
  om(
    'spaar',
    'purpose',
    'ik spaar',
    'om een nieuwe fiets te kopen',
    'Ich spare, um ein neues Velo zu kaufen.',
  ),
  om(
    'strand',
    'purpose',
    'ik ga naar het strand',
    'om te zwemmen',
    'Ich gehe an den Strand, um zu schwimmen.',
  ),
  om(
    'studeren',
    'purpose',
    'hij komt naar Nederland',
    'om te studeren',
    'Er kommt in die Niederlande, um zu studieren.',
  ),
  om(
    'markt',
    'purpose',
    'wij gaan naar de markt',
    'om groente te kopen',
    'Wir gehen auf den Markt, um Gemüse zu kaufen.',
  ),
  om(
    'keuken',
    'purpose',
    'zij gaat naar de keuken',
    'om te koken',
    'Sie geht in die Küche, um zu kochen.',
  ),
  om(
    'doek',
    'purpose',
    'ik neem een doek',
    'om de tafel schoon te maken',
    'Ich nehme ein Tuch, um den Tisch zu putzen.',
    { sep: true },
  ),
  om(
    'wekker',
    'purpose',
    'ik zet de wekker',
    'om vroeg op te staan',
    'Ich stelle den Wecker, um früh aufzustehen.',
    { sep: true },
  ),
  om(
    'vrienden',
    'purpose',
    'hij belt zijn vrienden',
    'om ze uit te nodigen',
    'Er ruft seine Freunde an, um sie einzuladen.',
    { sep: true },
  ),
  om(
    'station',
    'purpose',
    'ik ga naar het station',
    'om mijn zus op te halen',
    'Ich gehe zum Bahnhof, um meine Schwester abzuholen.',
    { sep: true },
  ),
  om(
    'kamer',
    'purpose',
    'zij blijft thuis',
    'om haar kamer op te ruimen',
    'Sie bleibt zu Hause, um ihr Zimmer aufzuräumen.',
    { sep: true },
  ),
  om(
    'verdienen',
    'purpose',
    'werkt zij veel',
    'om geld te verdienen',
    'Um Geld zu verdienen, arbeitet sie viel.',
    { fronted: true },
  ),
  om(
    'moet',
    'purpose',
    'ik moet werken',
    'om geld te verdienen',
    'Ich muss arbeiten, um Geld zu verdienen.',
    { mainModal: 2 },
  ),
  om(
    'sparen',
    'purpose',
    'wij willen sparen',
    'om een huis te kopen',
    'Wir wollen sparen, um ein Haus zu kaufen.',
    { mainModal: 2 },
  ),
  // With a modal: te before the modal's infinitive
  om(
    'buren',
    'purpose',
    'zij leert Nederlands',
    'om met haar buren te kunnen praten',
    'Sie lernt Niederländisch, um mit ihren Nachbarn sprechen zu können.',
  ),
  om(
    'kunnen',
    'purpose',
    'ik leer Nederlands',
    'om in Utrecht te kunnen werken',
    'Ich lerne Niederländisch, um in Utrecht arbeiten zu können.',
  ),
  om(
    'rust',
    'purpose',
    'heb ik rust nodig',
    'om te kunnen werken',
    'Um arbeiten zu können, brauche ich Ruhe.',
    { fronted: true },
  ),
  // After an adjective: om, unlike German
  om('koken', 'adjective', 'het is leuk', 'om samen te koken', 'Es ist schön, zusammen zu kochen.'),
  om(
    'leren',
    'adjective',
    'het is moeilijk',
    'om Nederlands te leren',
    'Es ist schwierig, Niederländisch zu lernen.',
  ),
  om(
    'water',
    'adjective',
    'het is gezond',
    'om veel water te drinken',
    'Es ist gesund, viel Wasser zu trinken.',
  ),
  om(
    'optijd',
    'adjective',
    'het is belangrijk',
    'om op tijd te komen',
    'Es ist wichtig, pünktlich zu kommen.',
  ),
  om(
    'zwemmen',
    'adjective',
    'het is gevaarlijk',
    'om hier te zwemmen',
    'Es ist gefährlich, hier zu schwimmen.',
  ),
  om(
    'buiten',
    'adjective',
    'het is fijn',
    'om buiten te zitten',
    'Es ist schön, draussen zu sitzen.',
  ),
  om(
    'afwas',
    'adjective',
    'het is niet leuk',
    'om af te wassen',
    'Es ist nicht lustig, abzuwaschen.',
    { sep: true },
  ),
  // After a noun: om
  om('zin', 'noun', 'ik heb geen zin', 'om te werken', 'Ich habe keine Lust zu arbeiten.'),
  om('tijd', 'noun', 'het is tijd', 'om te gaan', 'Es ist Zeit zu gehen.'),
  om(
    'kans',
    'noun',
    'ik heb de kans',
    'om in Utrecht te studeren',
    'Ich habe die Chance, in Utrecht zu studieren.',
  ),
  om('geentijd', 'noun', 'zij heeft geen tijd', 'om te koken', 'Sie hat keine Zeit zu kochen.'),
  om('uitgaan', 'noun', 'hij heeft zin', 'om uit te gaan', 'Er hat Lust auszugehen.', {
    sep: true,
  }),
  om(
    'auto',
    'noun',
    'ik heb geen geld',
    'om een auto te kopen',
    'Ich habe kein Geld, um ein Auto zu kaufen.',
  ),
  om('optijd2', 'noun', 'het is tijd', 'om op te staan', 'Es ist Zeit aufzustehen.', { sep: true }),
  om('opruimen', 'noun', 'ik heb geen zin', 'om op te ruimen', 'Ich habe keine Lust aufzuräumen.', {
    sep: true,
  }),
  // After a verb: om optional
  om(
    'deur',
    'verb',
    'hij vergeet',
    'om de deur af te sluiten',
    'Er vergisst, die Tür abzuschliessen.',
    { sep: true, omOptional: 'with' },
  ),
  om(
    'aankomen',
    'verb',
    'wij hopen',
    'op tijd aan te komen',
    'Wir hoffen, rechtzeitig anzukommen.',
    { sep: true, omOptional: 'without' },
  ),
  om('probeer', 'verb', 'ik probeer', 'om vroeg op te staan', 'Ich versuche, früh aufzustehen.', {
    sep: true,
    omOptional: 'with',
  }),
  om(
    'sleutels',
    'verb',
    'hij vergeet',
    'om zijn sleutels mee te nemen',
    'Er vergisst, seine Schlüssel mitzunehmen.',
    { sep: true, omOptional: 'with' },
  ),
  om(
    'verhuizen',
    'verb',
    'zij besluit',
    'om naar Utrecht te verhuizen',
    'Sie beschliesst, nach Utrecht zu ziehen.',
    { omOptional: 'with' },
  ),
  om('belooft', 'verb', 'hij belooft', 'om morgen te komen', 'Er verspricht, morgen zu kommen.', {
    omOptional: 'with',
  }),
  om(
    'spreken',
    'verb',
    'ik probeer',
    'om elke dag Nederlands te spreken',
    'Ich versuche, jeden Tag Niederländisch zu sprechen.',
    { omOptional: 'with' },
  ),
  om('begrijpen', 'verb', 'wij beginnen', 'het te begrijpen', 'Wir beginnen, es zu verstehen.', {
    omOptional: 'without',
  }),
  om('hoop', 'verb', 'ik hoop', 'je snel te zien', 'Ich hoffe, dich bald zu sehen.', {
    omOptional: 'without',
  }),
  // te only: hoeven, durven, lijken, schijnen
  om('hoeft', 'teonly', 'je hoeft niet', 'te komen', 'Du musst nicht kommen.'),
  om('durft', 'teonly', 'hij durft niet', 'te vragen', 'Er traut sich nicht zu fragen.'),
  om('lijkt', 'teonly', 'zij lijkt', 'te slapen', 'Sie scheint zu schlafen.'),
  om('schijnt', 'teonly', 'hij schijnt', 'ziek te zijn', 'Er scheint krank zu sein.'),
  om(
    'alleen',
    'teonly',
    'ik durf niet',
    'alleen te gaan',
    'Ich traue mich nicht, allein zu gehen.',
  ),
  om('afwassen', 'teonly', 'je hoeft niet', 'af te wassen', 'Du musst nicht abwaschen.', {
    sep: true,
  }),
  // zonder, door, in plaats van
  om('groeten', 'prep', 'hij vertrekt', 'zonder te groeten', 'Er geht, ohne zu grüssen.', {
    intro: 'zonder',
  }),
  om('betalen', 'prep', 'zij gaat weg', 'zonder te betalen', 'Sie geht weg, ohne zu bezahlen.', {
    intro: 'zonder',
  }),
  om('zeggen', 'prep', 'hij eet', 'zonder iets te zeggen', 'Er isst, ohne etwas zu sagen.', {
    intro: 'zonder',
  }),
  om('oefenen', 'prep', 'je leert', 'door veel te oefenen', 'Du lernst, indem du viel übst.', {
    intro: 'door',
  }),
  om(
    'bank',
    'prep',
    'ligt hij op de bank',
    'in plaats van te werken',
    'Anstatt zu arbeiten, liegt er auf dem Sofa.',
    { intro: 'ipv', fronted: true },
  ),
]

export function omById(id: string): OmSentence {
  const x = OM.find((s) => s.id === id)
  if (!x) throw new Error(`unknown sentence ${id}`)
  return x
}

/** The infinitive clause's words: intro, objects, prefix, te, verb, last infinitive. */
export function clauseOf(x: OmSentence, intro: readonly string[] = x.intro): string[] {
  return [
    ...intro,
    ...x.mid,
    ...(x.prefix ? [x.prefix] : []),
    'te',
    x.verb,
    ...(x.after ? [x.after] : []),
  ]
}

/** The whole sentence's words, with a clause given as words. */
export const sentenceWith = (x: OmSentence, clause: readonly string[]) =>
  x.fronted ? [...clause, ...x.main] : [...x.main, ...clause]

/** The usual sentence. */
export const sentenceOf = (x: OmSentence) => sentenceWith(x, clauseOf(x))

/** The clause with the other choice of om, where the verb leaves it open. */
export function otherClause(x: OmSentence): string[] | undefined {
  if (x.omOptional === 'with') return clauseOf(x, [])
  if (x.omOptional === 'without') return clauseOf(x, ['om'])
  return undefined
}

/** Words as a sentence: first letter capital, a comma after a fronted clause. */
export function written(x: OmSentence, words: readonly string[], comma: boolean): string {
  const clauseLength = words.length - x.main.length
  const out = words.map((w, i) => (comma && x.fronted && i === clauseLength - 1 ? `${w},` : w))
  if (comma && !x.fronted) {
    const at = x.main.length
    if (at > 0 && at < out.length) out[at - 1] = `${out[at - 1]!},`
  }
  return `${capital(out.join(' '))}.`
}

// zitten / staan / liggen / lopen te ----------------------------------------------------

export type Posture = 'zitten' | 'staan' | 'liggen' | 'lopen'
/** ik; t: jij, hij, zij, het (sg.); inv: jij after the verb (Zit je); pl: wij, jullie, zij. */
export type Person = 'ik' | 't' | 'inv' | 'pl'

const POSTURE: Record<Posture, Record<'ik' | 't' | 'pl', string>> = {
  zitten: { ik: 'zit', t: 'zit', pl: 'zitten' },
  staan: { ik: 'sta', t: 'staat', pl: 'staan' },
  liggen: { ik: 'lig', t: 'ligt', pl: 'liggen' },
  lopen: { ik: 'loop', t: 'loopt', pl: 'lopen' },
}

/** The posture verb's form for a person. */
export const postureForm = (p: Posture, person: Person) =>
  POSTURE[p][person === 'inv' ? 'ik' : person]

/** The form a student takes by the wrong person rule (verb-agreement). */
export function wrongPersonForm(p: Posture, person: Person): string {
  const forms = POSTURE[p]
  if (person === 'pl') return forms.t
  if (person === 'ik' || person === 'inv') return forms.t === forms.ik ? forms.pl : forms.t
  return forms.pl
}

/** The German «sein» for the «am Lesen sein» mistake. */
export const GERMAN_SEIN: Record<Person, string> = { ik: 'bin', t: 'ist', inv: 'bist', pl: 'sind' }

export interface Activity {
  readonly inf: string
  readonly stem: string
  readonly t: string
  readonly participle: string
  readonly german: string
}

const act = (inf: string, stem: string, t: string, participle: string, german: string) => ({
  inf,
  stem,
  t,
  participle,
  german,
})

export const ACTIVITIES: readonly Activity[] = [
  act('lezen', 'lees', 'leest', 'gelezen', 'lesen'),
  act('werken', 'werk', 'werkt', 'gewerkt', 'arbeiten'),
  act('spelen', 'speel', 'speelt', 'gespeeld', 'spielen'),
  act('wachten', 'wacht', 'wacht', 'gewacht', 'warten'),
  act('eten', 'eet', 'eet', 'gegeten', 'essen'),
  act('praten', 'praat', 'praat', 'gepraat', 'reden'),
  act('schrijven', 'schrijf', 'schrijft', 'geschreven', 'schreiben'),
  act('studeren', 'studeer', 'studeert', 'gestudeerd', 'lernen, studieren'),
  act('koken', 'kook', 'kookt', 'gekookt', 'kochen'),
  act('bellen', 'bel', 'belt', 'gebeld', 'telefonieren'),
  act('lachen', 'lach', 'lacht', 'gelachen', 'lachen'),
  act('slapen', 'slaap', 'slaapt', 'geslapen', 'schlafen'),
  act('huilen', 'huil', 'huilt', 'gehuild', 'weinen'),
  act('zingen', 'zing', 'zingt', 'gezongen', 'singen'),
  act('denken', 'denk', 'denkt', 'gedacht', 'denken'),
  act('dansen', 'dans', 'danst', 'gedanst', 'tanzen'),
  act('klagen', 'klaag', 'klaagt', 'geklaagd', 'klagen'),
  act('doen', 'doe', 'doet', 'gedaan', 'tun, machen'),
]

export function activity(inf: string): Activity {
  const a = ACTIVITIES.find((x) => x.inf === inf)
  if (!a) throw new Error(`unknown activity ${inf}`)
  return a
}

export type Shape = 'straight' | 'question' | 'sub'

export interface PosSentence {
  readonly id: string
  /** The words; te + the infinitive are the last two. */
  readonly words: readonly string[]
  readonly posture: Posture
  readonly person: Person
  readonly verb: string
  readonly shape: Shape
  /** Index of the posture verb in `words`. */
  readonly at: number
  /** A posture that clearly does not fit (wrong-posture), where the item has a clear one. */
  readonly misfit?: Posture
  readonly german: string
}

function pos(
  id: string,
  dutch: string,
  posture: Posture,
  person: Person,
  german: string,
  misfit?: Posture,
): PosSentence {
  const shape: Shape = dutch.endsWith('?')
    ? 'question'
    : dutch.includes(' dat ')
      ? 'sub'
      : 'straight'
  const words = split(dutch.replace(/[.?]$/, '').toLowerCase())
  const verb = words[words.length - 1]!
  const at = words.indexOf(postureForm(posture, person))
  if (at < 0) throw new Error(`no posture verb in ${id}`)
  return { id, words, posture, person, verb, shape, at, ...(misfit ? { misfit } : {}), german }
}

export const POSITIONAL: readonly PosSentence[] = [
  pos('zit-lezen', 'Hij zit te lezen.', 'zitten', 't', 'Er sitzt da und liest.', 'lopen'),
  pos('zit-werken', 'Zij zit te werken.', 'zitten', 't', 'Sie sitzt da und arbeitet.'),
  pos(
    'zit-spelen',
    'De kinderen zitten te spelen.',
    'zitten',
    'pl',
    'Die Kinder sitzen da und spielen.',
  ),
  pos('zit-wachten', 'Ik zit te wachten.', 'zitten', 'ik', 'Ich sitze da und warte.'),
  pos('zit-eten', 'Wij zitten te eten.', 'zitten', 'pl', 'Wir sitzen beim Essen.', 'liggen'),
  pos('zit-praten', 'Zij zitten te praten.', 'zitten', 'pl', 'Sie sitzen da und reden.'),
  pos(
    'zit-schrijven',
    'Hij zit te schrijven.',
    'zitten',
    't',
    'Er sitzt da und schreibt.',
    'lopen',
  ),
  pos('zit-studeren', 'Ik zit te studeren.', 'zitten', 'ik', 'Ich sitze da und lerne.', 'lopen'),
  pos('staat-koken', 'Zij staat te koken.', 'staan', 't', 'Sie steht da und kocht.', 'liggen'),
  pos('staat-wachten', 'Hij staat te wachten.', 'staan', 't', 'Er steht da und wartet.'),
  pos('staan-praten', 'Wij staan te praten.', 'staan', 'pl', 'Wir stehen da und reden.'),
  pos('staat-bellen', 'Zij staat te bellen.', 'staan', 't', 'Sie steht da und telefoniert.'),
  pos('staat-lachen', 'Hij staat te lachen.', 'staan', 't', 'Er steht da und lacht.'),
  pos(
    'staan-dansen',
    'De kinderen staan te dansen.',
    'staan',
    'pl',
    'Die Kinder stehen da und tanzen.',
    'liggen',
  ),
  pos('lig-slapen', 'Ik lig te slapen.', 'liggen', 'ik', 'Ich liege da und schlafe.', 'staan'),
  pos('ligt-lezen', 'Hij ligt te lezen.', 'liggen', 't', 'Er liegt da und liest.'),
  pos('ligt-huilen', 'Zij ligt te huilen.', 'liggen', 't', 'Sie liegt da und weint.'),
  pos(
    'kat-slapen',
    'De kat ligt te slapen.',
    'liggen',
    't',
    'Die Katze liegt da und schläft.',
    'staan',
  ),
  pos(
    'strand',
    'Wij liggen op het strand te lezen.',
    'liggen',
    'pl',
    'Wir liegen am Strand und lesen.',
    'lopen',
  ),
  pos('loopt-zingen', 'Hij loopt te zingen.', 'lopen', 't', 'Er geht herum und singt.'),
  pos('loopt-bellen', 'Zij loopt te bellen.', 'lopen', 't', 'Sie läuft herum und telefoniert.'),
  pos('loop-denken', 'Ik loop te denken.', 'lopen', 'ik', 'Ich gehe herum und denke nach.'),
  pos('zit-je', 'Zit je te werken?', 'zitten', 'inv', 'Sitzt du da und arbeitest?'),
  pos('staat-hij', 'Staat hij te koken?', 'staan', 't', 'Steht er da und kocht?', 'liggen'),
  pos('wat-zit', 'Wat zit je te doen?', 'zitten', 'inv', 'Was machst du da gerade?'),
  pos('lig-je', 'Lig je te slapen?', 'liggen', 'inv', 'Liegst du da und schläfst?', 'staan'),
  pos(
    'weet-dat',
    'Ze weet dat hij zit te lezen.',
    'zitten',
    't',
    'Sie weiss, dass er dasitzt und liest.',
  ),
  pos(
    'zie-dat',
    'Ik zie dat zij staat te wachten.',
    'staan',
    't',
    'Ich sehe, dass sie dasteht und wartet.',
  ),
  pos(
    'klagen',
    'Hij zit de hele dag te klagen.',
    'zitten',
    't',
    'Er sitzt den ganzen Tag da und klagt.',
  ),
  pos(
    'zitten-bank',
    'Zij zitten op de bank te praten.',
    'zitten',
    'pl',
    'Sie sitzen auf dem Sofa und reden.',
  ),
]

export function positionalById(id: string): PosSentence {
  const x = POSITIONAL.find((s) => s.id === id)
  if (!x) throw new Error(`unknown sentence ${id}`)
  return x
}

/** The words as a sentence: capital, full stop or question mark. */
export const posWritten = (x: PosSentence, words: readonly string[]) =>
  `${capital(words.join(' '))}${x.shape === 'question' ? '?' : '.'}`
