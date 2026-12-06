/**
 * Messages of nl.time, German only (the pack declares `locales: ['de-CH']`).
 * Dutch words come in as arguments marked with `t.foreign`, so the Dutch
 * voice reads them. Swiss spelling: never ß.
 */
import { NO_MESSAGES, type Messages } from '@openmathesis/pack-sdk'

const D = 'nl.time.days'
const C = 'nl.time.clock'
const S = 'nl.time.summary'
const U = 'nl.time.use'

export const messages: Messages = {
  ...NO_MESSAGES,
  'de-CH': {
    // Days and months
    [`${D}.prompt.pick`]: 'Welches Wort heisst «{german}»?',
    [`${D}.prompt.translate`]: 'Wie heisst «{german}» auf Niederländisch?',
    [`${D}.prompt.translate-word`]: 'Wie heisst «{german}» auf Niederländisch?',
    [`${D}.prompt.after`]: 'Welcher Tag kommt nach {day}? Schreib ihn auf Niederländisch.',
    [`${D}.prompt.before`]: 'Welcher Tag kommt vor {day}? Schreib ihn auf Niederländisch.',
    [`${D}.prompt.ordinal`]: 'Wie heisst der {number}. Monat auf Niederländisch?',
    [`${D}.prompt.ordinal.spoken`]: 'Wie heisst der Monat Nummer {number} auf Niederländisch?',
    [`${D}.hint.week`]: 'Die Woche beginnt mit dem Montag. Sag die Tage der Reihe nach auf.',
    [`${D}.hint.german-day`]: 'Auf Deutsch ist es der {german}.',
    [`${D}.hint.dag`]: 'Alle Wochentage enden auf {dag}, wie «-tag».',
    [`${D}.hint.woensdag`]:
      'Der Mittwoch heisst nicht «Mitte der Woche», sondern nach dem Gott Wodan: {part}.',
    [`${D}.hint.first-part`]: 'Der erste Teil ist {part}.',
    [`${D}.hint.months`]:
      'Die Monate sind mit den deutschen verwandt, aber klein geschrieben. Achtung bei Mai, März und den Monaten auf «-ber».',
    [`${D}.hint.ordinal`]: 'Auf Deutsch ist es der {german}.',
    [`${D}.hint.month-spelling`]: 'Das Wort beginnt mit «{start}» und hat {letters} Buchstaben.',
    [`${D}.hint.morgen`]:
      'Achtung, falscher Freund: {morgen} heisst fast immer «morgen» (der Tag nach heute).',
    [`${D}.hint.start`]: 'Das Wort beginnt mit «{first}».',
    [`${D}.hint.related`]:
      'Denk an das deutsche Wort: Viele niederländische Zeitwörter sind verwandt.',
    [`${D}.hint.article`]: 'Der Artikel ist {article}, das Wort beginnt mit «{first}».',
    [`${D}.feedback.german-word`]:
      'Das ist noch das deutsche Wort. Wie heisst es auf Niederländisch?',
    [`${D}.feedback.neighbour`]: 'Das ist der Nachbar. Sag die Reihe von vorn auf: {list}.',
    [`${D}.feedback.morgen-ochtend`]:
      '{morgen} allein heisst «morgen» (der Tag nach heute). Für die Tageszeit sagt man {ochtend}.',
    [`${D}.step.after`]: 'Die Woche der Reihe nach: {list}. Nach {day} kommt der nächste Tag.',
    [`${D}.step.before`]: 'Die Woche der Reihe nach: {list}. Vor {day} kommt der Tag davor.',
    [`${D}.step.ordinal`]: 'Zähl von Januar aus bis {number}.',
    [`${D}.step.days`]: 'Die Wochentage enden auf {dag} und werden klein geschrieben.',
    [`${D}.step.months`]: 'Die Monate werden klein geschrieben.',
    [`${D}.step.morgen`]: 'Die Tageszeit heisst {ochtend}; {morgen} allein ist der Tag nach heute.',
    [`${D}.step.answer`]: '«{german}» heisst {dutch}.',
    [`${D}.lesson.days`]:
      'Die Wochentage enden auf {dag} und werden klein geschrieben: {days}. Neu ist nur {woensdag}, der Tag von Wodan.',
    [`${D}.lesson.months`]:
      'Die Monate sind fast wie im Deutschen, aber klein geschrieben: {months}. Achtung bei {traps}.',
    [`${D}.lesson.words`]:
      'Falscher Freund: {morgen} heisst «morgen» (der Tag nach heute). Der Morgen als Tageszeit ist {ochtend}.',
    [`${D}.lesson.practice`]: 'Jetzt du: Welcher Tag ist das?',

    // Clock
    [`${C}.prompt.choice`]: 'Jemand sagt: {time} Welche Uhrzeit ist das?',
    [`${C}.prompt.write`]: '{question} Schreib die Uhrzeit auf Niederländisch.',
    [`${C}.prompt.tiles`]: '{question} Bau die Antwort aus den Wörtern.',
    [`${C}.hint.full`]: 'Bei vollen Stunden sagt man {uur} dazu, wie «Uhr».',
    [`${C}.hint.half`]:
      'Wie im Deutschen zeigt {half} auf die nächste Stunde: 3.30 Uhr ist {example}.',
    [`${C}.hint.words`]: '«nach» heisst {over}, «vor» heisst {voor}, «Viertel» heisst {kwart}.',
    [`${C}.hint.german`]: 'Auf Deutsch sagt man «{german}».',
    [`${C}.feedback.half-same-hour`]:
      'Wie «halb vier» im Deutschen zeigt {half} auf die nächste Stunde: 3.30 Uhr ist {example}.',
    [`${C}.feedback.over-voor-swap`]:
      '{over} heisst «nach», {voor} heisst «vor». Hier sind die beiden vertauscht.',
    [`${C}.feedback.missing-half`]:
      'Bei 20, 25, 35 und 40 Minuten zählt man wie im Deutschen von der halben Stunde aus: 3.40 Uhr ist {example}.',
    [`${C}.feedback.uur-missing`]: 'Bei vollen Stunden sagt man {uur} dazu: {example}',
    [`${C}.feedback.german-word`]: 'Da ist ein deutsches Wort dabei. Auf Niederländisch: {pairs}.',
    [`${C}.step.german`]:
      '{time}: Auf Deutsch sagt man «{german}». Im Niederländischen zählt man genauso.',
    [`${C}.step.words`]: 'Wort für Wort: {pairs}.',
    [`${C}.step.answer`]: 'Also: {dutch}',
    [`${C}.step.alternative`]: 'Man sagt auch {alt}; üblich ist die Form mit «halb».',
    [`${C}.lesson.explain`]:
      'Die Uhrzeit funktioniert wie im Deutschen. Neue Wörter: {uur} (Uhr), {over} (nach), {voor} (vor), {kwart} (Viertel), {half} (halb).',
    [`${C}.lesson.half`]:
      'Wie im Deutschen zeigt {half} auf die nächste Stunde: 3.30 Uhr ist {halfExample}, nicht wie im Englischen. 3.20 Uhr ist {beforeHalf}.',
    [`${C}.lesson.practice`]: 'Jetzt du: Welche Uhrzeit ist das?',

    // Summary
    [`${S}.h-days`]: 'Tage und Monate',
    [`${S}.days`]: 'Die Wochentage enden auf {dag}: {days}. Alle klein geschrieben.',
    [`${S}.months`]: 'Monate, klein geschrieben: {months}.',
    [`${S}.morgen`]:
      'Falscher Freund: {morgen} ist der Tag nach heute; der Morgen heisst {ochtend}.',
    [`${S}.h-clock`]: 'Die Uhrzeit',
    [`${S}.clock`]:
      'Gefragt wird {question} Die Antwort beginnt mit {hetIs}. Gezählt wird wie im Deutschen.',
    [`${S}.half`]: '{half} zeigt auf die nächste Stunde, wie «halb»: 3.30 Uhr ist {example}.',
    [`${S}.five`]: 'Um die halbe Stunde herum zählt man von {half} aus: 3.25 Uhr ist {example}.',
    [`${S}.h-words`]: 'Wörter',
    [`${S}.w-vandaag`]: 'heute',
    [`${S}.w-morgen`]: 'morgen (der Tag nach heute)',
    [`${S}.w-gisteren`]: 'gestern',
    [`${S}.w-uur`]: 'die Stunde, Uhr',
    [`${S}.w-kwart`]: 'das Viertel',
    [`${S}.w-over`]: 'nach',
    [`${S}.w-voor`]: 'vor',
    [`${S}.w-klok`]: 'die Uhr',

    // Uses
    [`${U}.appointment.who`]: 'Im Alltag',
    [`${U}.appointment.said`]:
      'Eine Kollegin fragt, wann ihr euch trefft: {example} Tag und Uhrzeit muss man verstehen und selbst nennen können.',
    [`${U}.care.who`]: 'Fachmann Gesundheit EFZ',
    [`${U}.care.said`]:
      'Ein Patient aus den Niederlanden fragt nach den Besuchszeiten. Der Fachmann antwortet: {example}',
    [`${U}.train.who`]: 'Unterwegs in den Niederlanden',
    [`${U}.train.said`]:
      'Am Bahnhof fragst du, wann der Zug fährt, und bekommst die Antwort: {example}',
  },
}
