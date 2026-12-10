/**
 * Messages of nl.food, German only (the pack declares `locales: ['de-CH']`).
 * Dutch words are marked for the Dutch voice: inline with `nl(…)`, or as
 * arguments marked with `t.foreign`. Swiss spelling: never ß.
 */
import { inLanguage, NO_MESSAGES, type Messages } from '@openmathesis/pack-sdk'
import { NL } from '../../src/dutch.ts'

const C = 'nl.food.cards'
const W = 'nl.food.words'
const P = 'nl.food.phrases'
const S = 'nl.food.summary'

const nl = (s: string) => inLanguage(NL, s)

export const messages: Messages = {
  ...NO_MESSAGES,
  'de-CH': {
    // Cards
    [`${C}.lesson.explain`]: `Viele Essenswörter kennst du schon: ${nl('de appel')}, ${nl('de banaan')}, ${nl('de tomaat')}, ${nl('de thee')}. Lerne jedes Wort mit seinem Artikel.`,
    [`${C}.lesson.het`]: `Die meisten Wörter haben ${nl('de')}. Die häufigsten ${nl('het')}-Wörter beim Essen sind ${nl('het brood')}, ${nl('het ei')} und ${nl('het water')}.`,
    [`${C}.lesson.practice`]: 'Jetzt du: Welches Wort passt zum Bild?',

    // Words
    [`${W}.prompt`]: 'Schreib auf Niederländisch mit Artikel: «{german}»',
    [`${W}.prompt.spoken`]: 'Schreib auf Niederländisch mit Artikel: {german}',
    [`${W}.hint.related`]: 'Denk an «{german}»: Das niederländische Wort ist damit verwandt.',
    [`${W}.hint.new`]: 'Dieses Wort sieht anders aus als im Deutschen. Es beginnt mit {first}.',
    [`${W}.hint.article-de`]: `Der Artikel ist ${nl('de')}, wie bei den meisten Wörtern.`,
    [`${W}.hint.article-het`]: `Der Artikel ist ${nl('het')}, wie im Deutschen ein «das»-Wort.`,
    [`${W}.hint.article-trap`]:
      'Achtung: Hier passt der Artikel nicht zum Deutschen. Er ist {article}.',
    [`${W}.feedback.german-gender`]:
      'Im Deutschen heisst es «{german}», auf Niederländisch aber {dutch}. Der Artikel folgt hier nicht dem Deutschen.',
    [`${W}.feedback.german-word`]:
      'Das ist noch das deutsche Wort. Wie heisst es auf Niederländisch?',
    [`${W}.feedback.german-spelling`]: `Fast: Das ist die deutsche Schreibweise. Niederländisch schreibt ${nl('ij')} statt «ei», ${nl('oe')} für den u-Laut und lange Vokale doppelt.`,
    [`${W}.feedback.vowel-length`]: `Der Vokal ist lang: In einer geschlossenen Silbe schreibt man ihn doppelt, ${nl('kaas')}, ${nl('brood')}. Der u-Laut ist ${nl('oe')}: ${nl('soep')}.`,
    [`${W}.step.article-de`]: `Das Wort hat ${nl('de')}, wie die meisten niederländischen Wörter.`,
    [`${W}.step.article-het`]: `Das Wort ist ein ${nl('het')}-Wort, wie im Deutschen ein «das»-Wort.`,
    [`${W}.step.article-trap`]: 'Im Deutschen «{german}», auf Niederländisch aber {article}.',
    [`${W}.step.answer`]: '«{german}» heisst {dutch}.',
    [`${W}.step.fact`]: '{fact}',
    [`${W}.lesson.explain`]: `Schreib das Wort immer mit Artikel. Fast alles hat ${nl('de')}: ${nl('de kaas')}, ${nl('de melk')}, ${nl('de appel')}.`,
    [`${W}.lesson.het`]: `${nl('het')} haben vor allem Wörter, die auch im Deutschen «das» haben: ${nl('het brood')}, ${nl('het ei')}, ${nl('het water')}, ${nl('het vlees')}, ${nl('het bier')}. Achtung bei ${nl('het sap')} (der Saft) und ${nl('de kip')} (das Poulet).`,
    [`${W}.lesson.spelling`]: `Die Schreibung folgt dem Klang: ${nl('ij')} klingt wie «ei» (${nl('de wijn')}, ${nl('het ijs')}), lange Vokale stehen doppelt (${nl('de kaas')}, ${nl('de tomaat')}).`,
    [`${W}.lesson.practice`]: 'Jetzt du: Schreib das Wort mit Artikel.',

    // Phrases
    [`${P}.prompt.build`]: 'Bau den Satz auf Niederländisch: «{german}»',
    [`${P}.prompt.build.spoken`]: 'Bau den Satz auf Niederländisch: {german}',
    [`${P}.prompt.write`]: 'Schreib auf Niederländisch: «{german}»',
    [`${P}.prompt.write.spoken`]: 'Schreib auf Niederländisch: {german}',
    [`${P}.hint.start`]: 'Der Satz hat {count} Wörter und beginnt mit {first}.',
    [`${P}.hint.note`]: '{note}',
    [`${P}.feedback.german-order`]:
      'Prüf jedes Wort und seinen Platz: «{word}» ist deutsch, und die Wörter stehen in derselben Reihenfolge wie im deutschen Satz.',
    [`${P}.feedback.geen-niet`]: `«kein» vor einem Nomen heisst ${nl('geen')}, nicht ${nl('niet')}.`,
    [`${P}.feedback.t-after-u`]: `Schau auf die Form von «wollen»: ${nl('ik wil')}, ${nl('u wilt')}; steht ${nl('je')} hinter dem Verb, fällt das t weg: ${nl('wil je')}.`,
    [`${P}.feedback.graag`]: `Da fehlt ${nl('graag')}: Es heisst «gern» und macht aus «ich will» das höfliche «ich möchte».`,
    [`${P}.step.note`]: '{note}',
    [`${P}.step.answer`]: '«{german}» heisst {dutch}',
    [`${P}.lesson.explain`]: `Bestellen geht mit festen Sätzen. Am kürzesten: ${nl('Een koffie, alsjeblieft.')} Höflich: ${nl('Ik wil graag een kop thee.')} Als Frage: ${nl('Mag ik een broodje kaas?')}`,
    [`${P}.lesson.graag`]: `${nl('graag')} ist das «gern» im Satz: ${nl('Ik wil graag …')} heisst «Ich möchte …». Ohne ${nl('graag')} klingt es fordernd.`,
    [`${P}.lesson.geen`]: `«kein» heisst ${nl('geen')}: ${nl('Ik eet geen vlees.')} Mit ${nl('u')} heisst es ${nl('wilt u')}, mit ${nl('je')} hinter dem Verb ${nl('wil je')}.`,
    [`${P}.lesson.practice`]: 'Jetzt du: Bau den Satz aus den Wörtern.',

    // Summary
    [`${S}.h-words`]: 'Wörter mit Artikel',
    [`${S}.words`]: `Viele Essenswörter sind mit dem Deutschen verwandt: ${nl('de appel')}, ${nl('de kaas')}, ${nl('de vis')}, ${nl('de wijn')}. Lerne jedes Wort mit seinem Artikel.`,
    [`${S}.rule-het`]: `Fast alles hat ${nl('de')}. ${nl('het')} haben: ${nl('het brood')}, ${nl('het ei')}, ${nl('het water')}, ${nl('het vlees')}, ${nl('het ijs')}, ${nl('het bier')}, ${nl('het zout')}, ${nl('het sap')}, ${nl('het glas')} und alle Wörter auf -je wie ${nl('het broodje')}.`,
    [`${S}.traps`]: `Artikelfallen: ${nl('het sap')} (der Saft), ${nl('de kip')} (das Poulet), ${nl('de boterham')} (das Butterbrot), ${nl('het kopje')} (die Tasse).`,
    [`${S}.h-spelling`]: 'Schreibung',
    [`${S}.spelling`]: `${nl('ij')} klingt wie «ei»: ${nl('de wijn')}, ${nl('het ijs')}, ${nl('de rijst')}. ${nl('oe')} klingt wie «u»: ${nl('de soep')}. Ein langer Vokal steht doppelt: ${nl('de kaas')}, ${nl('de tomaat')}, ${nl('het brood')}.`,
    [`${S}.h-phrases`]: 'Im Café und im Laden',
    [`${S}.phrases`]: `${nl('Ik wil graag …')} ist «Ich möchte …»; ${nl('graag')} macht den Satz höflich. ${nl('Mag ik …?')} ist «Darf ich …?».`,
    [`${S}.rule-geen`]: `«kein» heisst ${nl('geen')}: ${nl('Ik eet geen vlees.')} Mit ${nl('u')}: ${nl('Wat wilt u drinken?')}, mit ${nl('je')}: ${nl('Wat wil je drinken?')}`,
    [`${S}.w-graag`]: 'gern; macht eine Bitte höflich',
    [`${S}.w-lekker`]: 'fein, lecker',
    [`${S}.w-rekening`]: 'die Rechnung',
    [`${S}.w-pinnen`]: 'mit Karte zahlen',
    [`${S}.w-lusten`]: 'mögen (beim Essen)',
    [`${S}.w-smakelijk`]: 'En Guete!',

    // Uses
    'nl.food.use.cafe.who': 'Unterwegs in den Niederlanden',
    'nl.food.use.cafe.said': `Im Bahnhofcafé in Utrecht bestellst du ${nl('twee koffie en een stuk appeltaart')}. Ein Kaffee kostet dort zum Beispiel 3 Euro. Am Ende fragst du: ${nl('Kan ik pinnen?')}`,
    'nl.food.use.restaurant.who': 'Restaurationsfachfrau EFZ',
    'nl.food.use.restaurant.said': `Eine Familie aus den Niederlanden sitzt an ihrem Tisch. Sie fragt ${nl('Wat wilt u drinken?')} und versteht ${nl('Een biertje en twee glazen water, alstublieft.')}`,
  },
}
