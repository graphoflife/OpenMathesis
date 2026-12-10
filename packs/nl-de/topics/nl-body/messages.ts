/**
 * Messages of nl.body, German only (the pack declares `locales: ['de-CH']`).
 * Dutch words are marked for the Dutch voice: inline with `nl(…)`, or as
 * arguments marked with `t.foreign`. Swiss spelling: never ß.
 */
import { inLanguage, NO_MESSAGES, type Messages } from '@openmathesis/pack-sdk'
import { NL } from '../../src/dutch.ts'

const C = 'nl.body.cards'
const W = 'nl.body.words'
const S = 'nl.body.summary'

const nl = (s: string) => inLanguage(NL, s)

export const messages: Messages = {
  ...NO_MESSAGES,
  'de-CH': {
    // Cards
    [`${C}.lesson.explain`]: `Drei kleine Wortgruppen: der Körper (${nl('het oog')}, ${nl('de hand')}), Kleider (${nl('de broek')}, ${nl('de jas')}) und Farben (${nl('rood')}, ${nl('blauw')}).`,
    [`${C}.lesson.het`]: `Viele Körperteile sind ${nl('het')}-Wörter: ${nl('het hoofd')}, ${nl('het oog')}, ${nl('het oor')}, ${nl('het been')}, ${nl('het haar')}, ${nl('het hart')}. Bei Kleidern ist es meist ${nl('de')}. Farben haben keinen Artikel.`,
    [`${C}.lesson.practice`]: 'Jetzt du: Welches Wort passt zum Bild?',

    // Words
    [`${W}.prompt`]: 'Schreib auf Niederländisch mit Artikel: «{german}»',
    [`${W}.prompt.spoken`]: 'Schreib auf Niederländisch mit Artikel: {german}',
    [`${W}.prompt.colour`]: 'Schreib die Farbe auf Niederländisch: «{german}»',
    [`${W}.prompt.colour.spoken`]: 'Schreib die Farbe auf Niederländisch: {german}',
    [`${W}.hint.related`]: 'Denk an «{german}»: Das niederländische Wort ist damit verwandt.',
    [`${W}.hint.new`]: 'Dieses Wort sieht anders aus als im Deutschen. Es beginnt mit {first}.',
    [`${W}.hint.article-de`]: `Der Artikel ist ${nl('de')}, wie bei den meisten Wörtern.`,
    [`${W}.hint.article-het`]: `Der Artikel ist ${nl('het')}, wie im Deutschen ein «das»-Wort.`,
    [`${W}.hint.article-trap`]:
      'Achtung: Hier passt der Artikel nicht zum Deutschen. Er ist {article}.',
    [`${W}.hint.colour`]: 'Eine Farbe ist kein Nomen: Schreib sie ohne Artikel.',
    [`${W}.feedback.german-gender`]:
      'Im Deutschen heisst es «{german}», auf Niederländisch aber {dutch}. Der Artikel folgt hier nicht dem Deutschen.',
    [`${W}.feedback.german-word`]:
      'Das ist noch das deutsche Wort. Wie heisst es auf Niederländisch?',
    [`${W}.feedback.german-spelling`]: `Fast: Das ist die deutsche Schreibweise. Denk an die Lautverschiebung: Auge wird ${nl('oog')}, Fuss wird ${nl('voet')}, weiss wird ${nl('wit')}.`,
    [`${W}.feedback.vowel-length`]: `Der Vokal ist lang: In einer geschlossenen Silbe schreibt man ihn doppelt, ${nl('oog')}, ${nl('geel')}. Der u-Laut ist ${nl('oe')}: ${nl('groen')}.`,
    [`${W}.feedback.false-friend-hoofd`]: `Das deutsche «Haupt» ist verwandt, aber altmodisch. Der Kopf heisst auf Niederländisch ${nl('het hoofd')}.`,
    [`${W}.feedback.false-friend-tas`]: `Eine Tasse ist etwas anderes: Die Tasche heisst ${nl('de tas')}.`,
    [`${W}.feedback.color-article`]:
      'Farben stehen hier ohne Artikel: Sie sind Adjektive, keine Nomen.',
    [`${W}.step.article-de`]: `Das Wort hat ${nl('de')}, wie die meisten niederländischen Wörter.`,
    [`${W}.step.article-het`]: `Das Wort ist ein ${nl('het')}-Wort, wie im Deutschen ein «das»-Wort.`,
    [`${W}.step.article-trap`]: 'Im Deutschen «{german}», auf Niederländisch aber {article}.',
    [`${W}.step.colour`]: 'Farben sind Adjektive: Sie stehen ohne Artikel.',
    [`${W}.step.fact`]: '{fact}',
    [`${W}.step.answer`]: '«{german}» heisst {dutch}.',
    [`${W}.lesson.explain`]: `Viele Wörter klingen wie im Deutschen, nur die Schreibung ist anders: Auge, Ohr, Fuss werden ${nl('oog')}, ${nl('oor')}, ${nl('voet')}.`,
    [`${W}.lesson.het`]: `Schreib Nomen mit Artikel. ${nl('het')} haben ${nl('het hoofd')}, ${nl('het oog')}, ${nl('het oor')}, ${nl('het been')}, ${nl('het haar')}, ${nl('het hart')}, ${nl('het overhemd')}. Achtung: ${nl('het hoofd')} (der Kopf), aber ${nl('de jurk')} (das Kleid) und ${nl('de knie')} (das Knie).`,
    [`${W}.lesson.colour`]: `Farben sind keine Nomen: kein Artikel. ${nl('rood')}, ${nl('blauw')}, ${nl('geel')}, ${nl('groen')}, ${nl('zwart')}, ${nl('wit')}.`,
    [`${W}.lesson.practice`]: 'Jetzt du: Schreib das Wort auf Niederländisch.',

    // Summary
    [`${S}.h-body`]: 'Körper und Kleider',
    [`${S}.body`]: `Lerne jedes Nomen mit seinem Artikel. Viele sind verwandt: ${nl('de hand')}, ${nl('de arm')}, ${nl('de neus')}, ${nl('de schoen')}, ${nl('de sok')}.`,
    [`${S}.shifts`]: `Lautverschiebungen helfen: «au» wird ${nl('oo')} (${nl('oog')}), «z» wird ${nl('t')} (${nl('tand')}, ${nl('hart')}), «ei» wird ${nl('ee')} (${nl('been')}), «f» wird ${nl('v')} (${nl('voet')}).`,
    [`${S}.rule-het`]: `${nl('het')} haben: ${nl('het hoofd')}, ${nl('het oog')}, ${nl('het oor')}, ${nl('het been')}, ${nl('het haar')}, ${nl('het hart')}, ${nl('het gezicht')}, ${nl('het lichaam')}, ${nl('het overhemd')}, ${nl('het t-shirt')}. Alle anderen haben ${nl('de')}.`,
    [`${S}.traps`]: `Artikelfallen: ${nl('het hoofd')} (der Kopf), ${nl('het lichaam')} (der Körper), ${nl('de knie')} (das Knie), ${nl('de jurk')} (das Kleid). Und ${nl('de tas')} ist die Tasche, nicht die Tasse.`,
    [`${S}.h-colours`]: 'Farben',
    [`${S}.rule-colour`]: `Farben sind Adjektive und stehen hier ohne Artikel: ${nl('rood')}, ${nl('blauw')}, ${nl('geel')}, ${nl('groen')}, ${nl('zwart')}, ${nl('wit')}, ${nl('grijs')}, ${nl('bruin')}, ${nl('oranje')}, ${nl('roze')}, ${nl('paars')}.`,
    [`${S}.colour-note`]: `${nl('oranje')} ist nur die Farbe, die Frucht heisst ${nl('de sinaasappel')}.`,
    [`${S}.w-lichaam`]: 'der Körper',
    [`${S}.w-hoofd`]: 'der Kopf',
    [`${S}.w-kleren`]: 'die Kleider',
    [`${S}.w-kleur`]: 'die Farbe',
    [`${S}.w-pijn`]: 'tut weh',

    // Uses
    'nl.body.use.doctor.who': 'Unterwegs in den Niederlanden',
    'nl.body.use.doctor.said': `Beim Hausarzt in Amsterdam zeigst du auf dein Bein und sagst: ${nl('Mijn been doet pijn.')} Mit den Körperteilen kannst du sagen, wo es weh tut.`,
    'nl.body.use.shop.who': 'Detailhandelsfachfrau EFZ (Mode)',
    'nl.body.use.shop.said': `Eine Kundin aus den Niederlanden sucht ${nl('een zwarte jas')} und ${nl('een blauwe trui')}. Mit Farben und Kleidern verstehst du sie und zeigst ihr das Richtige.`,
  },
}
