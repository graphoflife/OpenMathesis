/**
 * Messages of nl.plural, German only (the pack declares `locales:
 * ['de-CH']`). Dutch words are marked as Dutch, either as arguments
 * (`t.foreign`) or written as ⟦nl-NL|…⟧, so the Dutch voice reads them.
 * Swiss spelling: never ß.
 */
import { NO_MESSAGES, type Messages } from '@openmathesis/pack-sdk'

const P = 'nl.plural'
const EN = 'nl.plural.en'
const SS = 'nl.plural.s'
const IR = 'nl.plural.irregular'
const K = 'nl.plural.summary'

/** Dutch words inside a message. */
const nl = (s: string) => `⟦nl-NL|${s}⟧`

export const messages: Messages = {
  ...NO_MESSAGES,
  'de-CH': {
    [`${P}.prompt`]: 'Wie heisst die Mehrzahl? {singular} («{german}»)',
    [`${P}.prompt.spoken`]: 'Wie heisst die Mehrzahl von {singular}?',
    [`${P}.step.answer`]: 'Die Mehrzahl: {singular} → {plural}',

    // -en
    [`${EN}.hint.default`]:
      'Die normale Endung ist -en. Dann prüfst du die Schreibung: Ist der Vokal kurz oder lang?',
    [`${EN}.hint.none`]:
      'Langer Vokal aus zwei Buchstaben oder zwei Konsonanten am Ende: Nichts ändert sich, wie {example}.',
    [`${EN}.hint.short`]:
      'Ein kurzer Vokal braucht im Plural zwei Konsonanten, damit er kurz bleibt, wie {example}.',
    [`${EN}.hint.long`]:
      'Ein langer Vokal steht im Plural in einer offenen Silbe und wird einfach geschrieben, wie {example}.',
    [`${EN}.hint.z`]: 'Nach einem langen Vokal wird s im Plural zu z, wie {example}.',
    [`${EN}.hint.v`]: 'Ein f wird im Plural zu v, so wie s zu z wird: {example}.',
    [`${EN}.hint.ee`]: 'Drei e hintereinander trennt man mit einem Trema, wie {example}.',
    [`${EN}.step.none`]:
      'Bei {singular} ändert sich nichts an der Schreibung: einfach -en anhängen.',
    [`${EN}.step.short`]:
      'Der Vokal in {singular} ist kurz. Damit er kurz bleibt, verdoppelst du den Konsonanten.',
    [`${EN}.step.long`]:
      'Der Vokal in {singular} ist lang. In der offenen Silbe genügt ein Vokalbuchstabe.',
    [`${EN}.step.syllables`]: 'Die Silben: {cut}',
    [`${EN}.step.z`]:
      'Am Wortende schreibt man nur s. Im Plural klingt der Laut weich und wird z geschrieben.',
    [`${EN}.step.v`]:
      'Am Wortende schreibt man nur f. Im Plural klingt der Laut weich und wird v geschrieben.',
    [`${EN}.step.ee`]:
      'Auf {singular} folgt -en; das Trema auf dem dritten e zeigt: Hier beginnt eine neue Silbe.',
    [`${EN}.feedback.vowel-not-shortened`]: `Der lange Vokal steht im Plural in einer offenen Silbe: Dann schreibt man ihn einfach, wie ${nl('boom → bomen')}.`,
    [`${EN}.feedback.consonant-not-doubled`]: `Der Vokal in {singular} ist kurz. Damit er kurz bleibt, braucht es zwei Konsonanten, wie ${nl('bal → ballen')}.`,
    [`${EN}.feedback.consonant-doubled`]:
      'Verdoppeln nur nach einem kurzen Vokal und einem einzigen Konsonanten. Hier nicht.',
    [`${EN}.feedback.s-not-z`]: `Im Plural wird das s nach einem langen Vokal zu z, wie ${nl('huis → huizen')}.`,
    [`${EN}.feedback.f-not-v`]: `Im Plural wird das f zu v, wie ${nl('brief → brieven')}.`,
    [`${EN}.feedback.s-for-en`]:
      'Die normale Endung ist -en; -s bekommen vor allem Wörter auf -el, -er, -en, -e und -je.',
    [`${EN}.feedback.ee-diaeresis`]: `Drei e hintereinander trennt man mit einem Trema: ë.`,
    [`${EN}.lesson.explain`]: `Die meisten Wörter bekommen im Plural -en, der Artikel ist immer ${nl('de')}: ${nl('de hond → de honden')}, ${nl('het boek → de boeken')}. Kein Umlaut wie im Deutschen.`,
    [`${EN}.lesson.short`]: `Kurzer Vokal: Der Konsonant wird verdoppelt, damit der Vokal kurz bleibt: ${nl('bal → ballen')}, ${nl('kat → katten')}.`,
    [`${EN}.lesson.long`]: `Langer Vokal: aa, ee, oo, uu werden im Plural einfach, weil die Silbe offen ist: ${nl('boom → bomen')}, ${nl('jaar → jaren')}.`,
    [`${EN}.lesson.zv`]: `Nach einem langen Vokal wird s zu z und f zu v: ${nl('huis → huizen')}, ${nl('brief → brieven')}.`,
    [`${EN}.lesson.practice`]: 'Jetzt du: Wähl die richtige Mehrzahl.',

    // -s
    [`${SS}.hint.ending`]: 'Schau auf das Ende des Wortes.',
    [`${SS}.hint.vowel`]:
      'Das Wort endet auf einen Vokal. Was passiert mit dem Laut, wenn nur s folgt?',
    [`${SS}.hint.el`]:
      'Wörter auf -el, -er und -en (und viele Lehnwörter) bekommen -s, wie {example}.',
    [`${SS}.hint.e`]: 'Wörter auf ein unbetontes -e bekommen -s, wie {example}.',
    [`${SS}.hint.je`]: 'Verkleinerungen auf -je bekommen immer -s, wie {example}.',
    [`${SS}.hint.apo`]: "Nach a, i, o, u oder y steht ein Apostroph vor dem s: 's, wie {example}.",
    [`${SS}.step.el`]:
      '{singular} endet auf eine unbetonte Silbe wie -el, -er, -en oder ist ein Lehnwort: Plural mit -s.',
    [`${SS}.step.e`]: '{singular} endet auf ein unbetontes -e: Plural mit -s.',
    [`${SS}.step.je`]: '{singular} ist eine Verkleinerung auf -je: Plural mit -s.',
    [`${SS}.step.apo`]:
      "{singular} endet auf einen Vokal. Mit nur -s würde er kurz klingen; der Apostroph hält ihn lang: 's.",
    [`${SS}.feedback.en-for-s`]: 'Wörter auf -el, -er, -en, -e und -je bekommen -s, nicht -en.',
    [`${SS}.feedback.apostrophe-missing`]:
      "Nach a, i, o, u oder y schreibt man einen Apostroph: 's.",
    [`${SS}.feedback.apostrophe-extra`]:
      'Der Apostroph steht nur nach a, i, o, u oder y. Hier hängst du nur -s an.',
    [`${SS}.feedback.german-plural`]:
      'Das ist die deutsche Art mit -e. Im Niederländischen gibt es diese Endung nicht; hier: -s.',
    [`${SS}.lesson.explain`]: `Wörter auf -el, -er, -en und -e bekommen -s: ${nl('tafel → tafels')}, ${nl('vader → vaders')}, ${nl('tante → tantes')}.`,
    [`${SS}.lesson.je`]: `Verkleinerungen auf -je bekommen immer -s: ${nl('meisje → meisjes')}, ${nl('koekje → koekjes')}.`,
    [`${SS}.lesson.apo`]: `Nach a, i, o, u oder y kommt 's, damit der Vokal lang bleibt: ${nl("auto → auto's")}, ${nl("oma → oma's")}.`,
    [`${SS}.lesson.practice`]: 'Jetzt du: -s oder -en?',

    // Special plurals
    [`${IR}.hint.german`]: 'Denk an das deutsche Wort: «{german}».',
    [`${IR}.hint.eren`]: 'Wie im Deutschen «Kinder» und «Eier» hat der Plural ein -er-, dann -en.',
    [`${IR}.hint.vowel`]:
      'Im Plural ändert sich der Vokal: Er wird lang, und manchmal wird er zu e.',
    [`${IR}.hint.long`]: `Der lange Vokal wird im Plural einfach geschrieben, wie ${nl('boom → bomen')}.`,
    [`${IR}.step.long`]:
      'Der lange Vokal steht in der offenen Silbe und wird einfach geschrieben: {plural}.',
    [`${IR}.hint.no-double`]:
      'Der Vokal ist kurz, aber hier wird der Konsonant nicht verdoppelt: Der Vokal wird im Plural lang.',
    [`${IR}.step.eren`]:
      'Diese Wörter bekommen -eren (bei koe: -ien), ähnlich wie «{german}». Das lernt man als Wort: {plural}.',
    [`${IR}.step.vowel`]:
      'Der Vokal ändert sich im Plural. Das lernt man als Wort: {plural} (deutsch «{german}»).',
    [`${IR}.step.no-double`]:
      'Gegen die Regel bleibt der Konsonant einfach und der Vokal wird lang. Das lernt man als Wort: {plural}.',
    [`${IR}.feedback.regular-en`]:
      'Das wäre die normale Regel. Dieses Wort hat eine besondere Mehrzahl.',
    [`${IR}.feedback.german-plural`]:
      'Ein Plural auf -e oder -er ist deutsch. Im Niederländischen endet diese Mehrzahl auf -en.',
    [`${IR}.lesson.explain`]: `Einige häufige Wörter haben eine besondere Mehrzahl: ${nl('kind → kinderen')}, ${nl('ei → eieren')}, ${nl('stad → steden')}, ${nl('dag → dagen')}.`,
    [`${IR}.lesson.german`]: `Das Deutsche hilft manchmal: «Kinder» → ${nl('kinderen')}, «Eier» → ${nl('eieren')}, «Städte» → ${nl('steden')}.`,
    [`${IR}.lesson.practice`]: 'Jetzt du: Welche Mehrzahl stimmt?',

    // Uses
    'nl.plural.use.market.who': 'Auf dem Markt',
    'nl.plural.use.market':
      'Du kaufst auf einem Markt in den Niederlanden ein: {s} Wer zählt, braucht die Mehrzahl.',
    'nl.plural.use.stock.who': 'Eine Detailhandelsfachfrau EFZ',
    'nl.plural.use.stock':
      'Eine Kundin aus den Niederlanden fragt nach einem Artikel. Die Verkäuferin schaut im Lager nach: {s}',
    // Summary
    [`${K}.h-two`]: 'Zwei Endungen',
    [`${K}.two`]: `Im Niederländischen gibt es fast nur -en und -s, ohne Umlaut. Der Artikel im Plural ist immer ${nl('de')}.`,
    [`${K}.h-en`]: '-en und die Schreibung',
    [`${K}.short`]: `Kurzer Vokal: Konsonant verdoppeln. ${nl('bal → ballen, kat → katten')}`,
    [`${K}.long`]: `Langer Vokal: einfach schreiben. ${nl('boom → bomen, jaar → jaren')}`,
    [`${K}.zv`]: `s → z und f → v: ${nl('huis → huizen, brief → brieven')}. -ee → -eeën: ${nl('zee → zeeën')}.`,
    [`${K}.h-s`]: '-s und -’s',
    [`${K}.s`]: `-s nach -el, -er, -en, -e und -je: ${nl('tafel → tafels, meisje → meisjes')}.`,
    [`${K}.apo`]: `'s nach a, i, o, u, y: ${nl("auto → auto's, oma → oma's")}.`,
    [`${K}.h-irregular`]: 'Besondere Wörter',
    [`${K}.irregular`]: `${nl('kind → kinderen, ei → eieren, stad → steden, schip → schepen, dag → dagen, glas → glazen')}`,
    [`${K}.w.plural`]: 'die Mehrzahl',
    [`${K}.w.singular`]: 'die Einzahl',
    [`${K}.w.ending`]: 'die Endung',
  },
}
