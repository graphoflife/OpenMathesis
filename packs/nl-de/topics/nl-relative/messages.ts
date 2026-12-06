/**
 * Messages of nl.relative, German only (the pack declares `locales:
 * ['de-CH']`). Dutch words come in as arguments marked with `t.foreign`, so
 * the Dutch voice reads them. Swiss spelling: never ß.
 */
import { NO_MESSAGES, type Messages } from '@openmathesis/pack-sdk'

const D = 'nl.relative.diedat'
const W = 'nl.relative.waar'
const K = 'nl.relative.summary'
const U = 'nl.relative.use'

export const messages: Messages = {
  ...NO_MESSAGES,
  'de-CH': {
    // die / dat: prompts
    [`${D}.prompt.choose`]: '{die} oder {dat}? {gap} («{german}, {germanRel} ich meine»)',
    [`${D}.prompt.choose.spoken`]: '{die} oder {dat}? {gapSpoken} {german}, {germanRel} ich meine.',
    [`${D}.prompt.gap`]: 'Setz das Relativpronomen ein. Auf Deutsch: «{german}»',
    [`${D}.prompt.gap.spoken`]: 'Setz das Relativpronomen ein. Auf Deutsch: {german}',
    [`${D}.prompt.tiles`]: 'Bau den Satz auf Niederländisch: «{german}»',
    [`${D}.prompt.tiles.spoken`]: 'Bau den Satz auf Niederländisch: {german}',
    [`${D}.prompt.wat`]: 'Welches Wort passt in die Lücke? Auf Deutsch: «{german}»',
    [`${D}.prompt.wat.spoken`]: 'Welches Wort passt in die Lücke? Auf Deutsch: {german}',
    [`${D}.prompt.text`]: 'Schreib auf Niederländisch: «{german}» Wörter: {lemmas}',
    [`${D}.prompt.text.spoken`]: 'Schreib auf Niederländisch: {german} Wörter: {lemmas}',

    // die / dat: hints
    [`${D}.hint1`]:
      'Schau auf das Nomen, nicht auf das deutsche Geschlecht: {de}-Wort oder Mehrzahl → {die}, {het}-Wort → {dat}.',
    [`${D}.hint2.de`]: 'Das Nomen ist ein {de}-Wort. Also {die}, ob Subjekt oder Objekt.',
    [`${D}.hint2.het`]: 'Das Nomen ist ein {het}-Wort im Singular. Also {dat}.',
    [`${D}.hint2.plural`]: 'Das Nomen steht in der Mehrzahl. Die Mehrzahl hat immer {die}.',
    [`${D}.hint2.order`]:
      'Im Relativsatz steht das konjugierte Verb am Ende, wie im deutschen Nebensatz.',
    [`${D}.hint1.alles`]: 'Nach {alles} und nach einem Superlativ steht kein {die}.',
    [`${D}.hint2.alles`]: 'Nach {word} heisst es {wat} (oder {dat}), wie deutsch «was».',
    [`${D}.hint1.clause`]:
      'Hier beschreibt der Relativsatz kein Nomen, sondern den ganzen Satz davor.',
    [`${D}.hint2.clause`]: 'Für einen ganzen Satz steht {wat}, wie deutsch «was».',

    // die / dat: feedback
    [`${D}.feedback.dat-for-die`]: '{noun}: {de}-Wort oder Mehrzahl, also {die}, nicht {dat}.',
    [`${D}.feedback.die-for-dat`]: '{noun} ist ein {het}-Wort: Darum {dat}, nicht {die}.',
    [`${D}.feedback.plural-dat`]:
      'Fast: Im Singular wäre es {dat}, aber {noun} ist Mehrzahl. Die Mehrzahl hat immer {die}.',
    [`${D}.feedback.german-gender`]:
      'Das deutsche Geschlecht («{german}») führt hier in die Irre. Entscheidend ist der niederländische Artikel: {noun}.',
    [`${D}.feedback.wat-for-die`]:
      '{wat} steht nur nach {alles} oder für einen ganzen Satz. Nach einem Nomen: {die} oder {dat}.',
    [`${D}.feedback.wie-for-die`]:
      '{wie} steht nur nach einer Präposition ({metWie}). Sonst auch bei Personen {die} oder {dat}.',
    [`${D}.feedback.welke`]:
      'Das ist deutsch «welcher». Im Niederländischen heisst das Relativpronomen {die} oder {dat}.',
    [`${D}.feedback.verb-second`]:
      'Der Relativsatz ist ein Nebensatz: Das Verb {finite} kommt ans Ende, wie im Deutschen.',
    [`${D}.feedback.verb-early`]:
      'Fast: Die Zeit kommt vor die Verben. Die Verben stehen ganz am Ende des Relativsatzes.',
    [`${D}.feedback.agreement`]:
      'Das Verb richtet sich nach dem Nomen, das der Relativsatz beschreibt: {noun} → {finite}.',
    [`${D}.feedback.pronoun-repeated`]:
      'Das Relativpronomen ist selbst das Subjekt. Ein zweites Pronomen wie «er» braucht es nicht.',
    [`${D}.feedback.die-after-alles`]:
      'Nach {alles} und nach einem Superlativ steht nie {die}, sondern {wat} oder {dat}.',

    // die / dat: steps
    [`${D}.step.de`]: '{noun} ist ein {de}-Wort, darum {pronoun}.',
    [`${D}.step.het`]: '{noun} ist ein {het}-Wort im Singular, darum {pronoun}.',
    [`${D}.step.plural`]: '{noun} ist Mehrzahl, darum {pronoun}.',
    [`${D}.step.phrase`]: 'Also: {dutch}',
    [`${D}.step.verb`]: 'Das Verb {finite} steht am Ende des Relativsatzes, dann folgt ein Komma.',
    [`${D}.step.alles`]: 'Nach {word} steht {wat} (oder {dat}), nie {die}.',
    [`${D}.step.clause`]:
      'Der Relativsatz bezieht sich auf den ganzen Satz davor: Darum {wat}, wie deutsch «was».',
    [`${D}.step.answer`]: '«{german}» heisst {dutch}',
    [`${D}.step.answer.spoken`]: '{german} heisst {dutch}',
    [`${D}.step.answer.tiles`]:
      'Mit den Kärtchen: {tiles} Geschrieben mit Komma: {dutch} («{german}»)',
    [`${D}.step.answer.tiles.spoken`]: 'Mit den Kärtchen: {tiles} Geschrieben: {dutch} {german}',

    // waar: prompts
    [`${W}.prompt.choose`]: 'Was passt in die Lücke? {gap} Auf Deutsch: «{german}»',
    [`${W}.prompt.choose.spoken`]: 'Was passt in die Lücke? {gapSpoken} Auf Deutsch: {german}',
    [`${W}.prompt.gap`]: 'Setz das passende Wort ein. Auf Deutsch: «{german}»',
    [`${W}.prompt.gap.spoken`]: 'Setz das passende Wort ein. Auf Deutsch: {german}',
    [`${W}.prompt.tiles`]: 'Bau den Satz auf Niederländisch: «{german}»',
    [`${W}.prompt.tiles.spoken`]: 'Bau den Satz auf Niederländisch: {german}',
    [`${W}.prompt.text`]: 'Schreib auf Niederländisch: «{german}» Wörter: {lemmas}',
    [`${W}.prompt.text.spoken`]: 'Schreib auf Niederländisch: {german} Wörter: {lemmas}',

    // waar: hints
    [`${W}.hint1`]:
      'Eine Sache mit Präposition: {waar} + Präposition in einem Wort ({waarmee}, wie «womit»). Eine Person: Präposition + {wie} ({metWie}).',
    [`${W}.hint2.thing`]: 'Hier ist es eine Sache, die Präposition ist {prep}: {waar} + {prep}.',
    [`${W}.hint2.met`]: 'Hier ist es eine Sache mit {prep}. Hinter {waar} wird {prep} zu {mee}.',
    [`${W}.hint2.person`]:
      'Hier ist es ein Mensch: Die Präposition {prep} bleibt vorn, dahinter {wie}.',
    [`${W}.hint2.place`]: 'Hier geht es um einen Ort, wie deutsch «wo»: {waar}.',

    // waar: feedback
    [`${W}.feedback.preposition-het`]:
      'Präposition + {die} oder {dat} geht im Niederländischen für eine Sache nicht. Daraus wird {waar} + Präposition: {form}.',
    [`${W}.feedback.person-waar`]:
      '{waar} + Präposition steht nur für Sachen. Bei Menschen: {person}.',
    [`${W}.feedback.thing-wie`]: '{wie} steht nur für Menschen. Für eine Sache: {form}.',
    [`${W}.feedback.order`]:
      'Die Reihenfolge stimmt nicht: zuerst {waar}, dann die Präposition, direkt hinter dem Nomen: {form}.',
    [`${W}.feedback.er-for-waar`]:
      '{er} gehört in den Hauptsatz. Im Relativsatz steht {waar}: {form}.',
    [`${W}.feedback.wrong-prep`]:
      'Die Präposition kommt vom Verb und bleibt dieselbe wie im Satz ohne Relativ: {prep}. Also {form}.',
    [`${W}.feedback.met-spelling`]: 'Fast: Hinter {waar} wird {met} zu {mee}: {form}.',
    [`${W}.feedback.wat-for-waar`]: 'Für einen Ort steht {waar}, wie deutsch «wo», nicht {wat}.',
    [`${W}.feedback.waar-for-wie`]:
      'Die getrennte Form mit {waar} geht nur für Sachen. Bei Menschen: {person}.',
    [`${W}.feedback.dat-after-alles`]:
      'Mit einer Präposition steht auch nach {alles} die Form mit {waar}: {form}.',

    // waar: steps
    [`${W}.step.thing`]:
      'Bei {noun} geht es um Dinge, nicht um Menschen. Die Präposition ist {prep}: {waar} + {prep} in einem Wort, {form}.',
    [`${W}.step.met`]: 'Aus {met} wird dabei {mee}.',
    [`${W}.step.person`]:
      'Bei {noun} geht es um Menschen: Die Präposition bleibt, dahinter {wie}: {person}.',
    [`${W}.step.place`]:
      '{noun} ist ein Ort: Der Relativsatz beginnt mit {waar}, wie deutsch «wo».',
    [`${W}.step.split`]: 'Im Alltag geht auch die getrennte Form: {split}',
    [`${W}.step.answer`]: '«{german}» heisst {dutch}',
    [`${W}.step.answer.spoken`]: '{german} heisst {dutch}',
    [`${W}.step.answer.tiles`]:
      'Mit den Kärtchen: {tiles} Geschrieben mit Komma: {dutch} («{german}»)',
    [`${W}.step.answer.tiles.spoken`]: 'Mit den Kärtchen: {tiles} Geschrieben: {dutch} {german}',

    // Lessons
    [`${D}.lesson.explain`]:
      'Deutsch hat sieben Relativpronomen (der, die, das, dem, den …), Niederländisch nur zwei: {die} und {dat}. {de}-Wörter und die Mehrzahl haben {die}, {het}-Wörter {dat}: {ex1} {ex2} {ex3}',
    [`${D}.lesson.more`]:
      'Subjekt oder Objekt spielt keine Rolle: {ex1} {ex2} Das Verb steht am Ende. Achtung bei {auto}: Es heisst {ex3}, auch wenn es «das Auto» heisst.',
    [`${D}.lesson.practice`]: 'Jetzt du: {die} oder {dat}?',
    [`${W}.lesson.explain`]:
      'Wie deutsch «womit, worüber» bildet das Niederländische {waar} + Präposition für Sachen: {ex1} {ex2}',
    [`${W}.lesson.more`]:
      'Für Menschen bleibt die Präposition, dahinter {wie}: {ex1} Für einen Ort steht {waar} allein: {ex2}',
    [`${W}.lesson.practice`]: 'Jetzt du: Welche Form passt?',

    // Summary
    [`${K}.h-diedat`]: 'Das Relativpronomen',
    [`${K}.diedat`]:
      'Nur der Artikel des Nomens zählt: {de}-Wort oder Mehrzahl → {die}, {het}-Wort → {dat}. Subjekt oder Objekt ist egal: {ex1} {ex2} {ex3}',
    [`${K}.verb`]:
      'Der Relativsatz ist ein Nebensatz: Das Verb steht am Ende, ein Komma trennt: {ex}',
    [`${K}.german`]: 'Nicht das deutsche Geschlecht nehmen: {ex1} (das Auto), {ex2} (die Arbeit).',
    [`${K}.wat`]:
      'Nach {alles}, nach einem Superlativ und für einen ganzen Satz steht {wat}: {ex1} {ex2}',
    [`${K}.h-waar`]: 'Präposition im Relativsatz',
    [`${K}.waar`]: 'Sachen: {waar} + Präposition in einem Wort, wie «womit»: {ex1} {ex2}',
    [`${K}.wie`]: 'Menschen: Präposition + {wie}: {ex1} Orte: {waar} allein: {ex2}',

    // Uses («Wozu?»)
    [`${U}.station.who`]: 'Am Bahnhof in den Niederlanden',
    [`${U}.station.said`]:
      'Eine Durchsage im Zug: {s} Gemeint sind alle Reisenden, die nach Utrecht wollen.',
    [`${U}.workshop.who`]: 'Ein Polymechaniker EFZ bei einer Firma in den Niederlanden',
    [`${U}.workshop.said`]: 'In der Anleitung steht: {s1} Der Kollege zeigt auf das Werkzeug: {s2}',
  },
}
