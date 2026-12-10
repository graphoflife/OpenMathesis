/**
 * Messages of nl.sounds, German only (the pack declares `locales:
 * ['de-CH']`). Dutch words are marked for the Dutch voice: as arguments with
 * `t.foreign`, in the texts with `nl()`. Swiss spelling: never ß.
 */
import { inLanguage, NO_MESSAGES, type Messages } from '@openmathesis/pack-sdk'
import { NL } from '../../src/dutch.ts'

const L = 'nl.sounds.letters'
const N = 'nl.sounds.length'
const K = 'nl.sounds.summary'
const U = 'nl.sounds.use'

/** A Dutch word or phrase in a German text, marked for the Dutch voice. */
const nl = (text: string) => inLanguage(NL, text)

export const messages: Messages = {
  ...NO_MESSAGES,
  'de-CH': {
    // Letters
    [`${L}.prompt.listen`]: 'Wie schreibt man «{german}» auf Niederländisch?',
    [`${L}.prompt.listen.spoken`]:
      'Hör gut zu: {dutch}. Wie schreibt man das Wort {german} auf Niederländisch?',
    [`${L}.prompt.choice`]: 'Wie schreibt man «{german}» auf Niederländisch?',
    [`${L}.prompt.choice.spoken`]: 'Wie schreibt man das Wort {german} auf Niederländisch?',
    [`${L}.prompt.typed`]: 'Wie heisst «{german}» auf Niederländisch?',
    [`${L}.prompt.typed.spoken`]: 'Wie heisst das Wort {german} auf Niederländisch?',
    [`${L}.prompt.typed-noun`]:
      'Wie heisst «{german}» auf Niederländisch? Schreib das Wort ohne Artikel.',
    [`${L}.prompt.typed-noun.spoken`]:
      'Wie heisst das Wort {german} auf Niederländisch? Schreib es ohne Artikel.',
    [`${L}.hint.ui`]: `Wo das Deutsche «au» hat (Haus, Maus), steht oft «ui»: ${nl('huis')}, ${nl('muis')}.`,
    [`${L}.hint.ij`]: `Deutsches «ei» wird meist «ij» (Wein, ${nl('wijn')}), manchmal aber «ei» (klein, ${nl('klein')}). Das musst du dir beim Wort merken.`,
    [`${L}.hint.oe`]: `Wo das Deutsche ein «u» hat (Buch, gut, Fuss), schreibt das Niederländische «oe»: ${nl('boek')}, ${nl('goed')}, ${nl('voet')}.`,
    [`${L}.hint.eu`]: `Klingt es wie ein langes «ö» (schön)? Dann schreibt man «eu»: ${nl('neus')}, ${nl('deur')}.`,
    [`${L}.hint.ou`]: `Der deutsche Laut «au» (kalt, alt, Frau) schreibt sich meist «ou», in einigen Wörtern «au»: ${nl('koud')}, ${nl('auto')}.`,
    [`${L}.hint.group`]: 'Gesucht ist die Schreibung mit «{group}».',
    [`${L}.feedback.ij-ei`]:
      '«ij» und «ei» klingen gleich. Welche Schreibung das Wort hat, muss man sich merken: {dutch}.',
    [`${L}.feedback.ui-au`]:
      'Das ist die deutsche Schreibung. Im Niederländischen steht hier «ui», ein runder Laut: {dutch}.',
    [`${L}.feedback.oe-u`]:
      'Den Laut «u» schreibt das Niederländische «oe». Ein «u» allein klingt anders: {dutch}.',
    [`${L}.feedback.eu-ui`]:
      '«eu» ist ein langes «ö», «ui» ein runder Laut zwischen «ö» und «öi». Hier gehört: {dutch}.',
    [`${L}.feedback.ou-au`]:
      '«ou» und «au» klingen gleich; das Wort entscheidet. Richtig ist: {dutch}.',
    [`${L}.step.ui`]: `«ui» ist ein runder Laut zwischen «ö» und «öi». Er ist nicht das deutsche «au»: Haus heisst ${nl('huis')}.`,
    [`${L}.step.ij`]: `«ij» klingt wie das deutsche «ei». Aus deutschem «ei» wird oft «ij»: Wein, ${nl('wijn')}.`,
    [`${L}.step.ei`]: `«ei» klingt genau wie «ij». Einige Wörter schreibt man mit «ei»: ${nl('klein')}, ${nl('trein')}.`,
    [`${L}.step.oe`]: `«oe» klingt wie das deutsche «u»: Buch, ${nl('boek')}.`,
    [`${L}.step.eu`]: `«eu» klingt wie ein langes «ö» (schön): ${nl('neus')}.`,
    [`${L}.step.ou`]: `«ou» klingt wie das deutsche «au»: kalt, ${nl('koud')}.`,
    [`${L}.step.au`]: `«au» klingt wie «ou», also wie das deutsche «au». Nur einige Wörter schreibt man so: ${nl('auto')}, ${nl('blauw')}.`,
    [`${L}.step.answer`]: '«{german}» heisst {dutch}.',
    [`${L}.lesson.explain`]: `Einige Buchstabengruppen klingen anders als im Deutschen. «ui» ist rund (${nl('huis')}), «oe» klingt wie «u» (${nl('boek')}), «eu» wie «ö» (${nl('neus')}). «ij» und «ei» klingen beide wie das deutsche «ei» (${nl('wijn')}, ${nl('klein')}), «ou» und «au» wie das deutsche «au» (${nl('koud')}, ${nl('blauw')}).`,
    [`${L}.lesson.bridge`]: `Das Deutsche hilft: «au» wird oft «ui» (Haus, ${nl('huis')}), «ei» oft «ij» (Wein, ${nl('wijn')}), «u» oft «oe» (Buch, ${nl('boek')}).`,
    [`${L}.lesson.practice`]: 'Jetzt du: Hör zu und wähl die richtige Schreibung.',

    // Length
    [`${N}.prompt.pair`]: 'Welches Wort heisst «{german}»?',
    [`${N}.prompt.pair.spoken`]: 'Hör gut zu: {dutch}. Welches Wort heisst {german}?',
    [`${N}.prompt.word`]: 'Wie heisst «{german}» auf Niederländisch?',
    [`${N}.prompt.word.spoken`]: 'Hör gut zu: {dutch}. Wie heisst {german} auf Niederländisch?',
    [`${N}.prompt.word-noun`]:
      'Wie heisst «{german}» auf Niederländisch? Schreib das Wort ohne Artikel.',
    [`${N}.prompt.word-noun.spoken`]:
      'Hör gut zu: {dutch}. Wie heisst {german} auf Niederländisch? Schreib es ohne Artikel.',
    [`${N}.prompt.plural`]: 'Schreib die Mehrzahl von {dutch} ({german}), ohne Artikel.',
    [`${N}.prompt.singular`]: 'Schreib die Einzahl von {dutch} ({german}), ohne Artikel.',
    [`${N}.hint.listen`]: 'Sprich das Wort laut: Ist der Vokal lang oder kurz?',
    [`${N}.hint.syllable`]:
      'Teil das Wort in Silben: Endet die Silbe mit dem Vokal (offen) oder mit einem Konsonanten (geschlossen)?',
    [`${N}.hint.long`]:
      'Der Vokal ist lang. Steht ein Konsonant danach, schreibt man ihn doppelt; offen am Ende der Silbe einfach.',
    [`${N}.hint.short`]: 'Der Vokal ist kurz: Man schreibt ihn einfach, nie doppelt.',
    [`${N}.hint.final`]: 'Der Vokal ist lang und steht am Wortende: Dann schreibt man ihn doppelt.',
    [`${N}.hint.open`]:
      'Der Vokal ist lang und steht in der Mehrzahl am Ende der Silbe: einfach schreiben, Konsonant nicht verdoppeln.',
    [`${N}.hint.double-consonant`]:
      'Der Vokal ist kurz. Damit er kurz bleibt, verdoppelt man den Konsonanten vor «-en».',
    [`${N}.feedback.vowel-single`]:
      'Der Vokal ist lang. In einer geschlossenen Silbe und am Wortende schreibt man ihn doppelt.',
    [`${N}.feedback.vowel-double`]:
      'Hier ist der Vokal kurz, oder er steht am Ende der Silbe: Dann schreibt man ihn einfach.',
    [`${N}.feedback.consonant-single`]:
      'Mit einem Konsonanten wäre die Silbe offen und der Vokal lang. Für einen kurzen Vokal verdoppelt man den Konsonanten.',
    [`${N}.feedback.consonant-double`]:
      'Der Vokal ist lang: In der offenen Silbe bleibt er lang, ohne doppelten Konsonanten.',
    [`${N}.step.closed-long`]:
      '{dutch} hat einen langen Vokal in einer geschlossenen Silbe: doppelt geschrieben.',
    [`${N}.step.closed-short`]: '{dutch} hat einen kurzen Vokal: einfach geschrieben.',
    [`${N}.step.final-long`]:
      '{dutch} endet auf einen langen Vokal: Am Wortende schreibt man ihn doppelt.',
    [`${N}.step.pair`]: '{short} heisst «{shortGerman}», {long} heisst «{longGerman}».',
    [`${N}.step.answer`]: '«{german}» heisst {dutch}.',
    [`${N}.step.plural-long`]:
      'Der Vokal in {singular} ist lang. In der Mehrzahl steht er am Ende der Silbe ({sliced}), darum einfach.',
    [`${N}.step.plural-short`]:
      'Der Vokal in {singular} ist kurz. Damit die Silbe geschlossen bleibt, verdoppelt man den Konsonanten ({sliced}).',
    [`${N}.step.plural`]: 'Die Mehrzahl von {singular} ist {plural}.',
    [`${N}.step.singular-long`]:
      'In der Einzahl {singular} schliesst ein Konsonant die Silbe: Der lange Vokal steht doppelt.',
    [`${N}.step.singular-short`]:
      'In der Einzahl {singular} steht der Konsonant nur einmal: Er schliesst die Silbe schon.',
    [`${N}.lesson.explain`]: `Im Niederländischen zeigt die Schreibung, ob ein Vokal lang ist. Steht ein Konsonant nach dem Vokal, schreibt man einen langen Vokal doppelt: ${nl('maan')} (Mond), einen kurzen einfach: ${nl('man')} (Mann).`,
    [`${N}.lesson.open`]: `Steht der Vokal am Ende der Silbe, schreibt man ihn einfach, auch wenn er lang ist: ${nl('bo-men')}. Ein kurzer Vokal braucht danach zwei Konsonanten: ${nl('man-nen')}.`,
    [`${N}.lesson.practice`]: 'Jetzt du: Hör zu, lang oder kurz?',

    // Summary
    [`${K}.h-letters`]: 'Buchstabengruppen',
    [`${K}.letters`]: `«ui» ist ein runder Laut (${nl('huis')}), «oe» klingt wie «u» (${nl('boek')}), «eu» wie ein langes «ö» (${nl('neus')}).`,
    [`${K}.same`]: `Gleich klingen: «ij» und «ei» (wie deutsches «ei»: ${nl('wijn')}, ${nl('klein')}) und «ou» und «au» (wie deutsches «au»: ${nl('koud')}, ${nl('blauw')}). Die Schreibung lernt man mit dem Wort.`,
    [`${K}.bridge`]: 'Brücken aus dem Deutschen: «au» wird oft «ui», «ei» oft «ij», «u» oft «oe».',
    [`${K}.h-length`]: 'Lange und kurze Vokale',
    [`${K}.closed`]: `Geschlossene Silbe (endet auf einen Konsonanten): lang doppelt, kurz einfach. ${nl('maan')} (Mond), ${nl('man')} (Mann).`,
    [`${K}.open`]: `Offene Silbe (endet auf den Vokal): lang einfach. ${nl('boom')}, ${nl('bo-men')}.`,
    [`${K}.consonant`]: `Ein kurzer Vokal bleibt kurz, wenn man den Konsonanten verdoppelt: ${nl('man')}, ${nl('man-nen')}.`,
    [`${K}.w.vowel`]: nl('de klinker'),
    [`${K}.w.vowel.meaning`]: 'der Vokal',
    [`${K}.w.consonant`]: nl('de medeklinker'),
    [`${K}.w.consonant.meaning`]: 'der Konsonant',
    [`${K}.w.syllable`]: nl('de lettergreep'),
    [`${K}.w.syllable.meaning`]: 'die Silbe',
    [`${K}.w.long`]: nl('lang, kort'),
    [`${K}.w.long.meaning`]: 'lang, kurz',

    // Uses
    [`${U}.signs.who`]: 'Unterwegs in den Niederlanden',
    [`${U}.signs`]: `Am Bahnhof stehen ${nl('Uitgang')} und ${nl('Ingang')}, an der Glace-Bude ${nl('IJs')}. Wer die Buchstabengruppen kennt, liest die Schilder richtig und spricht sie so, dass man verstanden wird.`,
  },
}
