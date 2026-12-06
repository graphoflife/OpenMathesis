/**
 * Messages of nl.er, German only (the pack declares `locales: ['de-CH']`).
 * Dutch words come in as arguments marked with `t.foreign`, so the Dutch voice
 * reads them. Swiss spelling: never ß.
 */
import { NO_MESSAGES, type Messages } from '@openmathesis/pack-sdk'

const U = 'nl.er.uses'
const P = 'nl.er.pronominal'
const K = 'nl.er.summary'
const S = 'nl.er.use'

export const messages: Messages = {
  ...NO_MESSAGES,
  'de-CH': {
    // Uses: prompts
    [`${U}.prompt.gap`]: 'Was passt in die Lücke? {gap} Auf Deutsch: «{german}»',
    [`${U}.prompt.gap.spoken`]: 'Was passt in die Lücke? {gapSpoken} Auf Deutsch: {german}',
    [`${U}.prompt.quantity`]:
      'Antworte, ohne das Nomen zu wiederholen: {question} Auf Deutsch: «{german}»',
    [`${U}.prompt.quantity.spoken`]:
      'Antworte, ohne das Nomen zu wiederholen: {question} Auf Deutsch: {german}',
    [`${U}.prompt.tiles`]: 'Bau den Satz auf Niederländisch: «{german}»',
    [`${U}.prompt.tiles.spoken`]: 'Bau den Satz auf Niederländisch: {german}',
    [`${U}.prompt.text.exist`]: 'Schreib auf Niederländisch: «{german}» Wörter: {nouns}',
    [`${U}.prompt.text.exist.spoken`]: 'Schreib auf Niederländisch: {german} Wörter: {nouns}',
    [`${U}.prompt.choose`]: 'Welche Antwort ist richtig? {context} Gemeint ist: «{german}»',
    [`${U}.prompt.choose.spoken`]: 'Welche Antwort ist richtig? {context} Gemeint ist: {german}',
    [`${U}.prompt.choose.definite`]: 'Welcher Satz ist richtig? «{german}»',
    [`${U}.prompt.choose.definite.spoken`]: 'Welcher Satz ist richtig? {german}',
    [`${U}.prompt.text.whole`]: 'Antworte auf Niederländisch: {context} «{german}»',
    [`${U}.prompt.text.whole.spoken`]: 'Antworte auf Niederländisch: {context} {german}',

    // Uses: hints
    [`${U}.hint1.exist`]:
      'Für «es gibt» sagt man {erIs} oder {erZijn}, nie {geeft}. Das Subjekt ist unbestimmt und neu.',
    [`${U}.hint2.singular`]:
      'Das Verb richtet sich nach dem Ding, nicht nach {er}. Hier steht das Ding im Singular: {finite}.',
    [`${U}.hint2.plural`]:
      'Das Verb richtet sich nach dem Ding, nicht nach {er}. Hier steht das Ding im Plural: {finite}.',
    [`${U}.hint1.quantity`]:
      'Das Nomen kennt man schon, die Zahl ist neu. Fällt das Nomen weg, steht {er}, wie «davon».',
    [`${U}.hint2.quantity`]: '{noun} fällt weg, die Zahl bleibt, {er} steht davor.',
    [`${U}.hint1.place`]:
      'Ein Ort, der schon genannt ist, wird zu {er}, wie unbetontes «dort». Betont und mit dem Finger: {daar}.',
    [`${U}.hint2.place`]: '{er} steht nie vorn. Es kommt direkt hinter das Verb und das Subjekt.',
    [`${U}.hint1.definite`]:
      '{er} gehört zu einem unbestimmten Subjekt ({indefinite}). Ist das Subjekt hier bekannt?',
    [`${U}.hint2.definite`]:
      'Mit {definite} ist das Subjekt bestimmt. Dann gibt es kein {er}: Der Satz beginnt mit dem Subjekt.',

    // Uses: feedback
    [`${U}.feedback.omit-er-existence`]:
      'Hier fehlt {er}. «Es gibt» heisst {erIs} oder {erZijn}, das {er} gehört dazu.',
    [`${U}.feedback.het-for-er`]:
      'Das deutsche «es» ist hier {er}, nicht {het}. Mit einem neuen, unbestimmten Subjekt steht {er}.',
    [`${U}.feedback.geven`]:
      '«Es gibt» Wort für Wort geht nicht: {geven} heisst nur «geben». Sag {erIs} oder {erZijn}.',
    [`${U}.feedback.agreement`]:
      'Fast: Das Verb richtet sich nach dem Ding hinter {er}, nicht nach {er}: Singular wie {erIs}, Plural wie {erZijn}.',
    [`${U}.feedback.er-with-definite`]:
      'Mit einem bestimmten Subjekt ({definite}) steht kein {er}. Der Satz beginnt einfach mit dem Subjekt.',
    [`${U}.feedback.er-first`]:
      '{er} kann nicht vorn stehen. Vorn steht das betonte {daar} ({example}), sonst kommt {er} hinter das Verb.',
    [`${U}.feedback.er-position`]:
      'Fast: {er} steht früh im Satz, direkt hinter dem Verb und dem Subjekt, vor der Zeit.',
    [`${U}.feedback.omit-er-quantity`]:
      'Auf Deutsch reicht «Ich habe zwei». Auf Niederländisch braucht es {er}, wenn das Nomen wegfällt.',
    [`${U}.feedback.noun-stays`]: 'Mit {er} fällt das Nomen weg. Es bleiben {er} und die Zahl.',
    [`${U}.feedback.number-lost`]:
      'Die Zahl bleibt stehen! Nur das Nomen fällt weg; {er} und die Zahl gehören zusammen.',
    [`${U}.feedback.ze-for-er`]:
      '{ze} steht für bekannte Dinge ohne Zahl («ich habe sie»). Mit einer Zahl heisst es {er}.',

    // Uses: steps
    [`${U}.step.exist`]:
      '{subject} ist unbestimmt und neu: Darum steht {er}. Das Verb {finite} richtet sich nach diesem Subjekt.',
    [`${U}.step.question`]: 'In der Frage steht {finite} vorn, {er} direkt dahinter.',
    [`${U}.step.fronted`]: 'Die Zeit steht vorn, dann {finite}, dann {er} und das Subjekt.',
    [`${U}.step.quantity`]:
      'Das Nomen {noun} ist schon bekannt und fällt weg. Die Menge {amount} bleibt, {er} steht davor.',
    [`${U}.step.place`]:
      'Der Ort ist schon genannt: unbetont wird er zu {er}, direkt hinter dem Verb und dem Subjekt.',
    [`${U}.step.definite`]:
      '{subject} ist bestimmt und bekannt. Darum gibt es kein {er}: Der Satz beginnt mit dem Subjekt.',
    [`${U}.step.answer`]: 'Ganz: {dutch}',
    [`${U}.step.answer.german`]: '«{german}» heisst {dutch}',
    [`${U}.step.answer.german.spoken`]: '{german} heisst {dutch}',

    // Pronominal: prompts
    [`${P}.prompt.choice`]: 'Was passt statt {object}? {full} Auf Deutsch: «{german}»',
    [`${P}.prompt.choice.spoken`]: 'Was passt statt {object}? {full} Auf Deutsch: {german}',
    [`${P}.prompt.text`]: 'Ersetze {object}: {full} Auf Deutsch: «{german}»',
    [`${P}.prompt.text.spoken`]: 'Ersetze {object}: {full} Auf Deutsch: {german}',
    [`${P}.prompt.split`]: 'Ersetze die Sache durch {er}: {full} Bau den Satz: «{german}»',
    [`${P}.prompt.split.spoken`]: 'Ersetze die Sache durch {er}: {full} Bau den Satz: {german}',

    // Pronominal: hints
    [`${P}.hint1`]:
      'Ist es eine Sache? Dann {er} + Präposition in einem Wort, wie deutsch «da-». Eine Person? Dann Präposition + Pronomen, zum Beispiel {hem}.',
    [`${P}.hint2`]: 'Die Präposition {prep} kommt hinter {er}, zusammengeschrieben: {form}.',
    [`${P}.hint2.met`]: 'Achtung: {prep} wird hinter er zu {mee}, wie in «damit»: {form}.',
    [`${P}.hint2.person`]:
      'Bei {object} geht es um Menschen: {prep} bleibt vorn, dahinter {pronouns}.',
    [`${P}.hint1.split`]:
      'Bei festen Wendungen wie {blijMet} steht {er} früh und die Präposition am Ende.',
    [`${P}.hint2.split`]:
      '{er} kommt hinter das Verb, {part} ans Ende. Aus {prep} wird dabei {part}.',

    // Pronominal: feedback
    [`${P}.feedback.met-het`]:
      'Für eine Sache steht kein {het} hinter der Präposition {prep}. Die Sache wird zu {er}: {form}.',
    [`${P}.feedback.met-spelling`]: 'Fast: Hinter {er} wird {met} zu {mee}. Darum {form}.',
    [`${P}.feedback.split-wrong`]:
      '{er} kommt zuerst, die Präposition dahinter: {form}, wie «da-rüber».',
    [`${P}.feedback.prep-er-order`]:
      'Die Reihenfolge ist umgekehrt: zuerst {er}, dann die Präposition: {form}.',
    [`${P}.feedback.german-da`]:
      'Das ist das deutsche «da(r)-». Auf Niederländisch steht {er} davor: {form}.',
    [`${P}.feedback.separate`]:
      'Fast: {form} wird in einem Wort geschrieben, wie deutsch «darüber».',
    [`${P}.feedback.thing-pronoun`]:
      'Im Deutschen geht «mit ihm» auch für Sachen. Auf Niederländisch nimmt man für eine Sache {form}.',
    [`${P}.feedback.wrong-prep`]: 'Das Verb bestimmt die Präposition: {verb}. Darum {form}.',
    [`${P}.feedback.naar`]: '{naar} und {aan} verwechselt: Hier heisst es {verb}, also {form}.',
    [`${P}.feedback.person`]:
      '{er} steht nie für eine Person. Bei Personen bleibt die Präposition mit dem Pronomen: {person}.',
    [`${P}.feedback.er-missing`]:
      'Hier fehlt {er}. Die Sache wird zu {er}, die Präposition bleibt am Ende.',

    // Pronominal: steps
    [`${P}.step.thing`]:
      '{object} ist eine Sache. Statt «{prep} + Sache» sagt man {er} + {prep}, in einem Wort.',
    [`${P}.step.met`]: 'Aus {met} wird dabei {mee}.',
    [`${P}.step.person`]:
      'Bei {object} geht es um Menschen, nicht um eine Sache. Die Präposition bleibt, dazu das Pronomen: {person}.',
    [`${P}.step.split`]:
      'In {full} wird die Sache zu {er}. Bei dieser Wendung steht {er} hinter dem Verb und {part} am Ende.',
    [`${P}.step.answer`]: '«{german}» heisst {dutch}',
    [`${P}.step.answer.spoken`]: '{german} heisst {dutch}',

    // Lessons
    [`${U}.lesson.explain`]:
      'Das kleine Wort {er} hat im Deutschen kein einzelnes Gegenstück. «Es gibt» heisst {ex1}, «Ich habe zwei (davon)» heisst {ex2}, «Ich wohne dort» heisst {ex3}. Achtung: {er} ist nie «er» (Person); das ist {hij}.',
    [`${U}.lesson.more`]:
      'Mit unbestimmtem Subjekt steht {er}, das Verb richtet sich nach dem Ding: {ex1} {ex2} Mit bestimmtem Subjekt kein {er}: {ex3}',
    [`${U}.lesson.practice`]: 'Jetzt du: {erIs} oder {erZijn}?',
    [`${P}.lesson.explain`]:
      'Wie deutsch «darüber, damit, dafür» bildet das Niederländische {er} + Präposition: {ex1}, {ex2}, {ex3}. Aus {met} wird {mee}.',
    [`${P}.lesson.more`]:
      'Das gilt nur für Sachen. Für Personen bleibt die Präposition mit dem Pronomen: {ex1} Bei festen Wendungen steht die Präposition oft am Ende: {ex2}',
    [`${P}.lesson.practice`]: 'Jetzt du: Welche Form passt?',

    // Summary
    [`${K}.h-uses`]: 'Ort, «es gibt» und Anzahl',
    [`${K}.exist`]:
      '«Es gibt» heisst {erIs} oder {erZijn}, mit einem unbestimmten Subjekt; das Verb richtet sich nach dem Ding: {ex1} {ex2}',
    [`${K}.place`]:
      'Ein genannter Ort wird zu {er}, direkt hinter dem Verb; vorn steht nur das betonte {daar}: {ex1} {ex2}',
    [`${K}.quantity`]:
      'Fällt das Nomen nach einer Zahl weg, steht {er}, die Zahl bleibt: {ex1} {ex2}',
    [`${K}.definite`]: 'Mit einem bestimmten Subjekt gibt es kein {er}: {ex}',
    [`${K}.h-pronominal`]: 'er + Präposition',
    [`${K}.pronominal`]:
      'Eine Präposition mit einer Sache wird zu {er} + Präposition, in einem Wort, wie «da(r)-»: {ex1} {ex2} Aus {met} wird {mee}.',
    [`${K}.person`]: 'Personen behalten die Präposition und das Pronomen: {ex}',
    [`${K}.split`]: 'Feste Wendungen trennen {er} und die Präposition: {ex1} {ex2}',

    // Uses («Wozu?»)
    [`${S}.flat.who`]: 'Auf Wohnungssuche in den Niederlanden',
    [`${S}.flat.said`]: 'Du rufst wegen einer Wohnung an und fragst: {q} Die Antwort: {a}',
    [`${S}.care.who`]: 'Eine Fachfrau Gesundheit EFZ in einem Spital in den Niederlanden',
    [`${S}.care.said`]: 'Bei der Übergabe sagt sie: {s1} Und zu den Betten: {s2}',
  },
}
