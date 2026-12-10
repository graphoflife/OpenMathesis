/**
 * Messages of nl.nature, German only (the pack declares `locales: ['de-CH']`).
 * Dutch words are marked for the Dutch voice: inline with `nl(…)`, or as
 * arguments marked with `t.foreign`. Swiss spelling: never ß. The texts the
 * vocabulary topics share come from ../../src/vocab.ts.
 */
import { inLanguage, NO_MESSAGES, type Messages } from '@openmathesis/pack-sdk'
import { NL } from '../../src/dutch.ts'
import { vocabMessages } from '../../src/vocab.ts'
import { NATURE } from './words.ts'

const C = 'nl.nature.cards'
const W = 'nl.nature.words'
const P = 'nl.nature.phrases'
const S = 'nl.nature.summary'

const nl = (s: string) => inLanguage(NL, s)

export const messages: Messages = {
  ...NO_MESSAGES,
  'de-CH': {
    ...vocabMessages(NATURE, { plural: true, meaning: false }),

    // Cards
    [`${C}.lesson.explain`]: `Viele Tiere heissen fast wie im Deutschen: ${nl('de wolf')}, ${nl('de beer')}, ${nl('de slang')}, ${nl('de spin')}, ${nl('de vulkaan')}. Aus «sch» wird oft «s», aus «f» oft «v»: ${nl('slang')}, ${nl('vlieg')}, ${nl('vos')}.`,
    [`${C}.lesson.false-friends`]: `Vorsicht: ${nl('de beer')} ist der Bär, nicht das Bier; ${nl('de vlinder')} ist der Schmetterling und ${nl('de kikker')} der Frosch.`,
    [`${C}.lesson.practice`]: 'Jetzt du: Welches Wort passt zum Bild?',

    // Words
    [`${W}.lesson.explain`]: `Schreib jedes Wort mit Artikel. Fast alles hat ${nl('de')}; ${nl('het')} haben ${nl('het bos')}, ${nl('het meer')}, ${nl('het hert')}, ${nl('het vuur')}, ${nl('het afval')}, ${nl('het gras')}, ${nl('het hout')}, ${nl('het klimaat')}, ${nl('het landschap')} und ${nl('het milieu')}.`,
    [`${W}.lesson.sounds`]: `Lautwandel hilft: Stein, ${nl('steen')}; Feuer, ${nl('vuur')}; Erde, ${nl('aarde')}; Holz, ${nl('hout')}. Ein langer Vokal in einer geschlossenen Silbe steht doppelt: ${nl('maan')}, ${nl('vulkaan')}.`,
    [`${W}.lesson.plural`]: `In der Mehrzahl wird «f» zu «v» (${nl('wolf, wolven')}), nach kurzem Vokal verdoppelt sich der Konsonant (${nl('mug, muggen')}), und ein langer Vokal am Silbenende steht nur einfach (${nl('steen, stenen')}).`,
    [`${W}.lesson.practice`]: 'Jetzt du: Schreib das Wort mit Artikel.',

    // Phrases
    [`${P}.feedback.passive-aux`]: `Im Passiv der Gegenwart steht ${nl('wordt')} bei einem Subjekt in der Einzahl und ${nl('worden')} in der Mehrzahl: ${nl('Het bos wordt beschermd.')} ${nl('De duinen worden beschermd.')} Nach einem Modalverb steht ${nl('worden')} als Infinitiv, und ${nl('is')} + Partizip ist schon das Perfekt.`,
    [`${P}.feedback.participle-position`]: `Das Partizip steht ganz am Ende des Satzes, wie im Deutschen: ${nl('De rivier wordt elk jaar schoongemaakt.')}`,
    [`${P}.feedback.ge-prefix`]: `Verben mit ${nl('be-')}, ${nl('ver-')}, ${nl('her-')}, ${nl('ont-')} oder ${nl('ge-')} bekommen kein zusätzliches ${nl('ge-')}, wie im Deutschen «geschützt», aber «bedroht»: ${nl('beschermd')}, ${nl('vervuild')}, ${nl('hergebruikt')}.`,
    [`${P}.feedback.german-order`]:
      'Prüf jedes Wort und seinen Platz: «{word}» ist deutsch, oder das Verb steht nicht an zweiter Stelle.',
    [`${P}.feedback.false-friend`]: `Ein falscher Freund: ${nl('het meer')} ist der See, das Meer ist ${nl('de zee')}. Und die Zukunft bildet man mit ${nl('gaan')}: ${nl('Morgen gaat het regenen.')}`,
    [`${P}.lesson.explain`]: `Das Passiv baust du wie im Deutschen: ${nl('worden')} an zweiter Stelle, das Partizip am Ende. ${nl('Het afval wordt gescheiden.')} Der Abfall wird getrennt.`,
    [`${P}.lesson.plural`]: `Mehrzahl: ${nl('worden')}. ${nl('Veel dieren worden bedreigd.')} Verben mit ${nl('be-')} und ${nl('ver-')} haben kein ${nl('ge-')}: ${nl('beschermd')}, ${nl('vervuild')}.`,
    [`${P}.lesson.weather`]: `Beim Wetter: ${nl('Het is warm.')} ${nl('Het regent.')} ${nl('Er is veel wind.')} Die Zukunft mit ${nl('gaan')}: ${nl('Morgen gaat het regenen.')}`,
    [`${P}.lesson.practice`]: 'Jetzt du: Bau den Satz aus den Wörtern.',

    // Summary
    [`${S}.h-words`]: 'Tiere, Landschaft und Himmel',
    [`${S}.words`]: `Verwandt mit dem Deutschen: ${nl('de wolf')}, ${nl('de slang')}, ${nl('de spin')}, ${nl('de vos')}, ${nl('de maan')}, ${nl('de ster')}, ${nl('de aarde')}, ${nl('het vuur')}. Ganz anders: ${nl('de vlinder')} (Schmetterling), ${nl('de kikker')} (Frosch), ${nl('de mier')} (Ameise).`,
    [`${S}.rule-het`]: `${nl('het')} haben: ${nl('het bos')}, ${nl('het meer')}, ${nl('het hert')}, ${nl('het vuur')}, ${nl('het afval')}, ${nl('het gras')}, ${nl('het hout')}, ${nl('het duin')}, ${nl('het landschap')}, ${nl('het milieu')}, ${nl('het klimaat')}, ${nl('het zonnepaneel')}. Alles andere hat ${nl('de')}.`,
    [`${S}.traps`]: `Falsche Freunde: ${nl('het meer')} ist der See, ${nl('de zee')} das Meer; ${nl('de beer')} ist der Bär; ${nl('de dijk')} ist der Deich, nicht der Teich.`,
    [`${S}.h-plural`]: 'Mehrzahl',
    [`${S}.plural`]: `«f» wird «v»: ${nl('wolven')}. Kurzer Vokal, doppelter Konsonant: ${nl('muggen')}, ${nl('vossen')}, ${nl('sterren')}. Langer Vokal am Silbenende einfach: ${nl('stenen')}, ${nl('manen')}, ${nl('sloten')}. Nach ${nl('-er')}, ${nl('-el')}, ${nl('-aar')} nur ${nl('-s')}: ${nl('kikkers')}, ${nl('egels')}, ${nl('adelaars')}.`,
    [`${S}.h-passive`]: 'Das Passiv',
    [`${S}.passive`]: `${nl('worden')} an zweiter Stelle, das Partizip am Ende: ${nl('Het water wordt vervuild.')} ${nl('Hier worden bomen geplant.')}`,
    [`${S}.rule-passive`]: `Einzahl ${nl('wordt')}, Mehrzahl ${nl('worden')}; kein ${nl('ge-')} nach ${nl('be-')}, ${nl('ver-')}, ${nl('her-')}: ${nl('beschermd')}, ${nl('vervuild')}, ${nl('hergebruikt')}.`,
    [`${S}.w-natuur`]: 'die Natur',
    [`${S}.w-milieu`]: 'die Umwelt',
    [`${S}.w-zee`]: 'der See, das Meer',
    [`${S}.w-beschermen`]: 'schützen',
    [`${S}.w-vervuilen`]: 'verschmutzen',
    [`${S}.w-dijk`]: 'der Deich',
    [`${S}.w-worden`]: 'werden (Passiv)',

    // Uses
    'nl.nature.use.waste.who': 'Wohnen in den Niederlanden',
    'nl.nature.use.waste.said': `In deiner neuen Wohnung in Utrecht stehen drei Container. Auf dem Zettel der Gemeinde steht: ${nl('Glas, papier en plastic worden apart ingezameld.')} Glas, Papier und Plastik werden also getrennt gesammelt.`,
    'nl.nature.use.forest.who': 'Forstwart EFZ',
    'nl.nature.use.forest.said': `Bei einem Austausch mit Förstern aus Gelderland erklärst du: ${nl('Hier worden elk jaar nieuwe bomen geplant.')} Sie zeigen dir ihren Wald: ${nl('Dit bos wordt beschermd.')}`,
  },
}
