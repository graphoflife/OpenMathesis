/**
 * The sentences and question words of nl.word-order (theory.md sections 1, 6
 * and 7). Words are tiles: lowercase except names, so the capital letter does
 * not give away the first word. Netherlands Dutch; unreviewed by a native
 * speaker (gate in PLAN.md phase 15).
 */

/** The voice and language of the pack's Dutch words. */
export const NL = 'nl-NL'

/** The words with the first one capitalized, as tiles show a sentence's first word. */
export function capitalized(words: readonly string[]): string[] {
  return words.map((w, i) => (i === 0 ? w.charAt(0).toUpperCase() + w.slice(1) : w))
}

/** Words as a sentence: first letter capital, `end` appended. */
export function asSentence(words: readonly string[], end: string): string {
  const s = words.join(' ')
  return s.charAt(0).toUpperCase() + s.slice(1) + end
}

// Statements (nl.word-order.v2) ------------------------------------------------------

export interface Statement {
  readonly id: string
  /** Subject first: subject, verb, rest. */
  readonly straight: readonly string[]
  /** How many words of `straight` are the subject (the verb follows them). */
  readonly subject: number
  readonly german: string
  /** The same sentence with another part in front, when it has one. */
  readonly fronted?: { readonly words: readonly string[]; readonly german: string }
  /** A German word a student may lay instead of its Dutch one. */
  readonly germanWord: { readonly word: string; readonly dutch: string }
  /** Further distractors: wrong verb forms and the like. */
  readonly others: readonly [string, string]
  /** Items with a time word before a place phrase in the middle field: their words in `straight`. */
  readonly timePlace?: { readonly time: readonly string[]; readonly place: readonly string[] }
  /** Two main clauses joined by en/maar: the index of the conjunction and the second subject's length. */
  readonly coordination?: { readonly conj: number; readonly subject: number }
}

