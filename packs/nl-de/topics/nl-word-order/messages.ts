/**
 * Messages of nl.word-order, German only (the pack declares `locales:
 * ['de-CH']`). Dutch words come in as arguments marked with `t.foreign`, so
 * the Dutch voice reads them. Swiss spelling: never ß.
 */
import { NO_MESSAGES, type Messages } from '@openmathesis/pack-sdk'

const V = 'nl.word-order.v2'
const Q = 'nl.word-order.qwords'
const F = 'nl.word-order.questions'
const S = 'nl.word-order.summary'
const U = 'nl.word-order.use'

export const messages: Messages = {
  ...NO_MESSAGES,
  'de-CH': {
    // Verb second
    [`${V}.prompt`]: 'Bau den Satz auf Niederländisch: «{german}»',
    [`${V}.prompt.spoken`]: 'Bau den Satz auf Niederländisch: {german}',
    [`${V}.hint.second`]:
      'Im Aussagesatz steht das Verb an zweiter Stelle, genau wie im Deutschen. Zähl bis zwei.',
    [`${V}.hint.fronted`]:
      'Vorn steht {front}. Dann kommt das Verb {verb} und erst danach das Subjekt {subject}.',
    [`${V}.hint.straight`]:
      'Fang mit dem Subjekt {subject} an; gleich danach kommt das Verb {verb}.',
    [`${V}.hint.coordination`]:
      '{conj} verbindet zwei Sätze und zählt nicht mit: Danach kommt wieder zuerst das Subjekt, dann das Verb.',
    [`${V}.feedback.no-inversion`]:
      'Fast: Wenn {front} vorn steht, kommt zuerst das Verb und dann das Subjekt, wie im Deutschen («Morgen arbeite ich»).',
    [`${V}.feedback.inverted`]:
      'Mit dem Verb vorn wird es eine Frage. Eine Aussage beginnt hier mit dem Subjekt.',
    [`${V}.feedback.inverted-coordination`]:
      '{conj} zählt nicht als Stelle: Danach geht es normal weiter, zuerst das Subjekt, dann das Verb.',
    [`${V}.feedback.german`]:
      '«{word}» ist das deutsche Wort. Auf Niederländisch heisst es {dutch}.',
    [`${V}.feedback.place-before-time`]:
      'Die Reihenfolge stimmt fast. In der Mitte des Satzes kommt die Zeit vor dem Ort: {time} vor {place}.',
    [`${V}.step.straight`]:
      'Das Subjekt {subject} steht vorn, das Verb {verb} an zweiter Stelle, der Rest folgt.',
    [`${V}.step.fronted`]:
      '{front} steht vorn. Das Verb {verb} bleibt an zweiter Stelle, also rückt das Subjekt {subject} hinter das Verb, wie im Deutschen.',
    [`${V}.step.coordination`]:
      '{conj} verbindet zwei Hauptsätze und zählt nicht mit: Im zweiten Satz steht wieder Subjekt, dann Verb.',
    [`${V}.step.time-place`]: 'Zeit vor Ort: {time} steht vor {place}.',
    [`${V}.step.answer`]: '«{german}» heisst {dutch}',
    [`${V}.step.answer.spoken`]: '{german} heisst {dutch}',

    // Question words
    [`${Q}.prompt.word`]:
      'Welches niederländische Fragewort heisst «{german}», wie in «{example}»?',
    [`${Q}.prompt.word.spoken`]:
      'Welches niederländische Fragewort heisst {german}, wie in: {example}',
    [`${Q}.prompt.split`]: 'Frag auf Niederländisch: «{german}»',
    [`${Q}.prompt.split.spoken`]: 'Frag auf Niederländisch: {german}',
    [`${Q}.prompt.choice`]: 'Welches Fragewort fehlt? {gap} («{german}»)',
    [`${Q}.prompt.choice.spoken`]: 'Welches Fragewort fehlt? {gap} Auf Deutsch: {german}',
    [`${Q}.hint.related`]:
      'Viele Fragewörter sehen fast aus wie im Deutschen. Achtung nur bei {wie} und {hoe}.',
    [`${Q}.hint.false-friends`]:
      'Falsche Freunde: {wie} heisst «wer», und deutsch «wie» heisst {hoe}.',
    [`${Q}.hint.letters`]: 'Das Wort hat {count} Buchstaben und beginnt mit «{first}».',
    [`${Q}.hint.split`]:
      '«Woher» und «wohin» sind auf Niederländisch zwei Teile: ein Fragewort vorn und ein Wort am Ende.',
    [`${Q}.hint.split-parts`]: 'Vorn steht {waar} (wo), am Ende {part}.',
    [`${Q}.hint.asks-hoe`]: 'Gefragt ist die Art und Weise (deutsch «wie»).',
    [`${Q}.hint.asks-wie`]: 'Gefragt ist eine Person (deutsch «wer»).',
    [`${Q}.hint.asks-wat`]: 'Gefragt ist eine Sache (deutsch «was»).',
    [`${Q}.feedback.german`]: 'Das ist noch das deutsche Wort. Wie heisst es auf Niederländisch?',
    [`${Q}.feedback.german-wie`]:
      'Falscher Freund: {wie} heisst «wer». Deutsch «wie» ist auf Niederländisch {hoe}.',
    [`${Q}.feedback.wie-for-who`]:
      '{hoe} fragt nach der Art und Weise (deutsch «wie»). Nach einer Person fragt {wie}.',
    [`${Q}.feedback.wat-for-wie`]: '{wat} fragt nach einer Sache. Nach einer Person fragt {wie}.',
    [`${Q}.feedback.woher`]: 'Fast: Dieses Fragewort hat zwei Teile. {part} gehört ans Ende.',
    [`${Q}.step.word`]: '«{german}» heisst {dutch}, zum Beispiel: {example}',
    [`${Q}.step.word.spoken`]: '{german} heisst {dutch}, zum Beispiel: {example}',
    [`${Q}.step.false-friends`]:
      'Merke: {wie} ist «wer», {hoe} ist «wie». Die beiden sind vertauscht.',
    [`${Q}.step.split`]:
      'Deutsch «woher» und «wohin» sind auf Niederländisch zwei Teile: {waar} vorn, {part} ganz am Ende.',
    [`${Q}.step.asks-hoe`]: 'Gefragt ist die Art und Weise: {word} (deutsch «wie»).',
    [`${Q}.step.asks-wie`]: 'Gefragt ist eine Person: {word} (deutsch «wer»).',
    [`${Q}.step.asks-wat`]: 'Gefragt ist eine Sache: {word} (deutsch «was»).',
    [`${Q}.step.answer`]: '«{german}» heisst {dutch}',
    [`${Q}.step.answer.spoken`]: '{german} heisst {dutch}',

    // Questions
    [`${F}.prompt.tiles`]: 'Bau die Frage auf Niederländisch: «{german}»',
    [`${F}.prompt.tiles.spoken`]: 'Bau die Frage auf Niederländisch: {german}',
    [`${F}.prompt.text`]: 'Frag auf Niederländisch: «{german}»',
    [`${F}.prompt.text.spoken`]: 'Frag auf Niederländisch: {german}',
    [`${F}.hint.yes-no`]: 'Eine Ja/Nein-Frage beginnt mit dem Verb, wie im Deutschen.',
    [`${F}.hint.start-verb`]: 'Fang mit {verb} an, dann das Subjekt.',
    [`${F}.hint.wh`]: 'Fragewort, dann das Verb, dann das Subjekt: wie im Deutschen.',
    [`${F}.hint.start-qword`]: 'Fang mit {qword} an; gleich danach kommt {verb}.',
    [`${F}.feedback.statement-order`]:
      'So ist es eine Aussage. Geschrieben steht in der Frage das Verb vorn: {verb} …',
    [`${F}.feedback.qword-subject-first`]:
      'Nach {qword} kommt zuerst das Verb {verb}, dann das Subjekt.',
    [`${F}.feedback.verb-last`]:
      'So steht das Verb im Nebensatz. In der Frage kommt das Verb direkt nach dem Fragewort.',
    [`${F}.feedback.german-wie`]: 'Falscher Freund: {wie} heisst «wer». Deutsch «wie» ist {hoe}.',
    [`${F}.step.yes-no`]: 'Ja/Nein-Frage: zuerst das Verb {verb}, dann das Subjekt {subject}.',
    [`${F}.step.wh`]:
      'Zuerst das Fragewort {qword}, dann das Verb {verb}, dann das Subjekt {subject}.',
    [`${F}.step.no-t`]:
      'Steht «je» oder «jij» hinter dem Verb, fällt das -t weg: {verb}, aber {statement}.',
    [`${F}.step.split`]: '{part} kommt ganz ans Ende.',
    [`${F}.step.answer`]: '«{german}» heisst {dutch}',
    [`${F}.step.answer.spoken`]: '{german} heisst {dutch}',

    // Lessons
    [`${V}.lesson.explain`]:
      'Im Aussagesatz steht das Verb an zweiter Stelle, genau wie im Deutschen: {ex}',
    [`${V}.lesson.fronted`]:
      'Steht etwas anderes vorn, eine Zeit oder ein Ort, rückt das Subjekt hinter das Verb: {ex1} wird zu {ex2}. Wörter wie {en} und {maar} zählen nicht mit.',
    [`${V}.lesson.practice`]: 'Jetzt du: Bau den Satz aus den Kärtchen.',
    [`${Q}.lesson.explain`]:
      'Die meisten Fragewörter erkennst du sofort: {wat} (was), {waar} (wo), {wanneer} (wann), {waarom} (warum), {hoeveel} (wie viel), {welke} (welche).',
    [`${Q}.lesson.false-friends`]:
      'Zwei falsche Freunde: {wie} heisst «wer», und deutsch «wie» heisst {hoe}. Also: {ex1} (Wer ist das?), {ex2} (Wie heisst du?).',
    [`${Q}.lesson.practice`]: 'Jetzt du.',
    [`${F}.lesson.explain`]: 'Ja/Nein-Fragen beginnen mit dem Verb, wie im Deutschen: {ex}',
    [`${F}.lesson.wh`]:
      'Mit Fragewort: Fragewort, Verb, Subjekt: {ex1} Hinter dem Verb fällt bei «je» das -t weg: {ex2}',
    [`${F}.lesson.practice`]: 'Jetzt du: Bau die Frage.',

    // Summary
    [`${S}.h-v2`]: 'Das Verb an zweiter Stelle',
    [`${S}.v2`]:
      'Im Aussagesatz steht das Verb an Stelle 2, wie im Deutschen. Steht etwas anderes vorn, kommt das Subjekt hinter das Verb: {ex1} / {ex2}',
    [`${S}.v2-more`]:
      '{en}, {maar}, {want} und {of} zählen nicht mit. In der Mitte des Satzes: Zeit vor Ort, {ex}',
    [`${S}.h-qwords`]: 'Fragewörter',
    [`${S}.qwords`]:
      'Achtung, falsche Freunde: {wie} heisst «wer», {hoe} heisst «wie». «Woher» und «wohin» haben zwei Teile: {ex1}, {ex2}',
    [`${S}.h-questions`]: 'Fragen bilden',
    [`${S}.questions`]:
      'Ja/Nein-Frage: Verb zuerst ({ex1}). Mit Fragewort: Fragewort, Verb, Subjekt ({ex2}). Nach dem Verb heisst es «woon je», nicht «woont je».',

    // Uses
    [`${U}.station.who`]: 'Unterwegs in den Niederlanden',
    [`${U}.station.said`]:
      'Am Bahnhof fragst du {q1} oder {q2}. Die Antwort verstehst du besser, wenn du weisst, dass das Verb an zweiter Stelle steht: {a}',
    [`${U}.care.who`]: 'Eine Fachfrau Gesundheit EFZ',
    [`${U}.care.said`]:
      'Eine Patientin aus den Niederlanden spricht kaum Deutsch. Mit ein paar Fragen kommst du weiter: {q1} {q2}',
  },
}
