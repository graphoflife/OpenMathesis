/**
 * The sentences of nl.subordinate (theory.md sections 1, 6 and 7). Tiles are
 * lowercase except names, so the capital letter does not give away the first
 * word. Netherlands Dutch; unreviewed by a native speaker (gate in PLAN.md
 * phase 15).
 */

/** The voice and language of the pack's Dutch words. */
export const NL = 'nl-NL'

export const capital = (s: string) => s.charAt(0).toUpperCase() + s.slice(1)

/** Words as a sentence: first letter capital, `end` appended. */
export const asSentence = (words: readonly string[], end = '.') => capital(words.join(' ')) + end

// Conjunctions -------------------------------------------------------------------------

/** The level groups of the conjunction items (theory.md section 3, step 1). */
export type ConjGroup = 'datOmdat' | 'alsToenOf' | 'terwijl' | 'extra'

export interface ConjItem {
  readonly id: string
  /** The Dutch words before and after the gap, without the gap. */
  readonly before: string
  readonly after: string
  /** The conjunction in the gap, lowercase. */
  readonly conj: string
  readonly german: string
  readonly group: ConjGroup
  /** The two wrong options of the choice item. */
  readonly wrong: readonly [string, string]
}

const c = (
  id: string,
  group: ConjGroup,
  before: string,
  conj: string,
  after: string,
  german: string,
  wrong: readonly [string, string],
): ConjItem => ({ id, group, before, conj, after, german, wrong })

