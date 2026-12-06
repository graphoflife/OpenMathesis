/**
 * Messages of nl.perfect, German only (the pack declares `locales:
 * ['de-CH']`). Dutch words come in as arguments marked with `t.foreign`, so
 * the Dutch voice reads them. Swiss spelling: never ß.
 */
import { NO_MESSAGES, type Messages } from '@openmathesis/pack-sdk'

const W = 'nl.perfect.weak'
const S = 'nl.perfect.strong'
const A = 'nl.perfect.auxiliary'
const K = 'nl.perfect.summary'

export const messages: Messages = {
  ...NO_MESSAGES,
  'de-CH': {
    // Weak
    [`${W}.prompt`]: 'Wie heisst das Partizip von {inf} («{german}»)?',
    [`${W}.prompt.choice`]: 'Welches Partizip von {inf} («{german}») ist richtig?',
    [`${W}.hint1`]:
      'Nimm den Stamm von {inf}. Endet die Grundform vor -en auf t, k, f, s, ch oder p («’t kofschip»), kommt -t dazu, sonst -d.',
    [`${W}.hint2.t`]: 'Der Stamm {stem} endet auf einen Buchstaben aus «’t kofschip».',
    [`${W}.hint2.d`]:
      'Der Stamm {stem} endet auf einen Buchstaben, der nicht in «’t kofschip» steht.',
    [`${W}.hint2.td`]: 'Der Stamm {stem} endet schon auf t oder d. Dann kommt nichts mehr dazu.',
    [`${W}.hint2.vz`]:
      'Schau auf die Grundform {inf}: Vor -en steht v oder z, nicht f oder s. Das entscheidet.',
    [`${W}.hint2.prefix`]:
      '{inf} beginnt mit einer unbetonten Vorsilbe. Wie im Deutschen («bestellt», «bezahlt») kommt dann kein ge- dazu.',
    [`${W}.feedback.d-for-t`]:
      'Fast: Die Grundform {inf} hat vor -en ein {letter}. Das steht in «’t kofschip», also -t: {part}.',
    [`${W}.feedback.t-for-d`]:
      'Fast: Die Grundform {inf} hat vor -en ein {letter}. Das steht nicht in «’t kofschip», also -d: {part}.',
    [`${W}.feedback.t-for-d.vz`]:
      'Fast: Entscheidend ist die Grundform {inf}. Vor -en steht {letter}, nicht f oder s. Darum -d: {part}.',
    [`${W}.feedback.t-for-d.td`]:
      'Fast: Der Stamm {stem} endet schon auf d. Da kommt nichts mehr dazu: {part}.',
    [`${W}.feedback.ge-missing`]: 'Fast: Vorne fehlt ge-, wie im Deutschen «gemacht»: {part}.',
    [`${W}.feedback.ge-after-prefix`]:
      '{inf} beginnt mit einer unbetonten Vorsilbe. Dann kommt kein ge- dazu, wie im Deutschen «bestellt»: {part}.',
    [`${W}.feedback.double-t`]:
      'Der Stamm {stem} endet schon auf t. Ein zweites t kommt nicht dazu: {part}.',
    [`${W}.feedback.stem-spelling`]:
      'Geh vom Stamm aus, mit seiner Schreibung: {stem}. Daraus wird {part}.',
    [`${W}.feedback.infinitive`]:
      'Die Endung -en haben die starken Verben. {inf} ist regelmässig: ge- + Stamm + t oder d, also {part}.',
    [`${W}.feedback.german-word`]:
      'Das ist das deutsche Partizip. Auf Niederländisch heisst es {part}.',
    [`${W}.step.stem`]: 'Der Stamm von {inf} ist {stem}.',
    [`${W}.step.t`]:
      'Vor -en steht in {inf} ein {letter}. Das ist ein Buchstabe aus «’t kofschip» (t, k, f, s, ch, p): Die Endung ist -t.',
    [`${W}.step.d`]:
      'Vor -en steht in {inf} ein {letter}. Das ist nicht in «’t kofschip» (t, k, f, s, ch, p): Die Endung ist -d.',
    [`${W}.step.vz`]:
      'Vor -en steht in {inf} ein {letter}. Das zählt, nicht das {last} im Stamm. {letter} ist nicht in «’t kofschip»: Die Endung ist -d.',
    [`${W}.step.td`]: 'Der Stamm endet schon auf {letter}. Es kommt keine Endung dazu.',
    [`${W}.step.ge`]: 'Vorne kommt ge- dazu: {part}.',
    [`${W}.step.prefix`]:
      '{prefix}- ist eine unbetonte Vorsilbe. Wie im Deutschen kommt kein ge- dazu: {part}.',
    [`${W}.step.answer`]: 'Mit Hilfsverb: {sentence}.',
    [`${W}.lesson.explain`]:
      'Das Perfekt ist im Niederländischen die normale Vergangenheit, wie im Schweizerdeutschen. Hilfsverb an zweiter Stelle, Partizip am Ende: {gewerkt} = Ich habe gestern gearbeitet.',
    [`${W}.lesson.kofschip`]:
      'Regelmässige Verben: ge- + Stamm + t oder d. Endet die Grundform vor -en auf einen Buchstaben aus «’t kofschip» (t, k, f, s, ch, p), kommt -t: {werken} → {werkt}. Sonst -d: {wonen} → {woond}.',
    [`${W}.lesson.special`]:
      'Endet der Stamm schon auf t oder d, kommt nichts dazu: {praat}. Bei {reizen} zählt das z der Grundform: {gereisd}. Nach be-, ver-, ont-, her- kein ge-: {besteld}.',
    [`${W}.lesson.practice`]: 'Jetzt du: Wähl das richtige Partizip.',

    // Strong
    [`${S}.prompt`]: 'Wie heisst das Partizip von {inf} («{german}»)?',
    [`${S}.prompt.choice`]: 'Welches Partizip von {inf} («{german}») ist richtig?',
    [`${S}.hint1.german`]:
      '{inf} ist ein starkes Verb. Denk an das deutsche «{germanPart}»: Das niederländische Partizip sieht ähnlich aus und endet auch auf -en.',
    [`${S}.hint1.strong`]:
      '{inf} ist ein starkes Verb: ge- + Stamm mit neuem Vokal + -en, wie im Deutschen.',
    [`${S}.hint1.mixed`]:
      '{inf} ist ein Mischverb wie «bringen – gebracht»: neuer Vokal und -cht am Ende.',
    [`${S}.hint1.no-ge`]:
      '{inf} beginnt mit einer unbetonten Vorsilbe: kein ge-, wie im Deutschen «vergessen».',
    [`${S}.hint2`]: 'Es beginnt mit {start}',
    [`${S}.feedback.weak-ending`]:
      '{inf} ist unregelmässig: Die Regel mit «’t kofschip» gilt hier nicht. Richtig: {part}.',
    [`${S}.feedback.infinitive`]: 'Nur ge- vor die Grundform reicht hier nicht: {inf} → {part}.',
    [`${S}.feedback.german-vowel`]:
      'Fast: «{germanPart}» ist die deutsche Schreibung. Auf Niederländisch: {part}.',
    [`${S}.feedback.german-word`]:
      'Das ist das deutsche Partizip «{germanPart}». Auf Niederländisch heisst es {part}.',
    [`${S}.feedback.no-ge`]:
      '{inf} beginnt mit einer unbetonten Vorsilbe. Dann kommt kein ge- dazu, wie im Deutschen «vergessen»: {part}.',
    [`${S}.feedback.mixed-ending`]:
      '{inf} ist ein Mischverb: neuer Vokal und -cht am Ende, wie im Deutschen «gebracht». Richtig: {part}.',
    [`${S}.step.strong`]:
      '{inf} ist ein starkes Verb. Das Partizip folgt keiner Regel: Man lernt es mit der Grundform.',
    [`${S}.step.mixed`]:
      '{inf} ist ein Mischverb: neuer Vokal und -cht am Ende. Man lernt es mit der Grundform.',
    [`${S}.step.no-ge`]:
      '{inf} beginnt mit einer unbetonten Vorsilbe: Das Partizip hat kein ge-. Man lernt es mit der Grundform.',
    [`${S}.step.german`]: 'Deutsch «{germanPart}», Niederländisch {part}.',
    [`${S}.step.answer`]: 'Mit Hilfsverb: {sentence}.',
    [`${S}.step.answer.both`]:
      'Das Partizip ist {sentence}. Als Hilfsverb gehen hier {zijn} und {hebben}.',
    [`${S}.lesson.explain`]:
      'Starke Verben enden wie im Deutschen auf -en, oft mit neuem Vokal. Viele sehen aus wie im Deutschen: gegessen → {gegeten}, getrunken → {gedronken}, gefunden → {gevonden}.',
    [`${S}.lesson.vowel`]:
      'Oft ist ein Buchstabe anders: geschrieben → {geschreven}, genommen → {genomen}. Mischverben haben -cht: {gekocht} (gekauft), {gebracht}. Nach be-, ver- kein ge-: {begonnen}, {vergeten}.',
    [`${S}.lesson.practice`]: 'Jetzt du: Wähl das richtige Partizip.',

    // Auxiliary
    [`${A}.prompt`]:
      'Setz {hebben} oder {zijn} in der richtigen Form ein: {gap} Auf Deutsch: «{german}»',
    [`${A}.prompt.spoken`]:
      'Setz {hebben} oder {zijn} in der richtigen Form ein: {gapSpoken} Auf Deutsch: {german}',
    [`${A}.prompt.choice`]: 'Welches Hilfsverb passt? {gap} Auf Deutsch: «{german}»',
    [`${A}.prompt.choice.spoken`]: 'Welches Hilfsverb passt? {gapSpoken} Auf Deutsch: {german}',
    [`${A}.prompt.tiles`]: 'Bau den Satz auf Niederländisch: «{german}»',
    [`${A}.prompt.tiles.spoken`]: 'Bau den Satz auf Niederländisch: {german}',
    [`${A}.hint1.rule`]:
      'Bewegung von A nach B oder eine Veränderung: {zijn}. Alles andere: {hebben}.',
    [`${A}.hint1.order`]: 'Wie im Deutschen: Hilfsverb an zweiter Stelle, Partizip ganz am Ende.',
    [`${A}.hint1.order.question`]:
      'Wie im Deutschen: In der Frage steht das Hilfsverb vorne, das Partizip ganz am Ende.',
    [`${A}.hint2.clear-hebben`]: 'Bei {inf} bewegt sich niemand von A nach B. Also {hebben}.',
    [`${A}.hint2.clear-zijn`]:
      '{inf} ist eine Bewegung von A nach B. Also {zijn}, wie im Deutschen.',
    [`${A}.hint2.state`]:
      'Bei {inf} geht es um einen Zustand, der sich ändert oder bleibt. Wie im Deutschen: {zijn}.',
    [`${A}.hint2.posture`]:
      'Sitzen, stehen, liegen: im Niederländischen immer {hebben}, auch wenn man in der Schweiz «ich bin gesessen» sagt.',
    [`${A}.hint2.goal-zijn`]: 'Hier ist ein Ziel genannt: Bewegung von A nach B, also {zijn}.',
    [`${A}.hint2.goal-hebben`]:
      'Hier ist kein Ziel genannt, es zählt nur die Tätigkeit. Dann steht {hebben}, anders als im Deutschen.',
    [`${A}.feedback.zijn-for-hebben`]:
      'Hier gibt es keine Bewegung zu einem Ziel und keine Veränderung. Darum {hebben}: {right}',
    [`${A}.feedback.hebben-for-zijn`]:
      '{inf} ist hier eine Bewegung von A nach B. Dann steht {zijn}, wie im Deutschen: {right}',
    [`${A}.feedback.hebben-for-zijn.state`]:
      '{inf} geht wie im Deutschen mit {zijn} («ich bin gewesen, geblieben, geworden»): {right}',
    [`${A}.feedback.posture-zijn`]:
      'In der Schweiz sagt man «ich bin gesessen». Im Niederländischen stehen sitzen, stehen und liegen immer mit {hebben}: {right}',
    [`${A}.feedback.wrong-person`]:
      'Das Hilfsverb ist richtig, aber nicht in der Form für {subject}: {right}',
    [`${A}.feedback.participle-early`]:
      'Das Partizip steht ganz am Ende, wie im Deutschen: {right}',
    [`${A}.step.clear-hebben`]:
      'Bei {inf} bewegt sich niemand von A nach B, und nichts verändert sich: Hilfsverb {hebben}.',
    [`${A}.step.clear-zijn`]: '{inf} ist eine Bewegung von A nach B: Hilfsverb {zijn}.',
    [`${A}.step.state`]:
      '{inf} beschreibt einen Zustand, der sich ändert oder bleibt: Hilfsverb {zijn}.',
    [`${A}.step.posture`]:
      '{inf} ist ein Verb der Haltung (sitzen, stehen, liegen): im Niederländischen immer {hebben}.',
    [`${A}.step.goal-zijn`]:
      'Mit einem Ziel ist {inf} eine Bewegung von A nach B: Hilfsverb {zijn}.',
    [`${A}.step.goal-hebben`]:
      'Ohne Ziel zählt bei {inf} nur die Tätigkeit: Hilfsverb {hebben} (im Deutschen «sein»).',
    [`${A}.step.form`]: 'Zu {subject} gehört die Form {form}.',
    [`${A}.step.form.inv`]:
      'Steht {subject} nach dem Hilfsverb, fällt das -t weg: {form}, wie bei jedem Verb.',
    [`${A}.step.order.question`]:
      'In der Frage steht das Hilfsverb vorne, das Partizip {part} ganz am Ende.',
    [`${A}.step.order`]: 'Das Hilfsverb steht an zweiter Stelle, das Partizip {part} ganz am Ende.',
    [`${A}.step.answer`]: '{dutch} heisst «{german}»',
    [`${A}.step.answer.question`]:
      '{dutch} heisst «{german}» In der Frage steht das Hilfsverb {form} vorne.',
    [`${A}.lesson.explain`]:
      'Wie im Deutschen gibt es zwei Hilfsverben. Normal ist {hebben}: {gelezen}. Bei Bewegung von A nach B oder einer Veränderung steht {zijn}: {gegaan}, {geworden}.',
    [`${A}.lesson.posture`]:
      'Achtung, Schweizerdeutsch: «Ich bin gesessen» heisst {gezeten}. Sitzen, stehen, liegen haben immer {hebben}. Und mit oder ohne Ziel: {fietsenZijn}, aber {fietsenHebben}.',
    [`${A}.lesson.practice`]: 'Jetzt du: Wähl das Hilfsverb.',

    // Summary
    [`${K}.h-frame`]: 'So wird es gebaut',
    [`${K}.frame`]:
      'Die normale Vergangenheit, wie im Schweizerdeutschen: Hilfsverb ({hebben} oder {zijn}) an zweiter Stelle, Partizip am Ende. {example}',
    [`${K}.h-weak`]: 'Regelmässige Verben',
    [`${K}.weak`]:
      'ge- + Stamm + t oder d. «’t kofschip»: Endet die Grundform vor -en auf t, k, f, s, ch oder p, dann -t ({gewerkt}), sonst -d ({gewoond}).',
    [`${K}.weak-special`]:
      'Stamm auf t oder d: nichts dazu ({gepraat}). v und z der Grundform zählen: {gereisd}, {geleefd}. Unbetonte Vorsilbe be-, ver-, ont-, her-: kein ge- ({besteld}, {verhuisd}).',
    [`${K}.h-strong`]: 'Unregelmässige Verben',
    [`${K}.strong`]:
      'Auswendig lernen, mit der Grundform: {gegeten}, {gedronken}, {geschreven}, {gegaan}, {geweest}, {gehad}. Mischverben mit -cht: {gekocht}, {gebracht}, {gedacht}. Ohne ge-: {begonnen}, {vergeten}.',
    [`${K}.h-aux`]: 'hebben oder zijn',
    [`${K}.aux`]:
      'Bewegung von A nach B oder Veränderung: {zijn} ({gegaan}, {gebleven}). Sonst {hebben}. Sitzen, stehen, liegen immer mit {hebben}: {gezeten}.',
    [`${K}.h-words`]: 'Wörter',
    [`${K}.w.participle`]: 'das Partizip',
    [`${K}.w.auxiliary`]: 'das Hilfsverb',
    [`${K}.w.weak`]: 'das schwache (regelmässige) Verb',
    [`${K}.w.strong`]: 'das starke (unregelmässige) Verb',
    [`${K}.w.yesterday`]: 'gestern',
    [`${K}.w.already`]: 'schon',
    [`${K}.w.last-week`]: 'letzte Woche',

    // Uses
    'nl.perfect.use.weekend.who': 'Im Alltag',
    'nl.perfect.use.weekend':
      'Am Montag fragt die Nachbarin in Utrecht: {q} Du erzählst: {s1} {s2}',
    'nl.perfect.use.kitchen.who': 'Ein Koch',
    'nl.perfect.use.kitchen':
      'Ein Koch arbeitet in einem Restaurant in Amsterdam. Bei der Übergabe sagt er der Kollegin, was schon erledigt ist: {s}',
  },
}
