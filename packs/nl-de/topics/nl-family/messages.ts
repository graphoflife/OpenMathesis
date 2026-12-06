/**
 * Messages of nl.family, German only (the pack declares `locales: ['de-CH']`).
 * Dutch words come in as arguments marked with `t.foreign`, so the Dutch
 * voice reads them. Swiss spelling: never ß.
 */
import { NO_MESSAGES, type Messages } from '@openmathesis/pack-sdk'

const C = 'nl.family.cards'
const W = 'nl.family.words'
const K = 'nl.family.summary'
const U = 'nl.family.use'

export const messages: Messages = {
  ...NO_MESSAGES,
  'de-CH': {
    [`${W}.prompt`]: 'Schreib auf Niederländisch, mit Artikel: «{german}»',
    [`${W}.prompt.spoken`]: 'Schreib auf Niederländisch, mit Artikel: {german}',
    [`${W}.hint.note`]: '{note}',
    [`${W}.hint.de`]: 'Der Artikel ist {article}, wie bei fast allen Wörtern für Menschen.',
    [`${W}.hint.het`]:
      'Der Artikel ist {article}: eines der wenigen sächlichen Wörter für Menschen.',
    [`${W}.feedback.german-gender`]:
      'Im Deutschen heisst es «{german}», auf Niederländisch aber {dutch}. Der Artikel muss mit dem Wort gelernt werden.',
    [`${W}.feedback.german-word`]:
      'Das ist noch das deutsche Wort. Das niederländische ist mit ihm verwandt: Wie heisst es?',
    [`${W}.feedback.german-spelling`]: 'Fast: So schreibt man das Wort auf Deutsch. {note}',
    [`${W}.feedback.vowel-length`]:
      'Fast: Ein langer Vokal vor einem Konsonanten am Silbenende wird doppelt geschrieben.',
    [`${W}.feedback.vowel`]: 'Fast: Achte auf den Vokal. {note}',
    [`${W}.step.note`]: '{note}',
    [`${W}.step.answer`]: '«{german}» heisst {dutch}.',
    [`${W}.step.plural`]: 'Mehrzahl: {plural}.',
    [`${W}.step.plural-only`]: 'Das Wort gibt es nur in der Mehrzahl.',
    [`${C}.lesson.explain`]:
      'Lerne jedes Wort mit seinem Artikel, als Paar: {ex1}, {ex2}. Fast alle Wörter für Menschen haben {de}; sächlich mit {het} sind nur {ex3}, {ex4} und {ex5}.',
    [`${C}.lesson.practice`]: 'Jetzt du: Welches Wort gehört zum Bild?',
    [`${W}.lesson.explain`]:
      'Viele Wörter sind mit dem Deutschen verwandt: «Vater» wird {ex1}, «Mutter» wird {ex2}, «Frau» wird {ex3}. Den Artikel liest du nicht am deutschen Wort ab: «die Familie» ist {ex4}, «das Baby» ist {ex5}.',
    [`${W}.lesson.practice`]: 'Jetzt du: Schreib das Wort mit Artikel.',
    [`${K}.h-cards`]: 'Wörter für Menschen',
    [`${K}.pairs`]:
      'Ein Wort wird immer mit seinem Artikel gelernt. Fast alle Personenwörter haben {de}. Sächlich mit {het} sind {ex1}, {ex2} und {ex3}, dazu jede Verkleinerung auf «-je».',
    [`${K}.rule`]:
      'Der Artikel kommt nicht vom deutschen Wort: «die Familie» heisst {ex1}, «das Baby» heisst {ex2}.',
    [`${K}.h-words`]: 'Brücken vom Deutschen',
    [`${K}.bridges`]:
      'Viele Wörter sehen deutsch aus: «Vater» → {ex1}, «Tochter» → {ex2}. Typische Wechsel: «au» wird «ou» ({ex3}), «eu» wird «ie» ({ex4}), «sch» fällt weg ({ex5}).',
    [`${K}.traps`]:
      'Achtung: {ex1} heisst Schwester, {ex2} heisst Sohn. {ex3} ist Cousin oder Neffe, {ex4} Cousine oder Nichte. {ex5} ist die Kleinfamilie, {ex6} die ganze Verwandtschaft.',
    [`${K}.frame`]: 'So stellst du jemanden vor: {ex1} (Das ist meine Mutter.)',
    [`${K}.h-list`]: 'Die Wörter',
    [`${U}.introduce.who`]: 'Im Alltag',
    [`${U}.introduce.said`]:
      'Deine neue Nachbarin in Utrecht begrüsst dich im Treppenhaus. Du stellst deine Familie vor: {ex1}',
    [`${U}.kita.who`]: 'Eine Fachfrau Betreuung EFZ',
    [`${U}.kita.said`]:
      'In der Kita betreust du ein Kind aus einer niederländischen Familie. Am Abend holt die Grossmutter es ab und sagt: {ex1} Mit den Familienwörtern weisst du, wer vor dir steht.',
  },
}
