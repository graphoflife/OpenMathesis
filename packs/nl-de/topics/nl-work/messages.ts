/**
 * Messages of nl.work, German only (the pack declares `locales: ['de-CH']`).
 * Dutch words are marked for the Dutch voice: inline with `nl(…)`, or as
 * arguments marked with `t.foreign`. Swiss spelling: never ß.
 */
import { inLanguage, NO_MESSAGES, type Messages } from '@openmathesis/pack-sdk'
import { NL } from '../../src/dutch.ts'

const C = 'nl.work.cards'
const W = 'nl.work.words'
const P = 'nl.work.phrases'
const S = 'nl.work.summary'

const nl = (s: string) => inLanguage(NL, s)

export const messages: Messages = {
  ...NO_MESSAGES,
  'de-CH': {
    // Cards
    [`${C}.lesson.explain`]: `Viele Berufe und Hobbys kennst du schon: ${nl('de computer')}, ${nl('de film')}, ${nl('de monteur')}, ${nl('de muziek')}, ${nl('de foto')}. Lerne jedes Wort mit seinem Artikel.`,
    [`${C}.lesson.false-friends`]: `Vorsicht: ${nl('het kantoor')} ist das Büro, kein Kantor, und ${nl('het uur')} ist die Stunde, nicht die Uhr.`,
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
    [`${W}.feedback.article`]: 'Achte auf den Artikel: Es heisst {dutch}.',
    [`${W}.feedback.german-gender`]:
      'Im Deutschen heisst es «{german}», auf Niederländisch aber {dutch}. Der Artikel folgt hier nicht dem Deutschen.',
    [`${W}.feedback.german-word`]:
      'Das ist noch das deutsche Wort «{german}». Wie heisst es auf Niederländisch?',
    [`${W}.feedback.german-spelling`]:
      'Fast: Das ist die deutsche Schreibweise. Auf Niederländisch schreibt man {dutch}.',
    [`${W}.feedback.vowel-length`]: `Der Vokal ist lang und wird doppelt geschrieben: {dutch}. ${nl('oe')} klingt wie «u», ${nl('ie')} wie ein langes «i».`,
    [`${W}.step.article-de`]: `Das Wort hat ${nl('de')}, wie die meisten niederländischen Wörter.`,
    [`${W}.step.article-het`]: `Das Wort ist ein ${nl('het')}-Wort, wie im Deutschen ein «das»-Wort.`,
    [`${W}.step.article-trap`]: 'Im Deutschen «{german}», auf Niederländisch aber {article}.',
    [`${W}.step.answer`]: '«{german}» heisst {dutch}.',
    [`${W}.step.fact`]: '{fact}',
    [`${W}.lesson.explain`]: `Schreib das Wort immer mit Artikel. Die meisten Wörter haben ${nl('de')}: ${nl('de computer')}, ${nl('de krant')}, ${nl('de vergadering')}.`,
    [`${W}.lesson.het`]: `${nl('het')} haben ${nl('het werk')}, ${nl('het bedrijf')}, ${nl('het kantoor')}, ${nl('het uur')}, ${nl('het salaris')}, ${nl('het voetbal')}, ${nl('het boek')}, ${nl('het weekend')} und ${nl('het feest')}. Umgekehrt haben ${nl('de telefoon')}, ${nl('de foto')}, ${nl('de hobby')} und ${nl('de e-mail')} ein ${nl('de')}, obwohl sie im Deutschen «das» haben.`,
    [`${W}.lesson.spelling`]: `Lange Vokale stehen doppelt: ${nl('het kantoor')}, ${nl('de gitaar')}, ${nl('het feest')}. ${nl('oe')} klingt wie «u» (${nl('het boek')}), ${nl('ie')} wie ein langes «i» (${nl('de fabriek')}).`,
    [`${W}.lesson.practice`]: 'Jetzt du: Schreib das Wort mit Artikel.',

    // Phrases
    [`${P}.prompt.build`]: 'Bau den Satz auf Niederländisch: «{german}»',
    [`${P}.prompt.build.spoken`]: 'Bau den Satz auf Niederländisch: {german}',
    [`${P}.prompt.write`]: 'Schreib auf Niederländisch: «{german}»',
    [`${P}.prompt.write.spoken`]: 'Schreib auf Niederländisch: {german}',
    [`${P}.hint.start`]: 'Der Satz hat {count} Wörter und beginnt mit {first}.',
    [`${P}.hint.note`]: '{note}',
    [`${P}.feedback.german-order`]:
      'Prüf jedes Wort und seinen Platz: «{word}» ist deutsch, und das Verb steht an zweiter Stelle.',
    [`${P}.feedback.profession-article`]: `Nach ${nl('ik ben')} steht der Beruf ohne ${nl('een')}, genau wie im Deutschen: ${nl('Ik ben kok.')}`,
    [`${P}.feedback.preposition`]: `Bei einer Firma arbeitet man ${nl('bij')}, wie «bei»: ${nl('Ik werk bij een bank.')}`,
    [`${P}.feedback.auxiliary-hebben`]: `Hier gehört ${nl('hebben')} hin: {participle} ist keine Bewegung an ein Ziel. ${nl('zijn')} nimmt man nur für «gehen, kommen» an einen Ort und für ${nl('geweest')}.`,
    [`${P}.feedback.auxiliary-zijn`]: `Hier gehört ${nl('zijn')} hin, nicht ${nl('hebben')}: {participle} nimmt ${nl('zijn')}, wie «gehen» an einen Ort und ${nl('geweest')}, das Partizip von ${nl('zijn')}.`,
    [`${P}.feedback.participle`]:
      'Schau auf das Partizip: Richtig ist {participle}. Schwache Verben bilden ge- … -t oder -d, starke ge- … -en.',
    [`${P}.feedback.participle-position`]:
      'Das Partizip steht am Ende des Satzes, genau wie im Deutschen.',
    [`${P}.step.note`]: '{note}',
    [`${P}.step.answer`]: '«{german}» heisst {dutch}',
    [`${P}.lesson.explain`]: `Nach dem Beruf fragt man ${nl('Wat doe je voor werk?')} Die Antwort braucht keinen Artikel: ${nl('Ik ben kok.')} Bei einer Firma arbeitet man ${nl('bij')}: ${nl('Ik werk bij een bank.')}`,
    [`${P}.lesson.graag`]: `Was man gern tut, sagt man mit ${nl('graag')} gleich nach dem Verb: ${nl('Ik speel graag voetbal.')} ${nl('Ik luister graag naar muziek.')}`,
    [`${P}.lesson.perfect`]: `Über gestern spricht man im Perfekt: ${nl('Ik heb')} + Partizip am Ende, ${nl('Ik heb een boek gelezen.')} Wer irgendwohin geht, nimmt ${nl('zijn')}: ${nl('Ik ben naar kantoor gegaan.')} Aber: ${nl('Ik heb gezwommen.')}`,
    [`${P}.lesson.practice`]: 'Jetzt du: Bau den Satz aus den Wörtern.',

    // Summary
    [`${S}.h-words`]: 'Wörter mit Artikel',
    [`${S}.words`]: `Viele Wörter sind mit dem Deutschen verwandt: ${nl('de kok')}, ${nl('de boer')}, ${nl('het boek')}, ${nl('de fabriek')}, ${nl('het feest')}, ${nl('het spel')}. Lerne jedes Wort mit seinem Artikel.`,
    [`${S}.rule-het`]: `Die meisten Wörter haben ${nl('de')}, alle auf «-ing» auch: ${nl('de vergadering')}, ${nl('de wandeling')}. ${nl('het')} haben: ${nl('het werk')}, ${nl('het bedrijf')}, ${nl('het kantoor')}, ${nl('het uur')}, ${nl('het salaris')}, ${nl('het voetbal')}, ${nl('het boek')}, ${nl('het weekend')}, ${nl('het feest')}, ${nl('het zwembad')}, ${nl('het schilderij')}, ${nl('het concert')}, ${nl('het theater')}, ${nl('het gereedschap')}, ${nl('het spel')}.`,
    [`${S}.traps`]: `Artikelfallen: ${nl('het werk')} (die Arbeit), ${nl('het bedrijf')} (der Betrieb), ${nl('het uur')} (die Stunde), ${nl('het voetbal')} (der Fussball), ${nl('de telefoon')}, ${nl('de foto')}, ${nl('de hobby')}, ${nl('de e-mail')} (alle «das»).`,
    [`${S}.h-false-friends`]: 'Falsche Freunde',
    [`${S}.false-friends`]: `${nl('het kantoor')} ist das Büro, ${nl('het uur')} die Stunde (die Uhr ist ${nl('de klok')}), ${nl('de schilder')} der Maler, ${nl('de baan')} die Stelle (der Zug ist ${nl('de trein')}), ${nl('morgen')} heisst «morgen», nicht «der Morgen».`,
    [`${S}.h-phrases`]: 'Über Arbeit und Freizeit reden',
    [`${S}.phrases`]: `${nl('Wat doe je voor werk?')} Der Beruf steht ohne Artikel: ${nl('Ik ben kok.')} Bei einer Firma: ${nl('Ik werk bij een bank.')} Hobbys mit ${nl('graag')}: ${nl('Ik speel graag voetbal.')}`,
    [`${S}.rule-perfect`]: `Perfekt: ${nl('hebben')} + Partizip am Ende (${nl('Ik heb gewerkt')}); ${nl('zijn')} nur, wenn man irgendwohin geht, und bei ${nl('geweest')} (${nl('Ik ben naar kantoor gegaan')}). Schwimmen ohne Ziel: ${nl('Ik heb gezwommen.')}`,
    [`${S}.w-werken`]: 'arbeiten',
    [`${S}.w-spelen`]: 'spielen',
    [`${S}.w-lezen`]: 'lesen',
    [`${S}.w-gisteren`]: 'gestern',
    [`${S}.w-vrije-tijd`]: 'die Freizeit',
    [`${S}.w-fijn-weekend`]: 'Schönes Wochenende!',

    // Uses
    'nl.work.use.colleagues.who': 'Erster Tag in einem Büro in Amsterdam',
    'nl.work.use.colleagues.said': `Die neuen Kolleginnen und Kollegen fragen ${nl('Wat doe je in je vrije tijd?')} Du arbeitest dort 40 Stunden pro Woche und sagst am Freitag ${nl('Fijn weekend!')}`,
    'nl.work.use.club.who': 'In einem Sportverein in den Niederlanden',
    'nl.work.use.club.said': `Du willst in einem Schwimmverein mittrainieren. Das Training ist am Dienstag um 19 Uhr, der Beitrag 120 Euro pro Jahr. Du fragst ${nl('Wanneer is de training?')}`,
  },
}
