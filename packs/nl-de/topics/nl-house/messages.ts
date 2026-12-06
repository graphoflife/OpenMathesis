/**
 * Messages of nl.house, German only (the pack declares `locales: ['de-CH']`).
 * Dutch words come in as arguments marked with `t.foreign`, so the Dutch
 * voice reads them. Swiss spelling: never ß.
 */
import { NO_MESSAGES, type Messages } from '@openmathesis/pack-sdk'

const C = 'nl.house.cards'
const W = 'nl.house.words'
const K = 'nl.house.summary'
const U = 'nl.house.use'

export const messages: Messages = {
  ...NO_MESSAGES,
  'de-CH': {
    [`${W}.prompt`]: 'Schreib auf Niederländisch, mit Artikel: «{german}»',
    [`${W}.prompt.spoken`]: 'Schreib auf Niederländisch, mit Artikel: {german}',
    [`${W}.hint.note`]: '{note}',
    [`${W}.hint.article`]: 'Der Artikel ist {article}.',
    [`${W}.hint.parts`]:
      'Das Wort setzt sich aus {first} und {last} zusammen, und der letzte Teil gibt den Artikel: {article}.',
    [`${W}.feedback.german-gender`]:
      'Im Deutschen heisst es «{german}», auf Niederländisch aber {dutch}. Der Artikel muss mit dem Wort gelernt werden.',
    [`${W}.feedback.german-word`]:
      'Das ist noch das deutsche Wort. Wie heisst es auf Niederländisch?',
    [`${W}.feedback.false-friend`]:
      'Das deutsche Wort sieht ähnlich aus, bedeutet aber etwas anderes. {note}',
    [`${W}.feedback.german-spelling`]: 'Fast: So schreibt man den Laut auf Deutsch. {note}',
    [`${W}.feedback.vowel-length`]:
      'Fast: Achte auf den Vokal, denn ein langer Vokal wird hier mit zwei Buchstaben geschrieben.',
    [`${W}.feedback.compound-space`]:
      'Zusammengesetzte Wörter schreibt man auch auf Niederländisch zusammen, ohne Leerschlag.',
    [`${W}.step.note`]: '{note}',
    [`${W}.step.parts`]:
      'Zusammengesetzt aus {first} und {last}, als ein Wort: Der letzte Teil gibt den Artikel.',
    [`${W}.step.plural`]: 'Mehrzahl: {plural}.',
    [`${W}.step.answer`]: '«{german}» heisst {dutch}.',
    [`${C}.lesson.explain`]:
      'Lerne jedes Wort mit seinem Artikel: {ex1}, {ex2}, {ex3}. Viele Wörter sind mit dem Deutschen verwandt: Aus «au» wird «ui», aus «ü» wird «eu».',
    [`${C}.lesson.practice`]: 'Jetzt du: Welches Wort gehört zum Bild?',
    [`${W}.lesson.explain`]:
      'Zusammengesetzte Wörter schreibt man wie im Deutschen in einem Wort, und der Artikel kommt vom letzten Teil: {ex1} → {ex2}. Achtung, falsche Freunde: {ex3} heisst Fenster, {ex4} heisst Zimmer.',
    [`${W}.lesson.practice`]: 'Jetzt du: Schreib das Wort mit Artikel.',
    [`${K}.h-cards`]: 'Zimmer und Möbel',
    [`${K}.pairs`]:
      'Jedes Wort wird mit seinem Artikel gelernt. Die meisten Wörter haben {de}, einige {het}: {ex1}, {ex2}, {ex3}.',
    [`${K}.gender`]:
      'Der deutsche Artikel hilft nicht: «das Zimmer» heisst {ex1}, «der Balkon» heisst {ex2}.',
    [`${K}.h-words`]: 'Brücken und Fallen',
    [`${K}.bridges`]:
      'Lautwechsel vom Deutschen: «Haus» → {ex1}, «Tür» → {ex2}, «Stuhl» → {ex3}, «Mauer» → {ex4}.',
    [`${K}.compounds`]:
      'Zusammengesetzte Wörter sind ein Wort, der Artikel kommt vom letzten Teil: {ex1} + {ex2} → {ex3}.',
    [`${K}.false-friends`]:
      'Falsche Freunde: {ex1} heisst Fenster (nicht Rahmen), {ex2} heisst Zimmer (nicht Kammer).',
    [`${K}.frame`]: 'Zum Zeigen: {ex1} (Das ist die Küche.) {ex2} (Wo ist der Schlüssel?)',
    [`${K}.h-list`]: 'Die Wörter',
    [`${U}.visit.who`]: 'Im Alltag',
    [`${U}.visit.said`]:
      'Du suchst eine Wohnung in den Niederlanden. In der Anzeige steht: {ex1} Mit den Wörtern zum Haus weisst du, was dich erwartet.',
    [`${U}.bathroom.who`]: 'Ein Sanitärinstallateur EFZ',
    [`${U}.bathroom.said`]:
      'Eine niederländische Kundin zeigt dir, was im Bad tropft: {ex1} Du weisst sofort, wohin du schauen musst.',
  },
}