export const STATEMENTS: readonly Statement[] = [
  {
    id: 'woon-utrecht',
    straight: ['ik', 'woon', 'in', 'Utrecht'],
    subject: 1,
    german: 'Ich wohne in Utrecht.',
    fronted: { words: ['in', 'Utrecht', 'woon', 'ik'], german: 'In Utrecht wohne ich.' },
    germanWord: { word: 'wohne', dutch: 'woon' },
    others: ['woont', 'wonen'],
  },
  {
    id: 'pizza',
    straight: ['wij', 'eten', 'vandaag', 'pizza'],
    subject: 1,
    german: 'Wir essen heute Pizza.',
    fronted: { words: ['vandaag', 'eten', 'wij', 'pizza'], german: 'Heute essen wir Pizza.' },
    germanWord: { word: 'heute', dutch: 'vandaag' },
    others: ['eet', 'ons'],
  },
  {
    id: 'anna-amsterdam',
    straight: ['Anna', 'werkt', 'in', 'Amsterdam'],
    subject: 1,
    german: 'Anna arbeitet in Amsterdam.',
    fronted: { words: ['in', 'Amsterdam', 'werkt', 'Anna'], german: 'In Amsterdam arbeitet Anna.' },
    germanWord: { word: 'arbeitet', dutch: 'werkt' },
    others: ['werken', 'werk'],
  },
  {
    id: 'thee',
    straight: ['hij', 'drinkt', 'thee'],
    subject: 1,
    german: 'Er trinkt Tee.',
    fronted: { words: ['thee', 'drinkt', 'hij'], german: 'Tee trinkt er.' },
    germanWord: { word: 'Tee', dutch: 'thee' },
    others: ['drinken', 'drink'],
  },
  {
    id: 'buiten',
    straight: ['jullie', 'spelen', 'buiten'],
    subject: 1,
    german: 'Ihr spielt draussen.',
    fronted: { words: ['buiten', 'spelen', 'jullie'], german: 'Draussen spielt ihr.' },
    germanWord: { word: 'draussen', dutch: 'buiten' },
    others: ['speelt', 'speel'],
  },
  {
    id: 'slapen',
    straight: ['de', 'kinderen', 'slapen', 'nu'],
    subject: 2,
    german: 'Die Kinder schlafen jetzt.',
    fronted: { words: ['nu', 'slapen', 'de', 'kinderen'], german: 'Jetzt schlafen die Kinder.' },
    germanWord: { word: 'jetzt', dutch: 'nu' },
    others: ['slaapt', 'slaap'],
  },
  {
    id: 'lezen',
    straight: ['ik', 'lees', 'elke', 'dag'],
    subject: 1,
    german: 'Ich lese jeden Tag.',
    fronted: { words: ['elke', 'dag', 'lees', 'ik'], german: 'Jeden Tag lese ich.' },
    germanWord: { word: 'jeden', dutch: 'elke' },
    others: ['leest', 'lezen'],
  },
  {
    id: 'koken',
    straight: ['Lisa', 'kookt', 'vanavond'],
    subject: 1,
    german: 'Lisa kocht heute Abend.',
    fronted: { words: ['vanavond', 'kookt', 'Lisa'], german: 'Heute Abend kocht Lisa.' },
    germanWord: { word: 'kocht', dutch: 'kookt' },
    others: ['koken', 'kook'],
  },
  {
    id: 'duitsland',
    straight: ['wij', 'komen', 'uit', 'Duitsland'],
    subject: 1,
    german: 'Wir kommen aus Deutschland.',
    fronted: { words: ['uit', 'Duitsland', 'komen', 'wij'], german: 'Aus Deutschland kommen wir.' },
    germanWord: { word: 'aus', dutch: 'uit' },
    others: ['komt', 'kom'],
  },
  {
    id: 'nederlands',
    straight: ['ik', 'leer', 'nu', 'Nederlands'],
    subject: 1,
    german: 'Ich lerne jetzt Niederländisch.',
    fronted: {
      words: ['nu', 'leer', 'ik', 'Nederlands'],
      german: 'Jetzt lerne ich Niederländisch.',
    },
    germanWord: { word: 'lerne', dutch: 'leer' },
    others: ['leert', 'leren'],
  },
  {
    id: 'honger',
    straight: ['hij', 'heeft', 'vandaag', 'honger'],
    subject: 1,
    german: 'Er hat heute Hunger.',
    fronted: { words: ['vandaag', 'heeft', 'hij', 'honger'], german: 'Heute hat er Hunger.' },
    germanWord: { word: 'Hunger', dutch: 'honger' },
    others: ['hebben', 'hebt'],
  },
  {
    id: 'regent',
    straight: ['het', 'regent', 'vandaag'],
    subject: 1,
    german: 'Es regnet heute.',
    fronted: { words: ['vandaag', 'regent', 'het'], german: 'Heute regnet es.' },
    germanWord: { word: 'heute', dutch: 'vandaag' },
    others: ['regenen', 'regen'],
  },
  {
    id: 'zurich',
    straight: ['zij', 'woont', 'in', 'Zürich'],
    subject: 1,
    german: 'Sie wohnt in Zürich.',
    fronted: { words: ['in', 'Zürich', 'woont', 'zij'], german: 'In Zürich wohnt sie.' },
    germanWord: { word: 'wohnt', dutch: 'woont' },
    others: ['wonen', 'woon'],
  },
  {
    id: 'bakker-brood',
    straight: ['ik', 'koop', 'brood', 'bij', 'de', 'bakker'],
    subject: 1,
    german: 'Ich kaufe Brot beim Bäcker.',
    fronted: {
      words: ['bij', 'de', 'bakker', 'koop', 'ik', 'brood'],
      german: 'Beim Bäcker kaufe ich Brot.',
    },
    germanWord: { word: 'Brot', dutch: 'brood' },
    others: ['koopt', 'kopen'],
  },
  {
    id: 'fietsen',
    straight: ['Jan', 'fietst', 'naar', 'huis'],
    subject: 1,
    german: 'Jan fährt mit dem Velo nach Hause.',
    fronted: {
      words: ['naar', 'huis', 'fietst', 'Jan'],
      german: 'Nach Hause fährt Jan mit dem Velo.',
    },
    germanWord: { word: 'nach', dutch: 'naar' },
    others: ['fietsen', 'fiets'],
  },
  // Time before place in the middle field.
  {
    id: 'school',
    straight: ['ik', 'ga', 'morgen', 'naar', 'school'],
    subject: 1,
    german: 'Ich gehe morgen zur Schule.',
    fronted: {
      words: ['morgen', 'ga', 'ik', 'naar', 'school'],
      german: 'Morgen gehe ich zur Schule.',
    },
    germanWord: { word: 'gehe', dutch: 'ga' },
    others: ['gaat', 'gaan'],
    timePlace: { time: ['morgen'], place: ['naar', 'school'] },
  },
  {
    id: 'cafe',
    straight: ['wij', 'gaan', 'vanavond', 'naar', 'het', 'café'],
    subject: 1,
    german: 'Wir gehen heute Abend ins Café.',
    fronted: {
      words: ['vanavond', 'gaan', 'wij', 'naar', 'het', 'café'],
      german: 'Heute Abend gehen wir ins Café.',
    },
    germanWord: { word: 'gehen', dutch: 'gaan' },
    others: ['gaat', 'ga'],
    timePlace: { time: ['vanavond'], place: ['naar', 'het', 'café'] },
  },
  {
    id: 'amsterdam-morgen',
    straight: ['hij', 'werkt', 'morgen', 'in', 'Amsterdam'],
    subject: 1,
    german: 'Er arbeitet morgen in Amsterdam.',
    fronted: {
      words: ['morgen', 'werkt', 'hij', 'in', 'Amsterdam'],
      german: 'Morgen arbeitet er in Amsterdam.',
    },
    germanWord: { word: 'arbeitet', dutch: 'werkt' },
    others: ['werken', 'werk'],
    timePlace: { time: ['morgen'], place: ['in', 'Amsterdam'] },
  },
  {
    id: 'bakker-vandaag',
    straight: ['zij', 'gaat', 'vandaag', 'naar', 'de', 'bakker'],
    subject: 1,
    german: 'Sie geht heute zum Bäcker.',
    fronted: {
      words: ['vandaag', 'gaat', 'zij', 'naar', 'de', 'bakker'],
      german: 'Heute geht sie zum Bäcker.',
    },
    germanWord: { word: 'heute', dutch: 'vandaag' },
    others: ['gaan', 'ga'],
    timePlace: { time: ['vandaag'], place: ['naar', 'de', 'bakker'] },
  },
  // Two main clauses: en, maar do not count as a position.
  {
    id: 'en',
    straight: ['ik', 'werk', 'in', 'Zürich', 'en', 'jij', 'woont', 'in', 'Utrecht'],
    subject: 1,
    german: 'Ich arbeite in Zürich und du wohnst in Utrecht.',
    germanWord: { word: 'und', dutch: 'en' },
    others: ['werkt', 'woon'],
    coordination: { conj: 4, subject: 1 },
  },
  {
    id: 'maar',
    straight: ['ik', 'ben', 'moe,', 'maar', 'ik', 'werk'],
    subject: 1,
    german: 'Ich bin müde, aber ich arbeite.',
    germanWord: { word: 'aber', dutch: 'maar' },
    others: ['is', 'werkt'],
    coordination: { conj: 3, subject: 1 },
  },
]

