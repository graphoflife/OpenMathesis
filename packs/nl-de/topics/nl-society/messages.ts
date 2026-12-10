/**
 * Messages of nl.society, German only (the pack declares `locales: ['de-CH']`).
 * Dutch words are marked for the Dutch voice: inline with `nl(…)`, or as
 * arguments marked with `t.foreign`. Swiss spelling: never ß. The texts the
 * vocabulary topics share come from ../../src/vocab.ts.
 */
import { inLanguage, NO_MESSAGES, type Messages } from '@openmathesis/pack-sdk'
import { NL } from '../../src/dutch.ts'
import { vocabMessages } from '../../src/vocab.ts'
import { SOCIETY } from './words.ts'

const W = 'nl.society.words'
const P = 'nl.society.phrases'
const S = 'nl.society.summary'

const nl = (s: string) => inLanguage(NL, s)

export const messages: Messages = {
  ...NO_MESSAGES,
  'de-CH': {
    ...vocabMessages(SOCIETY, { plural: true, meaning: true }),

    // Words
    [`${W}.lesson.explain`]: `Viele Wörter sind mit dem Deutschen verwandt. Aus «-ung» wird ${nl('-ing')}, aus «-heit» und «-keit» wird ${nl('-heid')}, und beide haben immer ${nl('de')}: ${nl('de regering')}, ${nl('de verzekering')}, ${nl('de vrijheid')}, ${nl('de mogelijkheid')}.`,
    [`${W}.lesson.het`]: `${nl('het')} haben ${nl('het loon')} (der Lohn), ${nl('het gevolg')} (die Folge), ${nl('het verschil')} (der Unterschied), ${nl('het huurcontract')}, ${nl('het probleem')}, ${nl('het recht')} und ${nl('het onderwijs')}. Umgekehrt: ${nl('de wet')} (das Gesetz).`,
    [`${W}.lesson.false-friends`]: `Falsche Freunde: ${nl('de belasting')} ist die Steuer, nicht die Belastung; ${nl('de reden')} ist der Grund, nicht die Rede; ${nl('de wet')} ist das Gesetz.`,
    [`${W}.lesson.practice`]: 'Jetzt du: Schreib das Wort mit Artikel.',

    // Phrases
    [`${P}.feedback.verb-position`]: `Das Verb steht am falschen Platz. Nach ${nl('dat')}, ${nl('omdat')}, ${nl('als')}, ${nl('hoewel')}, ${nl('of')} und ${nl('wat')} geht es ans Ende, wie nach «dass, weil, wenn, obwohl, ob»: ${nl('dat de huur te hoog is')}. Im Hauptsatz steht es an zweiter Stelle: ${nl('Daarom stem ik …')}`,
    [`${P}.feedback.want-omdat`]: `${nl('omdat')} ist wie «weil»: Das Verb geht ans Ende. ${nl('want')} ist wie «denn»: Danach folgt ein normaler Hauptsatz. ${nl('… omdat ik veel verdien')}, aber ${nl('… want ik verdien veel')}.`,
    [`${P}.feedback.german-order`]:
      'Prüf jedes Wort: «{word}» oder ein anderes Wort ist noch deutsch, oder die Wörter stehen nicht in der niederländischen Reihenfolge.',
    [`${P}.feedback.cluster-order`]: `Bei drei Verben steht im Niederländischen ${nl('gaan')} vor dem Infinitiv: ${nl('ik moet gaan stemmen')}, nicht wie im Deutschen «wählen gehen».`,
    [`${P}.feedback.false-friend`]: `Hier passt das deutsch klingende Wort nicht. «einverstanden sein» heisst ${nl('het eens zijn')}, «halten von» heisst ${nl('vinden van')}, und sicher vor Gefahr ist ${nl('veilig')}.`,
    [`${P}.lesson.explain`]: `Eine Meinung sagst du mit ${nl('Ik vind dat …')}, ${nl('Ik denk dat …')} oder ${nl('Naar mijn mening …')}. Nach ${nl('dat')} steht das Verb am Ende, wie nach «dass»: ${nl('Ik vind dat de huur te hoog is.')}`,
    [`${P}.lesson.reason`]: `Einen Grund gibst du mit ${nl('omdat')} (weil, Verb am Ende) oder ${nl('want')} (denn, Hauptsatz): ${nl('Ik stem niet, omdat ik geen partij vind.')} ${nl('Ik zoek een woning, want ik moet verhuizen.')}`,
    [`${P}.lesson.agree`]: `Zustimmen: ${nl('Ik ben het ermee eens.')} Widersprechen: ${nl('Ik ben het er niet mee eens.')} oder ${nl('Dat is waar, maar ik zie het anders.')}`,
    [`${P}.lesson.practice`]: 'Jetzt du: Bau den Satz aus den Wörtern.',

    // Summary
    [`${S}.h-words`]: 'Wörter aus Politik, Wohnen und Arbeit',
    [`${S}.words`]: `Verwandt: ${nl('de regering')}, ${nl('de gemeente')}, ${nl('de partij')}, ${nl('de mening')}, ${nl('de verzekering')}, ${nl('de vrijheid')}. Neu: ${nl('de huur')} (Miete), ${nl('de verkiezing')} (Wahl), ${nl('de belasting')} (Steuer), ${nl('de overheid')} (Behörden).`,
    [`${S}.rule-endings`]: `${nl('-ing')} und ${nl('-heid')} haben immer ${nl('de')}. ${nl('het')} haben: ${nl('het loon')}, ${nl('het gevolg')}, ${nl('het verschil')}, ${nl('het huurcontract')}, ${nl('het probleem')}, ${nl('het recht')}, ${nl('het onderwijs')}, ${nl('het vooroordeel')}.`,
    [`${S}.traps`]: `Falsche Freunde: ${nl('de belasting')} (Steuer), ${nl('de reden')} (Grund), ${nl('de wet')} (Gesetz), ${nl('de overlast')} (Lärm und Ärger). Die Wahl ins Parlament ist ${nl('de verkiezing')}, die Auswahl ${nl('de keuze')}.`,
    [`${S}.h-opinion`]: 'Meinung sagen',
    [`${S}.opinion`]: `${nl('Ik vind dat …')} ${nl('Ik denk dat …')} ${nl('Naar mijn mening …')} ${nl('Ik ben het ermee eens.')} ${nl('Wat vind jij van …?')}`,
    [`${S}.rule-order`]: `Nach ${nl('dat')}, ${nl('omdat')}, ${nl('als')}, ${nl('hoewel')}, ${nl('of')} steht das Verb am Ende; nach ${nl('want')} folgt ein Hauptsatz.`,
    [`${S}.w-regering`]: 'die Regierung',
    [`${S}.w-belasting`]: 'die Steuer',
    [`${S}.w-huur`]: 'die Miete',
    [`${S}.w-mening`]: 'die Meinung',
    [`${S}.w-omdat`]: 'weil, denn',
    [`${S}.w-hoewel`]: 'obwohl',
    [`${S}.w-stemmen`]: 'wählen, abstimmen',

    // Uses
    'nl.society.use.rent.who': 'Wohnen in den Niederlanden',
    'nl.society.use.rent.said': `Bei der Besichtigung einer Wohnung in Amsterdam sagt der Vermieter: ${nl('De huur is 1150 euro per maand.')} Du antwortest: ${nl('Ik vind dat te hoog, omdat de woning klein is.')}`,
    'nl.society.use.letter.who': 'Kauffrau EFZ',
    'nl.society.use.letter.said': `Ein niederländischer Kunde zeigt dir einen Brief der Gemeinde und fragt: ${nl('Wat betekent dit?')} Du erklärst: ${nl('De gemeente schrijft dat u belasting moet betalen.')}`,
  },
}
