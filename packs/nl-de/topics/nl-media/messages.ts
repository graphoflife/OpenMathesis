/**
 * Messages of nl.media, German only (the pack declares `locales: ['de-CH']`).
 * Dutch words are marked for the Dutch voice: inline with `nl(…)`, or as
 * arguments marked with `t.foreign`. Swiss spelling: never ß. The texts the
 * vocabulary topics share come from ../../src/vocab.ts.
 */
import { inLanguage, NO_MESSAGES, type Messages } from '@openmathesis/pack-sdk'
import { NL } from '../../src/dutch.ts'
import { vocabMessages } from '../../src/vocab.ts'
import { MEDIA } from './words.ts'

const C = 'nl.media.cards'
const W = 'nl.media.words'
const P = 'nl.media.phrases'
const S = 'nl.media.summary'

const nl = (s: string) => inLanguage(NL, s)

export const messages: Messages = {
  ...NO_MESSAGES,
  'de-CH': {
    ...vocabMessages(MEDIA, { plural: true, meaning: false }),

    // Cards
    [`${C}.lesson.explain`]: `Viele Wörter für Geräte kennst du aus dem Englischen: ${nl('de laptop')}, ${nl('de printer')}, ${nl('de camera')}, ${nl('het internet')}. Lerne jedes Wort mit seinem Artikel.`,
    [`${C}.lesson.compounds`]: `Andere sind zusammengesetzt wie im Deutschen: ${nl('het toetsenbord')} (Tasten und Brett), ${nl('de koptelefoon')} (Kopf und Telefon), ${nl('het wachtwoord')} (Passwort).`,
    [`${C}.lesson.practice`]: 'Jetzt du: Welches Wort passt zum Bild?',

    // Words
    [`${W}.lesson.explain`]: `Der Artikel kommt vom letzten Teil eines Wortes: ${nl('het woord')}, also ${nl('het wachtwoord')}; ${nl('het bord')}, also ${nl('het toetsenbord')}. Wörter auf ${nl('-er')}, ${nl('-ing')} und ${nl('-ie')} haben ${nl('de')}: ${nl('de printer')}, ${nl('de verbinding')}, ${nl('de informatie')}.`,
    [`${W}.lesson.het`]: `Diese Wörter haben ${nl('het')}, obwohl das Deutsche anders klingt: ${nl('het scherm')} (der Bildschirm), ${nl('het bericht')} (die Nachricht), ${nl('het nieuws')} (die Nachrichten), ${nl('het bestand')} (die Datei), ${nl('het artikel')}. Umgekehrt: ${nl('de radio')}, ${nl('de smartphone')}.`,
    [`${W}.lesson.plural`]: `Die Mehrzahl: Lehnwörter und Wörter auf ${nl('-er')} bekommen ${nl('-s')} (${nl('laptops')}, ${nl('printers')}), nach ${nl('a')} und ${nl('o')} mit Apostroph (${nl("camera's")}, ${nl("radio's")}). Sonst ${nl('-en')}: ${nl('schermen')}, ${nl('bestanden')}.`,
    [`${W}.lesson.practice`]: 'Jetzt du: Schreib das Wort mit Artikel.',

    // Phrases
    [`${P}.feedback.separable-order`]: `Das Teilchen gehört ans Ende des Satzes, wie im Deutschen: ${nl('Ik zet de computer aan.')} Mit einem Modalverb steht das ganze Verb am Ende: ${nl('Ik moet mijn telefoon opladen.')}`,
    [`${P}.feedback.german-order`]:
      'Prüf jedes Wort und seinen Platz: «{word}» ist deutsch, oder das Verb steht nicht an zweiter Stelle.',
    [`${P}.feedback.false-friend`]: `${nl('het nieuws')} sind die Nachrichten aus aller Welt, ${nl('het bericht')} ist eine einzelne Nachricht, die dir jemand schickt.`,
    [`${P}.feedback.verb-ending`]: `Das Verb passt nicht zum Subjekt: ${nl('ik bel')} ohne «t», ${nl('hij belt')} mit «t», in der Einzahl ${nl('is')}. Steht ${nl('je')} nach dem Verb, fällt das «t» weg: ${nl('Heb je …?')}`,
    [`${P}.feedback.article-in-sentence`]: `Der Artikel folgt nicht dem Deutschen: ${nl('de laptop')}, ${nl('de computer')}, aber ${nl('het scherm')}, ${nl('het journaal')}, ${nl('het artikel')}.`,
    [`${P}.lesson.explain`]: `Viele Verben rund ums Handy sind trennbar: ${nl('opbellen')}, ${nl('aanzetten')}, ${nl('uitzetten')}, ${nl('opladen')}, ${nl('doorsturen')}, ${nl('inloggen')}. Das Teilchen geht ans Ende: ${nl('Ik bel je vanavond op.')}`,
    [`${P}.lesson.modal`]: `Mit einem Modalverb bleibt das Verb ganz und steht am Ende: ${nl('Ik moet mijn telefoon opladen.')} ${nl('Kun je me even terugbellen?')}`,
    [`${P}.lesson.chunks`]: `Drei feste Wendungen: ${nl('De wifi doet het niet.')} (funktioniert nicht), ${nl('Ik app je straks.')} (ich schreibe dir), ${nl('Dat staat in de krant.')}`,
    [`${P}.lesson.practice`]: 'Jetzt du: Bau den Satz aus den Wörtern.',

    // Summary
    [`${S}.h-words`]: 'Geräte und Internet',
    [`${S}.words`]: `Viele Wörter kommen aus dem Englischen: ${nl('de laptop')}, ${nl('de printer')}, ${nl('de app')}, ${nl('de link')}, ${nl('de website')}. Niederländische Wörter sind ${nl('het toetsenbord')}, ${nl('de muis')}, ${nl('de koptelefoon')}, ${nl('de oplader')} und ${nl('het wachtwoord')}.`,
    [`${S}.rule-het`]: `${nl('het')} haben: ${nl('het scherm')}, ${nl('het toetsenbord')}, ${nl('het wachtwoord')}, ${nl('het internet')}, ${nl('het netwerk')}, ${nl('het apparaat')}, ${nl('het bestand')}, ${nl('het bericht')}, ${nl('het nieuws')}, ${nl('het programma')}, ${nl('het tijdschrift')}, ${nl('het artikel')}, ${nl('het account')}. Alles andere hat ${nl('de')}.`,
    [`${S}.traps`]: `Falsche Freunde: ${nl('het bericht')} ist die Nachricht, nicht der Bericht; ${nl('het bestand')} ist die Datei; ${nl('de reclame')} ist die Werbung; ${nl('het scherm')} ist der Bildschirm, nicht der Schirm.`,
    [`${S}.h-plural`]: 'Mehrzahl',
    [`${S}.plural`]: `${nl('-s')} nach ${nl('-er')} und bei Lehnwörtern (${nl('printers')}, ${nl('apps')}), ${nl("-'s")} nach ${nl('a')} und ${nl('o')} (${nl("camera's")}, ${nl("radio's")}), sonst ${nl('-en')} (${nl('schermen')}, ${nl('mappen')}, ${nl('apparaten')}). ${nl('het nieuws')} hat keine Mehrzahl.`,
    [`${S}.h-phrases`]: 'Handy, Internet und Nachrichten',
    [`${S}.phrases`]: `Trennbare Verben: das Teilchen ans Ende. ${nl('Ik zet de computer aan.')} ${nl('Ik stuur je de link door.')} Mit Modalverb ganz am Ende: ${nl('Ik moet mijn telefoon opladen.')}`,
    [`${S}.rule-separable`]: `Hauptsatz: Verb an zweiter Stelle, Teilchen am Ende. ${nl('Vanavond bel ik mijn moeder op.')}`,
    [`${S}.w-opladen`]: 'aufladen',
    [`${S}.w-aanzetten`]: 'einschalten, ausschalten',
    [`${S}.w-inloggen`]: 'sich einloggen',
    [`${S}.w-sturen`]: 'schicken',
    [`${S}.w-zoeken`]: 'suchen',
    [`${S}.w-bellen`]: 'anrufen',
    [`${S}.w-journaal`]: 'die Nachrichten im Fernsehen',

    // Uses
    'nl.media.use.landlord.who': 'Wohnen in den Niederlanden',
    'nl.media.use.landlord.said': `In deiner Wohnung in Leiden geht der Boiler nicht. Du rufst den Vermieter an: ${nl('Ik bel u op, omdat de boiler het niet doet.')} Er sagt: ${nl('Kunt u me een foto sturen?')} Du schickst ein Foto als ${nl('bericht')}.`,
    'nl.media.use.support.who': 'Informatikerin EFZ Applikationsentwicklung',
    'nl.media.use.support.said': `Eine Kundin aus Rotterdam kann sich nicht einloggen. Du schreibst ihr: ${nl('Klik op de link en kies een nieuw wachtwoord. Daarna kunt u weer inloggen.')}`,
  },
}
