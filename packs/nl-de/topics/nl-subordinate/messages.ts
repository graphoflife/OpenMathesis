/**
 * Messages of nl.subordinate, German only (the pack declares `locales:
 * ['de-CH']`). Dutch words come in as arguments marked with `t.foreign`, so
 * the Dutch voice reads them. Swiss spelling: never ß.
 */
import { NO_MESSAGES, type Messages } from '@openmathesis/pack-sdk'

const C = 'nl.subordinate.conjunctions'
const O = 'nl.subordinate.order'
const V = 'nl.subordinate.clusters'
const K = 'nl.subordinate.summary'
const U = 'nl.subordinate.use'

export const messages: Messages = {
  ...NO_MESSAGES,
  'de-CH': {
    // Conjunctions
    [`${C}.prompt`]: 'Welches Wort passt? {gap} Auf Deutsch: «{german}»',
    [`${C}.prompt.spoken`]: 'Welches Wort passt? {gapSpoken} Auf Deutsch: {german}',
    [`${C}.prompt.text`]: 'Schreib das fehlende Wort auf Niederländisch: «{german}»',
    [`${C}.prompt.text.spoken`]: 'Schreib das fehlende Wort auf Niederländisch: {german}',
    [`${C}.hint1.datOmdat`]:
      '{dat} heisst «dass», {omdat} heisst «weil». {want} heisst «denn»: Danach bleibt das Verb an zweiter Stelle.',
    [`${C}.hint1.alsToenOf`]:
      'Ein einmaliges Ereignis in der Vergangenheit: {toen}. Sonst «wenn»: {als}. «ob»: {of}.',
    [`${C}.hint1.meaning`]: 'Lies den deutschen Satz: Welches Bindewort steht dort?',
    [`${C}.hint2.content`]: 'Der Nebensatz sagt, was jemand weiss, denkt oder sagt: «dass».',
    [`${C}.hint2.reason`]: 'Der Nebensatz nennt einen Grund, und das Verb steht am Ende: «weil».',
    [`${C}.hint2.want`]:
      'Ein Grund, aber das Verb steht an zweiter Stelle wie im Hauptsatz: «denn».',
    [`${C}.hint2.als`]:
      'Es geht um die Gegenwart, die Zukunft, eine Bedingung oder etwas, das immer wieder passiert.',
    [`${C}.hint2.toen`]: 'Es geht um ein einziges Mal in der Vergangenheit.',
    [`${C}.hint2.of`]: 'Eine indirekte Ja/Nein-Frage: im Deutschen «ob».',
    [`${C}.hint2.terwijl`]:
      'Zwei Dinge geschehen gleichzeitig, und danach folgt ein ganzer Satz mit Verb.',
    [`${C}.hint2.tijdens`]: 'Danach folgt nur ein Nomen ({tijdens} + Nomen), kein Satz mit Verb.',
    [`${C}.hint2.wanneer`]: 'Eine indirekte Frage nach der Zeit: im Deutschen «wann».',
    [`${C}.hint2.zodat`]: 'Der Nebensatz sagt, wozu etwas gut ist: «damit» oder «sodass».',
    [`${C}.hint2.meaning`]:
      'Die drei Wörter heissen «obwohl», «bevor» und «nachdem». Welches passt?',
    [`${C}.feedback.dat-for-omdat`]:
      '{omdat} gibt einen Grund an («weil»), {dat} leitet einen Inhalt ein («dass»). Hier passt {conj}.',
    [`${C}.feedback.want-for-omdat`]:
      '{want} heisst «denn»: Danach steht das Verb an zweiter Stelle. Mit dem Verb am Ende braucht es {omdat}.',
    [`${C}.feedback.toen-for-als`]:
      '{toen} steht nur für ein einziges Mal in der Vergangenheit. In der Gegenwart, Zukunft oder bei «immer wenn» heisst es {als}.',
    [`${C}.feedback.of-for-als`]:
      '{of} heisst «ob» oder «oder». Für eine Bedingung («wenn») nimmst du {als}.',
    [`${C}.feedback.als-for-toen`]:
      'Fast: Im Deutschen sagt man hier «als». Für ein einmaliges Ereignis in der Vergangenheit heisst es aber {toen}.',
    [`${C}.feedback.als-for-of`]:
      'Im gesprochenen Deutsch hört man manchmal «wenn» statt «ob». Im Niederländischen heisst «ob» immer {of}.',
    [`${C}.feedback.wanneer-for-of`]:
      '{wanneer} heisst «wann» und fragt nach der Zeit. Für eine Ja/Nein-Frage («ob») nimmst du {of}.',
    [`${C}.feedback.terwijl-for-tijdens`]:
      '«während» hat zwei Wörter: {terwijl} vor einem Satz mit Verb, {tijdens} vor einem Nomen. Hier passt {conj}.',
    [`${C}.feedback.german-word`]:
      '«{german}» ist das deutsche Wort. Auf Niederländisch heisst es {conj}.',
    [`${C}.step.content`]:
      '{conj} heisst «{meaning}»: Der Nebensatz sagt, was jemand weiss, denkt oder hofft.',
    [`${C}.step.reason`]:
      '{conj} heisst «{meaning}»: Es nennt einen Grund, das Verb geht ans Ende.',
    [`${C}.step.want`]:
      '{conj} heisst «{meaning}»: Es nennt einen Grund, aber danach folgt ein Hauptsatz mit dem Verb an zweiter Stelle.',
    [`${C}.step.als`]: 'Gegenwart, Zukunft, Bedingung oder «immer wenn»: {conj} («{meaning}»).',
    [`${C}.step.toen`]: 'Ein einziges Mal in der Vergangenheit: {conj}, deutsch «{meaning}».',
    [`${C}.step.of`]: 'Eine indirekte Ja/Nein-Frage: {conj} heisst «{meaning}».',
    [`${C}.step.terwijl`]: 'Vor einem Satz mit Verb heisst «während» {conj}.',
    [`${C}.step.tijdens`]: 'Vor einem Nomen heisst «während» {conj}.',
    [`${C}.step.wanneer`]: 'Eine indirekte Frage nach der Zeit: {conj} heisst «{meaning}».',
    [`${C}.step.zodat`]: '{conj} heisst «{meaning}»: Es sagt, wozu etwas gut ist.',
    [`${C}.step.meaning`]: '{conj} heisst «{meaning}».',
    [`${C}.step.answer`]: '«{german}» heisst {dutch} Das Wort ist {conj}.',
    [`${C}.step.answer.spoken`]: '{german} heisst {dutch} Das Wort ist {conj}.',

    // Verb last
    [`${O}.prompt`]: 'Ergänze den Satz mit den Kärtchen: {gap} Auf Deutsch: «{german}»',
    [`${O}.prompt.spoken`]: 'Ergänze den Satz mit den Kärtchen: {gap} Auf Deutsch: {german}',
    [`${O}.prompt.front`]: 'Bau den ganzen Satz auf Niederländisch: «{german}»',
    [`${O}.prompt.front.spoken`]: 'Bau den ganzen Satz auf Niederländisch: {german}',
    [`${O}.prompt.text`]: 'Schreib den Rest des Satzes auf Niederländisch: «{german}»',
    [`${O}.prompt.text.spoken`]: 'Schreib den Rest des Satzes auf Niederländisch: {german}',
    [`${O}.prompt.text.front`]: 'Schreib den Satz auf Niederländisch: «{german}»',
    [`${O}.prompt.text.front.spoken`]: 'Schreib den Satz auf Niederländisch: {german}',
    [`${O}.hint1`]:
      'Im Nebensatz steht das konjugierte Verb am Ende, genau wie im Deutschen: «dass er krank ist».',
    [`${O}.hint2.end`]:
      'Nach {conj} kommt zuerst das Subjekt {subject}, dann Zeit, Ort und Objekt, und ganz am Schluss {verb}.',
    [`${O}.hint2.sep`]:
      'Ein trennbares Verb bleibt im Nebensatz zusammen, in einem Wort am Ende: {verb}.',
    [`${O}.hint2.front`]:
      'Der Nebensatz zählt als erstes Satzglied. Danach kommt sofort das Verb {mainVerb}, dann {mainSubject}.',
    [`${O}.hint1.want`]: '{conj} heisst «denn»: Danach folgt ein Hauptsatz, kein Nebensatz.',
    [`${O}.hint2.want`]: 'Nach {conj} kommt das Subjekt {subject}, dann gleich das Verb {verb}.',
    [`${O}.feedback.verb-second`]:
      'Das ist die Wortstellung im Hauptsatz. Im Nebensatz mit {conj} steht {verb} ganz am Ende.',
    [`${O}.feedback.verb-before-rest`]:
      'Fast: Zeit und Ort stehen vor dem Verb. {verb} kommt ganz ans Ende, wie im Deutschen.',
    [`${O}.feedback.subject-after-verb`]:
      'Das ist die Wortstellung einer Frage. Direkt nach {conj} kommt das Subjekt {subject}, das Verb ans Ende.',
    [`${O}.feedback.separable-split`]:
      'Im Nebensatz wird das trennbare Verb nicht getrennt: {verb} steht in einem Wort am Ende.',
    [`${O}.feedback.dat-dropped`]:
      'Im Deutschen kann man «dass» weglassen («Ich weiss, er ist krank»). Im Niederländischen braucht es {conj}, und das Verb geht ans Ende.',
    [`${O}.feedback.want-verb-last`]:
      '{conj} ist wie «denn», nicht wie «weil»: Danach steht das Verb an zweiter Stelle, nicht am Ende.',
    [`${O}.feedback.no-inversion`]:
      'Nach einem Nebensatz vorn kommt im Hauptsatz zuerst das Verb, dann das Subjekt: {mainVerb} {mainSubject}, wie im Deutschen.',
    [`${O}.step.conj`]:
      '{conj} («{meaning}») leitet einen Nebensatz ein. Direkt danach kommt das Subjekt {subject}.',
    [`${O}.step.middle`]: 'Dann folgt alles andere: {middle}.',
    [`${O}.step.verb`]: 'Das konjugierte Verb {verb} steht ganz am Ende.',
    [`${O}.step.sep`]: 'Das trennbare Verb bleibt zusammen und steht ganz am Ende: {verb}.',
    [`${O}.step.front`]:
      'Der Nebensatz steht vorn, darum beginnt der Hauptsatz mit dem Verb: {mainVerb} {mainSubject}.',
    [`${O}.step.want`]:
      '{conj} heisst «denn» und leitet einen Hauptsatz ein: Subjekt {subject}, dann das Verb {verb}, dann der Rest.',
    [`${O}.step.answer`]: '«{german}» heisst {dutch}',
    [`${O}.step.answer.spoken`]: '{german} heisst {dutch}',

    // Verb clusters
    [`${V}.prompt`]: 'Ergänze den Satz mit den Kärtchen: {gap} Auf Deutsch: «{german}»',
    [`${V}.prompt.spoken`]: 'Ergänze den Satz mit den Kärtchen: {gap} Auf Deutsch: {german}',
    [`${V}.prompt.text`]: 'Schreib den Nebensatz auf Niederländisch: «{german}»',
    [`${V}.prompt.text.spoken`]: 'Schreib den Nebensatz auf Niederländisch: {german}',
    [`${V}.hint1.modal`]:
      'Im Deutschen steht das Modalverb am Ende («arbeiten muss»). Im Niederländischen kommt es zuerst, der Infinitiv zuletzt.',
    [`${V}.hint2.modal`]:
      'Kein {te} nach einem Modalverb. Alles andere steht vor den beiden Verben.',
    [`${V}.hint1.perfect`]:
      'Beim Perfekt sind beide Reihenfolgen richtig: Hilfsverb + Partizip oder Partizip + Hilfsverb.',
    [`${V}.hint2.perfect`]:
      'Das Hilfsverb ist {hebben} oder {zijn}, wie im Hauptsatz. Hier ist das Partizip {participle}.',
    [`${V}.hint1.future`]: '{finite} wirkt wie ein Modalverb: zuerst {finite}, dann der Infinitiv.',
    [`${V}.hint2.future`]: 'Kein {te} und keine deutsche Reihenfolge: Der Infinitiv kommt zuletzt.',
    [`${V}.hint1.ipp`]:
      'Drei Verben am Ende: zuerst das konjugierte Verb, dann das Modalverb im Infinitiv, zuletzt das Hauptverb.',
    [`${V}.hint2.ipp`]: 'Die Reihenfolge ist also {cluster}.',
    [`${V}.feedback.german-modal-order`]:
      'Das ist die deutsche Reihenfolge. Im Niederländischen steht das Modalverb vor dem Infinitiv: {cluster}.',
    [`${V}.feedback.ipp-participle`]:
      'Fast: Mit einem zweiten Verb steht das Modalverb im Perfekt als Infinitiv, nicht als Partizip: {cluster}. Wie im Deutschen «hat arbeiten müssen».',
    [`${V}.feedback.ipp-order`]:
      'Das Hilfsverb kommt zuerst, dann das Modalverb, zuletzt das Hauptverb: {cluster}.',
    [`${V}.feedback.te-infinitive`]:
      'Nach einem Modalverb oder {finite} steht der Infinitiv ohne {te}, wie im Deutschen ohne «zu».',
    [`${V}.feedback.cluster-split`]:
      'Die Verben bleiben zusammen am Ende. Alles andere ({middle}) kommt davor: {cluster}.',
    [`${V}.feedback.wrong-auxiliary`]:
      'Das Hilfsverb ist hier {finite}, nicht {otherAux}. Die Regel ist dieselbe wie im Hauptsatz.',
    [`${V}.feedback.finite-not-conjugated`]:
      'Das erste Verb muss zum Subjekt {subject} passen: {finite}, nicht {finiteInf}.',
    [`${V}.feedback.verb-missing`]:
      'Hier fehlt ein Verb: Zu {finite} gehört noch der Infinitiv {inf}.',
    [`${V}.step.frame`]:
      'Nach {conj} kommt das Subjekt {subject}, dann {middle}. Die Verben stehen zusammen am Ende.',
    [`${V}.step.frame.short`]:
      'Nach {conj} kommt das Subjekt {subject}. Die Verben stehen zusammen am Ende.',
    [`${V}.step.modal`]:
      'Anders als im Deutschen kommt das Modalverb zuerst, dann der Infinitiv: {cluster}.',
    [`${V}.step.perfect`]:
      'Hilfsverb und Partizip: {cluster}. Auch die andere Reihenfolge ist richtig: {other}.',
    [`${V}.step.future`]:
      '{finite} steht zuerst, wie ein Modalverb, dann der Infinitiv: {cluster}.',
    [`${V}.step.ipp`]:
      'Drei Verben: zuerst das konjugierte Verb, dann das Modalverb im Infinitiv, dann das Hauptverb: {cluster}.',
    [`${V}.step.answer`]: '«{german}» heisst {dutch}',
    [`${V}.step.answer.spoken`]: '{german} heisst {dutch}',

    // Lessons
    [`${C}.lesson.explain`]:
      'Die wichtigsten Bindewörter für Nebensätze: {dat} (dass), {omdat} (weil), {als} (wenn), {of} (ob). Zum Beispiel: {ex}',
    [`${C}.lesson.more`]:
      'Achtung bei «als»: Ein einziges Mal in der Vergangenheit heisst {toen} ({ex1}). Sonst steht {als}, auch für «wenn». Und {want} heisst «denn», nicht «wann»: {ex2}',
    [`${C}.lesson.practice`]: 'Jetzt du: Wähle das passende Wort.',
    [`${O}.lesson.explain`]:
      'Im Nebensatz steht das Verb am Ende, genau wie im Deutschen: {ex1} Trennbare Verben bleiben dort zusammen: {ex2}',
    [`${O}.lesson.more`]: 'Steht der Nebensatz vorn, beginnt der Hauptsatz mit dem Verb: {ex}',
    [`${O}.lesson.practice`]: 'Jetzt du: Bau den Nebensatz aus den Kärtchen.',
    [`${V}.lesson.explain`]:
      'Mit Modalverb dreht das Niederländische die deutsche Reihenfolge um: «dass ich arbeiten muss» heisst {ex1}',
    [`${V}.lesson.more`]:
      'Beim Perfekt sind beide Reihenfolgen richtig: {ex2} Mit Modalverb im Perfekt stehen drei Verben am Ende, das Modalverb als Infinitiv: {ex3}',
    [`${V}.lesson.practice`]: 'Jetzt du: Bau den Nebensatz mit beiden Verben.',

    // Summary
    [`${K}.h-words`]: 'Die Bindewörter',
    [`${K}.als-toen`]:
      'Einmal in der Vergangenheit: {toen} ({ex1}). Sonst, auch für «wenn»: {als} ({ex2}). «ob» heisst {of}.',
    [`${K}.want`]:
      '{want} (denn), {maar} (aber), {en} (und) und {dus} (also) leiten Hauptsätze ein: Das Verb bleibt an zweiter Stelle. {ex}',
    [`${K}.h-order`]: 'Das Verb am Ende',
    [`${K}.order`]:
      'Bindewort, Subjekt, alles andere, Verb: {ex1} Trennbare Verben bleiben zusammen. Nebensatz vorn: Der Hauptsatz beginnt mit dem Verb: {ex2}',
    [`${K}.h-clusters`]: 'Mehrere Verben am Ende',
    [`${K}.clusters`]:
      'Modalverb zuerst, Infinitiv zuletzt: {ex1} Perfekt in beiden Reihenfolgen: {ex2} Modalverb im Perfekt: {ex3}',

    // Uses
    [`${U}.train.who`]: 'Im Zug in den Niederlanden',
    [`${U}.train.said`]:
      'Du willst dein Velo mitnehmen. Auf einem Schild steht: {s1} Du fragst den Kondukteur: {s2}',
    [`${U}.office.who`]: 'Eine Kauffrau EFZ',
    [`${U}.office.said`]:
      'Eine Lieferung an einen Kunden in Utrecht kommt zu spät. Sie schreibt ihm: {s}',
  },
}
