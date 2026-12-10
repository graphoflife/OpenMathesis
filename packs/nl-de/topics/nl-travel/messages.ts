/**
 * Messages of nl.travel, German only (the pack declares `locales: ['de-CH']`).
 * Dutch words are marked for the Dutch voice: inline with `nl(…)`, or as
 * arguments marked with `t.foreign`. Swiss spelling: never ß.
 */
import { inLanguage, NO_MESSAGES, type Messages } from '@openmathesis/pack-sdk'
import { NL } from '../../src/dutch.ts'

const C = 'nl.travel.cards'
const W = 'nl.travel.words'
const P = 'nl.travel.phrases'
const S = 'nl.travel.summary'

const nl = (s: string) => inLanguage(NL, s)

export const messages: Messages = {
  ...NO_MESSAGES,
  'de-CH': {
    // Cards
    [`${C}.lesson.explain`]: `Viele Reisewörter kennst du schon: ${nl('de taxi')}, ${nl('de koffer')}, ${nl('de wind')}, ${nl('de regen')}. Andere sind neu: ${nl('de trein')} ist der Zug, ${nl('de paraplu')} der Regenschirm.`,
    [`${C}.lesson.het`]: `Achtung beim Artikel: ${nl('het strand')}, ${nl('het bos')}, ${nl('het eiland')}, aber ${nl('de zee')} und ${nl('de boot')}. Und ${nl('het meer')} ist der See, ${nl('de zee')} das Meer.`,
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
    [`${W}.feedback.german-spelling`]: `Fast: Das ist die deutsche Schreibweise. Aus «sch» wird oft ${nl('s')} (${nl('sneeuw')}), aus «ff» ${nl('p')} (${nl('schip')}), und oft fällt das «e» am Ende weg (${nl('wolk')}).`,
    [`${W}.feedback.vowel-length`]: `Der Vokal ist lang: In einer geschlossenen Silbe schreibt man ihn doppelt, ${nl('spoor')}, ${nl('paspoort')}. Der ei-Laut wird ${nl('ei')} oder ${nl('ij')} geschrieben: ${nl('trein')}.`,
    [`${W}.feedback.lake-sea`]: `Die beiden tauschen die Rollen: ${nl('het meer')} ist der See, ${nl('de zee')} ist das Meer.`,
    [`${W}.step.article-de`]: `Das Wort hat ${nl('de')}, wie die meisten niederländischen Wörter.`,
    [`${W}.step.article-het`]: `Das Wort ist ein ${nl('het')}-Wort, wie im Deutschen ein «das»-Wort.`,
    [`${W}.step.article-trap`]: 'Im Deutschen «{german}», auf Niederländisch aber {article}.',
    [`${W}.step.answer`]: '«{german}» heisst {dutch}.',
    [`${W}.step.fact`]: '{fact}',
    [`${W}.lesson.explain`]: `Schreib das Wort immer mit Artikel. Die meisten Wörter haben ${nl('de')}: ${nl('de trein')}, ${nl('de reis')}, ${nl('de zon')}.`,
    [`${W}.lesson.het`]: `${nl('het')} haben ${nl('het vliegtuig')}, ${nl('het schip')}, ${nl('het kaartje')}, ${nl('het weer')} und ${nl('het land')}. Fallen sind ${nl('het strand')} (der Strand), ${nl('het bos')} (der Wald), ${nl('het paspoort')} (der Pass) und ${nl('de boot')} (das Boot).`,
    [`${W}.lesson.lake-sea`]: `Ein Paar zum Merken: ${nl('het meer')} ist der See, ${nl('de zee')} ist das Meer. Und ${nl('de mist')} ist der Nebel.`,
    [`${W}.lesson.practice`]: 'Jetzt du: Schreib das Wort mit Artikel.',

    // Phrases
    [`${P}.prompt.build`]: 'Bau den Satz auf Niederländisch: «{german}»',
    [`${P}.prompt.build.spoken`]: 'Bau den Satz auf Niederländisch: {german}',
    [`${P}.prompt.write`]: 'Schreib auf Niederländisch: «{german}»',
    [`${P}.prompt.write.spoken`]: 'Schreib auf Niederländisch: {german}',
    [`${P}.hint.start`]: 'Der Satz hat {count} Wörter und beginnt mit {first}.',
    [`${P}.hint.note`]: '{note}',
    [`${P}.feedback.german-order`]:
      'Prüf jedes Wort: «{word}» ist deutsch. Welches niederländische Wort gehört an seinen Platz?',
    [`${P}.feedback.german-order-modal`]: `Prüf jedes Wort und seinen Platz: «{word}» ist deutsch, und nach ${nl('moet')}, ${nl('kan')}, ${nl('wil')} oder ${nl('mag')} steht der Infinitiv am Ende, wie im Deutschen.`,
    [`${P}.feedback.es-hat`]: `Für die Temperatur heisst es ${nl('het is')}: ${nl('Het is twintig graden.')} «Es hat» gibt es hier nicht.`,
    [`${P}.feedback.weather-article`]: `Ohne Artikel: ${nl('Het is mooi weer.')} Ein Artikel vor ${nl('mooi weer')} ist zu viel.`,
    [`${P}.feedback.modal-form`]: `Schau auf die Verben: ${nl('ik moet')}, ${nl('ik kan')}, ${nl('ik wil')}, ${nl('ik mag')}, und am Ende der ganze Infinitiv mit ${nl('-en')}: ${nl('kopen')}, ${nl('overstappen')}.`,
    [`${P}.feedback.retour`]: `${nl('Een retour')} ist hin und zurück, ${nl('een enkele reis')} ist einfach.`,
    [`${P}.step.note`]: '{note}',
    [`${P}.step.answer`]: '«{german}» heisst {dutch}',
    [`${P}.lesson.explain`]: `Das Wetter beginnt mit ${nl('het')}, wie «es» im Deutschen: ${nl('Het regent.')} ${nl('Het sneeuwt.')} ${nl('Het waait.')} Mit ${nl('is')} steht das Adjektiv: ${nl('Het is koud.')} Für die Temperatur: ${nl('Het is twintig graden.')}`,
    [`${P}.lesson.station`]: `Am Bahnhof reichen drei Sätze: ${nl('Een retour naar Utrecht, alsjeblieft.')} ${nl('Van welk spoor vertrekt de trein?')} ${nl('Waar moet ik overstappen?')}`,
    [`${P}.lesson.modal`]: `Nach ${nl('moet')}, ${nl('kan')}, ${nl('wil')} und ${nl('mag')} steht der Infinitiv am Ende, wie im Deutschen: ${nl('Ik moet een paraplu kopen.')}`,
    [`${P}.lesson.practice`]: 'Jetzt du: Bau den Satz aus den Wörtern.',

    // Summary
    [`${S}.h-words`]: 'Wörter mit Artikel',
    [`${S}.words`]: `Viele Reisewörter sind mit dem Deutschen verwandt: ${nl('de koffer')}, ${nl('het schip')}, ${nl('de wolk')}, ${nl('de sneeuw')}. Neu sind ${nl('de trein')}, ${nl('het bos')}, ${nl('de paraplu')}. Lerne jedes Wort mit seinem Artikel.`,
    [`${S}.rule-het`]: `${nl('het')} haben: ${nl('het vliegtuig')}, ${nl('het schip')}, ${nl('het kaartje')}, ${nl('het spoor')}, ${nl('het perron')}, ${nl('het paspoort')}, ${nl('het ontbijt')}, ${nl('het strand')}, ${nl('het meer')}, ${nl('het bos')}, ${nl('het eiland')}, ${nl('het land')}, ${nl('het weer')}, ${nl('het onweer')}. Alles andere hat ${nl('de')}.`,
    [`${S}.traps`]: `Fallen: ${nl('het meer')} ist der See, ${nl('de zee')} das Meer. ${nl('de mist')} ist der Nebel. ${nl('de boot')} und ${nl('de taxi')} haben ${nl('de')}, obwohl es im Deutschen «das» heisst.`,
    [`${S}.h-weather`]: 'Über das Wetter reden',
    [`${S}.weather`]: `Das Wetter beginnt mit ${nl('het')}: ${nl('Het regent.')} ${nl('Het sneeuwt.')} ${nl('Het waait hard.')} ${nl('Het is mooi weer')} hat keinen Artikel vor ${nl('mooi')}.`,
    [`${S}.rule-graden`]: `Temperatur mit ${nl('is')}: ${nl('Het is twintig graden')} heisst «Es hat zwanzig Grad».`,
    [`${S}.h-station`]: 'Am Bahnhof und im Hotel',
    [`${S}.station`]: `${nl('Een retour')} ist hin und zurück, ${nl('een enkele reis')} einfach. Nach ${nl('moet')}, ${nl('kan')}, ${nl('wil')}, ${nl('mag')} steht der Infinitiv am Ende: ${nl('Waar moet ik overstappen?')}`,
    [`${S}.w-retour`]: 'hin und zurück',
    [`${S}.w-enkele-reis`]: 'einfach (Billett)',
    [`${S}.w-vertrekken`]: 'abfahren',
    [`${S}.w-aankomen`]: 'ankommen',
    [`${S}.w-overstappen`]: 'umsteigen',
    [`${S}.w-vertraging`]: 'die Verspätung',
    [`${S}.w-het-regent`]: 'es regnet',
    [`${S}.w-het-waait`]: 'es windet',

    // Uses
    'nl.travel.use.station.who': 'Unterwegs in den Niederlanden',
    'nl.travel.use.station.said': `Am Schalter in Utrecht Centraal sagst du ${nl('Een retour naar Amsterdam, alsjeblieft.')} Das Billett kostet 18.60 Euro. Dann fragst du ${nl('Van welk spoor vertrekt de trein?')} und hörst ${nl('spoor zeven')}.`,
    'nl.travel.use.hotel.who': 'Kauffrau Hotel-Gastro-Tourismus EFZ',
    'nl.travel.use.hotel.said': `Gäste aus den Niederlanden checken für drei Nächte ein, 180 Franken pro Nacht. Sie fragen ${nl('Hoe laat is het ontbijt?')} und ${nl('Hoe is het weer morgen?')} Du antwortest: ${nl('Het is zeventien graden.')}`,
  },
}
