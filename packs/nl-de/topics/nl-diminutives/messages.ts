/**
 * Messages of nl.diminutives, German only (the pack declares `locales:
 * ['de-CH']`). Dutch words are marked as Dutch, either as arguments
 * (`t.foreign`) or written as ⟦nl-NL|…⟧, so the Dutch voice reads them.
 * Swiss spelling: never ß.
 */
import { NO_MESSAGES, type Messages } from '@openmathesis/pack-sdk'

const F = 'nl.diminutives.form'
const K = 'nl.diminutives.summary'

/** Dutch words inside a message. */
const nl = (s: string) => `⟦nl-NL|${s}⟧`

export const messages: Messages = {
  ...NO_MESSAGES,
  'de-CH': {
    [`${F}.prompt.typed`]: 'Wie heisst die Verkleinerung, mit Artikel? {base} («{german}»)',
    [`${F}.prompt.typed.spoken`]: 'Wie heisst die Verkleinerung von {base}, mit Artikel?',
    [`${F}.prompt.choice`]: 'Wie heisst die Verkleinerung? {base} («{german}»)',
    [`${F}.prompt.choice.spoken`]: 'Wie heisst die Verkleinerung von {base}?',
    [`${F}.prompt.plural`]: 'Wie heisst die Mehrzahl der Verkleinerung? {base} («{german}»)',
    [`${F}.prompt.plural.spoken`]: 'Wie heisst die Mehrzahl der Verkleinerung von {base}?',
    [`${F}.prompt.kijk`]: 'Setz die Verkleinerung ein: {base} («{german}»)',
    [`${F}.prompt.kijk.spoken`]: 'Setz die Verkleinerung von {base} ein.',
    [`${F}.prompt.ending`]: 'Welche Endung bekommt {base} («{german}») in der Verkleinerung?',
    [`${F}.prompt.ending.spoken`]: 'Welche Endung bekommt {base} in der Verkleinerung?',

    [`${F}.hint.ending`]:
      'Sag {base} laut und hör auf das Ende: Welcher Laut kommt zuletzt, und ist der Vokal davor kurz oder lang?',
    [`${F}.hint.je`]:
      'Endet das Wort auf einen Konsonanten wie b, d, f, g, k, p, s, t, kommt einfach -je dazu, wie {example}.',
    [`${F}.hint.tje`]:
      'Nach einem langen Vokal mit l, n, r, nach -el, -er, -en, nach w oder einem Vokal kommt -tje, wie {example}.',
    [`${F}.hint.pje`]: 'Nach m mit einem langen Vokal davor kommt -pje, wie {example}.',
    [`${F}.hint.etje`]:
      'Kurzer Vokal mit l, n, r, m (oder ng) am Ende: Konsonant verdoppeln und -etje, wie {example}.',
    [`${F}.hint.kje`]: 'Unbetontes -ing am Ende: Das g wird zu k, dann -je, wie {example}.',
    [`${F}.hint.irregular`]:
      'Ein Sonderfall: Der Vokal wird lang, ein Teil fällt weg oder das g wird verdoppelt, wie {example}.',

    [`${F}.feedback.je-for-tje`]:
      'Nach einem langen Vokal mit l, n, r (oder nach w und Vokalen) kommt -tje, nach m -pje. Hier: {right}.',
    [`${F}.feedback.tje-for-je`]: 'Nach b, d, f, g, k, p, s, t genügt -je: {right}.',
    [`${F}.feedback.je-for-etje`]:
      'Der Vokal in {base} ist kurz. Dann wird der Konsonant verdoppelt und -etje angehängt: {right}.',
    [`${F}.feedback.no-doubling`]: `Der Konsonant wird verdoppelt, damit der Vokal kurz bleibt: {right}, wie ${nl('man → mannetje')}.`,
    [`${F}.feedback.tje-for-pje`]: `Nach m heisst die Endung -pje: {right}, wie ${nl('boom → boompje')}.`,
    [`${F}.feedback.etje-for-tje`]:
      'Verdoppeln nur nach einem kurzen, betonten Vokal. Hier ist der Vokal lang oder die Silbe unbetont: {right}.',
    [`${F}.feedback.je-for-kje`]: `Unbetontes -ing wird zu -inkje: {right}, wie ${nl('koning → koninkje')}.`,
    [`${F}.feedback.german-suffix`]:
      '«-chen» und «-li» sind Deutsch. Auf Niederländisch: -je, -tje, -pje, -etje oder -kje. Hier: {right}.',
    [`${F}.feedback.plural-en`]:
      'Die Verkleinerung bekommt kein -en. Gefragt ist die Einzahl: {right}; die Mehrzahl wäre {plural}.',
    [`${F}.feedback.plural-en.plural`]:
      'Die Mehrzahl einer Verkleinerung hat immer -s, nie -en: {plural}.',
    [`${F}.feedback.no-vowel-change`]: 'Das ist ein Sonderfall, den man lernt: {right}.',

    [`${F}.step.je`]: '{base} endet auf einen Konsonanten wie d, k, s, t: einfach -je anhängen.',
    [`${F}.step.tje`]:
      '{base} endet auf einen langen Vokal mit l, n, r, auf eine unbetonte Silbe, auf w oder einen Vokal: -tje.',
    [`${F}.step.pje`]: '{base} endet auf m nach einem langen Vokal: -pje.',
    [`${F}.step.etje`]:
      '{base} hat einen kurzen, betonten Vokal vor l, n, r, m oder ng: Der Konsonant wird verdoppelt (nicht ng), dann -etje.',
    [`${F}.step.kje`]: '{base} endet auf unbetontes -ing: Das g wird zu k, dann -je.',
    [`${F}.step.irregular`]:
      'Ein Sonderfall: nicht {regular}, sondern {right}. Den lernt man als Wort.',
    [`${F}.step.also`]: 'Man hört auch {other}.',
    [`${F}.step.answer`]: `{base} → {right}. Der Artikel ist immer ${nl('het')}.`,
    [`${F}.step.plural`]: 'Die Mehrzahl hat immer -s: {plural}.',
    [`${F}.step.kijk`]: 'Der Satz: {sentence}',

    [`${F}.lesson.explain`]: `Die Verkleinerung (wie «-chen» oder «-li») ist im Niederländischen sehr häufig: ${nl('een kopje koffie')}, ${nl('een biertje')}, ${nl('een momentje')}. Die Endung ist -je: ${nl('huis → huisje')}.`,
    [`${F}.lesson.het`]: `Jede Verkleinerung ist ein ${nl('het')}-Wort, und die Mehrzahl hat -s: ${nl('de tafel → het tafeltje → de tafeltjes')}.`,
    [`${F}.lesson.shapes`]: `Die Endung passt sich dem Laut an: langer Vokal mit l, n, r → -tje (${nl('stoeltje')}); m → -pje (${nl('boompje')}); kurzer Vokal mit l, n, r, m → verdoppeln und -etje (${nl('mannetje')}); -ing → -inkje (${nl('koninkje')}).`,
    [`${F}.lesson.practice`]: 'Jetzt du: Wähl die richtige Verkleinerung.',

    'nl.diminutives.use.cafe.who': 'Im Café',
    'nl.diminutives.use.cafe':
      'In einem Café in Amsterdam bestellst du: {s} Verkleinerungen hörst du überall, auch wenn nichts klein ist.',
    'nl.diminutives.use.bakery.who': 'Eine Detailhandelsfachfrau EFZ',
    'nl.diminutives.use.bakery':
      'An der Theke einer Bäckerei in den Niederlanden verkauft sie: {s} Fast alles in der Auslage ist eine Verkleinerung.',

    [`${K}.h-what`]: 'Was ist eine Verkleinerung?',
    [`${K}.what`]: `Wie «-chen» oder «-li», aber viel häufiger: ${nl('een kopje koffie, een biertje, een momentje')}.`,
    [`${K}.het`]: `Immer ${nl('het')}, Mehrzahl mit -s: ${nl('het huisje, de huisjes')}.`,
    [`${K}.h-shapes`]: 'Fünf Endungen: hör auf das Wortende',
    [`${K}.je`]: `Sonst -je: ${nl('huis → huisje, hond → hondje, boek → boekje')}.`,
    [`${K}.tje`]: `Langer Vokal + l, n, r, unbetontes -el, -er, -en, w, Vokal → -tje: ${nl('stoeltje, tafeltje, eitje')}.`,
    [`${K}.pje`]: `Langer Vokal + m → -pje: ${nl('boompje, raampje')}.`,
    [`${K}.etje`]: `Kurzer Vokal + l, n, r, m → verdoppeln und -etje: ${nl('mannetje, balletje, zonnetje')}; aber ${nl('maan → maantje')}.`,
    [`${K}.kje`]: `Unbetontes -ing → -inkje: ${nl('koninkje')}. Sonderfälle: ${nl('glaasje, gaatje, scheepje, jongetje')}.`,
    [`${K}.w.dim`]: 'die Verkleinerungsform',
    [`${K}.w.suffix`]: 'die Endung',
    [`${K}.w.double`]: 'verdoppeln',
  },
}