export function statementById(id: string): Statement {
  const s = STATEMENTS.find((x) => x.id === id)
  if (!s) throw new Error(`unknown statement ${id}`)
  return s
}

// Question words (nl.word-order.qwords) ----------------------------------------------

export interface QuestionWord {
  /** Stable id, also the fact key. */
  readonly id: string
  /** The accepted Dutch answers, the usual one first. */
  readonly accept: readonly string[]
  /** The German word, and a German question that shows which meaning is asked. */
  readonly german: string
  readonly example: string
  /** The Dutch question with the word, for the solution. */
  readonly dutchExample: string
}

export const QUESTION_WORDS: readonly QuestionWord[] = [
  {
    id: 'wie',
    accept: ['wie'],
    german: 'wer',
    example: 'Wer ist das?',
    dutchExample: 'Wie is dat?',
  },
  {
    id: 'wat',
    accept: ['wat'],
    german: 'was',
    example: 'Was ist das?',
    dutchExample: 'Wat is dat?',
  },
  {
    id: 'waar',
    accept: ['waar'],
    german: 'wo',
    example: 'Wo wohnst du?',
    dutchExample: 'Waar woon je?',
  },
  {
    id: 'wanneer',
    accept: ['wanneer'],
    german: 'wann',
    example: 'Wann kommt der Bus?',
    dutchExample: 'Wanneer komt de bus?',
  },
  {
    id: 'hoe',
    accept: ['hoe'],
    german: 'wie',
    example: 'Wie heisst du?',
    dutchExample: 'Hoe heet je?',
  },
  {
    id: 'waarom',
    accept: ['waarom'],
    german: 'warum',
    example: 'Warum lernst du Niederländisch?',
    dutchExample: 'Waarom leer je Nederlands?',
  },
  {
    id: 'hoeveel',
    accept: ['hoeveel'],
    german: 'wie viel',
    example: 'Wie viel kostet das?',
    dutchExample: 'Hoeveel kost het?',
  },
  {
    id: 'welke',
    accept: ['welke'],
    german: 'welche',
    example: 'Welche Farbe hat das Velo?',
    dutchExample: 'Welke kleur heeft de fiets?',
  },
]

