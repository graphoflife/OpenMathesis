/**
 * Messages of nl.possessives, German only (the pack declares `locales:
 * ['de-CH']`). Dutch words are marked as Dutch, either as arguments
 * (`t.foreign`) or written as ⟦nl-NL|…⟧, so the Dutch voice reads them.
 * Swiss spelling: never ß.
 */
import { NO_MESSAGES, type Messages } from '@openmathesis/pack-sdk'

const P = 'nl.possessives.possessive'
const O = 'nl.possessives.object'
const K = 'nl.possessives.summary'

/** Dutch words inside a message. */
const nl = (s: string) => `⟦nl-NL|${s}⟧`

export const messages: Messages = {
  ...NO_MESSAGES,
  'de-CH': {
    // Possessive
    [`${P}.prompt.gap`]: 'Setz das Possessivpronomen ein: «{german}» (Besitzer: {owner})',
    [`${P}.prompt.gap.spoken`]: 'Setz das Possessivpronomen ein: {german}',
    [`${P}.prompt.choice`]: 'Welches Wort passt? {sentence} «{german}» (Besitzer: {owner})',
    [`${P}.prompt.choice.spoken`]: 'Welches Wort passt? {sentence} {german}',
    [`${P}.prompt.whose`]: 'Wem gehört es? Setz das Possessivpronomen ein.',
    [`${P}.prompt.tiles`]: 'Bau den Satz auf Niederländisch: «{german}» (Besitzer: {owner})',
    [`${P}.prompt.tiles.spoken`]: 'Bau den Satz auf Niederländisch: {german}',
    [`${P}.hint.owner`]:
      'Wem gehört es? Der Besitzer ist «{owner}». Die Form hängt nur vom Besitzer ab, nicht vom Nomen.',
    [`${P}.hint.german`]:
      'Die Person ist {subject}. Auf Deutsch «{german}», mit vielen Endungen; das Niederländische hat nur eine Form.',
    [`${P}.hint.wij`]: `Bei ${nl('wij')} gibt es zwei Formen: ${nl('ons')} und ${nl('onze')}. Schau aufs Nomen.`,
    [`${P}.hint.wij.article`]: `Das Nomen ist {noun}. Ein ${nl('het')}-Wort in der Einzahl bekommt ${nl('ons')}, alle anderen ${nl('onze')}.`,
    [`${P}.hint.wij.plural`]: `Das Nomen steht in der Mehrzahl. Vor jeder Mehrzahl steht ${nl('onze')}.`,
    [`${P}.hint.whose`]:
      'Wer ist der Besitzer: ein Mann, eine Frau oder mehrere? Die Sache selbst spielt keine Rolle.',
    [`${P}.hint.whose.table`]: `Mann: ${nl('zijn')} (sein), Frau: ${nl('haar')} (ihr), mehrere: ${nl('hun')} (ihr).`,
    [`${P}.feedback.german-word`]: `Das ist das deutsche Wort. Niederländisch: ${nl('mijn, jouw, uw, zijn, haar, ons/onze, jullie, hun')}.`,
    [`${P}.feedback.ons-for-de`]: `{noun} ist ein ${nl('de')}-Wort. Vor ${nl('de')}-Wörtern steht ${nl('onze')}: {phrase}.`,
    [`${P}.feedback.onze-for-het`]: `{noun} ist ein ${nl('het')}-Wort. Vor einem ${nl('het')}-Wort in der Einzahl steht ${nl('ons')}: {phrase}.`,
    [`${P}.feedback.onze-for-plural`]: `Vor einer Mehrzahl steht immer ${nl('onze')}: {phrase}.`,
    [`${P}.feedback.zijn-haar`]: `Frag, wem es gehört: Der Besitzer entscheidet, nicht die Sache. Hier: {right}.`,
    [`${P}.feedback.article-added`]: `Das Possessivpronomen ersetzt den Artikel: {phrase}, ohne ${nl('de')} oder ${nl('het')}.`,
    [`${P}.feedback.jouw-for-u`]: `Zu ${nl('u')} (Sie) gehört das höfliche ${nl('uw')} (Ihr).`,
    [`${P}.feedback.hun-for-haar`]: `Zähl die Besitzer: eine Frau → ${nl('haar')}, mehrere → ${nl('hun')}.`,
    [`${P}.step.owner`]: 'Der Besitzer ist «{owner}», die Person {subject}. Dazu gehört {right}.',
    [`${P}.step.whose`]:
      'Der Besitzer ist {owner}, darum {right}. Das Wort {thing} selbst spielt keine Rolle.',
    [`${P}.step.wij.het`]: `{noun} ist ein ${nl('het')}-Wort in der Einzahl: {right}.`,
    [`${P}.step.wij.de`]: `{noun} ist ein ${nl('de')}-Wort: {right}.`,
    [`${P}.step.wij.plural`]: `{noun} ist eine Mehrzahl: {right}.`,
    [`${P}.step.je`]: `Ohne Betonung sagt und schreibt man auch ${nl('je')}.`,
    [`${P}.step.answer`]: 'Der Satz: {dutch}',
    [`${P}.lesson.explain`]: `Die Possessivpronomen sind nah am Deutschen: ${nl('mijn')} (mein), ${nl('jouw')} (dein), ${nl('uw')} (Ihr), ${nl('zijn')} (sein), ${nl('haar')} (ihr), ${nl('ons/onze')} (unser), ${nl('jullie')} (euer), ${nl('hun')} (ihr, mehrere).`,
    [`${P}.lesson.one`]: `Es gibt keine Endungen wie «meinen, meinem, meiner»: ${nl('mijn huis, mijn fiets, mijn kinderen')}. Das Pronomen ersetzt den Artikel.`,
    [`${P}.lesson.ons`]: `Nur ${nl('wij')} hat zwei Formen: ${nl('ons')} vor einem ${nl('het')}-Wort in der Einzahl (${nl('ons huis')}), sonst ${nl('onze')} (${nl('onze fiets, onze kinderen')}).`,
    [`${P}.lesson.practice`]: 'Jetzt du: Welches Wort passt?',

    // Object pronouns
    [`${O}.prompt.gap.plain`]: 'Setz das Pronomen ein: «{german}»',
    [`${O}.prompt.gap.note`]: 'Setz das Pronomen ein: «{german}» (gemeint: {note})',
    [`${O}.prompt.gap.plain.spoken`]: 'Setz das Pronomen ein: {german}',
    [`${O}.prompt.gap.note.spoken`]: 'Setz das Pronomen ein: {german} Gemeint: {note}.',
    [`${O}.prompt.choice.plain`]: 'Welches Wort passt? {sentence} «{german}»',
    [`${O}.prompt.choice.note`]: 'Welches Wort passt? {sentence} «{german}» (gemeint: {note})',
    [`${O}.prompt.choice.plain.spoken`]: 'Welches Wort passt? {sentence} {german}',
    [`${O}.prompt.choice.note.spoken`]: 'Welches Wort passt? {sentence} {german} Gemeint: {note}.',
    [`${O}.prompt.tiles.plain`]: 'Bau den Satz auf Niederländisch: «{german}»',
    [`${O}.prompt.tiles.note`]: 'Bau den Satz auf Niederländisch: «{german}» (gemeint: {note})',
    [`${O}.prompt.tiles.plain.spoken`]: 'Bau den Satz auf Niederländisch: {german}',
    [`${O}.prompt.tiles.note.spoken`]: 'Bau den Satz auf Niederländisch: {german} Gemeint: {note}.',
    [`${O}.hint.role`]:
      'Wer tut etwas? Das ist das Subjekt, hier {subject}. Die andere Person steht in der Objektform.',
    [`${O}.hint.prep`]: `Nach einer Präposition wie {prep} steht die Objektform, betont: ${nl('mij')}, ${nl('jou')}.`,
    [`${O}.hint.one`]:
      'Auf Deutsch wählst du zwischen «{acc}» und «{dat}». Im Niederländischen gibt es nur eine Form für beide.',
    [`${O}.hint.same`]: 'Auf Deutsch «{german}». Im Niederländischen gibt es auch nur eine Form.',
    [`${O}.feedback.subject-form`]:
      '{subject} ist die Form für das Subjekt. Wer etwas abbekommt, steht in der Objektform: {right}.',
    [`${O}.feedback.ons-wij`]:
      '{subject} tut selbst etwas. Hier bekommt die Person etwas ab: Objektform {right}.',
    [`${O}.feedback.possessive-form`]:
      'Das ist das Possessivpronomen; nach ihm kommt ein Nomen. Hier steht die Person allein: {right}.',
    [`${O}.feedback.german-case.same`]:
      'Das ist Deutsch. Auf Niederländisch heisst «{acc}» {right}.',
    [`${O}.feedback.german-case`]:
      'Das ist Deutsch. Für «{acc}» und «{dat}» gibt es nur ein niederländisches Wort: {right}.',
    [`${O}.feedback.hem-haar`]: `Achte auf die Person: ein Mann → ${nl('hem')}, eine Frau → ${nl('haar')}.`,
    [`${O}.step.verb`]:
      'Die Person bekommt etwas ab: Objekt. Auf Deutsch «{german}», auf Niederländisch {right}.',
    [`${O}.step.prep`]:
      'Nach der Präposition steht die Objektform. Auf Deutsch «{german}», auf Niederländisch {right}.',
    [`${O}.step.also.me`]: 'Ebenso richtig ist {other}: kurz ohne Betonung, lang mit Betonung.',
    [`${O}.step.also.je`]: 'Ebenso richtig ist {other}: kurz ohne Betonung, lang mit Betonung.',
    [`${O}.step.also.haar`]: 'Im Gespräch hört man auch {other}.',
    [`${O}.step.also.ze`]: `Ebenso richtig ist {other}. Die Regeln für ${nl('hen')} und ${nl('hun')} kommen später.`,
    [`${O}.step.answer`]: 'Der Satz: {dutch}',
    [`${O}.lesson.explain`]: `Die Objektpronomen: ${nl('me')} (mich, mir), ${nl('je')} (dich, dir), ${nl('u')} (Sie, Ihnen), ${nl('hem')} (ihn, ihm), ${nl('haar')} (sie, ihr), ${nl('ons')} (uns), ${nl('jullie')} (euch), ${nl('ze')} (sie, ihnen).`,
    [`${O}.lesson.one`]: `Keine Fälle: Für «mich» und «mir» gibt es ein Wort. ${nl('Hij ziet me.')} (Er sieht mich.) ${nl('Hij helpt me.')} (Er hilft mir.)`,
    [`${O}.lesson.stress`]: `Nach einer Präposition oder mit Betonung sagt man ${nl('mij')} und ${nl('jou')}: ${nl('Dit cadeau is voor jou.')}`,
    [`${O}.lesson.practice`]: `Jetzt du: ${nl('hij')} oder ${nl('hem')}?`,

    // Uses
    'nl.possessives.use.neighbours.who': 'Neu in der Nachbarschaft',
    'nl.possessives.use.neighbours':
      'Du stellst den Nachbarn in Utrecht deine Familie vor: {s} Dafür brauchst du die Possessivpronomen.',
    'nl.possessives.use.shop.who': 'Eine Detailhandelsfachfrau EFZ',
    'nl.possessives.use.shop':
      'Eine Kundin aus den Niederlanden hat ihre Tasche vergessen. Die Verkäuferin fragt: {q} Und am Telefon sagt sie: {r}',

    // Summary
    [`${K}.h-possessive`]: 'mijn, jouw, zijn: wem gehört es?',
    [`${K}.possessive`]: `${nl('mijn')} (mein), ${nl('jouw')} oder ${nl('je')} (dein), ${nl('uw')} (Ihr), ${nl('zijn')} (sein), ${nl('haar')} (ihr), ${nl('ons/onze')} (unser), ${nl('jullie')} (euer), ${nl('hun')} (ihr, mehrere).`,
    [`${K}.one`]: `Eine Form, keine Endungen und kein Artikel: ${nl('mijn huis, mijn fiets, mijn kinderen')}.`,
    [`${K}.ons`]: `${nl('ons')} vor einem ${nl('het')}-Wort in der Einzahl (${nl('ons huis')}); ${nl('onze')} vor ${nl('de')}-Wörtern und jeder Mehrzahl (${nl('onze fiets, onze huizen')}).`,
    [`${K}.owner`]: `Der Besitzer entscheidet, nicht die Sache: ${nl('Tom en zijn zus')}, ${nl('Anna en haar broer')}, ${nl('de buren en hun hond')}.`,
    [`${K}.h-object`]: 'me, je, hem: die Objektform',
    [`${K}.object`]: `${nl('me')} (mich, mir), ${nl('je')} (dich, dir), ${nl('u')} (Sie, Ihnen), ${nl('hem')} (ihn, ihm), ${nl('haar')} (sie, ihr), ${nl('ons')} (uns), ${nl('jullie')} (euch), ${nl('ze')} (sie, ihnen).`,
    [`${K}.case`]: `Ein Wort für Akkusativ und Dativ: ${nl('Hij ziet me. Hij helpt me.')}`,
    [`${K}.stress`]: `Betont und nach Präpositionen: ${nl('mij')}, ${nl('jou')}: ${nl('voor mij, met jou')}.`,
    [`${K}.w.possessive`]: 'das Possessivpronomen',
    [`${K}.w.object`]: 'das Objekt',
  },
}
