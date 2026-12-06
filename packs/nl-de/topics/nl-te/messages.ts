/**
 * Messages of nl.te, German only (the pack declares `locales: ['de-CH']`).
 * Dutch words come in as arguments marked with `t.foreign`, so the Dutch voice
 * reads them. Swiss spelling: never ß.
 */
import { NO_MESSAGES, type Messages } from '@openmathesis/pack-sdk'

const O = 'nl.te.omte'
const P = 'nl.te.positional'
const K = 'nl.te.summary'
const U = 'nl.te.use'

export const messages: Messages = {
  ...NO_MESSAGES,
  'de-CH': {
    // om … te
    [`${O}.prompt.choice`]: 'Was gehört in die Lücke? {gap} Auf Deutsch: «{german}»',
    [`${O}.prompt.choice.spoken`]: 'Was gehört in die Lücke? {gapSpoken} Auf Deutsch: {german}',
    [`${O}.prompt.clause`]: 'Ergänze auf Niederländisch ({inf}): «{german}»',
    [`${O}.prompt.clause.spoken`]: 'Ergänze auf Niederländisch, mit {inf}: {german}',
    [`${O}.prompt.tiles`]: 'Bau den Satz auf Niederländisch ({inf}): «{german}»',
    [`${O}.prompt.tiles.spoken`]: 'Bau den Satz auf Niederländisch, mit {inf}: {german}',
    [`${O}.prompt.text`]: 'Schreib auf Niederländisch ({inf}): «{german}»',
    [`${O}.prompt.text.spoken`]: 'Schreib auf Niederländisch, mit {inf}: {german}',
    [`${O}.hint1.purpose`]: 'Frag dich: Wozu? Ein Zweck heisst {om}, wie «um … zu» im Deutschen.',
    [`${O}.hint1.adjective`]:
      'Nach «Es ist schön, wichtig, schwierig …» steht im Niederländischen {om}, anders als im Deutschen.',
    [`${O}.hint1.noun`]: 'Nach Wörtern wie «Lust», «Zeit», «Chance» steht {om}.',
    [`${O}.hint1.verb`]:
      'Nach Verben wie «versuchen», «vergessen», «beschliessen» darf om stehen, muss aber nicht; {te} braucht es immer.',
    [`${O}.hint1.teonly`]:
      'Nach hoeven, durven, lijken und schijnen steht nur {te}, nie om, wie «brauchen zu», «sich trauen zu».',
    [`${O}.hint1.prep`]:
      'Nach {intro} folgt direkt {te}, ohne om, wie «ohne zu», «indem», «anstatt zu».',
    [`${O}.hint2.place`]:
      '{te} steht direkt vor dem Infinitiv {verb}, beide ganz am Ende; Objekte und Zeitangaben stehen davor.',
    [`${O}.hint2.separable`]:
      '{inf} ist trennbar: {te} steht zwischen Vorsilbe und Verb, in drei Wörtern: {split}.',
    [`${O}.hint2.modal`]:
      'Mit einem Modalverb steht {te} vor dem Modalverb, der andere Infinitiv ganz am Schluss: {te} {verb} {after}.',
    [`${O}.feedback.om-missing`]:
      'Hier geht es um einen Zweck («um … zu»): Dann braucht es {om} und {te}: {clause}.',
    [`${O}.feedback.adjective-no-om`]:
      'Fast: Anders als im Deutschen steht nach einem Adjektiv oder Nomen {om}: {clause}.',
    [`${O}.feedback.voor-for-om`]:
      '«voor … te» sagt man in Belgien und in Dialekten. In den Niederlanden heisst es {om}: {clause}.',
    [`${O}.feedback.german-um`]: '«um» ist Deutsch. Auf Niederländisch heisst es {om}: {clause}.',
    [`${O}.feedback.om-with-zonder`]: 'Nach {intro} steht kein {om}, nur {te}: {clause}.',
    [`${O}.feedback.te-missing`]:
      'Vor dem Infinitiv fehlt {te}. Es gehört immer dazu, wie «zu»: {clause}.',
    [`${O}.feedback.german-zu`]: '«zu» ist Deutsch. Auf Niederländisch heisst es {te}: {clause}.',
    [`${O}.feedback.separable-zu`]:
      'Fast: Im Deutschen schreibt man «aufzustehen» in einem Wort. Im Niederländischen sind es drei Wörter: {split}.',
    [`${O}.feedback.separable-te-before`]:
      '{te} steht nicht vor der Vorsilbe, sondern zwischen Vorsilbe und Verb: {split}.',
    [`${O}.feedback.te-after-verb`]:
      'Fast: {te} steht vor dem Infinitiv, nicht dahinter. Der Infinitiv ist das letzte Wort: {clause}.',
    [`${O}.feedback.object-after`]:
      'Objekte und Zeitangaben stehen vor {te} und dem Infinitiv, wie im Deutschen: {clause}.',
    [`${O}.feedback.te-doubled`]: 'Ein {te} reicht: {clause}.',
    [`${O}.feedback.te-with-modal`]:
      'Nach dem Modalverb {modal} steht der Infinitiv ohne {te}, wie im Deutschen ohne «zu».',
    [`${O}.step.purpose`]: 'Der Satz nennt einen Zweck («um … zu»): Dann steht {om} … {te}.',
    [`${O}.step.adjective`]:
      'Nach einem Adjektiv («Es ist …») steht im Niederländischen {om} … {te}, auch wenn das Deutsche nur «zu» hat.',
    [`${O}.step.noun`]:
      'Nach einem Nomen wie «Lust», «Zeit», «Chance» steht {om} … {te}, im Deutschen nur «zu».',
    [`${O}.step.verb`]:
      'Nach diesem Verb darf {om} stehen oder fehlen; beides ist richtig. {te} braucht es immer.',
    [`${O}.step.teonly`]: 'Nach diesem Verb steht nur {te}, kein {om}.',
    [`${O}.step.prep`]: 'Nach {intro} kommt direkt {te}, kein {om}.',
    [`${O}.step.place`]:
      '{te} steht direkt vor dem Infinitiv {verb} am Ende; alles andere steht davor.',
    [`${O}.step.separable`]:
      '{inf} ist trennbar: {prefix}, dann {te}, dann das Verb, in drei Wörtern: {split}.',
    [`${O}.step.modal`]:
      'Mit Modalverb: {te} steht vor {verb}, der andere Infinitiv {after} kommt ganz ans Ende.',
    [`${O}.step.fronted`]:
      'Der Infinitivsatz steht vorn; danach kommt sofort das konjugierte Verb, dann das Subjekt.',
    [`${O}.step.answer`]: '«{german}» heisst {dutch}',
    [`${O}.step.answer.spoken`]: '{german} heisst {dutch}',

    // Positional
    [`${P}.prompt.choice`]: 'Was gehört in die Lücke? {gap} Auf Deutsch: «{german}»',
    [`${P}.prompt.choice.spoken`]: 'Was gehört in die Lücke? {gapSpoken} Auf Deutsch: {german}',
    [`${P}.prompt.gap`]: 'Ergänze auf Niederländisch ({inf}): «{german}»',
    [`${P}.prompt.gap.spoken`]: 'Ergänze auf Niederländisch, mit {inf}: {german}',
    [`${P}.prompt.tiles`]: 'Bau den Satz auf Niederländisch: «{german}»',
    [`${P}.prompt.tiles.spoken`]: 'Bau den Satz auf Niederländisch: {german}',
    [`${P}.prompt.text`]: 'Schreib auf Niederländisch ({posture}, {inf}): «{german}»',
    [`${P}.prompt.text.spoken`]: 'Schreib auf Niederländisch, mit {posture} und {inf}: {german}',
    [`${P}.hint1`]:
      'Sitzen, stehen, liegen oder herumgehen und dabei etwas tun: Haltungsverb + {te} + Infinitiv. Deutsch sagt eher «am Lesen sein».',
    [`${P}.hint2.straight`]:
      'Das Haltungsverb wird konjugiert ({form}), am Ende steht {ending}: der Infinitiv, nicht konjugiert.',
    [`${P}.hint2.question`]:
      'In der Frage steht {form} vorn, am Ende bleibt {ending}: der Infinitiv, nicht konjugiert.',
    [`${P}.hint2.sub`]: 'Im Nebensatz stehen die Verben am Ende: {form} und dann {ending}.',
    [`${P}.feedback.te-missing`]:
      'Fast: Nach dem Haltungsverb braucht es {te} vor dem Infinitiv: {ending}.',
    [`${P}.feedback.aan-het`]:
      '«aan het» gehört zu zijn ({aanHet}). Mit {form} heisst es {ending}.',
    [`${P}.feedback.participle`]: 'Nach {te} steht der Infinitiv, nicht das Partizip: {ending}.',
    [`${P}.feedback.conjugated`]:
      'Nach {te} steht der Infinitiv; konjugiert wird nur {form}: {ending}.',
    [`${P}.feedback.te-after`]: 'Fast: {te} steht vor dem Infinitiv, nicht dahinter: {ending}.',
    [`${P}.feedback.german-am`]:
      '«ist am Lesen» ist Deutsch. Im Niederländischen sagst du, wie man es tut: {form} {ending}.',
    [`${P}.feedback.wrong-posture`]:
      'Die Haltung passt nicht zur Situation. Hier ist es {posture}: {form} {ending}.',
    [`${P}.feedback.verb-agreement`]: 'Das Haltungsverb richtet sich nach dem Subjekt: {form}.',
    [`${P}.feedback.ing`]: 'Nach {te} steht einfach der Infinitiv, ohne Endung: {ending}.',
    [`${P}.feedback.with-und`]:
      'Im Niederländischen verbindet {te} die beiden Verben, nicht «und»: {form} {ending}.',
    [`${P}.step.posture`]:
      'Die Haltung ist {posture}; konjugiert: {form}. Was man dabei tut, «{german}», steht als {ending} am Ende.',
    [`${P}.step.straight`]: '{form} steht an zweiter Stelle, {ending} ganz am Ende.',
    [`${P}.step.question`]: 'In der Frage steht {form} vor dem Subjekt, {ending} ganz am Ende.',
    [`${P}.step.sub`]: 'Im Nebensatz mit dat stehen {form} und {ending} zusammen am Ende.',
    [`${P}.step.answer`]: '«{german}» heisst {dutch}',
    [`${P}.step.answer.spoken`]: '{german} heisst {dutch}',

    // Lessons
    [`${O}.lesson.explain`]:
      '«um … zu» heisst {om}. {te} steht direkt vor dem Infinitiv, und der steht am Ende: {ex1}',
    [`${O}.lesson.more`]:
      'Auch nach Adjektiven und Nomen steht {om}, anders als im Deutschen: {ex2} Bei trennbaren Verben steht {te} in der Lücke, in drei Wörtern: {ex3} Nach hoeven, durven, lijken nur {te}: {ex4}',
    [`${O}.lesson.practice`]: 'Jetzt du: Was gehört in die Lücke?',
    [`${P}.lesson.explain`]:
      'Was man gerade tut, sagt man im Niederländischen oft mit der Haltung: sitzen, stehen, liegen, herumgehen + {te} + Infinitiv: {ex1}',
    [`${P}.lesson.more`]:
      'Konjugiert wird nur das Haltungsverb, der Infinitiv bleibt am Ende: {ex2} {ex3} Deutsch sagt eher «am Kochen sein»; das Niederländische sagt, wie man dabei steht.',
    [`${P}.lesson.practice`]: 'Jetzt du: Was gehört in die Lücke?',

    // Summary
    [`${K}.h-omte`]: 'um … zu: om … te',
    [`${K}.omte`]:
      '{om} für einen Zweck und nach Adjektiven und Nomen; {te} direkt vor dem Infinitiv, beide am Ende: {ex1} {ex2}',
    [`${K}.separable`]:
      'Trennbare Verben: {te} in der Lücke, in drei Wörtern: {ex1} Modalverb: {ex2} Nach einem Modalverb im Satz steht kein {te}: {ex3}',
    [`${K}.teonly`]:
      'Nur {te}, ohne om: nach hoeven, durven, lijken, schijnen und nach zonder, door, in plaats van: {ex1} {ex2}',
    [`${K}.h-positional`]: 'Was man gerade tut: zitten, staan, liggen, lopen te',
    [`${K}.positional`]: 'Haltungsverb konjugiert + {te} + Infinitiv am Ende: {ex1} {ex2} {ex3}',

    // Uses
    [`${U}.why.who`]: 'Beim Kennenlernen in den Niederlanden',
    [`${U}.why.said`]:
      'Die Nachbarin fragt, warum du Niederländisch lernst. Du sagst: {s1} Am Telefon fragt sie: {q} Und du: {s2}',
  },
}
