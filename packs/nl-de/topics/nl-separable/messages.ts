/**
 * Messages of nl.separable, German only (the pack declares `locales:
 * ['de-CH']`). Dutch words come in as arguments marked with `t.foreign`, so
 * the Dutch voice reads them. Swiss spelling: never ß.
 */
import { NO_MESSAGES, type Messages } from '@openmathesis/pack-sdk'

const P = 'nl.separable.present'
const Q = 'nl.separable.perfect'
const K = 'nl.separable.summary'
const U = 'nl.separable.use'

export const messages: Messages = {
  ...NO_MESSAGES,
  'de-CH': {
    // Present
    [`${P}.prompt`]: 'Bau den Satz auf Niederländisch ({inf}): «{german}»',
    [`${P}.prompt.spoken`]: 'Bau den Satz auf Niederländisch, mit {inf}: {german}',
    [`${P}.prompt.text`]: 'Schreib auf Niederländisch ({inf}): «{german}»',
    [`${P}.prompt.text.spoken`]: 'Schreib auf Niederländisch, mit {inf}: {german}',
    [`${P}.hint1`]:
      'Wie bei «anrufen – ich rufe an»: Das Verb steht an seiner Stelle, die Vorsilbe wandert ans Ende.',
    [`${P}.hint2`]:
      'Trenn {inf} in {prefix} und {base}. Konjugiert wird {base}; {prefix} kommt ganz ans Ende, auch hinter Objekt, Zeit und Ort.',
    [`${P}.hint1.modal`]:
      'Mit einem Modalverb oder {gaan} steht das trennbare Verb in der Grundform am Ende, wie im Deutschen.',
    [`${P}.hint2.modal`]: 'In der Grundform bleibt {inf} zusammen, in einem Wort.',
    [`${P}.feedback.not-split`]:
      'Fast: {inf} ist trennbar. Im Hauptsatz steht nur {finite} an der Stelle des Verbs; {prefix} kommt ans Ende.',
    [`${P}.feedback.prefix-early`]:
      'Die Vorsilbe {prefix} gehört ganz ans Ende, hinter Objekt, Zeit und Ort, wie im Deutschen.',
    [`${P}.feedback.infinitive`]:
      'Die Grundform {inf} passt hier nicht. Das Verb wird konjugiert ({finite}), {prefix} steht am Ende.',
    [`${P}.feedback.t-ik`]: 'Bei {ik} ist das Verb nur der Stamm, ohne -t: {finite}.',
    [`${P}.feedback.t-missing`]:
      'Hier fehlt das -t: Bei {pronouns} kommt ein -t an den Stamm: {finite}.',
    [`${P}.feedback.jij-t-inverted`]:
      'Fast: Steht {je} hinter dem Verb, fällt das -t weg: {finite}.',
    [`${P}.feedback.prefix-wrong`]:
      'Die Vorsilbe ist im Niederländischen eine andere: {inf}, nicht {wrong}. Lern die Vorsilbe mit dem Verb.',
    [`${P}.feedback.german-word`]:
      '«{german}» ist die deutsche Vorsilbe («{germanInf}»). Auf Niederländisch heisst es {prefix}.',
    [`${P}.step.split`]:
      '{inf} («{german}») ist trennbar: {prefix} + {base}. Wie im Deutschen trennt sich die Vorsilbe im Hauptsatz ab.',
    [`${P}.step.straight`]: 'Das konjugierte Verb {finite} steht an zweiter Stelle.',
    [`${P}.step.fronted`]:
      'Das konjugierte Verb {finite} steht an zweiter Stelle, das Subjekt dahinter.',
    [`${P}.step.question`]: 'In der Ja/Nein-Frage steht das konjugierte Verb {finite} vorn.',
    [`${P}.step.end`]: 'Die Vorsilbe {prefix} kommt ganz ans Ende des Satzes.',
    [`${P}.step.modal`]:
      'Mit {modal} steht {inf} in der Grundform am Ende und bleibt zusammen, wie «anrufen» in «Ich will dich anrufen».',
    [`${P}.step.answer`]: '«{german}» heisst {dutch}',
    [`${P}.step.answer.spoken`]: '{german} heisst {dutch}',

    // Perfect
    [`${Q}.prompt.participle`]: 'Wie heisst das Partizip von {inf} («{german}»)?',
    [`${Q}.prompt.aux`]: 'Welches Hilfsverb passt? {gap} Auf Deutsch: «{german}»',
    [`${Q}.prompt.aux.spoken`]: 'Welches Hilfsverb passt? {gapSpoken} Auf Deutsch: {german}',
    [`${Q}.prompt`]: 'Bau den Satz auf Niederländisch ({inf}): «{german}»',
    [`${Q}.prompt.spoken`]: 'Bau den Satz auf Niederländisch, mit {inf}: {german}',
    [`${Q}.prompt.text`]: 'Schreib auf Niederländisch ({inf}): «{german}»',
    [`${Q}.prompt.text.spoken`]: 'Schreib auf Niederländisch, mit {inf}: {german}',
    [`${Q}.hint1.participle`]:
      'Wie im Deutschen («an-ge-rufen») steht {ge} zwischen der Vorsilbe und dem Rest.',
    [`${Q}.hint2.weak`]:
      'Bilde zuerst das Partizip von {base}, dann setz {prefix} davor. Für -t oder -d: der Stamm und {kofschip}.',
    [`${Q}.hint2.strong`]:
      '{base} ist unregelmässig. Nimm sein Partizip ({baseParticiple}) und setz {prefix} davor.',
    [`${Q}.hint1.aux`]:
      'Wie bei den anderen Verben: Bewegung zu einem Ziel oder eine Veränderung → {zijn}, sonst {hebben}.',
    [`${Q}.hint2.zijn`]:
      'Bei {inf} kommt man irgendwo an oder bewegt sich weg: Das braucht {zijn}.',
    [`${Q}.hint2.hebben`]: '{inf} hat ein Objekt oder ist keine Bewegung: Das braucht {hebben}.',
    [`${Q}.hint1.sentence`]:
      'Das Hilfsverb steht an zweiter Stelle, das Partizip als ein Wort ganz am Ende.',
    [`${Q}.hint2.sentence`]: 'Im Partizip bleibt {prefix} dran, mit {ge} in der Mitte.',
    [`${Q}.feedback.ge-front`]:
      'Fast: {ge} kommt nicht an den Anfang, sondern zwischen Vorsilbe und Stamm: {participle}.',
    [`${Q}.feedback.ge-missing`]:
      'Hier fehlt {ge}. Es steht zwischen der Vorsilbe und dem Rest: {participle}.',
    [`${Q}.feedback.ge-twice`]: 'Ein {ge} reicht, und zwar in der Mitte: {participle}.',
    [`${Q}.feedback.separated`]:
      'Im Perfekt bleibt die Vorsilbe am Partizip, in einem Wort am Ende: {participle}.',
    [`${Q}.feedback.t-for-d`]:
      'Fast: Der Stamm {stem} endet nicht auf einen Laut aus {kofschip}, also -d: {participle}.',
    [`${Q}.feedback.d-for-t`]:
      'Fast: Der Stamm {stem} endet auf einen Laut aus {kofschip}, also -t: {participle}.',
    [`${Q}.feedback.zijn-for-hebben`]:
      'Bei {inf} ist es {hebben}, nicht {zijn}: Es gibt ein Objekt oder keine Bewegung zu einem Ziel.',
    [`${Q}.feedback.hebben-for-zijn`]:
      '{inf} ist eine Bewegung oder eine Veränderung, darum {zijn}, wie im Deutschen meist «sein».',
    [`${Q}.feedback.strong-weak`]:
      'Fast: {inf} ist unregelmässig. Das Partizip endet wie bei {baseParticiple}: {participle}.',
    [`${Q}.feedback.german-word`]:
      'Das ist das deutsche Partizip. Auf Niederländisch heisst es {participle}.',
    [`${Q}.step.weak`]:
      '{base} ist regelmässig: Der Stamm {stem} bekommt {ge} davor und -{end} danach ({kofschip}): {baseParticiple}.',
    [`${Q}.step.strong`]: '{base} ist unregelmässig, sein Partizip heisst {baseParticiple}.',
    [`${Q}.step.sandwich`]:
      'Die Vorsilbe {prefix} kommt davor, in einem Wort: {prefix} + {baseParticiple}.',
    [`${Q}.step.participle`]: 'Das Partizip von {inf} heisst {participle} (deutsch «{german}»).',
    [`${Q}.step.hebben`]:
      '{inf} braucht {aux}: Es hat ein Objekt oder ist keine Bewegung zu einem Ziel.',
    [`${Q}.step.zijn`]: '{inf} braucht {aux}: Es ist eine Bewegung oder eine Veränderung.',
    [`${Q}.step.answer`]: '«{german}» heisst {dutch}',
    [`${Q}.step.answer.spoken`]: '{german} heisst {dutch}',

    // Lessons
    [`${P}.lesson.explain`]:
      'Trennbare Verben kennst du aus dem Deutschen: «anrufen – ich rufe dich an». Im Niederländischen ist es genauso: {inf} → {ex}',
    [`${P}.lesson.more`]:
      'Die Vorsilbe kommt ganz ans Ende, auch in Fragen ({ex1}). Mit einem Modalverb oder {gaan} bleibt das Verb zusammen: {ex2} Achtung: Die Vorsilbe ist oft eine andere als im Deutschen: {opbellen} heisst «anrufen», {uitnodigen} heisst «einladen».',
    [`${P}.lesson.practice`]: 'Jetzt du: Bau den Satz aus den Kärtchen.',
    [`${Q}.lesson.explain`]:
      'Im Partizip steht {ge} zwischen Vorsilbe und Stamm, wie im Deutschen «an-ge-rufen»: {ex1}, {ex2}, {ex3}.',
    [`${Q}.lesson.more`]:
      'Das Hilfsverb folgt denselben Regeln wie sonst: Mit Objekt {hebben} ({ex4}), bei Bewegung und Ankommen {zijn} ({ex5}). Vorsilben wie {insep} trennen sich nie und haben kein {ge}: {ex6}.',
    [`${Q}.lesson.practice`]: 'Jetzt du: Bilde das Partizip.',

    // Summary
    [`${K}.h-present`]: 'Trennbare Verben im Präsens',
    [`${K}.present`]:
      'Im Hauptsatz wandert die Vorsilbe ans Ende, hinter Objekt, Zeit und Ort: {ex1} {ex2} Mit Modalverb oder {gaan} bleibt das Verb zusammen: {ex3}',
    [`${K}.prefix`]:
      'Lern die Vorsilbe mit dem Verb, sie ist oft anders als im Deutschen. Nie getrennt werden {insep}: {ex}',
    [`${K}.h-perfect`]: 'Trennbare Verben im Perfekt',
    [`${K}.perfect`]:
      'Vorsilbe + {ge} + Stamm + -t/-d, oder die Vorsilbe vor dem unregelmässigen Partizip, in einem Wort: {ex1}, {ex2}. Hilfsverb wie sonst: {ex3} {ex4}',

    // Uses
    [`${U}.phone.who`]: 'Am Telefon in den Niederlanden',
    [`${U}.phone.said`]:
      'Du rufst eine Praxis an und erreichst niemanden. Auf dem Band heisst es: {q} Und du sagst zum Schluss: {s}',
    [`${U}.logistics.who`]: 'Ein Logistiker EFZ',
    [`${U}.logistics.said`]:
      'Ein Fahrer aus den Niederlanden meldet sich: {s1} Am Abend schreibst du ins Protokoll: {s2}',
  },
}
