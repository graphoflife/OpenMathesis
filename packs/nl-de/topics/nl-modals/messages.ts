/**
 * Messages of nl.modals, German only (the pack declares `locales: ['de-CH']`).
 * Dutch words come in as arguments marked with `t.foreign`, so the Dutch voice
 * reads them. Swiss spelling: never ß.
 */
import { NO_MESSAGES, type Messages } from '@openmathesis/pack-sdk'

const F = 'nl.modals.forms'
const S = 'nl.modals.sentence'
const Z = 'nl.modals.future'
const K = 'nl.modals.summary'
const U = 'nl.modals.use'

export const messages: Messages = {
  ...NO_MESSAGES,
  'de-CH': {
    // Forms
    [`${F}.prompt`]: 'Setz {inf} in der richtigen Form ein. Auf Deutsch: «{german}»',
    [`${F}.prompt.spoken`]: 'Setz {inf} in der richtigen Form ein. Auf Deutsch: {german}',
    [`${F}.prompt.question`]: 'Setz {inf} in der richtigen Form ein. Auf Deutsch: «{german}»',
    [`${F}.prompt.question.spoken`]: 'Setz {inf} in der richtigen Form ein. Auf Deutsch: {german}',
    [`${F}.prompt.choice`]: 'Welche Form von {inf} passt? {gap} Auf Deutsch: «{german}»',
    [`${F}.prompt.choice.spoken`]: 'Welche Form von {inf} passt? {gapSpoken} Auf Deutsch: {german}',
    [`${F}.prompt.t-form`]:
      'Welche Form von {inf} steht in der Tabelle bei {jij}, die Form mit -t? {gap} Auf Deutsch: «{german}»',
    [`${F}.prompt.t-form.spoken`]:
      'Welche Form von {inf} steht in der Tabelle bei {jij}, die Form mit t? {gapSpoken} Auf Deutsch: {german}',
    [`${F}.prompt.mogen`]: 'Wie sagt man das auf Niederländisch? «{german}»',
    [`${F}.prompt.mogen.spoken`]: 'Wie sagt man das auf Niederländisch? {german}',
    [`${F}.polite`]: ' (höflich)',
    [`${F}.plural`]: ' (Mehrzahl)',
    [`${F}.hint1.sg`]:
      'Bei {ikKan} und {hijKan} haben die Modalverben keine Endung, wie im Deutschen «ich kann, er kann».',
    [`${F}.hint2.sg`]: 'Die fünf kurzen Formen: {kan}, {moet}, {wil}, {mag}, {zal}.',
    [`${F}.hint1.jij`]:
      'Bei {jij} kommt bei {kunnen}, {willen} und {zullen} ein -t dazu, aber nie -st wie im Deutschen.',
    [`${F}.hint2.jij`]:
      'Bei {kunnen} nimmt die Form mit -t den Vokal der Grundform: u statt a. Bei {moeten} und {mogen} bleibt die Form gleich wie bei {ik}.',
    [`${F}.hint1.u`]: 'Bei {u} ist es dieselbe Form wie bei {jij}: {kuntU}.',
    [`${F}.hint2.u`]:
      'Das -t bleibt bei {u} auch in der Frage. Bei {moeten} und {mogen} ändert sich nichts.',
    [`${F}.hint1.je-inv`]: 'Steht {je} hinter dem Verb, fällt das -t weg: {kunJe}.',
    [`${F}.hint2.je-inv`]:
      'Bei {kunnen} bleibt der Vokal der Grundform: {kunJe}, nicht {kuntJe}. Bei den anderen Verben ist es die Form von {ik}.',
    [`${F}.hint1.plural`]:
      'In der Mehrzahl ist die Form gleich der Grundform, wie bei jedem Verb: {wijKunnen}.',
    [`${F}.hint2.plural`]: 'Also: {wjz} + {inf}.',
    [`${F}.hint.mogen1`]: '{mogen} ist ein falscher Freund: Es heisst «dürfen».',
    [`${F}.hint.mogen2`]:
      'Deutsch «mögen» heisst auf Niederländisch {houden} oder (beim Essen) {lekker}.',
    [`${F}.feedback.ik-t`]:
      'Fast: Modalverben sind unregelmässig. Bei {ik} und {hij} haben sie keine Endung, also {right}.',
    [`${F}.feedback.ik-e`]:
      'Das -e kommt aus dem Deutschen. Die Form von {ik} hat keine Endung: {right}.',
    [`${F}.feedback.jij-st`]:
      'Fast: Das ist die deutsche Endung -st. Im Niederländischen gibt es nur -t oder gar keine Endung: {right}.',
    [`${F}.feedback.jij-ik-form`]:
      '{sg} sagt man auch, aber gefragt war die Form mit -t aus der Tabelle: {right}.',
    [`${F}.feedback.infinitive-singular`]:
      'Das ist die Grundform. Sie steht nur in der Mehrzahl; hier heisst es {right}.',
    [`${F}.feedback.plural-singular`]:
      'Das ist die Form der Einzahl. In der Mehrzahl steht die Grundform: {right}.',
    [`${F}.feedback.german-word`]:
      'Das ist noch Deutsch («{germanInf}»). Auf Niederländisch heisst es {right}.',
    [`${F}.feedback.mogen-moegen`]:
      'Falscher Freund: {mogen} heisst «dürfen». Für «mögen» sagt man zum Beispiel {right}',
    [`${F}.step.sg`]:
      'Bei {pron} hat {inf} keine Endung, wie im Deutschen «ich kann, er kann»: {form}.',
    [`${F}.step.jij`]:
      'Bei {pron} heisst es {form}: bei {kunnen}, {willen} und {zullen} mit -t, bei {moeten} und {mogen} unverändert.',
    [`${F}.step.u`]: 'Bei {pron} ist es dieselbe Form wie bei {jij}: {form}.',
    [`${F}.step.je-inv`]:
      'Steht {je} hinter dem Verb, fällt das -t weg: {form}, wie bei allen Verben.',
    [`${F}.step.plural`]: 'Mehrzahl: Die Form ist die Grundform {inf}.',
    [`${F}.step.also`]: 'Im Alltag hört man auch {other}; beides ist richtig.',
    [`${F}.step.moegen`]:
      'Im Satz steht «mögen». {mogen} heisst aber «dürfen». «Mögen» heisst {houden}, bei Essen und Trinken auch {lekker}.',
    [`${F}.step.duerfen`]: 'Im Satz steht «dürfen»: Das ist genau {mogen}.',
    [`${F}.step.answer`]: '«{german}» heisst {dutch}',
    [`${F}.step.answer.spoken`]: '{german} heisst {dutch}',

    // Sentences
    [`${S}.prompt`]: 'Bau den Satz auf Niederländisch: «{german}»',
    [`${S}.prompt.spoken`]: 'Bau den Satz auf Niederländisch: {german}',
    [`${S}.prompt.text`]: 'Schreib auf Niederländisch: «{german}»',
    [`${S}.prompt.text.spoken`]: 'Schreib auf Niederländisch: {german}',
    [`${S}.hint1`]:
      'Wie im Deutschen: Das Modalverb steht an zweiter Stelle, das andere Verb ganz am Ende.',
    [`${S}.hint1.question`]:
      'In der Ja/Nein-Frage steht das Modalverb vorn, das andere Verb ganz am Ende, wie im Deutschen.',
    [`${S}.hint2`]: 'Das Modalverb ist {verb}; {inf} kommt ganz ans Ende, ohne {te}.',
    [`${S}.feedback.te`]:
      'Nach einem Modalverb steht die Grundform ohne {te}, wie im Deutschen ohne «zu»: … {inf}.',
    [`${S}.feedback.infinitive-early`]:
      'Fast: {inf} gehört ganz ans Ende des Satzes, wie im Deutschen.',
    [`${S}.feedback.no-inversion`]:
      'Steht {front} vorn, kommt zuerst das Modalverb {verb} und dann das Subjekt, wie im Deutschen.',
    [`${S}.feedback.two-conjugated`]:
      'Nur das Modalverb {verb} wird konjugiert. Das andere Verb bleibt in der Grundform: {inf}.',
    [`${S}.feedback.german-word`]:
      '«{word}» ist das deutsche Modalverb. Auf Niederländisch heisst es {verb}.',
    [`${S}.step.straight`]:
      'Das Subjekt {subject} steht vorn, das Modalverb {verb} an zweiter Stelle.',
    [`${S}.step.fronted`]:
      '{front} steht vorn. Das Modalverb {verb} bleibt an zweiter Stelle, das Subjekt {subject} kommt dahinter.',
    [`${S}.step.question`]:
      'Ja/Nein-Frage: Das Modalverb {verb} steht vorn, dann das Subjekt {subject}.',
    [`${S}.step.end`]: '{inf} steht in der Grundform ganz am Ende, ohne {te}.',
    [`${S}.step.niet`]: '{niet} steht direkt vor {inf}, wie «nicht» im Deutschen.',
    [`${S}.step.answer`]: '«{german}» heisst {dutch}',
    [`${S}.step.answer.spoken`]: '{german} heisst {dutch}',

    // Future
    [`${Z}.prompt`]: 'Bau den Satz auf Niederländisch: «{german}»',
    [`${Z}.prompt.spoken`]: 'Bau den Satz auf Niederländisch: {german}',
    [`${Z}.prompt.text`]: 'Schreib auf Niederländisch, mit {gaan}: «{german}»',
    [`${Z}.prompt.text.spoken`]: 'Schreib auf Niederländisch, mit {gaan}: {german}',
    [`${Z}.prompt.choice`]: 'Welches Wort passt? {gap} Auf Deutsch: «{german}»',
    [`${Z}.prompt.choice.spoken`]: 'Welches Wort passt? {gapSpoken} Auf Deutsch: {german}',
    [`${Z}.hint1`]:
      'Für die Zukunft nimmt das Niederländische {gaan}, nicht {worden}: «Ich werde kochen» heisst {ex}',
    [`${Z}.hint2`]: '{verb} steht an zweiter Stelle, {inf} ganz am Ende.',
    [`${Z}.hint2.question`]: 'In der Frage steht {verb} vorn, {inf} ganz am Ende.',
    [`${Z}.hint2.choice`]: '{gaan} wird konjugiert wie jedes Verb: {forms}. In der Frage: {gaJe}.',
    [`${Z}.feedback.te`]: 'Nach {gaan} steht die Grundform ohne {te}: … {inf}.',
    [`${Z}.feedback.infinitive-early`]: 'Fast: {inf} gehört ganz ans Ende des Satzes.',
    [`${Z}.feedback.worden`]:
      'Das ist das deutsche «werden». Für die Zukunft sagt man auf Niederländisch {gaan}: {right}. {worden} heisst «werden» im Sinn von «etwas werden».',
    [`${Z}.feedback.participle`]: 'Nach {gaan} steht die Grundform, kein Partizip: {inf}.',
    [`${Z}.feedback.ga-form`]:
      'Fast: {gaan} passt sich dem Subjekt an, wie jedes Verb. Hier heisst es {right}.',
    [`${Z}.step.gaan`]: 'Deutsch «werden» + Grundform wird auf Niederländisch {gaan} + Grundform.',
    [`${Z}.step.straight`]:
      'Das Subjekt {subject} steht vorn, {verb} an zweiter Stelle, {inf} ganz am Ende.',
    [`${Z}.step.fronted`]:
      '{front} steht vorn, dann {verb}, dann das Subjekt {subject}. {inf} kommt ganz ans Ende.',
    [`${Z}.step.question`]: 'Ja/Nein-Frage: {verb} vorn, dann {subject}, {inf} ganz am Ende.',
    [`${Z}.step.answer`]: '«{german}» heisst {dutch}',
    [`${Z}.step.answer.spoken`]: '{german} heisst {dutch}',

    // Lessons
    [`${F}.lesson.explain`]:
      'Die Modalverben kennst du aus dem Deutschen: {kunnen} (können), {moeten} (müssen), {willen} (wollen), {mogen} (dürfen), {zullen} (sollen). Bei {ik} und {hij} haben sie keine Endung: {ikKan}, {hijKan}. In der Mehrzahl steht die Grundform: {wijKunnen}.',
    [`${F}.lesson.jij`]:
      'Bei {jij} und {u} kommt bei {kunnen}, {willen} und {zullen} ein -t dazu: {jijKunt}, {jijWilt}. Die kurze Form ({jijKan}) ist auch richtig. Steht {je} hinter dem Verb, fällt das -t weg: {kunJe}',
    [`${F}.lesson.mogen`]:
      'Achtung: {mogen} heisst «dürfen», nicht «mögen». {magIk} = Darf ich? «Ich mag Käse» heisst {kaas}',
    [`${F}.lesson.practice`]: 'Jetzt du: Wähl die richtige Form.',
    [`${S}.lesson.explain`]:
      'Wie im Deutschen: Das Modalverb steht an zweiter Stelle, das andere Verb in der Grundform ganz am Ende. {ex}',
    [`${S}.lesson.more`]:
      'Steht etwas anderes vorn, kommt das Subjekt hinter das Modalverb: {ex1} In der Frage steht das Modalverb vorn: {ex2} Und anders als im Englischen: kein {te} vor dem Infinitiv.',
    [`${S}.lesson.practice`]: 'Jetzt du: Bau den Satz aus den Kärtchen.',
    [`${Z}.lesson.explain`]:
      'Für die Zukunft sagt man auf Niederländisch nicht {worden}, sondern {gaan} + Grundform: «Ich werde morgen kochen» heisst {ex1}',
    [`${Z}.lesson.more`]:
      '{gaan} wird konjugiert ({forms}), die Grundform steht ganz am Ende: {ex2} {ex3}',
    [`${Z}.lesson.practice`]: 'Jetzt du.',

    // Summary
    [`${K}.h-forms`]: 'Die fünf Modalverben',
    [`${K}.forms`]:
      'Bei {ik} und {hij} keine Endung ({ikKan}, {hijKan}). Bei {jij} und {u} oft ein -t: {jijKunt}, {jijWilt}, {jijZult}; die kurze Form ist auch richtig. Mehrzahl = Grundform. In der Frage: {kunJe}, aber {kuntU}.',
    [`${K}.mogen`]:
      'Falscher Freund: {mogen} heisst «dürfen» ({magIk} = Darf ich?). «Mögen» heisst {houden} oder {lekker}. {zullen} braucht man für Angebote und Vorschläge: {zalIk} {zullenWe}',
    [`${K}.h-sentence`]: 'Der Infinitiv am Satzende',
    [`${K}.sentence`]:
      'Modalverb an zweiter Stelle, Grundform ganz am Ende, ohne {te}: {ex1} Mit etwas anderem vorn: {ex2}',
    [`${K}.h-future`]: 'Die Zukunft mit {gaan}',
    [`${K}.future`]:
      'Deutsch «werden» + Grundform heisst {gaan} + Grundform, nie {worden}: {ex1} {ex2}',

    // Uses
    [`${U}.counter.who`]: 'Am Schalter und beim Arzt in den Niederlanden',
    [`${U}.counter.said`]:
      'Mit zwei Modalverben kommst du weit: {q1} (Darf ich …?) und {q2} (Können Sie …?). Beim Arzttermin sagst du: {s}',
    [`${U}.shop.who`]: 'Eine Detailhandelsfachfrau EFZ',
    [`${U}.shop.said`]:
      'Eine Kundin aus den Niederlanden schaut sich im Laden um. Du bietest Hilfe an: {q1} Beim Bezahlen: {q2}',
  },
}