export const CONJ_ITEMS: readonly ConjItem[] = [
  // dat, omdat, want
  c('weet', 'datOmdat', 'Ik weet', 'dat', 'hij ziek is.', 'Ich weiss, dass er krank ist.', [
    'omdat',
    'of',
  ]),
  c('denk', 'datOmdat', 'Ik denk', 'dat', 'het regent.', 'Ich denke, dass es regnet.', [
    'omdat',
    'als',
  ]),
  c('zegt', 'datOmdat', 'Zij zegt', 'dat', 'ze moe is.', 'Sie sagt, dass sie müde ist.', [
    'omdat',
    'of',
  ]),
  c(
    'hoop',
    'datOmdat',
    'Ik hoop',
    'dat',
    'je snel beter wordt.',
    'Ich hoffe, dass du bald gesund wirst.',
    ['omdat', 'of'],
  ),
  c(
    'ziek',
    'datOmdat',
    'Ik blijf thuis',
    'omdat',
    'ik ziek ben.',
    'Ich bleibe zu Hause, weil ich krank bin.',
    ['want', 'dat'],
  ),
  c(
    'fietst',
    'datOmdat',
    'Hij fietst',
    'omdat',
    'hij geen auto heeft.',
    'Er fährt Velo, weil er kein Auto hat.',
    ['want', 'dat'],
  ),
  c(
    'honger',
    'datOmdat',
    'Wij eten nu',
    'omdat',
    'we honger hebben.',
    'Wir essen jetzt, weil wir Hunger haben.',
    ['dat', 'want'],
  ),
  c(
    'want-ziek',
    'datOmdat',
    'Ik blijf thuis,',
    'want',
    'ik ben ziek.',
    'Ich bleibe zu Hause, denn ich bin krank.',
    ['omdat', 'dat'],
  ),
  c(
    'want-koud',
    'datOmdat',
    'Hij neemt een jas mee,',
    'want',
    'het is koud.',
    'Er nimmt eine Jacke mit, denn es ist kalt.',
    ['omdat', 'dat'],
  ),
  // als, toen, of
  c(
    'paraplu',
    'alsToenOf',
    '',
    'als',
    'het regent, nemen we een paraplu mee.',
    'Wenn es regnet, nehmen wir einen Schirm mit.',
    ['toen', 'of'],
  ),
  c(
    'moe',
    'alsToenOf',
    '',
    'als',
    'ik moe ben, ga ik vroeg naar bed.',
    'Wenn ich müde bin, gehe ich früh ins Bett.',
    ['toen', 'of'],
  ),
  c(
    'utrecht',
    'alsToenOf',
    'Ik bel je',
    'als',
    'ik in Utrecht ben.',
    'Ich rufe dich an, wenn ich in Utrecht bin.',
    ['toen', 'of'],
  ),
  c(
    'thuiskom',
    'alsToenOf',
    '',
    'als',
    'ik thuiskom, kook ik.',
    'Wenn ich nach Hause komme, koche ich.',
    ['toen', 'of'],
  ),
  c(
    'donker',
    'alsToenOf',
    '',
    'toen',
    'ik thuiskwam, was het donker.',
    'Als ich nach Hause kam, war es dunkel.',
    ['als', 'of'],
  ),
  c(
    'delft',
    'alsToenOf',
    '',
    'toen',
    'wij in Delft woonden, werkte ik bij een bank.',
    'Als wir in Delft wohnten, arbeitete ich bei einer Bank.',
    ['als', 'of'],
  ),
  c(
    'blij',
    'alsToenOf',
    'Ik was blij',
    'toen',
    'je gisteren belde.',
    'Ich war froh, als du gestern angerufen hast.',
    ['als', 'of'],
  ),
  c('komt', 'alsToenOf', 'Ik weet niet', 'of', 'hij komt.', 'Ich weiss nicht, ob er kommt.', [
    'als',
    'wanneer',
  ]),
  c(
    'winkel',
    'alsToenOf',
    'Vraag',
    'of',
    'de winkel open is.',
    'Frag, ob das Geschäft offen ist.',
    ['als', 'wanneer'],
  ),
  c('koffie', 'alsToenOf', 'Hij vraagt', 'of', 'ik koffie wil.', 'Er fragt, ob ich Kaffee will.', [
    'als',
    'wanneer',
  ]),
  // terwijl, tijdens, zodat, wanneer
  c('kook', 'terwijl', 'Ik kook', 'terwijl', 'jij leest.', 'Ich koche, während du liest.', [
    'tijdens',
    'omdat',
  ]),
  c(
    'muziek',
    'terwijl',
    '',
    'terwijl',
    'ik werk, luister ik naar muziek.',
    'Während ich arbeite, höre ich Musik.',
    ['tijdens', 'omdat'],
  ),
  c('film', 'terwijl', 'Hij slaapt', 'tijdens', 'de film.', 'Er schläft während des Films.', [
    'terwijl',
    'omdat',
  ]),
  c(
    'les',
    'terwijl',
    'Ik praat niet',
    'tijdens',
    'de les.',
    'Ich spreche während des Unterrichts nicht.',
    ['terwijl', 'als'],
  ),
  c(
    'klaar',
    'terwijl',
    'Ik help je',
    'zodat',
    'je vroeg klaar bent.',
    'Ich helfe dir, damit du früh fertig bist.',
    ['omdat', 'of'],
  ),
  c(
    'langzaam',
    'terwijl',
    'Zij praat langzaam',
    'zodat',
    'iedereen haar begrijpt.',
    'Sie spricht langsam, damit alle sie verstehen.',
    ['omdat', 'of'],
  ),
  c(
    'trein',
    'terwijl',
    'Zij weet niet',
    'wanneer',
    'de trein vertrekt.',
    'Sie weiss nicht, wann der Zug abfährt.',
    ['of', 'want'],
  ),
  c(
    'feest',
    'terwijl',
    'Ik weet niet',
    'wanneer',
    'het feest begint.',
    'Ich weiss nicht, wann das Fest beginnt.',
    ['of', 'want'],
  ),
  // hoewel, voordat, nadat
  c(
    'feest-moe',
    'extra',
    'Ik ga naar het feest',
    'hoewel',
    'ik moe ben.',
    'Ich gehe zur Party, obwohl ich müde bin.',
    ['omdat', 'of'],
  ),
  c('werkt', 'extra', 'Hij werkt', 'hoewel', 'hij ziek is.', 'Er arbeitet, obwohl er krank ist.', [
    'omdat',
    'zodat',
  ]),
  c(
    'naar-huis',
    'extra',
    'Ik bel je',
    'voordat',
    'ik naar huis ga.',
    'Ich rufe dich an, bevor ich nach Hause gehe.',
    ['nadat', 'toen'],
  ),
  c(
    'werk',
    'extra',
    'Ik eet',
    'voordat',
    'ik naar mijn werk ga.',
    'Ich esse, bevor ich zur Arbeit gehe.',
    ['nadat', 'toen'],
  ),
  c(
    'brief',
    'extra',
    '',
    'nadat',
    'hij de brief gelezen had, belde hij haar.',
    'Nachdem er den Brief gelesen hatte, rief er sie an.',
    ['voordat', 'toen'],
  ),
  c(
    'gegeten',
    'extra',
    'Wij drinken koffie',
    'nadat',
    'we gegeten hebben.',
    'Wir trinken Kaffee, nachdem wir gegessen haben.',
    ['voordat', 'toen'],
  ),
]