export function questionWordById(id: string): QuestionWord {
  const w = QUESTION_WORDS.find((x) => x.id === id)
  if (!w) throw new Error(`unknown question word ${id}`)
  return w
}

/** Questions with «waar ... vandaan/naartoe», typed whole: German «woher» and «wohin» are one word. */
export interface SplitQuestion {
  readonly id: string
  readonly german: string
  readonly accept: readonly string[]
  /** The answer without the second part (`qwords.woher-no-vandaan`). */
  readonly withoutPart: string
  readonly part: string
}

export const SPLIT_QUESTIONS: readonly SplitQuestion[] = [
  {
    id: 'waar-vandaan',
    german: 'Woher kommst du?',
    accept: [
      'Waar kom je vandaan?',
      'Waar kom jij vandaan?',
      'Waarvandaan kom je?',
      'Waarvandaan kom jij?',
    ],
    withoutPart: 'Waar kom je?',
    part: 'vandaan',
  },
  {
    id: 'waar-naartoe',
    german: 'Wohin gehst du?',
    accept: [
      'Waar ga je naartoe?',
      'Waar ga jij naartoe?',
      'Waar ga je heen?',
      'Waar ga jij heen?',
      'Waarheen ga je?',
      'Waarheen ga jij?',
    ],
    withoutPart: 'Waar ga je?',
    part: 'naartoe',
  },
]

export function splitQuestionById(id: string): SplitQuestion {
  const q = SPLIT_QUESTIONS.find((x) => x.id === id)
  if (!q) throw new Error(`unknown question ${id}`)
  return q
}

/** A question with a gap for wie, wat or hoe: the false friends. */
export interface Frame {
  readonly id: string
  /** The Dutch question after the question word. */
  readonly rest: string
  readonly german: string
  readonly answer: 'wie' | 'wat' | 'hoe'
}

export const FRAME_OPTIONS = ['wie', 'wat', 'hoe'] as const

