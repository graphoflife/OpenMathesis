/**
 * The outline of every generator (levels, answer format), so the app starts without loading them.
 * And the card ids of every deck, for the overview pages (cards collected).
 * Written by `pnpm outline`; do not edit. test/outline.test.ts checks it against the generators.
 */
import type { DeckOutline, GeneratorOutline } from '@openmathesis/pack-sdk'

export const GENERATOR_OUTLINE: readonly GeneratorOutline[] = [
  {
    id: 'nl.greetings.cards.cards',
    skill: 'nl.greetings.cards',
    levels: [
      {
        b: -1.2,
        extended: false,
      },
      {
        b: -0.4,
        extended: false,
      },
      {
        b: 0.4,
        extended: false,
      },
    ],
    format: 'choice',
    choices: 3,
    facts: true,
  },
  {
    id: 'nl.greetings.words.translate',
    skill: 'nl.greetings.words',
    levels: [
      {
        b: -0.8,
        extended: false,
      },
      {
        b: -0.1,
        extended: false,
      },
      {
        b: 0.5,
        extended: false,
      },
    ],
    format: 'text',
    facts: true,
  },
  {
    id: 'nl.greetings.sentences.build',
    skill: 'nl.greetings.sentences',
    levels: [
      {
        b: -0.6,
        extended: false,
      },
      {
        b: 0,
        extended: false,
      },
      {
        b: 0.6,
        extended: false,
      },
    ],
    format: 'tiles',
    facts: false,
  },
  {
    id: 'nl.sounds.letters.spell',
    skill: 'nl.sounds.letters',
    levels: [
      {
        b: -1.2,
        extended: false,
      },
      {
        b: -0.4,
        extended: false,
      },
      {
        b: 0.4,
        extended: false,
      },
      {
        b: 1.2,
        extended: false,
      },
    ],
    format: 'choice',
    choices: 3,
    facts: false,
  },
  {
    id: 'nl.sounds.length.spell',
    skill: 'nl.sounds.length',
    levels: [
      {
        b: -1.2,
        extended: false,
      },
      {
        b: -0.4,
        extended: false,
      },
      {
        b: 0.4,
        extended: false,
      },
      {
        b: 1.2,
        extended: false,
      },
    ],
    format: 'choice',
    choices: 2,
    facts: false,
  },
  {
    id: 'nl.articles.dehet.choose',
    skill: 'nl.articles.dehet',
    levels: [
      {
        b: -1.2,
        extended: false,
      },
      {
        b: -0.4,
        extended: false,
      },
      {
        b: 0.4,
        extended: false,
      },
      {
        b: 1.1,
        extended: false,
      },
    ],
    format: 'choice',
    choices: 2,
    facts: true,
  },
  {
    id: 'nl.articles.rules.choose',
    skill: 'nl.articles.rules',
    levels: [
      {
        b: -1,
        extended: false,
      },
      {
        b: -0.3,
        extended: false,
      },
      {
        b: 0.4,
        extended: false,
      },
      {
        b: 1.1,
        extended: false,
      },
    ],
    format: 'choice',
    choices: 2,
    facts: false,
  },
  {
    id: 'nl.articles.demonstratives.choose',
    skill: 'nl.articles.demonstratives',
    levels: [
      {
        b: -1,
        extended: false,
      },
      {
        b: -0.3,
        extended: false,
      },
      {
        b: 0.4,
        extended: false,
      },
      {
        b: 1.1,
        extended: false,
      },
    ],
    format: 'choice',
    choices: 2,
    facts: false,
  },
  {
    id: 'nl.pronouns.subject.match',
    skill: 'nl.pronouns.subject',
    levels: [
      {
        b: -1.1,
        extended: false,
      },
      {
        b: -0.4,
        extended: false,
      },
      {
        b: 0.3,
        extended: false,
      },
      {
        b: 0.9,
        extended: false,
      },
    ],
    format: 'choice',
    choices: 3,
    facts: true,
  },
  {
    id: 'nl.pronouns.zijn.form',
    skill: 'nl.pronouns.zijn',
    levels: [
      {
        b: -1.1,
        extended: false,
      },
      {
        b: -0.4,
        extended: false,
      },
      {
        b: 0.3,
        extended: false,
      },
      {
        b: 0.9,
        extended: false,
      },
    ],
    format: 'text',
    facts: true,
  },
  {
    id: 'nl.pronouns.hebben.form',
    skill: 'nl.pronouns.hebben',
    levels: [
      {
        b: -1.1,
        extended: false,
      },
      {
        b: -0.4,
        extended: false,
      },
      {
        b: 0.3,
        extended: false,
      },
      {
        b: 0.9,
        extended: false,
      },
    ],
    format: 'text',
    facts: true,
  },
  {
    id: 'nl.plural.en.form',
    skill: 'nl.plural.en',
    levels: [
      {
        b: -1.1,
        extended: false,
      },
      {
        b: -0.4,
        extended: false,
      },
      {
        b: 0.2,
        extended: false,
      },
      {
        b: 0.7,
        extended: false,
      },
      {
        b: 1.2,
        extended: false,
      },
    ],
    format: 'choice',
    choices: 3,
    facts: false,
  },
  {
    id: 'nl.plural.s.form',
    skill: 'nl.plural.s',
    levels: [
      {
        b: -0.9,
        extended: false,
      },
      {
        b: -0.3,
        extended: false,
      },
      {
        b: 0.2,
        extended: false,
      },
      {
        b: 0.7,
        extended: false,
      },
      {
        b: 1.2,
        extended: false,
      },
    ],
    format: 'choice',
    choices: 3,
    facts: false,
  },
  {
    id: 'nl.plural.irregular.form',
    skill: 'nl.plural.irregular',
    levels: [
      {
        b: -0.9,
        extended: false,
      },
      {
        b: -0.2,
        extended: false,
      },
      {
        b: 0.4,
        extended: false,
      },
      {
        b: 1,
        extended: false,
      },
    ],
    format: 'choice',
    choices: 3,
    facts: true,
  },
  {
    id: 'nl.present.stem.basic',
    skill: 'nl.present.stem',
    levels: [
      {
        b: -1.2,
        extended: false,
      },
      {
        b: -0.4,
        extended: false,
      },
      {
        b: 0.4,
        extended: false,
      },
      {
        b: 1.1,
        extended: false,
      },
    ],
    format: 'text',
    facts: false,
  },
  {
    id: 'nl.present.endings.basic',
    skill: 'nl.present.endings',
    levels: [
      {
        b: -1.2,
        extended: false,
      },
      {
        b: -0.5,
        extended: false,
      },
      {
        b: 0.2,
        extended: false,
      },
      {
        b: 0.9,
        extended: false,
      },
    ],
    format: 'choice',
    choices: 3,
    facts: false,
  },
  {
    id: 'nl.present.inversion.basic',
    skill: 'nl.present.inversion',
    levels: [
      {
        b: -1,
        extended: false,
      },
      {
        b: -0.2,
        extended: false,
      },
      {
        b: 0.5,
        extended: false,
      },
      {
        b: 1.2,
        extended: false,
      },
    ],
    format: 'tiles',
    facts: false,
  },
  {
    id: 'nl.word-order.v2.basic',
    skill: 'nl.word-order.v2',
    levels: [
      {
        b: -1.2,
        extended: false,
      },
      {
        b: -0.4,
        extended: false,
      },
      {
        b: 0.4,
        extended: false,
      },
      {
        b: 1.2,
        extended: false,
      },
    ],
    format: 'tiles',
    facts: false,
  },
  {
    id: 'nl.word-order.qwords.basic',
    skill: 'nl.word-order.qwords',
    levels: [
      {
        b: -1.2,
        extended: false,
      },
      {
        b: -0.4,
        extended: false,
      },
      {
        b: 0.4,
        extended: false,
      },
      {
        b: 1.2,
        extended: false,
      },
    ],
    format: 'text',
    facts: true,
  },
  {
    id: 'nl.word-order.questions.basic',
    skill: 'nl.word-order.questions',
    levels: [
      {
        b: -1.2,
        extended: false,
      },
      {
        b: -0.4,
        extended: false,
      },
      {
        b: 0.4,
        extended: false,
      },
      {
        b: 1.2,
        extended: false,
      },
    ],
    format: 'tiles',
    facts: false,
  },
  {
    id: 'nl.negation.choice.basic',
    skill: 'nl.negation.choice',
    levels: [
      {
        b: -1.2,
        extended: false,
      },
      {
        b: -0.4,
        extended: false,
      },
      {
        b: 0.4,
        extended: false,
      },
      {
        b: 1.2,
        extended: false,
      },
    ],
    format: 'choice',
    choices: 2,
    facts: false,
  },
  {
    id: 'nl.negation.position.basic',
    skill: 'nl.negation.position',
    levels: [
      {
        b: -1.2,
        extended: false,
      },
      {
        b: -0.4,
        extended: false,
      },
      {
        b: 0.4,
        extended: false,
      },
      {
        b: 1.2,
        extended: false,
      },
    ],
    format: 'tiles',
    facts: false,
  },
  {
    id: 'nl.numbers.to20.basic',
    skill: 'nl.numbers.to20',
    levels: [
      {
        b: -1.2,
        extended: false,
      },
      {
        b: -0.6,
        extended: false,
      },
      {
        b: 0,
        extended: false,
      },
      {
        b: 0.6,
        extended: false,
      },
      {
        b: 1.2,
        extended: false,
      },
    ],
    format: 'choice',
    choices: 4,
    facts: true,
  },
  {
    id: 'nl.numbers.to1000.basic',
    skill: 'nl.numbers.to1000',
    levels: [
      {
        b: -1.2,
        extended: false,
      },
      {
        b: -0.6,
        extended: false,
      },
      {
        b: 0,
        extended: false,
      },
      {
        b: 0.7,
        extended: false,
      },
      {
        b: 1.3,
        extended: false,
      },
    ],
    format: 'text',
    facts: false,
  },
  {
    id: 'nl.time.days.basic',
    skill: 'nl.time.days',
    levels: [
      {
        b: -1.2,
        extended: false,
      },
      {
        b: -0.6,
        extended: false,
      },
      {
        b: 0,
        extended: false,
      },
      {
        b: 0.6,
        extended: false,
      },
      {
        b: 1.2,
        extended: false,
      },
    ],
    format: 'choice',
    choices: 4,
    facts: true,
  },
  {
    id: 'nl.time.clock.basic',
    skill: 'nl.time.clock',
    levels: [
      {
        b: -1.2,
        extended: false,
      },
      {
        b: -0.6,
        extended: false,
      },
      {
        b: -0.1,
        extended: false,
      },
      {
        b: 0.4,
        extended: false,
      },
      {
        b: 0.8,
        extended: false,
      },
      {
        b: 1.3,
        extended: false,
      },
    ],
    format: 'choice',
    choices: 4,
    facts: false,
  },
  {
    id: 'nl.family.cards.cards',
    skill: 'nl.family.cards',
    levels: [
      {
        b: -1.2,
        extended: false,
      },
      {
        b: -0.4,
        extended: false,
      },
      {
        b: 0.4,
        extended: false,
      },
    ],
    format: 'choice',
    choices: 3,
    facts: true,
  },
  {
    id: 'nl.family.words.translate',
    skill: 'nl.family.words',
    levels: [
      {
        b: -1.2,
        extended: false,
      },
      {
        b: -0.6,
        extended: false,
      },
      {
        b: 0,
        extended: false,
      },
      {
        b: 0.6,
        extended: false,
      },
      {
        b: 1.2,
        extended: false,
      },
    ],
    format: 'text',
    facts: true,
  },
  {
    id: 'nl.food.cards.cards',
    skill: 'nl.food.cards',
    levels: [
      {
        b: -1.2,
        extended: false,
      },
      {
        b: -0.4,
        extended: false,
      },
      {
        b: 0.4,
        extended: false,
      },
    ],
    format: 'choice',
    choices: 3,
    facts: true,
  },
  {
    id: 'nl.food.words.translate',
    skill: 'nl.food.words',
    levels: [
      {
        b: -1.2,
        extended: false,
      },
      {
        b: -0.4,
        extended: false,
      },
      {
        b: 0.4,
        extended: false,
      },
      {
        b: 1.1,
        extended: false,
      },
    ],
    format: 'text',
    facts: true,
  },
  {
    id: 'nl.food.phrases.build',
    skill: 'nl.food.phrases',
    levels: [
      {
        b: -1,
        extended: false,
      },
      {
        b: -0.2,
        extended: false,
      },
      {
        b: 0.6,
        extended: false,
      },
    ],
    format: 'tiles',
    facts: false,
  },
  {
    id: 'nl.food.phrases.write',
    skill: 'nl.food.phrases',
    levels: [
      {
        b: 0.2,
        extended: false,
      },
      {
        b: 0.8,
        extended: false,
      },
      {
        b: 1.3,
        extended: false,
      },
    ],
    format: 'text',
    facts: false,
  },
  {
    id: 'nl.house.cards.cards',
    skill: 'nl.house.cards',
    levels: [
      {
        b: -1.2,
        extended: false,
      },
      {
        b: -0.4,
        extended: false,
      },
      {
        b: 0.4,
        extended: false,
      },
    ],
    format: 'choice',
    choices: 3,
    facts: true,
  },
  {
    id: 'nl.house.words.translate',
    skill: 'nl.house.words',
    levels: [
      {
        b: -1.2,
        extended: false,
      },
      {
        b: -0.6,
        extended: false,
      },
      {
        b: 0,
        extended: false,
      },
      {
        b: 0.6,
        extended: false,
      },
      {
        b: 1.2,
        extended: false,
      },
    ],
    format: 'text',
    facts: true,
  },
  {
    id: 'nl.body.cards.cards',
    skill: 'nl.body.cards',
    levels: [
      {
        b: -1.2,
        extended: false,
      },
      {
        b: -0.4,
        extended: false,
      },
      {
        b: 0.4,
        extended: false,
      },
    ],
    format: 'choice',
    choices: 3,
    facts: true,
  },
  {
    id: 'nl.body.words.translate',
    skill: 'nl.body.words',
    levels: [
      {
        b: -1.2,
        extended: false,
      },
      {
        b: -0.6,
        extended: false,
      },
      {
        b: 0,
        extended: false,
      },
      {
        b: 0.6,
        extended: false,
      },
      {
        b: 1.2,
        extended: false,
      },
    ],
    format: 'text',
    facts: true,
  },
]

