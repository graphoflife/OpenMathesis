/**
 * Messages of nl.past, German only (the pack declares `locales: ['de-CH']`).
 * Dutch words come in as arguments marked with `t.foreign`, so the Dutch
 * voice reads them. Swiss spelling: never ß.
 */
import { NO_MESSAGES, type Messages } from '@openmathesis/pack-sdk'

const W = 'nl.past.weak'
const S = 'nl.past.strong'
const U = 'nl.past.use'
const K = 'nl.past.summary'

export const messages: Messages = {
  ...NO_MESSAGES,
  'de-CH': {
    // Weak
    [`${W}.prompt`]: 'Wie heisst {inf} («{german}») im Imperfekt mit {subject}?',
    [`${W}.prompt.choice`]: 'Welche Form ist das Imperfekt von {inf} («{german}»)?',
    [`${W}.prompt.tiles`]: 'Bau den Satz auf Niederländisch, im Imperfekt: «{german}»',
    [`${W}.prompt.tiles.spoken`]: 'Bau den Satz auf Niederländisch, im Imperfekt: {german}',
    [`${W}.hint1.sg`]:
      'Im Singular ist die Form für alle Personen gleich: Stamm + -te oder -de, ohne ge-.',
    [`${W}.hint1.pl`]: 'Im Plural: Stamm + -ten oder -den, ohne ge-.',
    [`${W}.hint1.order`]:
      'Die Wortstellung ist wie im Deutschen. Achte auf das Verb: Stamm + -te(n) oder -de(n), ohne ge-.',
    [`${W}.hint2.te`]:
      'In {inf} steht vor -en ein {letter}. Das ist ein Buchstabe aus «’t kofschip» (t, k, f, s, ch, p).',
    [`${W}.hint2.de`]:
      'In {inf} steht vor -en ein {letter}. Das steht nicht in «’t kofschip» (t, k, f, s, ch, p).',
    [`${W}.hint2.td-te`]:
      'Der Stamm {stem} endet schon auf t. Anders als im Partizip kommt die Endung trotzdem dazu, und zwar ohne -e- dazwischen.',
    [`${W}.hint2.td-de`]:
      'Der Stamm {stem} endet schon auf d. Anders als im Partizip kommt die Endung trotzdem dazu, und zwar ohne -e- dazwischen.',
    [`${W}.hint2.vz`]:
      'Schau auf die Grundform {inf}: Vor -en steht {letter}, nicht f oder s. Das entscheidet über die Endung.',
    [`${W}.hint2.watch`]:
      'Das Partizip von {inf} ist stark ({part}), das Imperfekt aber regelmässig: Stamm {stem} + Endung.',
    [`${W}.feedback.ge-prefix`]:
      'Das ge- gehört nur zum Partizip ({part}). Das Imperfekt hat kein ge-: {right}.',
    [`${W}.feedback.d-for-t`]:
      'Fast: Die Grundform {inf} hat vor -en ein {letter}. Das steht in «’t kofschip», also {end}: {right}.',
    [`${W}.feedback.t-for-d`]:
      'Fast: Die Grundform {inf} hat vor -en ein {letter}. Das steht nicht in «’t kofschip», also {end}: {right}.',
    [`${W}.feedback.t-for-d.vz`]:
      'Fast: Entscheidend ist die Grundform {inf}. Vor -en steht {letter}, nicht f oder s. Darum {end}: {right}.',
    [`${W}.feedback.present-form`]:
      'Das ist das Präsens. Für die Vergangenheit kommt {end} dazu: {right}.',
    [`${W}.feedback.infinitive`]:
      'Das ist die Grundform. Im Singular hat das Imperfekt kein -n am Ende: {right}.',
    [`${W}.feedback.plural-singular`]: 'Das Subjekt steht im Plural. Dann kommt -n dazu: {right}.',
    [`${W}.feedback.singular-plural`]:
      'Das Subjekt steht im Singular. Dann gibt es kein -n am Ende: {right}.',
    [`${W}.feedback.german-e`]:
      'Im Deutschen kommt nach t oder d ein -e- dazwischen («wartete»). Im Niederländischen nicht: {stem} + {end} = {right}.',
    [`${W}.feedback.double-consonant`]:
      'Der Stamm schreibt sich mit einem Konsonanten, wie im Präsens: {stem}. Also {right}.',
    [`${W}.feedback.stem-spelling`]:
      'Geh vom Stamm aus, mit seiner Schreibung wie im Präsens: {stem}. Daraus wird {right}.',
    [`${W}.feedback.german-word`]:
      'Das ist das deutsche Präteritum. Auf Niederländisch heisst es {right}.',
    [`${W}.step.stem`]: 'Der Stamm von {inf} ist {stem}, wie im Präsens.',
    [`${W}.step.te`]:
      'Vor -en steht in {inf} ein {letter}. Das ist in «’t kofschip» (t, k, f, s, ch, p): Endung -te.',
    [`${W}.step.de`]:
      'Vor -en steht in {inf} ein {letter}. Das ist nicht in «’t kofschip» (t, k, f, s, ch, p): Endung -de.',
    [`${W}.step.td-te`]:
      'Vor -en steht ein t: Endung -te. Der Stamm endet schon auf t, die Endung kommt trotzdem dazu, ohne -e- wie im Deutschen.',
    [`${W}.step.td-de`]:
      'Vor -en steht ein d: Endung -de. Der Stamm endet schon auf d, die Endung kommt trotzdem dazu, ohne -e- wie im Deutschen.',
    [`${W}.step.vz`]:
      'Vor -en steht in {inf} ein {letter}. Das zählt, nicht das {last} im Stamm. {letter} ist nicht in «’t kofschip»: Endung -de.',
    [`${W}.step.watch`]:
      'Achtung: Das Partizip ist stark ({part}), das Imperfekt aber regelmässig.',
    [`${W}.step.sg`]: 'Singular, für alle Personen gleich und ohne ge-: {right}.',
    [`${W}.step.pl`]: 'Plural: -n dazu, ohne ge-: {right}.',
    [`${W}.step.answer`]: '{dutch} heisst «{german}»',
    [`${W}.lesson.explain`]:
      'Im Niederländischen erzählt man oft im Imperfekt, viel öfter als im Schweizerdeutschen: {ging}',
    [`${W}.lesson.kofschip`]:
      'Regelmässige Verben: Stamm + -te oder -de. Wie beim Partizip entscheidet «’t kofschip»: {werkte} (gewerkt), {woonde} (gewoond). Im Singular ist die Form für alle gleich, im Plural kommt -n dazu: {werkten}.',
    [`${W}.lesson.special`]:
      'Endet der Stamm schon auf t oder d, kommt die Endung trotzdem dazu: {praatte}, {antwoordde}. Bei {reizen} zählt das z der Grundform: {reisde}. Und nie ge-.',
    [`${W}.lesson.practice`]: 'Jetzt du: Wähl die richtige Form.',

    // Strong
    [`${S}.prompt`]: 'Wie heisst {inf} («{german}») im Imperfekt mit {subject}?',
    [`${S}.prompt.choice`]: 'Welche Form ist das Imperfekt von {inf} («{german}»)?',
    [`${S}.prompt.tiles`]: 'Bau den Satz auf Niederländisch, im Imperfekt: «{german}»',
    [`${S}.prompt.tiles.spoken`]: 'Bau den Satz auf Niederländisch, im Imperfekt: {german}',
    [`${S}.hint1.zijn-hebben`]:
      '{inf} ist das häufigste unregelmässige Verb. Deutsch «{germanPast}»: Die Form ist kurz und ähnlich.',
    [`${S}.hint1.german`]:
      '{inf} ist ein starkes Verb: neuer Vokal, im Singular keine Endung. Denk an das deutsche «{germanPast}».',
    [`${S}.hint1.strong`]: '{inf} ist ein starkes Verb: neuer Vokal, im Singular keine Endung.',
    [`${S}.hint1.mixed`]:
      '{inf} ist ein Mischverb wie im Deutschen «{germanPast}»: neuer Vokal und -cht.',
    [`${S}.hint1.modal`]:
      '{inf} ist ein Modalverb mit eigener Form, deutsch «{germanPast}». Kein -te dazu.',
    [`${S}.hint1.odd`]:
      'Das Partizip von {inf} ist regelmässig, das Imperfekt aber nicht. Deutsch «{germanPast}».',
    [`${S}.hint2`]: 'Es beginnt mit {start}',
    [`${S}.hint2.pl`]:
      'Der Singular ist {sg}. Im Plural kommt -en dazu, mit den Schreibregeln des Plurals.',
    [`${S}.feedback.weak-ending`]:
      '{inf} ist unregelmässig: Die Regel mit -te und -de gilt hier nicht. Richtig: {right}.',
    [`${S}.feedback.participle`]:
      'Das ist das Partizip ({part}), es gehört ins Perfekt mit {hebben} oder {zijn}. Das Imperfekt allein heisst {right}.',
    [`${S}.feedback.present-form`]: 'Das ist das Präsens. Im Imperfekt heisst es {right}.',
    [`${S}.feedback.plural-singular`]: 'Das Subjekt steht im Plural. Dann kommt -en dazu: {right}.',
    [`${S}.feedback.singular-plural`]:
      'Das Subjekt steht im Singular. Dann gibt es keine Endung: {right}.',
    [`${S}.feedback.plural-spelling`]:
      'Fast: Im Plural ändert sich die Schreibung, wie bei den Nomen: {sg}, aber {right}.',
    [`${S}.feedback.german-word`]:
      'Das ist das deutsche Präteritum «{germanPast}». Auf Niederländisch heisst es {right}.',
    [`${S}.feedback.mixed-weak`]:
      '{inf} ist ein Mischverb: neuer Vokal und -cht, wie im Deutschen «dachte». Richtig: {right}.',
    [`${S}.feedback.modal-weak`]:
      'Modalverben haben eine eigene Form ohne -te: {right}, deutsch «{germanPast}».',
    [`${S}.feedback.was-german`]:
      'Fast: Das deutsche «war» heisst {right}. Achtung, falscher Freund: Das niederländische {right} bedeutet «war», nicht «was».',
    [`${S}.step.strong`]:
      '{inf} ist ein starkes Verb: Das Imperfekt folgt keiner Regel, man lernt es mit der Grundform.',
    [`${S}.step.mixed`]:
      '{inf} ist ein Mischverb: neuer Vokal und -cht, wie im Deutschen. Man lernt es mit der Grundform.',
    [`${S}.step.modal`]: '{inf} ist ein Modalverb mit einer eigenen Form.',
    [`${S}.step.odd`]:
      '{inf} hat ein regelmässiges Partizip, aber ein starkes Imperfekt. Man lernt beide.',
    [`${S}.step.parts`]: 'Die Stammformen: {inf} – {sg} – {pl} – {part}.',
    [`${S}.step.parts.modal`]: 'Die Formen: {inf} – {sg} – {pl}.',
    [`${S}.step.german`]: 'Deutsch «{germanPast}», Niederländisch {sg}.',
    [`${S}.step.sg`]: 'Im Singular steht für alle Personen {sg}, ohne Endung.',
    [`${S}.step.pl`]: 'Im Plural kommt -en dazu: {pl}.',
    [`${S}.step.answer`]: '{dutch} heisst «{german}»',
    [`${S}.lesson.explain`]:
      'Starke Verben ändern den Vokal, wie im Deutschen. Im Singular haben sie keine Endung, im Plural -en: {kwam} – {kwamen} (kam), {zag} – {zagen} (sah), {gaf} – {gaven} (gab).',
    [`${S}.lesson.was`]:
      'Die zwei wichtigsten: {was} – {waren} (war) und {had} – {hadden} (hatte). Achtung: {was} heisst «war», nicht «was».',
    [`${S}.lesson.more`]:
      'Im Plural ändert sich oft die Schreibung: {las} – {lazen}, {schreef} – {schreven}. Mischverben mit -cht: {kocht}, {dacht}. Modalverben: {kon}, {moest}, {mocht}.',
    [`${S}.lesson.practice`]: 'Jetzt du: Wähl die richtige Form.',

    // Use
    [`${U}.prompt.choice`]: '{context} Welcher Satz passt hier besser?',
    [`${U}.prompt.tiles`]:
      '{context} Bau den Satz, im Imperfekt oder im Perfekt, je nachdem, was passt: {frame}',
    [`${U}.prompt`]:
      '{context} Schreib den Satz ganz, im Imperfekt oder im Perfekt, je nachdem, was passt: {frame}',
    [`${U}.hint1`]:
      'Erzählst du, beschreibst du einen Zustand oder eine Gewohnheit von früher? Imperfekt. Hat es mit jetzt zu tun ({al}, {net}, {ooit})? Perfekt.',
    [`${U}.hint2.story`]: 'Hier wird eine Geschichte erzählt: Ein Ereignis folgt auf das andere.',
    [`${U}.hint2.habit`]: '{cue} zeigt: Das war früher immer wieder so.',
    [`${U}.hint2.state`]:
      'Hier wird beschrieben, wie es war. Mit {zijn} und {hebben} steht das im Imperfekt, auch im Gespräch.',
    [`${U}.hint2.toen`]:
      'Nach {cue} (deutsch «als», ein Moment in der Vergangenheit) steht das Imperfekt.',
    [`${U}.hint2.news`]: 'Achte auf {cue}: Das hat mit jetzt zu tun.',
    [`${U}.hint2.experience`]: 'Achte auf {cue}: Es geht um eine Erfahrung bis heute.',
    [`${U}.feedback.perfect-in-narration`]:
      'Das Perfekt ist richtig gebaut, aber beim Erzählen oder bei einer Gewohnheit von früher klingt das Imperfekt natürlich: {right}',
    [`${U}.feedback.perfect-for-was`]:
      'Ein Zustand in der Vergangenheit steht mit {zijn} und {hebben} im Imperfekt, auch im Gespräch: {right}',
    [`${U}.feedback.past-for-news`]:
      'Mit {cue} geht es um etwas, das mit jetzt zu tun hat. Dann steht das Perfekt: {right}',
    [`${U}.feedback.toen-perfect`]:
      'Nach {toen} steht das Imperfekt, nicht das Perfekt wie im deutschen «als ich gekommen bin»: {right}',
    [`${U}.step.story`]:
      'Das ist eine Erzählung: Die Ereignisse folgen aufeinander. Dafür nimmt man das Imperfekt von {inf}.',
    [`${U}.step.habit`]:
      '{cue} beschreibt eine Gewohnheit in der Vergangenheit: Imperfekt von {inf}.',
    [`${U}.step.state`]: 'Ein Zustand in der Vergangenheit: Imperfekt von {inf}, auch im Gespräch.',
    [`${U}.step.toen`]: 'Nach {cue} steht das Imperfekt von {inf}.',
    [`${U}.step.news`]: '{cue} verbindet das Ereignis mit jetzt: Perfekt von {inf}.',
    [`${U}.step.experience`]: '{cue} fragt nach einer Erfahrung bis heute: Perfekt von {inf}.',
    [`${U}.step.answer`]: '{context} {dutch} heisst «{german}»',
    [`${U}.lesson.explain`]:
      'Beide Zeiten sind im Niederländischen häufig. Erzählen und beschreiben: Imperfekt. {story}',
    [`${U}.lesson.perfect`]:
      'Etwas mit Bezug zu jetzt, mit {al}, {net}, {ooit}, {nooit}: Perfekt. {news} Und {was}, {had} stehen fast immer im Imperfekt: {moe}',
    [`${U}.lesson.practice`]: 'Jetzt du: Welcher Satz passt?',

    // Summary
    [`${K}.h-when`]: 'Wann man es braucht',
    [`${K}.when`]:
      'Für Geschichten, Berichte und Beschreibungen der Vergangenheit. Im Niederländischen viel häufiger als das Präteritum im Schweizerdeutschen. {example}',
    [`${K}.h-weak`]: 'Regelmässige Verben',
    [`${K}.weak`]:
      'Stamm + -te(n) oder -de(n), nie ge-. «’t kofschip» wie beim Partizip: {werkte}, {woonde}. Im Plural -n: {werkten}.',
    [`${K}.weak-special`]:
      'Stamm auf t oder d: Die Endung kommt trotzdem dazu ({praatte}, {antwoordde}). v und z der Grundform zählen: {leefde}, {reisde}.',
    [`${K}.h-strong`]: 'Unregelmässige Verben',
    [`${K}.strong`]:
      'Neuer Vokal, im Singular keine Endung, im Plural -en: {was} – {waren}, {had} – {hadden}, {ging}, {kwam}, {zag}. Neue Schreibung im Plural: {las} – {lazen}. Mischverben: {kocht}, {dacht}. Modalverben: {kon}, {moest}, {mocht}, {wilde}.',
    [`${K}.h-use`]: 'Imperfekt oder Perfekt?',
    [`${K}.use`]:
      'Erzählen, Zustände ({was}, {had}), Gewohnheiten ({vroeger}), nach {toen}: Imperfekt. Bezug zu jetzt ({al}, {net}, {ooit}, {nooit}): Perfekt.',
    [`${K}.h-words`]: 'Wörter',
    [`${K}.w.past`]: 'das Imperfekt',
    [`${K}.w.perfect`]: 'das Perfekt',
    [`${K}.w.yesterday`]: 'gestern',
    [`${K}.w.earlier`]: 'früher',
    [`${K}.w.then`]: 'als (einmal, in der Vergangenheit); dann',
    [`${K}.w.just`]: 'gerade eben',
    [`${K}.w.ever`]: 'je, jemals',

    // Uses
    'nl.past.card.holiday.who': 'Im Alltag',
    'nl.past.card.holiday':
      'Nach den Ferien erzählst du Freunden in Rotterdam, wie es war: {s1} {s2}',
    'nl.past.card.reading.who': 'Beim Lesen',
    'nl.past.card.reading':
      'Zeitungsberichte und Romane sind im Imperfekt geschrieben. Wer die Formen kennt, versteht zum Beispiel: {s}',
  },
}
