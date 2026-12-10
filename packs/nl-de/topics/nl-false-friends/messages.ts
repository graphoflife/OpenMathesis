/**
 * Messages of nl.false-friends, German only (the pack declares `locales:
 * ['de-CH']`). Dutch words are marked for the Dutch voice: as arguments with
 * `t.foreign`, in the texts with `nl()`. Swiss spelling: never ß.
 */
import { inLanguage, NO_MESSAGES, type Messages } from '@openmathesis/pack-sdk'
import { NL } from '../../src/dutch.ts'

const F = 'nl.false-friends.meaning'
const K = 'nl.false-friends.summary'
const U = 'nl.false-friends.use'

/** A Dutch word or phrase in a German text, marked for the Dutch voice. */
const nl = (text: string) => inLanguage(NL, text)
const pair = `Genau umgekehrt: ${nl('het meer')} ist der See, ${nl('de zee')} ist das Meer.`

export const messages: Messages = {
  ...NO_MESSAGES,
  'de-CH': {
    [`${F}.prompt.choice`]: 'Was bedeutet {word} in diesem Satz? {sentence}',
    [`${F}.prompt.text`]: 'Welches niederländische Wort fehlt? {sentence} («{german}»)',
    [`${F}.prompt.tiles`]: 'Bau den Satz auf Niederländisch: «{german}»',
    [`${F}.prompt.tiles.spoken`]: 'Bau den Satz auf Niederländisch: {german}',
    [`${F}.hint.trap`]:
      '{word} sieht aus wie ein deutsches Wort. Aber die erste Vermutung ist bei solchen Wörtern oft falsch.',
    [`${F}.hint.lookalike`]: 'Die Falle ist «{lookalike}». Was passt in den Satz?',
    [`${F}.hint.true`]:
      'Nicht jedes ähnliche Wort lügt: Manche bedeuten genau dasselbe wie im Deutschen.',
    [`${F}.hint.text`]: 'Das gesuchte Wort sieht aus wie das deutsche «{looksLike}».',
    [`${F}.hint.first`]: 'Es beginnt mit {first}.',
    [`${F}.hint.tiles`]: 'Vorsicht: Unter den Wörtern ist ein falscher Freund.',
    [`${F}.hint.tiles-word`]: '{wrong} sieht passend aus, bedeutet aber «{meaning}».',
    [`${F}.feedback.german-meaning`]:
      '{word} heisst nicht «{lookalike}», sondern «{meaning}». Lern das Wort mit dem Satz.',
    [`${F}.feedback.partial`]:
      '{word} kann auch «{lookalike}» bedeuten, aber in diesem Satz heisst es «{meaning}».',
    [`${F}.feedback.swapped-pair`]: pair,
    [`${F}.feedback.other-word`]: '{word} heisst hier «{meaning}».',
    [`${F}.feedback.true-as-false`]:
      '{word} ist kein falscher Freund: Es heisst wirklich «{meaning}», wie im Deutschen.',
    [`${F}.feedback.typed-german-meaning`]:
      '{wrong} ist das Wort für die deutsche Falle. Gesucht ist «{meaning}»: {right}.',
    [`${F}.feedback.typed-swapped-pair`]: pair,
    [`${F}.feedback.used-as-german`]:
      '{wrong} bedeutet «{meaning}». Für «{rightMeaning}» sagt man {right}.',
    [`${F}.feedback.german-word`]: '«{german}» ist deutsch. Auf Niederländisch: {right}.',
    [`${F}.step.false`]: '{word} sieht aus wie «{looksLike}», bedeutet aber «{meaning}».',
    [`${F}.step.partial`]:
      '{word} kann «{lookalike}» bedeuten, aber auch «{meaning}». Der Satz entscheidet.',
    [`${F}.step.swapped`]: `{word} bedeutet «{meaning}». ${pair}`,
    [`${F}.step.true`]: '{word} ist ein echter Freund: Es bedeutet «{meaning}», wie es aussieht.',
    [`${F}.step.reverse`]: 'Für «{rightMeaning}» sagt man {right}. {wrong} bedeutet «{meaning}».',
    [`${F}.step.answer`]: '{dutch} heisst «{german}»',
    [`${F}.lesson.explain`]: `Viele niederländische Wörter sehen deutsch aus und bedeuten dasselbe: ${nl('het huis')}, ${nl('het water')}. Einige aber nicht: Das sind falsche Freunde.`,
    [`${F}.lesson.examples`]: `${nl('Ik bel je morgen.')} heisst «Ich rufe dich morgen an». ${nl('raar')} heisst seltsam, nicht selten. ${nl('de winkel')} ist ein Laden, keine Ecke.`,
    [`${F}.lesson.strategy`]: `Lern jedes Wort mit einem Satz und mit dem Gegenstück: ${nl('eng')} heisst unheimlich, «eng» heisst ${nl('smal')}. ${pair}`,
    [`${F}.lesson.practice`]: 'Jetzt du: Was bedeutet das Wort wirklich?',
    [`${K}.h-what`]: 'Was ein falscher Freund ist',
    [`${K}.what`]:
      'Ein falscher Freund sieht aus wie ein deutsches Wort, bedeutet aber etwas anderes. Die erste Vermutung fühlt sich richtig an und ist falsch.',
    [`${K}.strategy`]:
      'Lern das Wort mit einem Satz und mit dem Wort für die deutsche Bedeutung. Lies immer den ganzen Satz.',
    [`${K}.h-list`]: 'Die wichtigsten',
    [`${K}.pairs`]: `${pair} ${nl('de zin')} ist der Satz und die Lust (${nl('Ik heb zin in koffie.')}). ${nl('mogen')} heisst meistens dürfen.`,
    [`${K}.true`]: `Echte Freunde gibt es auch: ${nl('het hoofd')} (Kopf), ${nl('de bril')} (Brille), ${nl('eerlijk')} (ehrlich).`,
    [`${K}.w.bellen`]: nl('bellen'),
    [`${K}.w.bellen.meaning`]: 'anrufen (bellen: blaffen)',
    [`${K}.w.raar`]: nl('raar'),
    [`${K}.w.raar.meaning`]: 'seltsam (selten: zeldzaam)',
    [`${K}.w.eng`]: nl('eng'),
    [`${K}.w.eng.meaning`]: 'unheimlich (eng: smal, nauw)',
    [`${K}.w.slim`]: nl('slim'),
    [`${K}.w.slim.meaning`]: 'klug (schlimm: erg)',
    [`${K}.w.durven`]: nl('durven'),
    [`${K}.w.durven.meaning`]: 'sich trauen (dürfen: mogen)',
    [`${K}.w.tuin`]: nl('de tuin'),
    [`${K}.w.tuin.meaning`]: 'der Garten (Zaun: het hek)',
    [`${K}.w.winkel`]: nl('de winkel'),
    [`${K}.w.winkel.meaning`]: 'der Laden (Ecke: de hoek)',
    [`${K}.w.kantoor`]: nl('het kantoor'),
    [`${K}.w.kantoor.meaning`]: 'das Büro',
    [`${K}.w.tafel`]: nl('de tafel'),
    [`${K}.w.tafel.meaning`]: 'der Tisch (Wandtafel: het bord)',
    [`${K}.w.uur`]: nl('het uur'),
    [`${K}.w.uur.meaning`]: 'die Stunde (Uhr: de klok)',
    [`${U}.phone.who`]: 'Mit einer Arbeitskollegin aus den Niederlanden',
    [`${U}.phone`]: `Am Schluss des Gesprächs sagst du: ${nl('Ik bel je morgen.')} So weiss sie, dass du morgen anrufst. «Bellen» wie ein Hund heisst ${nl('blaffen')}.`,
    [`${U}.flat.who`]: 'Auf Wohnungssuche in den Niederlanden',
    [`${U}.flat`]: `Im Inserat steht: ${nl('Te huur: appartement met tuin.')} Das heisst: Zu mieten, Wohnung mit Garten. Kein Zaun, und anheuern musst du auch niemanden.`,
  },
}
