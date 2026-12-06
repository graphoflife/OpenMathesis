/**
 * Messages of nl.greetings, German only (the pack declares `locales:
 * ['de-CH']`). Dutch words come in as arguments marked with `t.foreign`, so
 * the Dutch voice reads them. Swiss spelling: never ß.
 */
import { NO_MESSAGES, type Messages } from '@openmathesis/pack-sdk'

const W = 'nl.greetings.words'
const S = 'nl.greetings.sentences'

export const messages: Messages = {
  ...NO_MESSAGES,
  'de-CH': {
    [`${W}.prompt`]: 'Wie heisst «{german}» auf Niederländisch? Schreib den Artikel dazu.',
    [`${W}.prompt.spoken`]: 'Wie heisst {german} auf Niederländisch? Schreib den Artikel dazu.',
    [`${W}.hint.related`]:
      'Denk an das deutsche Wort: Viele niederländische Wörter sind mit ihm verwandt.',
    [`${W}.hint.article`]: 'Der Artikel ist {article}.',
    [`${W}.feedback.german`]: 'Das ist noch das deutsche Wort. Wie heisst es auf Niederländisch?',
    [`${W}.step.articles`]:
      'Niederländisch hat zwei Artikel: «de» für die meisten Wörter, «het» für einige andere. Dieses Wort hat {article}.',
    [`${W}.step.answer`]: '«{german}» heisst {dutch}.',
    [`${S}.prompt`]: 'Bau den Satz auf Niederländisch: «{german}»',
    [`${S}.prompt.spoken`]: 'Bau den Satz auf Niederländisch: {german}',
    [`${S}.feedback.german`]:
      '«{word}» ist ein deutsches Wort. Welches niederländische gehört an seinen Platz?',
    [`${S}.step.note`]: '{note}',
    [`${S}.step.answer`]: '«{german}» heisst {dutch}',
    // Lessons
    'nl.greetings.cards.lesson.explain':
      'Die ersten Wörter lernst du mit Bild und Klang: {huis}, {hond}, {appel}. Schau dir die Karten an und sprich jedes Wort laut nach.',
    'nl.greetings.cards.lesson.articles':
      'Niederländisch hat nur zwei Artikel: {de} für die meisten Wörter, {het} für einige andere. Lerne den Artikel immer mit: {hetHuis}, {deAppel}.',
    [`${W}.lesson.explain`]:
      'Aus «der» und «die» wird {de}: {deHond}. «Das» wird oft {het}: {hetHuis}. Aber nicht immer, darum lernst du den Artikel mit dem Wort.',
    [`${W}.lesson.bridge`]:
      'Viele Wörter sind mit dem Deutschen verwandt: Haus → {huis}, Hund → {hond}, Milch → {melk}. Ein doppelter Vokal macht ihn lang: {brood}.',
    [`${W}.lesson.practice`]: 'Jetzt du: Schreib das Wort mit Artikel.',
    [`${S}.lesson.explain`]:
      'Ein paar Sätze brauchst du sofort: {name} {live} {bye} Nach «ik» steht die Stammform des Verbs.',
    [`${S}.lesson.order`]:
      'Die Wortstellung ist wie im Deutschen: Das Verb steht an zweiter Stelle. {inUtrecht} heisst «In Utrecht wohne ich»; {ik} und {woon} tauschen den Platz.',
    [`${S}.lesson.practice`]: 'Jetzt du: Bau den Satz.',

    // Summary
    'nl.greetings.summary.h-articles': 'Wörter und Artikel',
    'nl.greetings.summary.articles':
      'Zwei Artikel: {de} für die meisten Wörter (und alle Mehrzahlen), {het} für eine Minderheit. Immer mit dem Wort lernen: {hetHuis}.',
    'nl.greetings.summary.bridge':
      'Das Deutsche hilft: Haus → {huis}, Hund → {hond}, Milch → {melk}. Aber auch der deutsche Artikel führt nicht immer richtig.',
    'nl.greetings.summary.h-phrases': 'Sätze',
    'nl.greetings.summary.phrases':
      'Feste Sätze: {name} (Ich heisse Anna.) {bye} (Auf Wiedersehen!) {how} (Wie geht es dir?) {live} (Ich wohne in Utrecht.)',
    'nl.greetings.summary.order': 'Das Verb steht an zweiter Stelle, wie im Deutschen: {inUtrecht}',
    'nl.greetings.summary.h-words': 'Wörter',
    'nl.greetings.summary.w.article': 'der Artikel',
    'nl.greetings.summary.w.word': 'das Wort',
    'nl.greetings.summary.w.sentence': 'der Satz',

    // Uses
    'nl.greetings.use.everyday.who': 'Im Alltag',
    'nl.greetings.use.everyday':
      'Du ziehst nach Utrecht und triffst die Nachbarin. Du stellst dich vor: {s1} {s2} Und du fragst: {q}',
    'nl.greetings.use.shop.who': 'Eine Detailhandelsfachfrau',
    'nl.greetings.use.shop':
      'Eine Kundin aus den Niederlanden hat bezahlt und geht. Die Verkäuferin verabschiedet sich freundlich: {s}',
  },
}
