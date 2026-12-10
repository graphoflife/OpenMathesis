/**
 * Messages of nl.health, German only (the pack declares `locales: ['de-CH']`).
 * Dutch words are marked for the Dutch voice: inline with `nl(…)`, or as
 * arguments marked with `t.foreign`. Swiss spelling: never ß.
 */
import { inLanguage, NO_MESSAGES, type Messages } from '@openmathesis/pack-sdk'
import { NL } from '../../src/dutch.ts'

const C = 'nl.health.cards'
const W = 'nl.health.words'
const P = 'nl.health.phrases'
const S = 'nl.health.summary'

const nl = (s: string) => inLanguage(NL, s)

export const messages: Messages = {
  ...NO_MESSAGES,
  'de-CH': {
    // Cards
    [`${C}.prompt`]: 'Wie heisst das auf Niederländisch?',
    [`${C}.hint.german`]: 'Auf Deutsch heisst es «{german}».',
    [`${C}.hint.first`]: 'Das niederländische Wort beginnt mit {first}.',
    [`${C}.feedback.same-group`]:
      'Das Wort gehört zur selben Gruppe, passt aber nicht zum Bild. Das Bild zeigt {dutch}, «{german}».',
    [`${C}.feedback.look-alike`]:
      'Die Wörter sehen ähnlich aus. Das Bild zeigt {dutch}, «{german}». Lies jeden Buchstaben.',
    [`${C}.step.answer`]: 'Das Bild zeigt {dutch}, auf Deutsch «{german}».',
    [`${C}.step.fact`]: '{fact}',
    [`${C}.lesson.explain`]: `Viele Wörter beim Arzt kennst du schon: ${nl('de dokter')}, ${nl('de thermometer')}, ${nl('de ambulance')}, ${nl('de pil')}. Andere sind neu: ${nl('de prik')} (die Spritze), ${nl('de pleister')} (das Pflaster), ${nl('het bot')} (der Knochen).`,
    [`${C}.lesson.lookalike`]: `Achte auf ähnliche Wörter: ${nl('de pil')} ist die Tablette, ${nl('de pijn')} der Schmerz. ${nl('het bloed')} ist das Blut, ${nl('het bot')} der Knochen.`,
    [`${C}.lesson.practice`]: 'Jetzt du: Welches Wort passt zum Bild?',

    // Words
    [`${W}.prompt`]: 'Schreib auf Niederländisch mit Artikel: «{german}»',
    [`${W}.prompt.spoken`]: 'Schreib auf Niederländisch mit Artikel: {german}',
    [`${W}.prompt.bare`]: 'Schreib auf Niederländisch: «{german}»',
    [`${W}.prompt.bare.spoken`]: 'Schreib auf Niederländisch: {german}',
    [`${W}.prompt.article`]: 'Welcher Artikel passt zu {word} («{german}»)?',
    [`${W}.hint.related`]: 'Denk an «{german}»: Das niederländische Wort ist damit verwandt.',
    [`${W}.hint.new`]: 'Dieses Wort sieht anders aus als im Deutschen. Es beginnt mit {first}.',
    [`${W}.hint.letters`]: 'Das Wort hat {count} Buchstaben und keinen Artikel.',
    [`${W}.hint.plural`]: `Das Wort gibt es nur in der Mehrzahl, und die Mehrzahl hat immer ${nl('de')}.`,
    [`${W}.hint.compound`]: `Das Wort ist zusammengesetzt: Man schreibt es als ein Wort, und der letzte Teil bestimmt den Artikel.`,
    [`${W}.hint.compound-last`]: 'Der letzte Teil ist {last}: Er bestimmt den Artikel.',
    [`${W}.hint.article-de`]: `Der Artikel ist ${nl('de')}, wie bei den meisten Wörtern.`,
    [`${W}.hint.article-het`]: `Der Artikel ist ${nl('het')}, wie im Deutschen ein «das»-Wort.`,
    [`${W}.hint.article-trap`]:
      'Achtung: Hier passt der Artikel nicht zum Deutschen. Er ist {article}.',
    [`${W}.hint.article-own`]:
      'Lerne den Artikel mit dem Wort: Das deutsche Geschlecht hilft hier nicht immer.',
    [`${W}.feedback.german-gender`]:
      'Im Deutschen heisst es «{german}», auf Niederländisch aber {dutch}. Der Artikel folgt hier nicht dem Deutschen.',
    [`${W}.feedback.article`]: 'Der Artikel ist anders: Es heisst {dutch}.',
    [`${W}.feedback.german-word`]:
      'Das ist noch das deutsche Wort. Wie heisst es auf Niederländisch?',
    [`${W}.feedback.german-spelling`]: `Fast: Das ist die deutsche Schreibweise. Niederländisch schreibt man nach dem Klang: ${nl('k')} oder ${nl('c')} statt «z», ${nl('oe')} für «u», ${nl('ij')} für «ei», und das «e» am Ende fällt oft weg.`,
    [`${W}.feedback.vowel-length`]: `Achte auf den Vokal: Ein langer Vokal steht in einer geschlossenen Silbe doppelt (${nl('keel')}, ${nl('maag')}, ${nl('spreekuur')}), und der ei-Laut schreibt sich ${nl('ij')}: ${nl('pijn')}.`,
    [`${W}.feedback.compound-split`]:
      'Zusammengesetzte Wörter schreibt man im Niederländischen zusammen, wie im Deutschen: {dutch}.',
    [`${W}.step.article-de`]: `Das Wort hat ${nl('de')}, wie die meisten niederländischen Wörter.`,
    [`${W}.step.article-het`]: `Das Wort ist ein ${nl('het')}-Wort, wie im Deutschen ein «das»-Wort.`,
    [`${W}.step.article-trap`]: 'Im Deutschen «{german}», auf Niederländisch aber {article}.',
    [`${W}.step.plural`]: `Das Wort gibt es nur in der Mehrzahl, darum steht ${nl('de')}.`,
    [`${W}.step.compound-last`]: 'Der letzte Teil {last} bestimmt den Artikel: {article}.',
    [`${W}.step.answer`]: '«{german}» heisst {dutch}.',
    [`${W}.step.fact`]: '{fact}',
    [`${W}.lesson.explain`]: `Schreib Nomen immer mit Artikel. Die meisten haben ${nl('de')}: ${nl('de dokter')}, ${nl('de pijn')}, ${nl('de koorts')}. ${nl('het')} haben zum Beispiel ${nl('het bloed')}, ${nl('het recept')}, ${nl('het medicijn')}.`,
    [`${W}.lesson.traps`]: `Artikelfallen: ${nl('de pleister')} (das Pflaster), ${nl('de koorts')} (das Fieber), ${nl('de thermometer')} (das Thermometer), aber ${nl('het gips')} (der Gips), ${nl('het verband')} (der Verband), ${nl('het bot')} (der Knochen).`,
    [`${W}.lesson.compounds`]: `Zusammengesetzte Wörter schreibt man zusammen, und der letzte Teil bestimmt den Artikel: ${nl('de hoofdpijn')}, ${nl('de wachtkamer')}. Wörter auf ${nl('-je')} haben immer ${nl('het')}: ${nl('het hoestdrankje')}.`,
    [`${W}.lesson.practice`]: 'Jetzt du: Schreib das Wort mit Artikel.',

    // Phrases
    [`${P}.prompt.choose`]: 'Welcher Satz heisst «{german}»?',
    [`${P}.prompt.choose.spoken`]: 'Welcher Satz heisst: {german}',
    [`${P}.prompt.build`]: 'Bau den Satz auf Niederländisch: «{german}»',
    [`${P}.prompt.build.spoken`]: 'Bau den Satz auf Niederländisch: {german}',
    [`${P}.prompt.write`]: 'Schreib auf Niederländisch: «{german}»',
    [`${P}.prompt.write.spoken`]: 'Schreib auf Niederländisch: {german}',
    [`${P}.hint.start`]: 'Der Satz hat {count} Wörter und beginnt mit {first}.',
    [`${P}.hint.note`]: '{note}',
    [`${P}.feedback.german-order`]:
      'Prüf zwei Dinge: Ist ein Wort noch deutsch, etwa «{word}»? Und steht das Verb im Hauptsatz an zweiter Stelle und nicht am Ende?',
    [`${P}.feedback.pain-noun`]: `«Es tut weh» heisst ${nl('het doet pijn')}: Der Körperteil ist das Subjekt, das Verb ist ${nl('doen')}. Also ${nl('Mijn rug doet pijn.')} oder ${nl('Ik heb rugpijn.')}`,
    [`${P}.feedback.ben-for-heb`]: `Fieber und Schmerzen sind Nomen, dazu gehört ${nl('hebben')}: ${nl('Ik heb koorts.')} ${nl('Ik heb hoofdpijn.')}`,
    [`${P}.feedback.heb-for-ben`]: `Krank, erkältet und schwindlig sind Adjektive, dazu gehört ${nl('zijn')}: ${nl('Ik ben ziek.')} ${nl('Ik ben verkouden.')}`,
    [`${P}.feedback.reflexive-missing`]: `Wie «sich fühlen» braucht ${nl('voelen')} das Pronomen: ${nl('Ik voel me niet goed.')} Ohne ${nl('me')} heisst es «etwas fühlen».`,
    [`${P}.feedback.verb-form`]: `Das Verb passt nicht zum Subjekt: ${nl('mijn rug doet')}, aber ${nl('mijn handen doen')}; ${nl('ik moet')}, ${nl('u moet')}.`,
    [`${P}.feedback.auxiliary`]: `Bewegung von A nach B, wie fallen, hat ${nl('zijn')}: ${nl('Ik ben gevallen.')} Mit einem Objekt und bei schlafen steht ${nl('hebben')}: ${nl('Ik heb mijn been gebroken.')}`,
    [`${P}.feedback.participle`]: `Das Verb ist stark wie im Deutschen: ${nl('breken')}, ${nl('gebroken')}; ${nl('vallen')}, ${nl('gevallen')}; ${nl('slapen')}, ${nl('geslapen')}; ${nl('geven')}, ${nl('gegeven')}.`,
    [`${P}.feedback.preposition`]: `Das ist die deutsche Präposition. Auf Niederländisch heisst es ${nl('allergisch voor')} und ${nl('iets tegen hoofdpijn')}.`,
    [`${P}.feedback.false-friend`]: `${nl('de hals')} ist der Hals aussen. Innen, wo es beim Schlucken wehtut, heisst er ${nl('de keel')}: ${nl('keelpijn')}.`,
    [`${P}.step.note`]: '{note}',
    [`${P}.step.answer`]: '«{german}» heisst {dutch}',
    [`${P}.lesson.explain`]: `Krank sein: Adjektive mit ${nl('zijn')}, Nomen mit ${nl('hebben')}. ${nl('Ik ben ziek.')} ${nl('Ik ben verkouden.')} Aber ${nl('Ik heb koorts.')} ${nl('Ik heb hoofdpijn.')}`,
    [`${P}.lesson.pain`]: `Wehtun heisst ${nl('pijn doen')}, und der Körperteil ist das Subjekt: ${nl('Mijn rug doet pijn.')} In der Mehrzahl ${nl('Mijn handen doen pijn.')} Der Arzt fragt: ${nl('Waar doet het pijn?')}`,
    [`${P}.lesson.visit`]: `Beim ${nl('huisarts')} machst du zuerst einen Termin: ${nl('Ik wil een afspraak maken.')} In der Apotheke: ${nl('Ik heb een recept nodig.')} ${nl('Hoe vaak moet ik de tabletten nemen?')}`,
    [`${P}.lesson.practice`]: 'Jetzt du: Welcher Satz stimmt?',

    // Summary
    [`${S}.h-words`]: 'Wörter mit Artikel',
    [`${S}.words`]: `Viele Wörter sind mit dem Deutschen verwandt: ${nl('de dokter')}, ${nl('het recept')}, ${nl('de griep')}, ${nl('het bloed')}, ${nl('de wond')}. Neu sind ${nl('de koorts')} (Fieber), ${nl('de prik')} (Spritze), ${nl('het bot')} (Knochen) und ${nl('de keel')} (der Hals innen).`,
    [`${S}.rule-article`]: `Artikelfallen: ${nl('de pleister')}, ${nl('de koorts')}, ${nl('de thermometer')}, ${nl('de wachtkamer')}, aber ${nl('het gips')}, ${nl('het verband')}, ${nl('het bot')}, ${nl('het spreekuur')}, ${nl('het ongeluk')}. Bei zusammengesetzten Wörtern bestimmt der letzte Teil den Artikel.`,
    [`${S}.h-ill`]: 'Krank sein und Schmerzen',
    [`${S}.ill`]: `Adjektive mit ${nl('zijn')}: ${nl('Ik ben ziek, verkouden, misselijk, duizelig.')} Nomen mit ${nl('hebben')}: ${nl('Ik heb koorts, hoofdpijn, griep.')} Wie «sich fühlen»: ${nl('Ik voel me niet goed.')}`,
    [`${S}.rule-pain`]: `Schmerzen sind ein Verb: ${nl('Mijn rug doet pijn.')} ${nl('Mijn handen doen pijn.')} Oder ein zusammengesetztes Wort: ${nl('Ik heb buikpijn.')}`,
    [`${S}.h-visit`]: 'Beim Hausarzt und in der Apotheke',
    [`${S}.visit`]: `Zuerst geht man zu ${nl('de huisarts')}, mit Termin: ${nl('Ik wil een afspraak maken.')} Das Rezept holt man in ${nl('de apotheek')}. Nachts ruft man ${nl('de huisartsenpost')} an, im Notfall 112.`,
    [`${S}.rule-perfect`]: `Was passiert ist, steht im Perfekt: ${nl('Ik ben gevallen.')} (Bewegung, ${nl('zijn')}), ${nl('Ik heb mijn been gebroken.')} (Objekt, ${nl('hebben')}).`,
    [`${S}.w-beterschap`]: 'gute Besserung',
    [`${S}.w-gezondheid`]: 'Gesundheit (nach dem Niesen)',
    [`${S}.w-ziek`]: 'krank, gesund',
    [`${S}.w-pijn`]: 'wehtun',
    [`${S}.w-afspraak`]: 'einen Termin vereinbaren',
    [`${S}.w-nodig`]: 'brauchen',

    // Uses
    'nl.health.use.huisarts.who': 'Unterwegs in den Niederlanden',
    'nl.health.use.huisarts.said': `Bei Freunden in Utrecht hast du seit zwei Tagen Fieber. Du rufst am Morgen den ${nl('huisarts')} an: ${nl('Ik wil graag een afspraak maken. Ik heb koorts en ik moet veel hoesten.')} Die Praxisassistentin fragt: ${nl('Sinds wanneer heeft u koorts?')}`,
    'nl.health.use.drogist.who': 'Drogistin EFZ',
    'nl.health.use.drogist.said': `Ein Tourist aus den Niederlanden kommt mit einer Erkältung in die Drogerie. Er sagt ${nl('Ik ben verkouden en mijn keel doet pijn.')} Du zeigst ihm Halstabletten und erklärst: ${nl('Twee keer per dag na het eten.')}`,
  },
}
