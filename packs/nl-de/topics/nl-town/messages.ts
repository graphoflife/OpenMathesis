/**
 * Messages of nl.town, German only (the pack declares `locales: ['de-CH']`).
 * Dutch words are marked for the Dutch voice: inline with `nl(…)`, or as
 * arguments marked with `t.foreign`. Swiss spelling: never ß.
 */
import { inLanguage, NO_MESSAGES, type Messages } from '@openmathesis/pack-sdk'
import { NL } from '../../src/dutch.ts'

const C = 'nl.town.cards'
const W = 'nl.town.words'
const P = 'nl.town.phrases'
const S = 'nl.town.summary'

const nl = (s: string) => inLanguage(NL, s)

export const messages: Messages = {
  ...NO_MESSAGES,
  'de-CH': {
    // Cards
    [`${C}.lesson.explain`]: `Viele Stadtwörter kennst du schon: ${nl('het hotel')}, ${nl('het park')}, ${nl('het museum')}, ${nl('de markt')}, ${nl('de kerk')}. Lerne jedes Wort mit seinem Artikel.`,
    [`${C}.lesson.false-friends`]: `Achtung: ${nl('de winkel')} ist der Laden, nicht der Winkel, und ${nl('het station')} ist der Bahnhof.`,
    [`${C}.lesson.practice`]: 'Jetzt du: Welches Wort passt zum Bild?',

    // Words
    [`${W}.prompt`]: 'Schreib auf Niederländisch mit Artikel: «{german}»',
    [`${W}.prompt.spoken`]: 'Schreib auf Niederländisch mit Artikel: {german}',
    [`${W}.hint.related`]: 'Denk an «{german}»: Das niederländische Wort ist damit verwandt.',
    [`${W}.hint.new`]: 'Dieses Wort sieht anders aus als im Deutschen. Es beginnt mit {first}.',
    [`${W}.hint.article-de`]: `Der Artikel ist ${nl('de')}, wie bei den meisten Wörtern.`,
    [`${W}.hint.article-het`]: `Der Artikel ist ${nl('het')}, wie im Deutschen ein «das»-Wort.`,
    [`${W}.hint.article-trap`]:
      'Achtung: Hier passt der Artikel nicht zum Deutschen. Er ist {article}.',
    [`${W}.feedback.german-gender`]:
      'Im Deutschen heisst es «{german}», auf Niederländisch aber {dutch}. Der Artikel folgt hier nicht dem Deutschen.',
    [`${W}.feedback.german-word`]:
      'Das ist noch das deutsche Wort. Wie heisst es auf Niederländisch?',
    [`${W}.feedback.german-spelling`]: `Fast: Das ist die deutsche Schreibweise. Sprich das Wort niederländisch: ${nl('ij')} statt «ei», ${nl('ui')} für einen Laut ohne deutschen Buchstaben, lange Vokale doppelt.`,
    [`${W}.feedback.vowel-length`]: `Der Vokal ist lang: In einer geschlossenen Silbe schreibt man ihn doppelt, ${nl('straat')}, ${nl('apotheek')}, ${nl('bioscoop')}. Der u-Laut ist ${nl('oe')}: ${nl('stoep')}.`,
    [`${W}.step.article-de`]: `Das Wort hat ${nl('de')}, wie die meisten niederländischen Wörter.`,
    [`${W}.step.article-het`]: `Das Wort ist ein ${nl('het')}-Wort, wie im Deutschen ein «das»-Wort.`,
    [`${W}.step.article-trap`]: 'Im Deutschen «{german}», auf Niederländisch aber {article}.',
    [`${W}.step.answer`]: '«{german}» heisst {dutch}.',
    [`${W}.step.fact`]: '{fact}',
    [`${W}.lesson.explain`]: `Schreib das Wort immer mit Artikel. Fast alles hat ${nl('de')}: ${nl('de stad')}, ${nl('de straat')}, ${nl('de winkel')}, ${nl('de kerk')}.`,
    [`${W}.lesson.het`]: `${nl('het')} haben ${nl('het dorp')}, ${nl('het hotel')}, ${nl('het geld')}, aber auch Wörter, die im Deutschen «der» oder «die» haben: ${nl('het station')} (der Bahnhof), ${nl('het park')}, ${nl('het plein')} (der Platz), ${nl('het postkantoor')} (die Post). Umgekehrt: ${nl('de auto')}, ${nl('de bioscoop')} (das Kino).`,
    [`${W}.lesson.spelling`]: `Die Schreibung folgt dem Klang: ${nl('ij')} klingt wie «ei» (${nl('de prijs')}), lange Vokale stehen doppelt (${nl('de straat')}, ${nl('de apotheek')}). Oft wird aus «ss» ein «t» und aus «ch» ein «k»: Strasse, ${nl('straat')}; Kirche, ${nl('kerk')}.`,
    [`${W}.lesson.practice`]: 'Jetzt du: Schreib das Wort mit Artikel.',

    // Phrases
    [`${P}.prompt.build`]: 'Bau den Satz auf Niederländisch: «{german}»',
    [`${P}.prompt.build.spoken`]: 'Bau den Satz auf Niederländisch: {german}',
    [`${P}.prompt.write`]: 'Schreib auf Niederländisch: «{german}»',
    [`${P}.prompt.write.spoken`]: 'Schreib auf Niederländisch: {german}',
    [`${P}.hint.start`]: 'Der Satz hat {count} Wörter und beginnt mit {first}.',
    [`${P}.hint.note`]: '{note}',
    [`${P}.feedback.german-order`]:
      'Prüf jedes Wort und seinen Platz: «{word}» ist deutsch, oder die Wörter stehen nicht in der niederländischen Reihenfolge.',
    [`${P}.feedback.pronoun-verb`]: `Pronomen und Verb passen nicht zusammen: ${nl('u heeft')}, ${nl('heeft u')}, ${nl('wilt u')}; aber ${nl('je hebt')}, ${nl('heb je')}, ${nl('wil je')}.`,
    [`${P}.feedback.separable-af`]: `${nl('afslaan')} ist trennbar wie «abbiegen»: Der Befehl ist der Stamm ${nl('sla')} ohne «t», und ${nl('af')} geht ans Ende: ${nl('Sla links af.')}`,
    [`${P}.feedback.separable-dicht`]: `${nl('dichtgaan')} ist trennbar wie «zugehen»: Das Verb ${nl('gaat')} steht vorne, ${nl('dicht')} ganz am Ende: ${nl('Hoe laat gaat de winkel dicht?')}`,
    [`${P}.feedback.false-friend`]: `${nl('rennen')} heisst rennen. Zu Fuss gehen heisst ${nl('lopen')}: ${nl('Het is vijf minuten lopen.')}`,
    [`${P}.step.note`]: '{note}',
    [`${P}.step.answer`]: '«{german}» heisst {dutch}',
    [`${P}.lesson.explain`]: `Nach dem Weg fragst du mit ${nl('Waar is …?')} oder höflich ${nl('Pardon, weet u waar het station is?')} Die Antwort kommt oft als Weg: ${nl('Ga rechtdoor. Sla links af. Het is naast de kerk.')}`,
    [`${P}.lesson.imperative`]: `Der Befehl ist nur der Verbstamm, ohne Pronomen und für ${nl('u')} und ${nl('je')} gleich: ${nl('Ga')}, ${nl('Neem')}, ${nl('Sla')}. Bei ${nl('afslaan')} geht ${nl('af')} ans Ende wie «ab» bei abbiegen.`,
    [`${P}.lesson.shop`]: `Drei Sätze für jeden Einkauf: ${nl('Wat kost dit?')} ${nl('Dat is te duur.')} ${nl('Ik neem deze.')} Bezahlen mit Karte: ${nl('Kan ik met de pin betalen?')}`,
    [`${P}.lesson.practice`]: 'Jetzt du: Bau den Satz aus den Wörtern.',

    // Summary
    [`${S}.h-words`]: 'Wörter mit Artikel',
    [`${S}.words`]: `Viele Stadtwörter sind mit dem Deutschen verwandt: ${nl('de stad')}, ${nl('het dorp')}, ${nl('de kerk')}, ${nl('de brug')}, ${nl('de apotheek')}. Andere sind neu: ${nl('de winkel')} (Laden), ${nl('het plein')} (Platz), ${nl('de bioscoop')} (Kino).`,
    [`${S}.rule-het`]: `Fast alles hat ${nl('de')}. ${nl('het')} haben: ${nl('het station')}, ${nl('het postkantoor')}, ${nl('het plein')}, ${nl('het park')}, ${nl('het stoplicht')}, ${nl('het cadeau')}, ${nl('het geld')}, ${nl('het hotel')}, ${nl('het restaurant')}, ${nl('het museum')}, ${nl('het café')}, ${nl('het ziekenhuis')}, ${nl('het dorp')}, ${nl('het verkeer')}.`,
    [`${S}.traps`]: `Artikelfallen: ${nl('het station')} (der Bahnhof), ${nl('het park')} (der Park), ${nl('het plein')} (der Platz), ${nl('de auto')} (das Auto), ${nl('de bioscoop')} (das Kino), ${nl('de winkel')} (das Geschäft).`,
    [`${S}.h-spelling`]: 'Schreibung',
    [`${S}.spelling`]: `Aus «dt» wird «d» (${nl('stad')}), aus «ss» ein «t» (${nl('straat')}), aus «ch» ein «k» (${nl('kerk')}). ${nl('ij')} klingt wie «ei»: ${nl('de prijs')}. Ein langer Vokal steht doppelt: ${nl('de apotheek')}, ${nl('de bioscoop')}.`,
    [`${S}.h-way`]: 'Nach dem Weg fragen',
    [`${S}.way`]: `${nl('Waar is het station?')} ${nl('Hoe kom ik bij de markt?')} Antworten: ${nl('Ga rechtdoor.')} ${nl('Sla links af.')} ${nl('Het is naast de kerk.')} ${nl('Het is niet ver.')}`,
    [`${S}.rule-imperative`]: `Der Befehl ist der Verbstamm ohne Pronomen: ${nl('Ga')}, ${nl('Neem')}, ${nl('Sla')}. Bei ${nl('afslaan')} steht ${nl('af')} am Ende: ${nl('Sla rechts af.')}`,
    [`${S}.h-shop`]: 'Im Laden',
    [`${S}.shop`]: `${nl('Wat kost dit?')} ${nl('Dat is te duur.')} ${nl('Ik kijk alleen even.')} ${nl('Ik neem deze.')} Mit ${nl('u')} fragt man ${nl('Heeft u …?')}, mit ${nl('je')} ${nl('Heb je …?')}`,
    [`${S}.w-rechtdoor`]: 'geradeaus',
    [`${S}.w-links`]: 'links, rechts',
    [`${S}.w-goedkoop`]: 'günstig, billig',
    [`${S}.w-duur`]: 'teuer',
    [`${S}.w-dicht`]: 'offen, geschlossen',
    [`${S}.w-lopen`]: 'zu Fuss gehen (nicht rennen)',
    [`${S}.w-pinnen`]: 'mit Karte zahlen',

    // Uses
    'nl.town.use.utrecht.who': 'Unterwegs in den Niederlanden',
    'nl.town.use.utrecht.said': `Am ersten Morgen in Utrecht fragst du eine Passantin: ${nl('Pardon, weet u waar de supermarkt is?')} Sie sagt: ${nl('Ga rechtdoor en sla links af. Het is vijf minuten lopen.')} Das sind etwa 400 Meter.`,
    'nl.town.use.shop.who': 'Detailhandelsfachfrau EFZ',
    'nl.town.use.shop.said': `Ein Tourist aus den Niederlanden kauft in Basel einen Schal für 29.90 Franken. Er fragt ${nl('Kan ik met de pin betalen?')}, und du fragst am Ende: ${nl('Wilt u de bon?')}`,
  },
}