export const FRAMES: readonly Frame[] = [
  { id: 'heet', rest: 'heet je?', german: 'Wie heisst du?', answer: 'hoe' },
  { id: 'oud', rest: 'oud ben je?', german: 'Wie alt bist du?', answer: 'hoe' },
  { id: 'gaat', rest: 'gaat het?', german: 'Wie geht es?', answer: 'hoe' },
  { id: 'laat', rest: 'laat is het?', german: 'Wie spät ist es?', answer: 'hoe' },
  { id: 'wie-dat', rest: 'is dat?', german: 'Wer ist das?', answer: 'wie' },
  { id: 'wie-ben', rest: 'ben jij?', german: 'Wer bist du?', answer: 'wie' },
  { id: 'wie-woont', rest: 'woont hier?', german: 'Wer wohnt hier?', answer: 'wie' },
  { id: 'wat-dat', rest: 'is dat?', german: 'Was ist das?', answer: 'wat' },
  { id: 'wat-drink', rest: 'drink je?', german: 'Was trinkst du?', answer: 'wat' },
]

export function frameById(id: string): Frame {
  const f = FRAMES.find((x) => x.id === id)
  if (!f) throw new Error(`unknown frame ${id}`)
  return f
}

// Questions (nl.word-order.questions) ------------------------------------------------

export interface Question {
  readonly id: string
  readonly german: string
  /** Question word(s) in front; empty for a yes/no question. */
  readonly qword: readonly string[]
  readonly verb: string
  readonly subject: readonly string[]
  readonly rest: readonly string[]
  /** The verb as in a statement (je woont): the form a student may keep. */
  readonly statementVerb: string
  /** Further distractor tiles (German words). */
  readonly others: readonly string[]
  /** More accepted typed answers besides the je/jij and naartoe/heen variants. */
  readonly alsoTyped?: readonly string[]
  /** More accepted tile sentences (words left over are allowed). */
  readonly alsoTiles?: readonly (readonly string[])[]
}

const q = (
  id: string,
  german: string,
  qword: string[],
  verb: string,
  subject: string[],
  rest: string[],
  statementVerb: string,
  others: string[],
  extra: Partial<Pick<Question, 'alsoTyped' | 'alsoTiles'>> = {},
): Question => ({ id, german, qword, verb, subject, rest, statementVerb, others, ...extra })

/** Yes/no questions: the verb first. */
export const YES_NO: readonly Question[] = [
  q('woon', 'Wohnst du in Utrecht?', [], 'woon', ['je'], ['in', 'Utrecht'], 'woont', ['wohnst']),
  q('werk', 'Arbeitest du hier?', [], 'werk', ['je'], ['hier'], 'werkt', ['du']),
  q('spreek', 'Sprichst du Deutsch?', [], 'spreek', ['je'], ['Duits'], 'spreekt', ['Deutsch']),
  q('honger', 'Hast du Hunger?', [], 'heb', ['je'], ['honger'], 'hebt', ['Hunger']),
  q('moe', 'Bist du müde?', [], 'ben', ['je'], ['moe'], 'bent', ['du']),
  q('kaas', 'Isst du gern Käse?', [], 'eet', ['je'], ['graag', 'kaas'], 'eet', ['gern', 'eten']),
  q('spelen', 'Spielt ihr draussen?', [], 'spelen', ['jullie'], ['buiten'], 'spelen', [
    'speelt',
    'ihr',
  ]),
  q('u', 'Wohnen Sie in Zürich?', [], 'woont', ['u'], ['in', 'Zürich'], 'woont', ['wonen', 'Sie']),
]

/** Question-word questions with one question word, then verb and subject. */
export const WH_SIMPLE: readonly Question[] = [
  q('heet', 'Wie heisst du?', ['hoe'], 'heet', ['je'], [], 'heet', ['wie', 'heten']),
  q('waar-woon', 'Wo wohnst du?', ['waar'], 'woon', ['je'], [], 'woont', ['wo']),
  q('doe', 'Was machst du?', ['wat'], 'doe', ['je'], [], 'doet', ['was']),
  q('drink', 'Was trinkst du?', ['wat'], 'drink', ['je'], [], 'drinkt', ['was']),
  q('wie-dat', 'Wer ist das?', ['wie'], 'is', ['dat'], [], 'is', ['wer', 'hoe']),
  q(
    'waarom',
    'Warum lernst du Niederländisch?',
    ['waarom'],
    'leer',
    ['je'],
    ['Nederlands'],
    'leert',
    ['warum'],
  ),
  q('anna', 'Wo arbeitet Anna?', ['waar'], 'werkt', ['Anna'], [], 'werkt', ['wo', 'werken']),
  q('eet', 'Was isst er?', ['wat'], 'eet', ['hij'], [], 'eet', ['was', 'eten']),
  q('bus', 'Wann kommt der Bus?', ['wanneer'], 'komt', ['de', 'bus'], [], 'komt', [
    'wann',
    'komen',
  ]),
]

