/**
 * Messages of nl.passive, German only (the pack declares `locales:
 * ['de-CH']`). Dutch words come in as arguments marked with `t.foreign`, so
 * the Dutch voice reads them. Swiss spelling: never ß.
 */
import { NO_MESSAGES, type Messages } from '@openmathesis/pack-sdk'

const R = 'nl.passive.present'
const F = 'nl.passive.perfect'
const K = 'nl.passive.summary'
const U = 'nl.passive.use'

export const messages: Messages = {
  ...NO_MESSAGES,
  'de-CH': {
    // Present
    [`${R}.prompt.choice`]: 'Welche Form passt? {gap} Auf Deutsch: «{german}»',
    [`${R}.prompt.choice.spoken`]: 'Welche Form passt? {gapSpoken} Auf Deutsch: {german}',
    [`${R}.prompt.gap`]: 'Ergänze im Passiv ({inf}): «{german}»',
    [`${R}.prompt.gap.spoken`]: 'Ergänze im Passiv, mit {inf}: {german}',
    [`${R}.prompt.convert.ze`]:
      'Schreib den Satz im Passiv. Wer es tut, ist nicht wichtig: {ze} fällt weg. {source}',
    [`${R}.prompt.convert.agent`]:
      'Schreib den Satz im Passiv. Wer es tut, nennst du mit {door}. {source}',
    [`${R}.prompt.tiles`]: 'Bau den Satz auf Niederländisch ({inf}): «{german}»',
    [`${R}.prompt.tiles.spoken`]: 'Bau den Satz auf Niederländisch, mit {inf}: {german}',
    [`${R}.prompt.text`]: 'Schreib auf Niederländisch ({inf}): «{german}»',
    [`${R}.prompt.text.spoken`]: 'Schreib auf Niederländisch, mit {inf}: {german}',
    [`${R}.hint1`]:
      'Wie im Deutschen: «werden» + Partizip wird zu {worden} + Partizip; das Partizip steht am Ende.',
    [`${R}.hint2.singular`]:
      'Das Subjekt {subj} ist Einzahl: {aux}. Das Partizip bildest du wie im Perfekt.',
    [`${R}.hint2.plural`]:
      'Das Subjekt {subj} ist Mehrzahl: {aux}. Das Partizip bildest du wie im Perfekt.',
    [`${R}.hint2.impersonal`]:
      'Es gibt kein richtiges Subjekt: Die Form ist {aux}, wie «es wird» im Deutschen.',
    [`${R}.hint1.convert`]:
      'Das Objekt {subj} wird zum Subjekt und kommt nach vorn. Das Verb wird zu {worden} + Partizip.',
    [`${R}.hint2.ze`]: '{ze} sagt nur «man»: Im Passiv lässt du es weg.',
    [`${R}.hint2.agent`]:
      'Wer es tut, steht mit {door} vor dem Partizip, wie «von» im Deutschen: {agent}.',
    [`${R}.feedback.word-for-wordt`]:
      'Fast: {word} ohne -t steht nur bei ik. Hier heisst es {ending}.',
    [`${R}.feedback.wordt-for-worden`]: 'Das Subjekt {subj} ist Mehrzahl, also {aux}: {ending}.',
    [`${R}.feedback.german-werden`]:
      'Das ist die deutsche Form. Auf Niederländisch heisst «werden» {worden}: {ending}.',
    [`${R}.feedback.infinitive`]:
      'Nach {aux} steht das Partizip, nicht der Infinitiv {inf}: {ending}.',
    [`${R}.feedback.participle-form`]:
      'Fast: Für -t oder -d gilt dieselbe Regel wie im Perfekt ({kofschip}): {part}.',
    [`${R}.feedback.ge-missing`]: 'Fast: Das Partizip braucht ge-, wie im Perfekt: {part}.',
    [`${R}.feedback.ge-after-prefix`]:
      'Verben mit be-, ver-, ont- bekommen kein ge-, wie im Deutschen («verkauft»): {part}.',
    [`${R}.feedback.zijn-for-worden`]:
      'Das ist schon das Perfekt («ist … worden»). Was jetzt geschieht, heisst {ending}.',
    [`${R}.feedback.active`]:
      'Das wäre ein Aktivsatz: {subj} tut es selbst. Im Passiv geschieht es mit {subj}: {ending}.',
    [`${R}.feedback.hebben`]: 'Das Passiv braucht {worden}, nicht hebben: {ending}.',
    [`${R}.feedback.van-for-door`]:
      'Wer etwas tut, steht im Passiv mit {door}, nicht mit van, auch wo das Deutsche «von» sagt.',
    [`${R}.feedback.participle-early`]:
      'Das Partizip {part} steht ganz am Ende, hinter den anderen Wörtern, wie im Deutschen.',
    [`${R}.feedback.er-missing`]:
      'Fast: Die erste Stelle darf nicht leer bleiben. Wo das Deutsche «es» hat, steht {er}: {sentence}',
    [`${R}.feedback.german-participle`]:
      'Das ist das deutsche Partizip. Auf Niederländisch heisst es {part}.',
    [`${R}.step.convert`]:
      'Das Objekt {subj} wird zum Subjekt; das Verb wird zu {worden} + Partizip.',
    [`${R}.step.singular`]: 'Das Subjekt {subj} ist Einzahl: {aux} an zweiter Stelle.',
    [`${R}.step.plural`]: 'Das Subjekt {subj} ist Mehrzahl: {aux} an zweiter Stelle.',
    [`${R}.step.impersonal`]:
      'Ohne richtiges Subjekt steht {aux}, wie «es wird»; die erste Stelle füllt {er} oder ein anderes Wort.',
    [`${R}.step.participle`]:
      'Das Partizip von {inf} («{german}») heisst {part}, wie im Perfekt; es steht am Ende.',
    [`${R}.step.no-ge`]:
      '{inf} beginnt mit einer unbetonten Vorsilbe: kein ge-, das Partizip heisst {part}; es steht am Ende.',
    [`${R}.step.separable`]:
      '{inf} ist trennbar: ge- steht nach {prefix}, das Partizip heisst {part}; es steht am Ende.',
    [`${R}.step.agent`]: 'Wer es tut, steht mit {door}: {agent}.',
    [`${R}.step.answer`]: '«{german}» heisst {dutch}',
    [`${R}.step.answer.spoken`]: '{german} heisst {dutch}',

    // Perfect
    [`${F}.prompt.choice`]: 'Welche Form passt? {gap} Auf Deutsch: «{german}»',
    [`${F}.prompt.choice.spoken`]: 'Welche Form passt? {gapSpoken} Auf Deutsch: {german}',
    [`${F}.prompt.gap`]: 'Ergänze im Perfekt Passiv ({inf}): «{german}»',
    [`${F}.prompt.gap.spoken`]: 'Ergänze im Perfekt Passiv, mit {inf}: {german}',
    [`${F}.prompt.convert`]: 'Schreib den Satz im Perfekt: {source}',
    [`${F}.prompt.tiles`]: 'Bau den Satz auf Niederländisch ({inf}): «{german}»',
    [`${F}.prompt.tiles.spoken`]: 'Bau den Satz auf Niederländisch, mit {inf}: {german}',
    [`${F}.prompt.text`]: 'Schreib auf Niederländisch ({inf}): «{german}»',
    [`${F}.prompt.text.spoken`]: 'Schreib auf Niederländisch, mit {inf}: {german}',
    [`${F}.hint1`]:
      'Deutsch sagt «ist … worden». Niederländisch lässt «worden» weg: nur {zijn} + Partizip.',
    [`${F}.hint2.singular`]: 'Das Subjekt {subj} ist Einzahl: {aux}. Nie hebben.',
    [`${F}.hint2.plural`]: 'Das Subjekt {subj} ist Mehrzahl: {aux}. Nie hebben.',
    [`${F}.hint2.impersonal`]: 'Ohne richtiges Subjekt: {aux}, wie «es ist … worden».',
    [`${F}.feedback.geworden`]:
      'Fast: Das deutsche «worden» fällt im Niederländischen weg: {ending}, ohne {geworden}.',
    [`${F}.feedback.worden-for-zijn`]:
      'Das ist das Präsens («wird gebaut»). Im Perfekt steht {aux}: {ending}.',
    [`${F}.feedback.hebben`]:
      'Das Passiv bildet das Perfekt immer mit {zijn}, nie mit hebben: {ending}.',
    [`${F}.feedback.is-for-zijn`]: 'Das Subjekt {subj} ist Mehrzahl, also {aux}: {ending}.',
    [`${F}.feedback.zijn-for-is`]: 'Das Subjekt ist Einzahl, also {aux}: {ending}.',
    [`${F}.feedback.participle-form`]:
      'Fast: Für -t oder -d gilt die Regel von {kofschip}: {part}.',
    [`${F}.feedback.ge-after-prefix`]:
      'Verben mit be-, ver-, ont- bekommen kein ge-, wie im Deutschen: {part}.',
    [`${F}.feedback.worden-participle`]:
      '{geworden} braucht es hier gar nicht: {aux} und das Partizip reichen: {ending}.',
    [`${F}.feedback.van-for-door`]:
      'Wer etwas tut, steht im Passiv mit {door}, nicht mit van, auch wo das Deutsche «von» sagt.',
    [`${F}.feedback.infinitive`]: 'Nach {aux} steht das Partizip, nicht der Infinitiv: {ending}.',
    [`${F}.feedback.german-wordt`]:
      'Fast: «gebaut worden» wörtlich geht nicht. Niederländisch lässt «worden» ganz weg: {ending}.',
    [`${F}.step.singular`]:
      'Perfekt Passiv: {aux} statt {presentAux}; das deutsche «worden» fällt weg. {subj} ist Einzahl: {aux}.',
    [`${F}.step.plural`]:
      'Perfekt Passiv: {aux} statt {presentAux}; das deutsche «worden» fällt weg. {subj} ist Mehrzahl: {aux}.',
    [`${F}.step.impersonal`]:
      'Perfekt Passiv: {aux} statt {presentAux}; das deutsche «worden» fällt weg. Vorn steht {er}.',
    [`${F}.step.participle`]:
      'Das Partizip von {inf} («{german}») heisst {part}; es steht am Ende.',
    [`${F}.step.no-ge`]:
      '{inf} beginnt mit einer unbetonten Vorsilbe: kein ge-, das Partizip heisst {part}.',
    [`${F}.step.separable`]: '{inf} ist trennbar: ge- steht nach {prefix}: {part}.',
    [`${F}.step.agent`]: 'Wer es getan hat, steht mit {door}: {agent}.',
    [`${F}.step.answer`]: '«{german}» heisst {dutch}',
    [`${F}.step.answer.spoken`]: '{german} heisst {dutch}',

    // Lessons
    [`${R}.lesson.explain`]:
      'Das Passiv baust du fast wie im Deutschen: {worden} + Partizip am Ende. {ex1}',
    [`${R}.lesson.more`]:
      'Die Form richtet sich nach dem Subjekt: {ex2} Wer es tut, steht mit {door}: {ex3} Ohne Subjekt steht {er} vorn, wie «es»: {ex4}',
    [`${R}.lesson.practice`]: 'Jetzt du: Welche Form passt?',
    [`${F}.lesson.explain`]:
      'Im Perfekt hat Deutsch zwei Hilfsverben: «ist gebaut worden». Niederländisch lässt «worden» weg: {ex1}',
    [`${F}.lesson.more`]:
      'Immer {zijn}, nie hebben; Einzahl {is}, Mehrzahl {zijn}: {ex2} Vergleich: {ex3} (jetzt) und {ex1} (fertig).',
    [`${F}.lesson.practice`]: 'Jetzt du: Welche Form passt?',

    // Summary
    [`${K}.h-present`]: 'Was mit etwas geschieht: worden + Partizip',
    [`${K}.present`]:
      '{worden} in der Form des Subjekts + Partizip am Ende: {ex1} {ex2} Wer es tut: {door} ({ex3}). Ohne Subjekt: {ex4}',
    [`${K}.h-perfect`]: 'Das Perfekt: zijn + Partizip, ohne geworden',
    [`${K}.perfect`]:
      '«ist gebaut worden» heisst {ex1} Mehrzahl: {ex2} Immer {zijn}, nie hebben, nie {geworden}.',
    [`${K}.time`]: '{ex1} heisst: Es geschieht gerade. {ex2} heisst: Es ist fertig.',

    // Uses
    [`${U}.notice.who`]: 'Unterwegs in den Niederlanden',
    [`${U}.notice.said`]:
      'An der Tür eines Ladens hängt ein Zettel: {s1} Und die Paket-App meldet: {s2}',
  },
}