export const DECK_OUTLINE: readonly DeckOutline[] = [
  {
    id: 'nl.greetings.deck',
    topic: 'nl.greetings',
    skill: 'nl.greetings.cards',
    cards: [
      'nl.card.huis',
      'nl.card.appel',
      'nl.card.school',
      'nl.card.melk',
      'nl.card.hond',
      'nl.card.kat',
      'nl.card.brood',
      'nl.card.fiets',
    ],
  },
  {
    id: 'nl.family.deck',
    topic: 'nl.family',
    skill: 'nl.family.cards',
    cards: [
      'nl.family.card.moeder',
      'nl.family.card.vader',
      'nl.family.card.kind',
      'nl.family.card.baby',
      'nl.family.card.opa',
      'nl.family.card.oma',
      'nl.family.card.jongen',
      'nl.family.card.meisje',
      'nl.family.card.dokter',
      'nl.family.card.leraar',
      'nl.family.card.mens',
      'nl.family.card.gezin',
    ],
  },
  {
    id: 'nl.food.deck',
    topic: 'nl.food',
    skill: 'nl.food.cards',
    cards: [
      'nl.food.card.brood',
      'nl.food.card.kaas',
      'nl.food.card.boter',
      'nl.food.card.melk',
      'nl.food.card.ei',
      'nl.food.card.water',
      'nl.food.card.koffie',
      'nl.food.card.thee',
      'nl.food.card.appel',
      'nl.food.card.peer',
      'nl.food.card.banaan',
      'nl.food.card.sinaasappel',
      'nl.food.card.citroen',
      'nl.food.card.aardbei',
      'nl.food.card.druif',
      'nl.food.card.tomaat',
      'nl.food.card.komkommer',
      'nl.food.card.wortel',
      'nl.food.card.aardappel',
      'nl.food.card.ui',
      'nl.food.card.vis',
      'nl.food.card.soep',
      'nl.food.card.rijst',
      'nl.food.card.ijs',
      'nl.food.card.koek',
      'nl.food.card.taart',
      'nl.food.card.chocolade',
      'nl.food.card.kers',
      'nl.food.card.perzik',
      'nl.food.card.paprika',
      'nl.food.card.erwt',
      'nl.food.card.sla',
      'nl.food.card.champignon',
      'nl.food.card.pasta',
      'nl.food.card.kip',
      'nl.food.card.worst',
      'nl.food.card.sap',
      'nl.food.card.wijn',
      'nl.food.card.bier',
      'nl.food.card.pannenkoek',
      'nl.food.card.patat',
      'nl.food.card.honing',
      'nl.food.card.boterham',
      'nl.food.card.broodje',
    ],
  },
  {
    id: 'nl.house.deck',
    topic: 'nl.house',
    skill: 'nl.house.cards',
    cards: [
      'nl.house.card.huis',
      'nl.house.card.keuken',
      'nl.house.card.toilet',
      'nl.house.card.deur',
      'nl.house.card.stoel',
      'nl.house.card.bed',
      'nl.house.card.lamp',
      'nl.house.card.sleutel',
      'nl.house.card.douche',
      'nl.house.card.bad',
      'nl.house.card.raam',
      'nl.house.card.tuin',
      'nl.house.card.bank',
      'nl.house.card.klok',
      'nl.house.card.brievenbus',
      'nl.house.card.appartement',
      'nl.house.card.spiegel',
      'nl.house.card.televisie',
      'nl.house.card.bel',
      'nl.house.card.plant',
    ],
  },
  {
    id: 'nl.body.deck',
    topic: 'nl.body',
    skill: 'nl.body.cards',
    cards: [
      'nl.body.card.oog',
      'nl.body.card.oor',
      'nl.body.card.neus',
      'nl.body.card.mond',
      'nl.body.card.tand',
      'nl.body.card.tong',
      'nl.body.card.hand',
      'nl.body.card.voet',
      'nl.body.card.arm',
      'nl.body.card.been',
      'nl.body.card.haar',
      'nl.body.card.hart',
      'nl.body.card.vinger',
      'nl.body.card.broek',
      'nl.body.card.jas',
      'nl.body.card.overhemd',
      'nl.body.card.t-shirt',
      'nl.body.card.jurk',
      'nl.body.card.schoen',
      'nl.body.card.sok',
      'nl.body.card.hoed',
      'nl.body.card.handschoen',
      'nl.body.card.sjaal',
      'nl.body.card.bril',
      'nl.body.card.tas',
      'nl.body.card.blouse',
      'nl.body.card.laars',
      'nl.body.card.rood',
      'nl.body.card.blauw',
      'nl.body.card.geel',
      'nl.body.card.groen',
      'nl.body.card.zwart',
      'nl.body.card.wit',
      'nl.body.card.grijs',
      'nl.body.card.bruin',
      'nl.body.card.oranje',
      'nl.body.card.roze',
      'nl.body.card.paars',
    ],
  },
]
