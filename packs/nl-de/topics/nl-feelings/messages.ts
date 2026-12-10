/**
 * Messages of nl.feelings, German only (the pack declares `locales: ['de-CH']`).
 * Dutch words are marked for the Dutch voice: inline with `nl(…)`, or as
 * arguments marked with `t.foreign`. Swiss spelling: never ß.
 */
import { inLanguage, NO_MESSAGES, type Messages } from '@openmathesis/pack-sdk'
import { NL } from '../../src/dutch.ts'

const C = 'nl.feelings.cards'
const W = 'nl.feelings.words'
const P = 'nl.feelings.phrases'
const S = 'nl.feelings.summary'

const nl = (s: string) => inLanguage(NL, s)

export const messages: Messages = {
  ...NO_MESSAGES,
  'de-CH': {
    // Cards
    [`${C}.prompt`]: 'Welches Gefühl ist das?',
    [`${C}.hint.german`]: 'Auf Deutsch heisst es «{german}».',
    [`${C}.hint.first`]: 'Das niederländische Wort beginnt mit {first}.',
    [`${C}.feedback.same-group`]:
      'Das ist ein verwandtes Gefühl, passt aber nicht zum Gesicht. Das Gesicht zeigt {dutch}, «{german}».',
    [`${C}.feedback.near-meaning`]:
      'Die beiden liegen nahe beieinander: {other} heisst «{otherGerman}», das Gesicht zeigt aber {dutch}, «{german}».',
    [`${C}.step.answer`]: 'Das Bild zeigt {dutch}, auf Deutsch «{german}».',
    [`${C}.step.fact`]: '{fact}',
    [`${C}.lesson.explain`]: `Die Grundgefühle: ${nl('blij')} (froh), ${nl('verdrietig')} (traurig), ${nl('boos')} (wütend), ${nl('bang')} (ängstlich), ${nl('moe')} (müde). Mit ${nl('zijn')} sagst du, wie es dir geht: ${nl('Ik ben blij.')}`,
    [`${C}.lesson.new`]: `Manche Wörter sind neu: ${nl('verlegen')} heisst schüchtern, ${nl('teleurgesteld')} enttäuscht, ${nl('opgelucht')} erleichtert, ${nl('zenuwachtig')} nervös.`,
    [`${C}.lesson.practice`]: 'Jetzt du: Welches Wort passt zum Gesicht?',

    // Words
    [`${W}.prompt`]: 'Schreib auf Niederländisch: «{german}»',
    [`${W}.prompt.spoken`]: 'Schreib auf Niederländisch: {german}',
    [`${W}.prompt.false-friend`]: 'Was heisst {word} auf Deutsch?',
    [`${W}.hint.related`]: 'Denk an «{german}»: Das niederländische Wort ist damit verwandt.',
    [`${W}.hint.new`]: 'Dieses Wort sieht anders aus als im Deutschen. Es beginnt mit {first}.',
    [`${W}.hint.letters`]: 'Das Wort hat {count} Buchstaben.',
    [`${W}.hint.phrase-adj`]: 'Das Adjektiv heisst {adj}.',
    [`${W}.hint.phrase-e`]: 'Das Nomen ist {noun}: Das Adjektiv davor bekommt ein «-e».',
    [`${W}.hint.phrase-het`]: `Das Nomen ist {noun}: Nach ${nl('een')} bekommt das Adjektiv bei einem ${nl('het')}-Wort kein «-e».`,
    [`${W}.hint.example`]: 'Ein Beispiel: {example}',
    [`${W}.hint.false-friend`]:
      'Vorsicht: Das Wort sieht deutsch aus, bedeutet aber oft etwas anderes.',
    [`${W}.feedback.german-word`]:
      'Das ist noch das deutsche Wort. Wie heisst es auf Niederländisch?',
    [`${W}.feedback.german-spelling`]: `Fast: Das ist die deutsche Schreibweise. Niederländisch hat kein «ü» und kein «ö»: ${nl('moe')}, ${nl('vrolijk')}. «-lich» wird ${nl('-lijk')}, und für «ei» schreibt man oft ${nl('ij')}.`,
    [`${W}.feedback.vowel-length`]: `Der Vokal ist lang: In einer geschlossenen Silbe schreibt man ihn doppelt, ${nl('boos')}, ${nl('eerlijk')}, ${nl('saai')}, ${nl('eenzaam')}.`,
    [`${W}.feedback.no-doubling`]:
      'Nach einem kurzen Vokal verdoppelt sich der Konsonant vor «-e»: {adj} wird {inflected}. Richtig ist {answer}.',
    [`${W}.feedback.s-z`]:
      'Vor «-e» wird aus «s» ein «z» und aus «f» ein «v»: {adj} wird {inflected}. Richtig ist {answer}.',
    [`${W}.feedback.het-ending`]: `Nach ${nl('een')} bekommt das Adjektiv bei einem ${nl('het')}-Wort kein «-e»: {answer}.`,
    [`${W}.feedback.false-friend`]: '{word} heisst «{right}». {note}',
    [`${W}.step.phrase-e`]: 'Das Nomen ist {noun}, darum bekommt {adj} ein «-e»: {inflected}.',
    [`${W}.step.phrase-het`]: `Das Nomen ist {noun}, und nach {det} bekommt das Adjektiv bei einem ${nl('het')}-Wort kein «-e»: {adj}.`,
    [`${W}.step.doubling`]:
      'Der Vokal in {adj} ist kurz, darum steht der Konsonant doppelt: {inflected}.',
    [`${W}.step.shift`]: 'Vor «-e» wird «s» zu «z» und «f» zu «v»: {inflected}.',
    [`${W}.step.false-friend`]: '{word} heisst «{right}».',
    [`${W}.step.answer`]: '«{german}» heisst {dutch}.',
    [`${W}.step.fact`]: '{fact}',
    [`${W}.lesson.explain`]: `Gefühle und Eigenschaften sind Adjektive. Nach ${nl('zijn')} stehen sie ohne Endung: ${nl('Ik ben blij.')} ${nl('Hij is aardig.')}`,
    [`${W}.lesson.ending`]: `Vor einem Nomen bekommt das Adjektiv ein «-e»: ${nl('een blije vrouw')}, ${nl('de boze man')}. Nur bei ${nl('een')} und einem ${nl('het')}-Wort nicht: ${nl('een blij kind')}. Dabei wird ${nl('dom')} zu ${nl('domme')} und ${nl('boos')} zu ${nl('boze')}.`,
    [`${W}.lesson.false-friends`]: `Falsche Freunde: ${nl('brutaal')} heisst frech, ${nl('eng')} heisst gruselig, ${nl('aardig')} heisst nett, ${nl('netjes')} heisst ordentlich.`,
    [`${W}.lesson.practice`]: 'Jetzt du: Schreib das Gefühl auf Niederländisch.',

    // Phrases
    [`${P}.prompt.choose`]: 'Welcher Satz heisst «{german}»?',
    [`${P}.prompt.choose.spoken`]: 'Welcher Satz heisst: {german}',
    [`${P}.prompt.build`]: 'Bau den Satz auf Niederländisch: «{german}»',
    [`${P}.prompt.build.spoken`]: 'Bau den Satz auf Niederländisch: {german}',
    [`${P}.prompt.write`]: 'Schreib auf Niederländisch: «{german}»',
    [`${P}.prompt.write.spoken`]: 'Schreib auf Niederländisch: {german}',
    [`${P}.hint.start`]: 'Der Satz hat {count} Wörter und beginnt mit {first}.',
    [`${P}.hint.note`]: '{note}',
    [`${P}.feedback.german-word`]:
      'Prüf jedes Wort: «{word}» ist deutsch. Wie heisst es auf Niederländisch?',
    [`${P}.feedback.verb-position`]: `Nach ${nl('omdat')}, ${nl('dat')} und ${nl('als')} steht das Verb am Ende, wie nach «weil», «dass» und «wenn»: ${nl('omdat de zon schijnt')}.`,
    [`${P}.feedback.perfect-order`]: `Nach ${nl('omdat')} stehen beide Verben am Ende: ${nl('omdat hij niet gebeld heeft')} oder ${nl('omdat hij niet heeft gebeld')}.`,
    [`${P}.feedback.want-verb-final`]: `${nl('want')} ist «denn»: Danach folgt ein Hauptsatz, das Verb bleibt an zweiter Stelle: ${nl('want ze heeft hard gewerkt')}.`,
    [`${P}.feedback.reflexive-missing`]: `Das Verb ist reflexiv wie im Deutschen und braucht ${nl('me')} oder ${nl('je')}: ${nl('Ik voel me goed.')} ${nl('Ik verveel me.')}`,
    [`${P}.feedback.angst`]: `«Angst haben» heisst ${nl('bang zijn')}: ${nl('Ik ben bang.')} ${nl('bang')} ist ein Adjektiv, das Nomen ${nl('de angst')} braucht man selten.`,
    [`${P}.feedback.kalt`]: `«Mir ist kalt» heisst ${nl('Ik heb het koud')}. ${nl('Ik ben koud')} hiesse «ich bin ein kalter Mensch».`,
    [`${P}.feedback.honger`]: `Adjektive gehen mit ${nl('zijn')}: ${nl('Ik ben moe')}, ${nl('Ik ben blij')}. Nomen wie Hunger gehen mit ${nl('hebben')}: ${nl('Ik heb honger')}.`,
    [`${P}.feedback.preposition`]: `Die Präposition ist anders als im Deutschen: ${nl('blij met')}, ${nl('bang voor')}, ${nl('trots op')}, ${nl('boos op')}, ${nl('zin in')}, ${nl('zich verheugen op')}.`,
    [`${P}.feedback.dat-omdat`]: `${nl('dat')} sagt, was man fühlt oder denkt («dass»), ${nl('omdat')} sagt den Grund («weil»).`,
    [`${P}.step.note`]: '{note}',
    [`${P}.step.answer`]: '«{german}» heisst {dutch}',
    [`${P}.lesson.explain`]: `Wie es dir geht, sagst du mit ${nl('zijn')}: ${nl('Ik ben moe.')} Oder mit ${nl('voelen')} und ${nl('me')}: ${nl('Ik voel me goed.')}`,
    [`${P}.lesson.frames`]: `Einige Sätze gehen anders als im Deutschen: «Mir ist kalt» heisst ${nl('Ik heb het koud.')} «Ich habe Angst» heisst ${nl('Ik ben bang.')} «Mir ist langweilig» heisst ${nl('Ik verveel me.')}`,
    [`${P}.lesson.omdat`]: `Den Grund sagst du mit ${nl('omdat')} wie mit «weil»: Das Verb geht ans Ende, ${nl('Ik ben blij omdat de zon schijnt.')} Mit ${nl('want')} wie «denn» bleibt es an zweiter Stelle: ${nl('Ik ben blij, want de zon schijnt.')}`,
    [`${P}.lesson.practice`]: 'Jetzt du: Welcher Satz stimmt?',

    // Summary
    [`${S}.h-words`]: 'Wörter für Gefühle und Eigenschaften',
    [`${S}.words`]: `Gefühle: ${nl('blij')}, ${nl('verdrietig')}, ${nl('boos')}, ${nl('bang')}, ${nl('moe')}, ${nl('zenuwachtig')}, ${nl('trots')}. Charakter: ${nl('aardig')}, ${nl('lief')}, ${nl('eerlijk')}, ${nl('grappig')}, ${nl('lui')}, ${nl('gezellig')}.`,
    [`${S}.rule-ending`]: `Vor einem Nomen bekommt das Adjektiv «-e» (${nl('een blije vrouw')}), ausser nach ${nl('een')} bei einem ${nl('het')}-Wort (${nl('een blij kind')}). Kurzer Vokal: ${nl('dom')}, ${nl('domme')}. «s» und «f» werden weich: ${nl('boos')}, ${nl('boze')}; ${nl('lief')}, ${nl('lieve')}.`,
    [`${S}.false-friends`]: `Falsche Freunde: ${nl('brutaal')} (frech), ${nl('eng')} (gruselig), ${nl('aardig')} (nett), ${nl('netjes')} (ordentlich), ${nl('druk')} (hektisch), ${nl('boos')} (wütend).`,
    [`${S}.h-frames`]: 'Sagen, wie es dir geht',
    [`${S}.frames`]: `Mit ${nl('zijn')}: ${nl('Ik ben moe, blij, bang.')} Mit ${nl('hebben')}: ${nl('Ik heb honger, Ik heb zin in koffie.')} Reflexiv: ${nl('Ik voel me goed, Ik verveel me, Ik maak me zorgen.')}`,
    [`${S}.rule-kalt`]: `«Mir ist kalt» heisst ${nl('Ik heb het koud.')} Präpositionen: ${nl('blij met')}, ${nl('bang voor')}, ${nl('trots op')}, ${nl('boos op')}, ${nl('verliefd op')}.`,
    [`${S}.h-because`]: 'Gründe: omdat und want',
    [`${S}.rule-omdat`]: `Nach ${nl('omdat')}, ${nl('dat')} und ${nl('als')} steht das Verb am Ende: ${nl('omdat de zon schijnt')}. Nach ${nl('want')} bleibt es an zweiter Stelle: ${nl('want de zon schijnt')}, ${nl('want ze heeft hard gewerkt')}.`,
    [`${S}.w-blij`]: 'froh, traurig',
    [`${S}.w-boos`]: 'wütend, ängstlich',
    [`${S}.w-aardig`]: 'nett',
    [`${S}.w-brutaal`]: 'frech',
    [`${S}.w-eng`]: 'gruselig',
    [`${S}.w-omdat`]: 'weil, denn',

    // Uses
    'nl.feelings.use.friend.who': 'Unterwegs in den Niederlanden',
    'nl.feelings.use.friend.said': `Deine Freundin in Leiden fragt beim Frühstück ${nl('Hoe voel je je?')} Du sagst ${nl('Ik ben moe omdat ik slecht geslapen heb, maar ik ben blij dat ik hier ben.')}`,
    'nl.feelings.use.care.who': 'Fachfrau Betreuung EFZ',
    'nl.feelings.use.care.said': `Im Heim wohnt eine Frau aus den Niederlanden. Am Morgen fragst du ${nl('Hoe voelt u zich vandaag?')} Sie sagt ${nl('Ik ben een beetje verdrietig, want ik mis mijn familie.')}`,
  },
}