export const conjById = (id: string): ConjItem => {
  const x = CONJ_ITEMS.find((y) => y.id === id)
  if (!x) throw new Error(`unknown conjunction item ${id}`)
  return x
}

/** The known wrong words for each conjunction (theory.md section 6), as tag suffix and word. */
export const CONJ_MISTAKES: Record<string, readonly { tag: string; word: string }[]> = {
  dat: [{ tag: 'dat-for-omdat', word: 'omdat' }],
  omdat: [
    { tag: 'want-for-omdat', word: 'want' },
    { tag: 'dat-for-omdat', word: 'dat' },
  ],
  als: [
    { tag: 'toen-for-als', word: 'toen' },
    { tag: 'of-for-als', word: 'of' },
  ],
  toen: [{ tag: 'als-for-toen', word: 'als' }],
  of: [
    { tag: 'als-for-of', word: 'als' },
    { tag: 'wanneer-for-of', word: 'wanneer' },
  ],
  terwijl: [{ tag: 'terwijl-for-tijdens', word: 'tijdens' }],
  tijdens: [{ tag: 'terwijl-for-tijdens', word: 'terwijl' }],
}

/** The German conjunction a student might type (`conjunctions.german-word`). */
export const GERMAN_CONJ: Record<string, string> = {
  dat: 'dass',
  omdat: 'weil',
  want: 'denn',
  als: 'wenn',
  of: 'ob',
  terwijl: 'während',
  tijdens: 'während',
  wanneer: 'wann',
  zodat: 'damit',
  hoewel: 'obwohl',
  voordat: 'bevor',
  nadat: 'nachdem',
  tot: 'bis',
}

/** The German meaning of each conjunction, for the explanation. */
export const CONJ_MEANING: Record<string, string> = {
  dat: 'dass',
  omdat: 'weil',
  want: 'denn',
  als: 'wenn',
  toen: 'als',
  of: 'ob',
  terwijl: 'während (+ Nebensatz)',
  tijdens: 'während (+ Nomen)',
  wanneer: 'wann',
  zodat: 'damit, sodass',
  hoewel: 'obwohl',
  voordat: 'bevor',
  nadat: 'nachdem',
}

/** Which rule of the conjunction recipe (theory.md section 5) explains an item. */
export const CONJ_RULE: Record<string, string> = {
  dat: 'content',
  omdat: 'reason',
  want: 'want',
  als: 'als',
  toen: 'toen',
  of: 'of',
  terwijl: 'terwijl',
  tijdens: 'tijdens',
  wanneer: 'wanneer',
  zodat: 'zodat',
  hoewel: 'meaning',
  voordat: 'meaning',
  nadat: 'meaning',
}

// Clauses -------------------------------------------------------------------------------

/**
 * A sentence with one subordinate clause: `main` (the main clause, shown) and
 * the clause `conj subject middle verbs`. With `front` the clause comes first
 * and the main clause follows with inversion (verb, subject, rest); with
 * `after` the clause comes first and the main clause after it is only shown.
 * `middle` holds the parts between subject and verbs (time, place, object), one
 * list per part; `verbs` the verbs at the end in the asked order.
 */
export interface Clause {
  readonly id: string
  readonly german: string
  readonly main: readonly string[]
  readonly conj: string
  readonly subject: readonly string[]
  readonly middle: readonly (readonly string[])[]
  readonly verbs: readonly string[]
  /** Fronted clause: the main clause after it, in parts. */
  readonly front?: {
    readonly verb: string
    readonly subject: readonly string[]
    readonly rest: readonly string[]
  }
  /** The main clause after a fronted clause, shown, not built (clusters). */
  readonly after?: string
  /** A separable verb at the end: its finite part and its prefix (opstaat: staat, op). */
  readonly sep?: { readonly finite: string; readonly prefix: string }
  /** After want: main-clause order (verb after the subject). */
  readonly wantOrder?: boolean
  /** A wrong form of the finite verb, as a distractor tile. */
  readonly form?: string
}

export type OrderGroup = 'basic' | 'middle' | 'separable' | 'front'

export interface OrderClause extends Clause {
  readonly group: OrderGroup
}

type ClauseExtra = Partial<
  Pick<Clause, 'front' | 'after' | 'sep' | 'wantOrder' | 'form' | 'subject'>
>