/** Harder ones: two-part question words, hoe with an adjective, welke, hoeveel. */
export const WH_HARD: readonly Question[] = [
  q('vandaan', 'Woher kommst du?', ['waar'], 'kom', ['je'], ['vandaan'], 'komt', ['woher', 'aus'], {
    alsoTyped: ['Waarvandaan kom je?', 'Waarvandaan kom jij?'],
  }),
  q('naartoe', 'Wohin gehst du?', ['waar'], 'ga', ['je'], ['naartoe'], 'gaat', ['wohin', 'gaan'], {
    alsoTyped: ['Waarheen ga je?', 'Waarheen ga jij?'],
  }),
  q('jarig', 'Wann hast du Geburtstag?', ['wanneer'], 'ben', ['je'], ['jarig'], 'bent', [
    'wann',
    'hast',
  ]),
  q('oud', 'Wie alt bist du?', ['hoe', 'oud'], 'ben', ['je'], [], 'bent', ['wie', 'alt']),
  q('laat', 'Wie spät ist es?', ['hoe', 'laat'], 'is', ['het'], [], 'is', ['wie', 'es', 'spät']),
  q('kost', 'Wie viel kostet es?', ['hoeveel'], 'kost', ['het'], [], 'kost', [
    'wie',
    'kosten',
    'viel',
  ]),
  q(
    'gaat',
    'Wie geht es dir?',
    ['hoe'],
    'gaat',
    ['het'],
    ['met', 'je'],
    'gaat',
    ['wie', 'dir', 'gaan'],
    {
      alsoTyped: ['Hoe gaat het?', 'Hoe gaat het met jou?'],
      alsoTiles: [['hoe', 'gaat', 'het']],
    },
  ),
  q(
    'kleur',
    'Welche Farbe hat das Velo?',
    ['welke', 'kleur'],
    'heeft',
    ['de', 'fiets'],
    [],
    'heeft',
    ['welche', 'hebben', 'welk'],
  ),
  q('school', 'Wie kommst du zur Schule?', ['hoe'], 'kom', ['je'], ['naar', 'school'], 'komt', [
    'wie',
    'zur',
  ]),
]

export const QUESTIONS: readonly Question[] = [...YES_NO, ...WH_SIMPLE, ...WH_HARD]

export function questionById(id: string): Question {
  const x = QUESTIONS.find((y) => y.id === id)
  if (!x) throw new Error(`unknown question ${id}`)
  return x
}

/** The question's words in the right order. */
export const questionWords = (x: Question): string[] => [
  ...x.qword,
  x.verb,
  ...x.subject,
  ...x.rest,
]

/** The accepted typed answers: je and jij, naartoe and heen. */
export function typedAnswers(x: Question): string[] {
  const words = questionWords(x)
  const base = asSentence(words, '?')
  const out = [base]
  const add = (s: string) => {
    if (!out.includes(s)) out.push(s)
  }
  if (x.subject.includes('je')) {
    const subject = x.subject.map((w) => (w === 'je' ? 'jij' : w))
    add(asSentence(questionWords({ ...x, subject }), '?'))
  }
  if (words.includes('naartoe')) {
    for (const s of [...out]) add(s.replace('naartoe', 'heen'))
  }
  for (const s of x.alsoTyped ?? []) add(s)
  return out
}
