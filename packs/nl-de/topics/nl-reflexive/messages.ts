/**
 * Messages of nl.reflexive, German only (the pack declares `locales:
 * ['de-CH']`). Dutch words come in as arguments marked with `t.foreign`, so
 * the Dutch voice reads them. Swiss spelling: never ß.
 */
import { NO_MESSAGES, type Messages } from '@openmathesis/pack-sdk'

const F = 'nl.reflexive.forms'
const W = 'nl.reflexive.verbs'
const K = 'nl.reflexive.summary'
const U = 'nl.reflexive.use'

export const messages: Messages = {
  ...NO_MESSAGES,
  'de-CH': {
    // Forms
    [`${F}.prompt`]: 'Welches Pronomen passt? {gap} Auf Deutsch: «{german}»',
    [`${F}.prompt.spoken`]: 'Welches Pronomen passt? {gapSpoken} Auf Deutsch: {german}',
    [`${F}.prompt.text`]: 'Ergänze das Pronomen: «{german}»',
    [`${F}.prompt.text.spoken`]: 'Ergänze das Pronomen: {german}',
    [`${F}.prompt.tiles`]: 'Bau den Satz auf Niederländisch: «{german}»',
    [`${F}.prompt.tiles.spoken`]: 'Bau den Satz auf Niederländisch: {german}',
    [`${F}.hint1`]:
      'Die Regel: {ik} → {me}, {jij} und {jullie} → {je}, {wij} → {ons}, alle anderen → {zich}.',
    [`${F}.hint2.first`]:
      'Das Subjekt ist {subject}. Wie im Deutschen «mich» und «uns», nur kürzer: {me} oder {ons}.',
    [`${F}.hint2.second`]:
      'Das Subjekt ist {subject}. Für «dich» und für «euch» sagt man dasselbe Wort: {je}.',
    [`${F}.hint2.third`]: 'Das Subjekt ist {subject}: Hier ist es wie im Deutschen «sich».',
    [`${F}.hint2.position`]:
      'Das Pronomen steht direkt nach dem konjugierten Verb, oder gleich nach dem Subjekt, wenn dieses hinter dem Verb steht.',
    [`${F}.feedback.zich-for-me`]:
      '{zich} gilt nur für die dritte Person und {u}. Bei {subject} heisst es {pronoun}.',
    [`${F}.feedback.me-for-zich`]:
      'Das Pronomen zeigt auf das Subjekt {subject} zurück, also wie «sich»: {zich}.',
    [`${F}.feedback.hem-for-zich`]:
      '{hem} meint eine andere Person, wie «er wäscht ihn». Tut das Subjekt es selbst, heisst es {zich}, wie «sich».',
    [`${F}.feedback.number-swap`]:
      'Achte auf die Person: {ik} gehört zu {me}, {wij} zu {ons}. Hier: {pronoun}.',
    [`${F}.feedback.jullie-pronoun`]:
      'Bei {jullie} ist das Pronomen nicht {jullie}, sondern {je}, wie bei {jij}.',
    [`${F}.feedback.german-sich`]:
      '«{german}» ist das deutsche Pronomen. Auf Niederländisch heisst es {pronoun}.',
    [`${F}.feedback.pronoun-missing`]:
      'Hier fehlt das Pronomen: Das Verb ist reflexiv. Bei {subject} heisst es {pronoun}.',
    [`${F}.feedback.position`]: 'Das Pronomen steht nicht am Ende, sondern gleich nach {anchor}.',
    [`${F}.feedback.question-pronoun`]:
      'In der Frage braucht es beides: das Subjekt {jij} und das Pronomen {je}.',
    [`${F}.step.person`]:
      'Das Subjekt ist {subject}, also heisst das Pronomen {pronoun} (deutsch «{german}»).',
    [`${F}.step.position`]: 'Es steht gleich nach {anchor}.',
    [`${F}.step.answer`]: '«{sentence}» heisst {dutch}',
    [`${F}.step.answer.spoken`]: '{sentence} heisst {dutch}',

    // Verbs
    [`${W}.prompt.choice`]: 'Welcher Satz ist richtig? «{german}»',
    [`${W}.prompt.choice.spoken`]: 'Welcher Satz ist richtig? {german}',
    [`${W}.prompt.tiles`]: 'Bau den Satz auf Niederländisch: «{german}»',
    [`${W}.prompt.tiles.spoken`]: 'Bau den Satz auf Niederländisch: {german}',
    [`${W}.prompt.text`]: 'Schreib auf Niederländisch: «{german}»',
    [`${W}.prompt.text.spoken`]: 'Schreib auf Niederländisch: {german}',
    [`${W}.hint1`]:
      'Nicht jedes deutsche reflexive Verb ist im Niederländischen reflexiv. «Ich freue mich» heisst zum Beispiel {blij}',
    [`${W}.hint1.perfect`]:
      'Reflexive Verben bilden das Perfekt immer mit {hebben}. Das Pronomen steht gleich nach dem Hilfsverb.',
    [`${W}.hint2.refl`]: 'Das niederländische Verb ist {lemma}: Es braucht das Pronomen.',
    [`${W}.hint2.not`]: 'Auf Niederländisch sagt man {lemma}, ohne Pronomen.',
    [`${W}.hint2.body`]:
      'Bei Körperteilen und Kleidern steht im Niederländischen das Possessivpronomen: {wash}',
    [`${W}.feedback.reflexive-added`]:
      '«{germanLemma}» ist reflexiv, {lemma} aber nicht. Lass das Pronomen weg.',
    [`${W}.feedback.reflexive-missing`]:
      'Hier fehlt das Pronomen: {lemma} ist immer reflexiv, hier mit {pronoun}.',
    [`${W}.feedback.body-part-dative`]:
      'Das ist die deutsche Form («mir die Hände»). Im Niederländischen: Possessivpronomen ({possessive}), kein Pronomen.',
    [`${W}.feedback.preposition-kept`]:
      '{lemma} hat keine Präposition: Das Erinnerte folgt direkt, ohne {prep}.',
    [`${W}.feedback.auxiliary-zijn`]:
      'Reflexive Verben haben im Perfekt {hebben}, nicht {zijn}: {aux}.',
    [`${W}.feedback.participle`]:
      'Fast: Bei Verben mit ver-, be- oder ont- gibt es kein ge-: {participle}, nicht {geParticiple}.',
    [`${W}.feedback.zichzelf-for-zich`]:
      '{zelf} betont «selbst» und passt nur, wenn man es hervorhebt. Normal heisst es {pronoun}.',
    [`${W}.step.refl`]:
      '«{germanLemma}» heisst {lemma}: Im Niederländischen ist das Verb reflexiv, hier mit {pronoun}.',
    [`${W}.step.not`]:
      '«{germanLemma}» heisst {lemma}: Das ist im Niederländischen nicht reflexiv, also kein Pronomen.',
    [`${W}.step.body`]:
      '«{germanLemma}»: Im Niederländischen steht das Possessivpronomen {possessive}, kein «mir» oder «sich».',
    [`${W}.step.perfect`]:
      'Im Perfekt mit {hebben}: {aux}, dann das Pronomen, am Ende das Partizip {participle}.',
    [`${W}.step.perfect.not`]: 'Im Perfekt: {aux} … {participle}, ohne Pronomen.',
    [`${W}.step.answer`]: '«{german}» heisst {dutch}',
    [`${W}.step.answer.spoken`]: '{german} heisst {dutch}',

    // Lessons
    [`${F}.lesson.explain`]:
      'Das Reflexivpronomen ist einfacher als im Deutschen: kein Unterschied zwischen «mich» und «mir». {ik} → {me}, {jij} und {jullie} → {je}, {wij} → {ons}, alle anderen → {zich}: {ex1} {ex2}',
    [`${F}.lesson.more`]:
      'Das Pronomen steht gleich nach dem konjugierten Verb: {ex3} {ex4} Ist das Objekt jemand anderes, nimmst du {hem}: {ex5}',
    [`${F}.lesson.practice`]: 'Jetzt du: Wähle das Pronomen.',
    [`${W}.lesson.explain`]:
      'Viele Verben sind in beiden Sprachen reflexiv: {ex1} {ex2} Manche sind es nur im Niederländischen: {ex3}',
    [`${W}.lesson.more`]:
      'Viele deutsche reflexive Verben sind es im Niederländischen nicht: «sich freuen» → {ex4}, «sich setzen» → {ex5}, «sich ausruhen» → {ex6}. Bei Körperteilen steht das Possessivpronomen: {ex7}',
    [`${W}.lesson.practice`]: 'Jetzt du: Welcher Satz ist richtig?',

    // Summary
    [`${K}.h-forms`]: 'Die Pronomen',
    [`${K}.forms`]:
      '{ik} → {me}, {jij} → {je}, {wij} → {ons}, {jullie} → {je}; {hij}, {zij}, {u} und die Mehrzahl → {zich}. Kein Unterschied zwischen «mich» und «mir».',
    [`${K}.position`]:
      'Das Pronomen steht gleich nach dem konjugierten Verb oder Hilfsverb: {ex1} {ex2} Im Nebensatz und in der Frage nach dem Subjekt: {ex3} {ex4}',
    [`${K}.h-verbs`]: 'Welche Verben reflexiv sind',
    [`${K}.refl`]: 'Reflexiv wie im Deutschen, mit {hebben} im Perfekt:',
    [`${K}.not`]: 'Im Deutschen reflexiv, im Niederländischen nicht:',
    [`${K}.body`]: 'Körperteile mit dem Possessivpronomen: {ex1} {ex2}',

    // Uses
    [`${U}.neighbours.who`]: 'Neue Nachbarn in den Niederlanden',
    [`${U}.neighbours.said`]:
      'Du ziehst nach Utrecht und klingelst bei den Nachbarn. Du sagst: {s1} Am nächsten Morgen kommst du zu spät zur Arbeit und erklärst: {s2}',
    [`${U}.care.who`]: 'Eine Fachfrau Gesundheit EFZ',
    [`${U}.care.said`]:
      'Sie betreut einen Patienten aus den Niederlanden. Am Morgen fragt sie: {s1} Nach einem Sturz: {s2}',
  },
}
