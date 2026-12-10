/**
 * Messages of nl.articles, German only (the pack declares `locales:
 * ['de-CH']`). Dutch words are marked for the Dutch voice: as arguments with
 * `t.foreign`, in the texts with `nl()`. Swiss spelling: never ß.
 */
import { inLanguage, NO_MESSAGES, type Messages } from '@openmathesis/pack-sdk'
import { NL } from '../../src/dutch.ts'

const D = 'nl.articles.dehet'
const R = 'nl.articles.rules'
const M = 'nl.articles.demonstratives'
const K = 'nl.articles.summary'
const U = 'nl.articles.use'

/** A Dutch word or phrase in a German text, marked for the Dutch voice. */
const nl = (text: string) => inLanguage(NL, text)
const de = nl('de')
const het = nl('het')
const dit = nl('dit')
const dat = nl('dat')
const deze = nl('deze')
const die = nl('die')

export const messages: Messages = {
  ...NO_MESSAGES,
  'de-CH': {
    // de or het
    [`${D}.prompt.choice`]: '{de} oder {het}? «___ {noun}» ({german})',
    [`${D}.prompt.choice.spoken`]: '{de} oder {het}? {noun}, auf Deutsch {german}.',
    [`${D}.prompt.typed`]: 'Wie heisst «{german}» auf Niederländisch? Schreib den Artikel dazu.',
    [`${D}.prompt.typed.spoken`]:
      'Wie heisst {german} auf Niederländisch? Schreib den Artikel dazu.',
    [`${D}.hint.german`]:
      'Aus «der» und «die» wurde {de}. Aus «das» wurde oft {het}, aber nicht immer.',
    [`${D}.hint.fits`]: 'Hier hilft das Deutsche: Denk an «{german}».',
    [`${D}.hint.misleads`]:
      'Vorsicht: Bei diesem Wort führt der deutsche Artikel («{german}») in die Irre.',
    [`${D}.feedback.german-gender`]:
      'Im Deutschen heisst es «{german}», aber auf Niederländisch {right}. Dieses Wort lernst du am besten als Paar.',
    [`${D}.feedback.other-article`]: 'Richtig ist {right}. Sag das Wort immer mit seinem Artikel.',
    [`${D}.step.two`]:
      'Niederländisch hat zwei Artikel: {de} für die meisten Wörter, {het} für einige andere.',
    [`${D}.step.misleads`]:
      '«{german}» würde {guess} vermuten lassen. Dieses Wort hat aber {article}.',
    [`${D}.step.answer`]: '«{german}» heisst {right}.',
    [`${D}.lesson.explain`]: `Niederländisch hat nur zwei Artikel. Aus «der» und «die» wurde ${de}, aus «das» oft ${het}: ${nl('de man')}, ${nl('de vrouw')}, ${nl('het huis')}.`,
    [`${D}.lesson.pairs`]: `Aber nicht immer: das Velo heisst ${nl('de fiets')}, der Bahnhof ${nl('het station')}. Darum lernst du jedes Wort mit seinem Artikel, als Paar.`,
    [`${D}.lesson.practice`]: `Jetzt du: ${de} oder ${het}?`,

    // Rules
    [`${R}.prompt.choice`]: '{de} oder {het}? «___ {noun}» ({german})',
    [`${R}.prompt.choice.spoken`]: '{de} oder {het}? {noun}, auf Deutsch {german}.',
    [`${R}.prompt.contrast`]: '{base} → «___ {noun}» ({german}): {de} oder {het}?',
    [`${R}.prompt.contrast.spoken`]: '{base}. Und {noun}, auf Deutsch {german}: {de} oder {het}?',
    [`${R}.prompt.typed`]: 'Schreib {noun} ({german}) mit dem richtigen Artikel.',
    [`${R}.hint.rules`]:
      'Gibt es eine Regel? Verkleinerung, Sprache, Verb als Nomen, Mehrzahl oder eine Endung wie -ing oder -heid?',
    [`${R}.hint.diminutive`]: `Das Wort endet auf -je: eine Verkleinerung. Verkleinerungen haben immer ${het}.`,
    [`${R}.hint.language`]: `Das Wort ist eine Sprache. Sprachen haben ${het}: ${nl('het Nederlands')}.`,
    [`${R}.hint.infinitive`]: `Das Wort ist ein Verb, als Nomen gebraucht. Das hat ${het}, wie im Deutschen «das Essen».`,
    [`${R}.hint.plural`]: `Das Wort ist eine Mehrzahl. Jede Mehrzahl hat ${de}.`,
    [`${R}.hint.suffix`]: `Wörter auf -ing, -heid, -teit und -tie haben ${de}, wie im Deutschen «die» bei -ung, -heit, -tät.`,
    [`${R}.feedback.diminutive-de`]: `Eine Verkleinerung auf -je hat immer ${het}, auch wenn das Grundwort ${de} hat: {right}.`,
    [`${R}.feedback.language-de`]: `Sprachen haben ${het}: {right}.`,
    [`${R}.feedback.infinitive-de`]: `Ein Verb als Nomen hat ${het}: {right}.`,
    [`${R}.feedback.plural-het`]: `In der Mehrzahl gibt es nur ${de}, auch bei ${het}-Wörtern: {right}.`,
    [`${R}.feedback.suffix-het`]: `Wörter auf -ing, -heid, -teit und -tie haben ${de}: {right}.`,
    [`${R}.step.diminutive`]: `{noun} ist eine Verkleinerung (-je). Verkleinerungen haben ${het}.`,
    [`${R}.step.language`]: `{noun} ist eine Sprache. Sprachen haben ${het}.`,
    [`${R}.step.infinitive`]: `{noun} ist ein Verb als Nomen. Das hat ${het}.`,
    [`${R}.step.plural`]: `{noun} ist eine Mehrzahl. Jede Mehrzahl hat ${de}.`,
    [`${R}.step.suffix`]: `{noun} hat eine Endung wie -ing, -heid, -teit oder -tie. Solche Wörter haben ${de}.`,
    [`${R}.step.base`]: 'Das Grundwort {base} hat den anderen Artikel; die Regel gilt trotzdem.',
    [`${R}.step.answer`]: '«{german}» heisst {right}.',
    [`${R}.lesson.het`]: `Sicher ${het}: Verkleinerungen auf -je (${nl('het meisje')}, ${nl('het hondje')}), Sprachen (${nl('het Nederlands')}) und Verben als Nomen (${nl('het eten')}).`,
    [`${R}.lesson.de`]: `Sicher ${de}: jede Mehrzahl (${nl('het huis')}, ${nl('de huizen')}) und Wörter auf -ing, -heid, -teit, -tie (${nl('de woning')}, ${nl('de politie')}).`,
    [`${R}.lesson.practice`]: 'Jetzt du: Welche Regel passt?',

    // Demonstratives
    [`${M}.prompt.choice`]: 'Setz ein: «___ {noun}» ({german})',
    [`${M}.prompt.choice.spoken`]: 'Setz ein: {noun}, auf Deutsch {german}.',
    [`${M}.prompt.tiles`]: 'Bau den Satz auf Niederländisch: «{german}»',
    [`${M}.prompt.tiles.spoken`]: 'Bau den Satz auf Niederländisch: {german}',
    [`${M}.hint.order`]: `Zuerst der Artikel: ${het}-Wort in der Einzahl → ${dit} oder ${dat}; ${de}-Wort oder Mehrzahl → ${deze} oder ${die}. Dann: hier oder dort?`,
    [`${M}.hint.het.near`]: `{noun} ist ein ${het}-Wort, und es ist nah: ${dit}.`,
    [`${M}.hint.het.far`]: `{noun} ist ein ${het}-Wort, und es ist weiter weg: ${dat}.`,
    [`${M}.hint.de.near`]: `{noun} ist ein ${de}-Wort, und es ist nah: ${deze}.`,
    [`${M}.hint.de.far`]: `{noun} ist ein ${de}-Wort, und es ist weiter weg: ${die}.`,
    [`${M}.hint.plural.near`]: `{noun} ist eine Mehrzahl, und die Dinge sind nah: ${deze}.`,
    [`${M}.hint.plural.far`]: `{noun} ist eine Mehrzahl, und die Dinge sind weiter weg: ${die}.`,
    [`${M}.feedback.dit-for-de`]: `${dit} und ${dat} gehören nur zu ${het}-Wörtern. {noun} hat ${de}: {right}.`,
    [`${M}.feedback.deze-for-het`]: `${deze} und ${die} gehören zu ${de}-Wörtern und zur Mehrzahl. {noun} hat ${het}: {right}.`,
    [`${M}.feedback.plural-dit`]: `In der Mehrzahl heisst es immer ${deze} oder ${die}, auch bei ${het}-Wörtern: {right}.`,
    [`${M}.feedback.near-far`]: `Nah oder fern? Hier: ${dit} oder ${deze}; dort: ${dat} oder ${die}. Richtig ist {right}.`,
    [`${M}.feedback.german-word`]:
      '«{german}» ist das deutsche Wort. Welches niederländische gehört an seinen Platz?',
    [`${M}.step.het`]: `{noun} ist ein ${het}-Wort: ${dit} oder ${dat}.`,
    [`${M}.step.de`]: `{noun} ist ein ${de}-Wort: ${deze} oder ${die}.`,
    [`${M}.step.plural`]: `{plural} ist eine Mehrzahl: ${deze} oder ${die}.`,
    [`${M}.step.near`]: 'Nah (hier): {right}.',
    [`${M}.step.far`]: 'Weiter weg (dort): {right}.',
    [`${M}.step.answer`]: '«{german}» heisst {dutch}.',
    [`${M}.step.sentence`]: 'Der Satz heisst: {dutch}',
    [`${M}.lesson.explain`]: `${dit} und ${dat} gehören zu ${het}-Wörtern: ${nl('dit huis')} (dieses Haus), ${nl('dat huis')} (das Haus dort).`,
    [`${M}.lesson.de`]: `${deze} und ${die} gehören zu ${de}-Wörtern und zu jeder Mehrzahl: ${nl('deze tafel')}, ${nl('die tafel')}, ${nl('deze huizen')}.`,
    [`${M}.lesson.practice`]: `Jetzt du: hier oder dort, ${de} oder ${het}?`,

    // Summary
    [`${K}.h-dehet`]: 'Zwei Artikel: de und het',
    [`${K}.dehet`]: `Aus «der» und «die» wurde ${de}, aus «das» oft ${het}. ${de} ist häufiger.`,
    [`${K}.pairs`]: `Den Artikel lernt man mit dem Wort, denn das Deutsche hilft nicht immer: ${nl('de fiets')} (das Velo), ${nl('het station')} (der Bahnhof).`,
    [`${K}.een`]: `Der unbestimmte Artikel ist immer ${nl('een')}: ${nl('een huis')}, ${nl('een man')}.`,
    [`${K}.h-rules`]: 'Regeln',
    [`${K}.rule-het`]: `Immer ${het}: Verkleinerungen auf -je (${nl('het meisje')}), Sprachen (${nl('het Nederlands')}), Verben als Nomen (${nl('het eten')}).`,
    [`${K}.rule-de`]: `Immer ${de}: jede Mehrzahl (${nl('de huizen')}) und Wörter auf -ing, -heid, -teit, -tie (${nl('de woning')}).`,
    [`${K}.h-demonstratives`]: 'dit, dat, deze, die',
    [`${K}.demonstratives`]: `${het}-Wort in der Einzahl: ${nl('dit huis')} (hier), ${nl('dat huis')} (dort). ${de}-Wort und Mehrzahl: ${nl('deze tafel')}, ${nl('die tafel')}, ${nl('deze huizen')}.`,
    [`${K}.w.article`]: nl('het lidwoord'),
    [`${K}.w.article.meaning`]: 'der Artikel',
    [`${K}.w.diminutive`]: nl('het verkleinwoord'),
    [`${K}.w.diminutive.meaning`]: 'die Verkleinerung',
    [`${K}.w.plural`]: nl('het meervoud'),
    [`${K}.w.plural.meaning`]: 'die Mehrzahl',

    // Uses
    [`${U}.shop.who`]: 'Beim Einkaufen in den Niederlanden',
    [`${U}.shop`]: `Am Käsestand zeigst du auf einen Käse und fragst: ${nl('Wat kost deze kaas?')} Und für das Brot dort: ${nl('Ik wil dat brood.')} Wer den Artikel kennt, wählt das richtige Wort.`,
  },
}
