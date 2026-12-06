/**
 * Messages of nl.negation, German only (the pack declares `locales:
 * ['de-CH']`). Dutch words come in as arguments marked with `t.foreign`, so
 * the Dutch voice reads them. Swiss spelling: never ß.
 */
import { NO_MESSAGES, type Messages } from '@openmathesis/pack-sdk'

const C = 'nl.negation.choice'
const P = 'nl.negation.position'
const S = 'nl.negation.summary'
const U = 'nl.negation.use'

export const messages: Messages = {
  ...NO_MESSAGES,
  'de-CH': {
    // niet or geen
    [`${C}.prompt.choice`]: 'niet oder geen? {gap}',
    [`${C}.prompt.text`]: 'Verneine den Satz: {sentence}',
    [`${C}.hint.test`]:
      'Kannst du «ein» oder gar nichts vor das Nomen setzen? Dann {geen} (kein). Sonst {niet} (nicht).',
    [`${C}.hint.german`]: 'Auf Deutsch: «{german}» Deutsch «kein» ist {geen}, «nicht» ist {niet}.',
    [`${C}.hint.german.spoken`]: 'Auf Deutsch: {german} Deutsch kein ist {geen}, nicht ist {niet}.',
    [`${C}.feedback.niet-for-geen`]:
      '{noun} steht ohne bestimmten Artikel. Dann heisst es {geen}, wie deutsch «kein».',
    [`${C}.feedback.geen-for-niet`]:
      '{geen} steht nur vor einem Nomen ohne Artikel oder mit «een». Hier gibt es keins: {niet}, wie deutsch «nicht».',
    [`${C}.feedback.geen-with-definite`]:
      'Nach «de», «het», «mijn» und bei Namen heisst es {niet}, wie deutsch «nicht».',
    [`${C}.feedback.geen-een`]: '{geen} ersetzt {een}. Es bleibt nur {geen} {noun}.',
    [`${C}.feedback.niet-een`]:
      'Aus {een} wird {geen}, so wie im Deutschen aus «ein» «kein» wird: {geen} {noun}.',
    [`${C}.feedback.german-kein`]:
      '«{kein}» ist Deutsch. Auf Niederländisch heisst es immer {geen}, ohne Endung.',
    [`${C}.step.bare`]: '{noun} steht ohne Artikel: also {geen}, wie deutsch «kein».',
    [`${C}.step.een`]:
      '{een} {noun} wird zu {geen} {noun}: {geen} ersetzt {een}, wie «kein» das «ein».',
    [`${C}.step.verb`]: 'Verneint wird das Verb, es gibt kein Nomen: also {niet}.',
    [`${C}.step.adjective`]: 'Verneint wird ein Adjektiv: also {niet}, und zwar davor.',
    [`${C}.step.place`]: 'Verneint wird eine Orts- oder Richtungsangabe: also {niet}, davor.',
    [`${C}.step.definite`]:
      '{np} ist bestimmt (de, het, mijn oder ein Name): also {niet}, wie deutsch «nicht».',
    [`${C}.step.answer`]: '«{german}» heisst {dutch}',
    [`${C}.step.answer.spoken`]: '{german} heisst {dutch}',

    // Where niet stands
    [`${P}.prompt.tiles`]: 'Bau den Satz auf Niederländisch: «{german}»',
    [`${P}.prompt.tiles.spoken`]: 'Bau den Satz auf Niederländisch: {german}',
    [`${P}.prompt.text`]: 'Verneine mit {niet}: {sentence}',
    [`${P}.hint.what`]:
      'Was wird verneint? Das Verb: {niet} ans Ende. Ein Adjektiv oder ein Ort: {niet} direkt davor. Wie deutsch «nicht».',
    [`${P}.hint.verb`]: 'Hier wird das Verb verneint: {niet} kommt ans Ende.',
    [`${P}.hint.object`]: '{niet} kommt nach {object}.',
    [`${P}.hint.before`]: '{niet} kommt direkt vor {part}.',
    [`${P}.hint.time`]: '{niet} kommt nach {time} und vor {part}.',
    [`${P}.feedback.before-verb`]:
      '{niet} kommt nach dem Verb {verb}, nicht davor, wie deutsch «nicht».',
    [`${P}.feedback.after-place`]:
      'Vor einer Orts- oder Richtungsangabe steht {niet}: {example}, wie «nicht nach Hause».',
    [`${P}.feedback.after-adjective`]:
      '{niet} steht vor dem Adjektiv: {example}, wie «nicht müde».',
    [`${P}.feedback.before-object`]:
      '{niet} kommt nach {object}, wie im Deutschen: «Ich kenne den Mann nicht».',
    [`${P}.feedback.before-time`]: 'Die Zeitangabe {time} kommt vor {niet}.',
    [`${P}.step.verb`]: 'Verneint wird das Verb {verb}: {niet} steht am Ende.',
    [`${P}.step.object`]: '{object} ist ein bestimmtes Objekt: {niet} kommt danach, ans Ende.',
    [`${P}.step.adjective`]: 'Verneint wird das Adjektiv {part}: {niet} steht direkt davor.',
    [`${P}.step.place`]: 'Verneint wird die Ortsangabe {part}: {niet} steht direkt davor.',
    [`${P}.step.time`]: 'Die Zeitangabe {time} bleibt vor {niet}.',
    [`${P}.step.front`]:
      '{front} steht vorn, das Verb an zweiter Stelle, dann das Subjekt; {niet} bleibt am Ende.',
    [`${P}.step.answer`]: '«{german}» heisst {dutch}',
    [`${P}.step.answer.spoken`]: '{german} heisst {dutch}',

    // Lessons
    [`${C}.lesson.explain`]:
      'Wie im Deutschen gibt es zwei Verneinungen: {geen} ist «kein», {niet} ist «nicht». {ex1} {ex2}',
    [`${C}.lesson.test`]:
      'Der Test: Kannst du «ein» oder nichts vor das Nomen setzen? Dann {geen}. Steht «de», «het» oder «mijn» davor, dann {niet}: {ex}. Und {geen} hat nie eine Endung: kein, keine, keinen sind alle {geen}.',
    [`${C}.lesson.practice`]: 'Jetzt du: niet oder geen?',
    [`${P}.lesson.explain`]:
      '{niet} steht meist am Ende, nach dem Verb und dem bestimmten Objekt: {ex1} {ex2}',
    [`${P}.lesson.before`]:
      'Vor einem Adjektiv oder einer Ortsangabe steht {niet} direkt davor: {ex1} {ex2} Eine Zeitangabe kommt vor {niet}: {ex3}',
    [`${P}.lesson.practice`]: 'Jetzt du: Bau den Satz.',

    // Summary
    [`${S}.h-choice`]: 'niet oder geen?',
    [`${S}.choice`]:
      '{geen} ist «kein»: vor einem Nomen ohne Artikel oder mit «een». {niet} ist «nicht»: für alles andere.',
    [`${S}.choice-test`]:
      'Test: Passt «ein» oder nichts vor das Nomen? Dann {geen}. {ex1}, aber {ex2}. {geen} hat nie eine Endung.',
    [`${S}.h-position`]: 'Wo steht niet?',
    [`${S}.position`]:
      'Am Ende, nach Verb, Objekt und Zeitangabe: {ex1} Direkt vor einem Adjektiv oder einer Ortsangabe: {ex2}',
    [`${S}.words-note`]: 'Weitere verneinende Wörter:',

    // Uses
    [`${U}.everyday.who`]: 'Im Alltag in den Niederlanden',
    [`${U}.everyday.said`]:
      'Höflich sagen, was nicht geht: {ex1} oder {ex2} Mit niet und geen kommst du durch viele Gespräche.',
    [`${U}.care.who`]: 'Eine Fachfrau Gesundheit EFZ',
    [`${U}.care.said`]:
      'Ein niederländischer Patient sagt {ex1} oder {ex2} Wer niet und geen versteht, weiss sofort, ob es ihm besser geht.',
  },
}