const w = (s: string) => (s === '' ? [] : s.split(' '))

/** A clause from short strings: middle parts separated by «|». */
function cl(
  id: string,
  german: string,
  main: string,
  conj: string,
  subject: string,
  middle: string,
  verbs: string,
  extra: ClauseExtra = {},
): Clause {
  return {
    id,
    german,
    main: w(main),
    conj,
    subject: w(subject),
    middle: middle === '' ? [] : middle.split('|').map((p) => w(p.trim())),
    verbs: w(verbs),
    ...extra,
  }
}

const o = (group: OrderGroup, x: Clause): OrderClause => ({ ...x, group })

export const ORDER: readonly OrderClause[] = [
  // One verb, little in between.
  o(
    'basic',
    cl('ziek', 'Ich weiss, dass er krank ist.', 'ik weet', 'dat', 'hij', 'ziek', 'is', {
      form: 'ben',
    }),
  ),
  o(
    'basic',
    cl(
      'regent',
      'Ich bleibe zu Hause, weil es regnet.',
      'ik blijf thuis',
      'omdat',
      'het',
      '',
      'regent',
      {
        form: 'regenen',
      },
    ),
  ),
  o(
    'basic',
    cl(
      'morgen',
      'Sie denkt, dass wir morgen kommen.',
      'zij denkt',
      'dat',
      'wij',
      'morgen',
      'komen',
      {
        form: 'komt',
      },
    ),
  ),
  o(
    'basic',
    cl('koffie', 'Er fragt, ob ich Kaffee will.', 'hij vraagt', 'of', 'ik', 'koffie', 'wil', {
      form: 'willen',
    }),
  ),
  o(
    'basic',
    cl('ook', 'Ich hoffe, dass du auch kommst.', 'ik hoop', 'dat', 'jij', 'ook', 'komt', {
      form: 'kom',
    }),
  ),
  o(
    'basic',
    cl('weer', 'Ich sehe, dass das Wetter schön ist.', 'ik zie', 'dat', 'het', 'mooi weer', 'is', {
      form: 'zijn',
    }),
  ),
  o(
    'basic',
    cl(
      'honger',
      'Das Kind weint, weil es Hunger hat.',
      'het kind huilt',
      'omdat',
      'het',
      'honger',
      'heeft',
      {
        form: 'hebben',
      },
    ),
  ),
  o(
    'basic',
    cl(
      'vandaag',
      'Ich weiss nicht, ob sie heute arbeitet.',
      'ik weet niet',
      'of',
      'zij',
      'vandaag',
      'werkt',
      {
        form: 'werken',
      },
    ),
  ),
  o(
    'basic',
    cl('bus', 'Ich warte, bis der Bus kommt.', 'ik wacht', 'tot', 'de bus', '', 'komt', {
      form: 'komen',
    }),
  ),
  o(
    'basic',
    cl(
      'wanneer',
      'Er weiss nicht, wann sie kommt.',
      'hij weet niet',
      'wanneer',
      'zij',
      '',
      'komt',
      {
        form: 'kom',
      },
    ),
  ),
  // Time, place or object between subject and verb.
  o(
    'middle',
    cl(
      'broer',
      'Er sagt, dass sein Bruder noch in Utrecht wohnt.',
      'hij zegt',
      'dat',
      'zijn broer',
      'nog | in Utrecht',
      'woont',
      {
        form: 'wonen',
      },
    ),
  ),
  o(
    'middle',
    cl(
      'amsterdam',
      'Sie sagt, dass sie jetzt in Amsterdam arbeitet.',
      'zij zegt',
      'dat',
      'ze',
      'nu | in Amsterdam',
      'werkt',
      {
        form: 'werken',
      },
    ),
  ),
  o(
    'middle',
    cl(
      'delft',
      'Ich denke, dass er morgen in Delft arbeitet.',
      'ik denk',
      'dat',
      'hij',
      'morgen | in Delft',
      'werkt',
      {
        form: 'werk',
      },
    ),
  ),
  o(
    'middle',
    cl(
      'fietst',
      'Ich weiss, dass sie jeden Tag mit dem Velo zur Arbeit fährt.',
      'ik weet',
      'dat',
      'zij',
      'elke dag | naar haar werk',
      'fietst',
      {
        form: 'fietsen',
      },
    ),
  ),
  o(
    'middle',
    cl(
      'film',
      'Er fragt, ob wir heute Abend ins Kino gehen.',
      'hij vraagt',
      'of',
      'wij',
      'vanavond | naar de film',
      'gaan',
      {
        form: 'gaat',
      },
    ),
  ),
  o(
    'middle',
    cl(
      'rotterdam',
      'Sie erzählt, dass sie gestern in Rotterdam war.',
      'zij vertelt',
      'dat',
      'ze',
      'gisteren | in Rotterdam',
      'was',
      {
        form: 'waren',
      },
    ),
  ),
  o(
    'middle',
    cl(
      'belde',
      'Ich war froh, als du mich gestern angerufen hast.',
      'ik was blij',
      'toen',
      'jij',
      'me | gisteren',
      'belde',
      {
        form: 'bellen',
      },
    ),
  ),
  o(
    'middle',
    cl(
      'bel',
      'Ich rufe dich an, wenn ich morgen in Utrecht bin.',
      'ik bel je',
      'als',
      'ik',
      'morgen | in Utrecht',
      'ben',
      {
        form: 'is',
      },
    ),
  ),
  o(
    'middle',
    cl(
      'trein',
      'Wir bleiben zu Hause, weil der Zug heute zu spät ist.',
      'wij blijven thuis',
      'omdat',
      'de trein',
      'vandaag | te laat',
      'is',
      {
        form: 'zijn',
      },
    ),
  ),
  o(
    'middle',
    cl(
      'vertrekt',
      'Ich weiss nicht, wann der Zug heute abfährt.',
      'ik weet niet',
      'wanneer',
      'de trein',
      'vandaag',
      'vertrekt',
      {
        form: 'vertrekken',
      },
    ),
  ),
  // Separable verbs, and want (main-clause order).
  o(
    'separable',
    cl(
      'opstaat',
      'Er erzählt, dass er um sieben Uhr aufsteht.',
      'hij vertelt',
      'dat',
      'hij',
      'om zeven uur',
      'opstaat',
      {
        sep: { finite: 'staat', prefix: 'op' },
      },
    ),
  ),
  o(
    'separable',
    cl(
      'thuiskwam',
      'Es war dunkel, als ich nach Hause kam.',
      'het was donker',
      'toen',
      'ik',
      '',
      'thuiskwam',
      {
        sep: { finite: 'kwam', prefix: 'thuis' },
      },
    ),
  ),
  o(
    'separable',
    cl(
      'aankomt',
      'Ich weiss, dass der Zug um acht Uhr ankommt.',
      'ik weet',
      'dat',
      'de trein',
      'om acht uur',
      'aankomt',
      {
        sep: { finite: 'komt', prefix: 'aan' },
      },
    ),
  ),
  o(
    'separable',
    cl(
      'uitnodigt',
      'Sie ruft an, weil sie uns zu ihrem Fest einlädt.',
      'zij belt',
      'omdat',
      'ze',
      'ons | voor haar feest',
      'uitnodigt',
      {
        sep: { finite: 'nodigt', prefix: 'uit' },
      },
    ),
  ),
  o(
    'separable',
    cl(
      'afwast',
      'Ich denke, dass er heute Abend abwäscht.',
      'ik denk',
      'dat',
      'hij',
      'vanavond',
      'afwast',
      {
        sep: { finite: 'wast', prefix: 'af' },
      },
    ),
  ),
  o(
    'separable',
    cl(
      'want-ziek',
      'Ich bleibe zu Hause, denn ich bin krank.',
      'ik blijf thuis',
      'want',
      'ik',
      'ziek',
      'ben',
      {
        wantOrder: true,
        form: 'is',
      },
    ),
  ),
  o(
    'separable',
    cl(
      'want-regent',
      'Ich nehme einen Schirm mit, denn es regnet heute.',
      'ik neem een paraplu mee',
      'want',
      'het',
      'vandaag',
      'regent',
      {
        wantOrder: true,
        form: 'regenen',
      },
    ),
  ),
  o(
    'separable',
    cl(
      'want-moe',
      'Er geht ins Bett, denn er ist müde.',
      'hij gaat naar bed',
      'want',
      'hij',
      'moe',
      'is',
      {
        wantOrder: true,
        form: 'ben',
      },
    ),
  ),
  o(
    'separable',
    cl(
      'want-kapot',
      'Wir nehmen den Zug, denn das Auto ist kaputt.',
      'wij nemen de trein',
      'want',
      'de auto',
      'kapot',
      'is',
      {
        wantOrder: true,
        form: 'zijn',
      },
    ),
  ),
  // A fronted clause: the main clause starts with its verb.
  o(
    'front',
    cl('bed', 'Weil ich müde bin, gehe ich ins Bett.', '', 'omdat', 'ik', 'moe', 'ben', {
      front: { verb: 'ga', subject: ['ik'], rest: ['naar', 'bed'] },
      form: 'is',
    }),
  ),
  o(
    'front',
    cl('kat', 'Als ich nach Hause kam, schlief die Katze.', '', 'toen', 'ik', '', 'thuiskwam', {
      front: { verb: 'sliep', subject: ['de', 'kat'], rest: [] },
      sep: { finite: 'kwam', prefix: 'thuis' },
    }),
  ),
  o(
    'front',
    cl('thuis', 'Wenn es regnet, bleiben wir zu Hause.', '', 'als', 'het', '', 'regent', {
      front: { verb: 'blijven', subject: ['wij'], rest: ['thuis'] },
      form: 'regenen',
    }),
  ),
  o(
    'front',
    cl('krant', 'Während er kocht, liest sie die Zeitung.', '', 'terwijl', 'hij', '', 'kookt', {
      front: { verb: 'leest', subject: ['zij'], rest: ['de', 'krant'] },
      form: 'koken',
    }),
  ),
  o(
    'front',
    cl('tijd', 'Wenn ich Zeit habe, helfe ich dir.', '', 'als', 'ik', 'tijd', 'heb', {
      front: { verb: 'help', subject: ['ik'], rest: ['je'] },
      form: 'heeft',
    }),
  ),
  o(
    'front',
    cl(
      'strand',
      'Weil das Wetter schön ist, gehen wir an den Strand.',
      '',
      'omdat',
      'het',
      'mooi weer',
      'is',
      {
        front: { verb: 'gaan', subject: ['wij'], rest: ['naar', 'het', 'strand'] },
        form: 'zijn',
      },
    ),
  ),
  o(
    'front',
    cl(
      'opstaat-front',
      'Wenn er früh aufsteht, geht er zu Fuss zur Arbeit.',
      '',
      'als',
      'hij',
      'vroeg',
      'opstaat',
      {
        front: { verb: 'loopt', subject: ['hij'], rest: ['naar', 'zijn', 'werk'] },
        sep: { finite: 'staat', prefix: 'op' },
      },
    ),
  ),
]

export const orderById = (id: string): OrderClause => {
  const x = ORDER.find((y) => y.id === id)
  if (!x) throw new Error(`unknown clause ${id}`)
  return x
}

// Verb clusters -------------------------------------------------------------------------

/** modal + infinitive, perfect, future (zullen, gaan), three verbs (IPP, zal moeten). */
export type ClusterKind = 'modal' | 'perfect' | 'future' | 'ipp'

export interface ClusterClause extends Clause {
  readonly kind: ClusterKind
  /** The infinitive of the finite verb (moeten, hebben, zullen). */
  readonly finiteInf: string
  /** Perfect: the other auxiliary in the same person (heeft for is). */
  readonly otherAux?: string
  /** IPP: the modal's participle (gemoeten). */
  readonly modalParticiple?: string
}

const k = (
  kind: ClusterKind,
  finiteInf: string,
  x: Clause,
  extra: Pick<ClusterClause, 'otherAux' | 'modalParticiple'> = {},
): ClusterClause => ({ ...x, kind, finiteInf, ...extra })

export const CLUSTERS: readonly ClusterClause[] = [
  // Modal + infinitive.
  k(
    'modal',
    'moeten',
    cl('moet', 'Ich weiss, dass er arbeiten muss.', 'ik weet', 'dat', 'hij', '', 'moet werken'),
  ),
  k(
    'modal',
    'willen',
    cl('wil', 'Sie sagt, dass sie kommen will.', 'zij zegt', 'dat', 'ze', '', 'wil komen'),
  ),
  k(
    'modal',
    'kunnen',
    cl(
      'kan',
      'Ich bleibe zu Hause, weil ich nicht gehen kann.',
      'ik blijf thuis',
      'omdat',
      'ik',
      'niet',
      'kan gaan',
    ),
  ),
  k(
    'modal',
    'mogen',
    cl('mogen', 'Er fragt, ob wir bleiben dürfen.', 'hij vraagt', 'of', 'wij', '', 'mogen blijven'),
  ),
  k(
    'modal',
    'moeten',
    cl(
      'opstaan',
      'Ich denke, dass du früh aufstehen musst.',
      'ik denk',
      'dat',
      'jij',
      'vroeg',
      'moet opstaan',
    ),
  ),
  k(
    'modal',
    'kunnen',
    cl(
      'verhuizen',
      'Er hofft, dass er nächstes Jahr umziehen kann.',
      'hij hoopt',
      'dat',
      'hij',
      'volgend jaar',
      'kan verhuizen',
    ),
  ),
  k(
    'modal',
    'willen',
    cl(
      'koken',
      'Ich glaube, dass sie heute nicht kochen will.',
      'ik geloof',
      'dat',
      'ze',
      'vandaag | niet',
      'wil koken',
    ),
  ),
  k(
    'modal',
    'mogen',
    cl(
      'parkeren',
      'Sie sagt, dass wir hier parken dürfen.',
      'zij zegt',
      'dat',
      'wij',
      'hier',
      'mogen parkeren',
    ),
  ),
  k(
    'modal',
    'willen',
    cl(
      'uitnodigen',
      'Sie ruft an, weil sie mich einladen will.',
      'zij belt',
      'omdat',
      'ze',
      'me',
      'wil uitnodigen',
    ),
  ),
  k(
    'modal',
    'moeten',
    cl(
      'utrecht',
      'Ich denke, dass ich morgen in Utrecht arbeiten muss.',
      'ik denk',
      'dat',
      'ik',
      'morgen | in Utrecht',
      'moet werken',
    ),
  ),
  k(
    'modal',
    'moeten',
    cl(
      'wachten',
      'Weil wir warten müssen, trinken wir Kaffee.',
      '',
      'omdat',
      'wij',
      '',
      'moeten wachten',
      {
        after: 'drinken we koffie.',
      },
    ),
  ),
  // Perfect: both orders are right.
  k(
    'perfect',
    'hebben',
    cl(
      'gewerkt',
      'Ich weiss, dass er gearbeitet hat.',
      'ik weet',
      'dat',
      'hij',
      '',
      'gewerkt heeft',
    ),
    { otherAux: 'is' },
  ),
  k(
    'perfect',
    'hebben',
    cl(
      'hard',
      'Ich weiss, dass er viel gearbeitet hat.',
      'ik weet',
      'dat',
      'hij',
      'hard',
      'heeft gewerkt',
    ),
    { otherAux: 'is' },
  ),
  k(
    'perfect',
    'zijn',
    cl(
      'gegaan',
      'Sie sagt, dass sie nach Hause gegangen ist.',
      'ze zegt',
      'dat',
      'ze',
      'naar huis',
      'gegaan is',
    ),
    { otherAux: 'heeft' },
  ),
  k(
    'perfect',
    'hebben',
    cl(
      'geschreven',
      'Ich weiss, dass er einen Brief geschrieben hat.',
      'ik weet',
      'dat',
      'hij',
      'een brief',
      'heeft geschreven',
    ),
    { otherAux: 'is' },
  ),
  k(
    'perfect',
    'zijn',
    cl(
      'verhuisd',
      'Ich höre, dass du umgezogen bist.',
      'ik hoor',
      'dat',
      'je',
      '',
      'verhuisd bent',
    ),
    { otherAux: 'hebt' },
  ),
  k(
    'perfect',
    'hebben',
    cl(
      'gebeld',
      'Er sagt, dass sie gestern angerufen hat.',
      'hij zegt',
      'dat',
      'zij',
      'gisteren',
      'heeft gebeld',
    ),
    { otherAux: 'is' },
  ),
  k(
    'perfect',
    'zijn',
    cl(
      'vertrokken',
      'Ich denke, dass der Zug schon abgefahren ist.',
      'ik denk',
      'dat',
      'de trein',
      'al',
      'is vertrokken',
    ),
    { otherAux: 'heeft' },
  ),
  k(
    'perfect',
    'zijn',
    cl(
      'spanje',
      'Wir wissen, dass ihr in Spanien gewesen seid.',
      'wij weten',
      'dat',
      'jullie',
      'in Spanje',
      'geweest zijn',
    ),
    { otherAux: 'hebben' },
  ),
  // Future: zullen and gaan.
  k(
    'future',
    'zullen',
    cl(
      'zal',
      'Wir wissen, dass sie morgen kommen wird.',
      'wij weten',
      'dat',
      'zij',
      'morgen',
      'zal komen',
    ),
  ),
  k(
    'future',
    'zullen',
    cl(
      'bellen',
      'Er sagt, dass er später anrufen wird.',
      'hij zegt',
      'dat',
      'hij',
      'later',
      'zal bellen',
    ),
  ),
  k(
    'future',
    'gaan',
    cl(
      'regenen',
      'Ich denke, dass es morgen regnen wird.',
      'ik denk',
      'dat',
      'het',
      'morgen',
      'gaat regenen',
    ),
  ),
  k(
    'future',
    'gaan',
    cl(
      'gaan-verhuizen',
      'Ich höre, dass sie umziehen werden.',
      'ik hoor',
      'dat',
      'zij',
      '',
      'gaan verhuizen',
    ),
  ),
  k(
    'future',
    'zullen',
    cl(
      'helpen',
      'Ich glaube, dass er dir helfen wird.',
      'ik geloof',
      'dat',
      'hij',
      'je',
      'zal helpen',
    ),
  ),
  // Three verbs: a modal in the perfect (IPP), future + modal.
  k(
    'ipp',
    'hebben',
    cl(
      'moeten-werken',
      'Ich weiss, dass sie gestern arbeiten musste.',
      'ik weet',
      'dat',
      'zij',
      'gisteren',
      'heeft moeten werken',
    ),
    { modalParticiple: 'gemoeten' },
  ),
  k(
    'ipp',
    'hebben',
    cl(
      'kunnen-komen',
      'Er sagt, dass er nicht kommen konnte.',
      'hij zegt',
      'dat',
      'hij',
      'niet',
      'heeft kunnen komen',
    ),
    { modalParticiple: 'gekund' },
  ),
  k(
    'ipp',
    'hebben',
    cl(
      'willen-gaan',
      'Sie erzählt, dass sie nach Spanien gehen wollte.',
      'zij vertelt',
      'dat',
      'ze',
      'naar Spanje',
      'heeft willen gaan',
    ),
    { modalParticiple: 'gewild' },
  ),
  k(
    'ipp',
    'hebben',
    cl(
      'lang',
      'Ich weiss, dass wir lange warten mussten.',
      'ik weet',
      'dat',
      'wij',
      'lang',
      'hebben moeten wachten',
    ),
    { modalParticiple: 'gemoeten' },
  ),
  k(
    'ipp',
    'hebben',
    cl(
      'mogen-parkeren',
      'Ich höre, dass du hier parken durftest.',
      'ik hoor',
      'dat',
      'jij',
      'hier',
      'hebt mogen parkeren',
    ),
    { modalParticiple: 'gemogen' },
  ),
  k(
    'ipp',
    'hebben',
    cl(
      'moeten-opstaan',
      'Er erzählt, dass er früh aufstehen musste.',
      'hij vertelt',
      'dat',
      'hij',
      'vroeg',
      'heeft moeten opstaan',
    ),
    { modalParticiple: 'gemoeten' },
  ),
  k(
    'ipp',
    'zullen',
    cl(
      'zal-moeten',
      'Ich denke, dass er wird arbeiten müssen.',
      'ik denk',
      'dat',
      'hij',
      '',
      'zal moeten werken',
    ),
  ),
]

export const clusterById = (id: string): ClusterClause => {
  const x = CLUSTERS.find((y) => y.id === id)
  if (!x) throw new Error(`unknown cluster ${id}`)
  return x
}

// Word lists ------------------------------------------------------------------------------

/** The clause in the asked order: conjunction, subject, middle, verbs (or want order). */
export function clauseWords(x: Clause): string[] {
  const mid = x.middle.flat()
  if (x.wantOrder) return [x.conj, ...x.subject, ...x.verbs, ...mid]
  return [x.conj, ...x.subject, ...mid, ...x.verbs]
}

/** Whether the item is built as a whole sentence (a fronted clause with its main clause). */
export const isFronted = (x: Clause) => x.front !== undefined

/** The words of the whole asked answer: the clause, or the fronted sentence. */
export function answerWords(x: Clause): string[] {
  const clause = clauseWords(x)
  if (!x.front) return clause
  return [...clause, x.front.verb, ...x.front.subject, ...x.front.rest]
}

/** The fronted sentence with the main clause first: «ik ga naar bed omdat ik moe ben». */
export function mainFirstWords(x: Clause): string[] {
  const f = x.front!
  return [...f.subject, f.verb, ...f.rest, ...clauseWords(x)]
}
