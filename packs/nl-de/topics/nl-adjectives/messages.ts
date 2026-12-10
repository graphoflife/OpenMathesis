/**
 * Messages of nl.adjectives, German only (the pack declares `locales:
 * ['de-CH']`). Dutch words are marked for the Dutch voice: as arguments with
 * `t.foreign`, in the texts with `nl()`. Swiss spelling: never ß.
 */
import { inLanguage, NO_MESSAGES, type Messages } from '@openmathesis/pack-sdk'
import { NL } from '../../src/dutch.ts'

const E = 'nl.adjectives.ending'
const C = 'nl.adjectives.comparison'
const K = 'nl.adjectives.summary'
const U = 'nl.adjectives.use'

/** A Dutch word or phrase in a German text, marked for the Dutch voice. */
const nl = (text: string) => inLanguage(NL, text)
const een = nl('een')
const het = nl('het')
const de = nl('de')

export const messages: Messages = {
  ...NO_MESSAGES,
  'de-CH': {
    // The ending -e
    [`${E}.prompt.choice`]: 'Welche Form von {stem} passt? {sentence}',
    [`${E}.prompt.text`]: 'Setz {stem} in der richtigen Form ein: {sentence}',
    [`${E}.prompt.tiles`]: 'Bau den Satz auf Niederländisch: «{german}»',
    [`${E}.prompt.tiles.spoken`]: 'Bau den Satz auf Niederländisch: {german}',
    [`${E}.hint.pred`]:
      'Das Adjektiv steht nach dem Verb, nicht vor einem Nomen. Dort bleibt es immer ohne Endung.',
    [`${E}.hint.def`]: `Vor dem Nomen nach ${de}, ${het}, ${nl('dit')}, ${nl('deze')} oder ${nl('mijn')} bekommt das Adjektiv immer -e.`,
    [`${E}.hint.een-het`]: `{noun} ist ein ${het}-Wort, Einzahl, mit ${een}: Das ist der eine Fall ohne -e.`,
    [`${E}.hint.een-de`]: `{noun} ist ein ${de}-Wort. Nach ${een} bekommt das Adjektiv bei ${de}-Wörtern -e.`,
    [`${E}.hint.bare-het`]: `{noun} ist ein ${het}-Wort ohne Artikel, Einzahl: wie nach ${een} ohne -e.`,
    [`${E}.hint.bare-de`]: `{noun} ist ein ${de}-Wort. Ohne Artikel bekommt das Adjektiv bei ${de}-Wörtern -e.`,
    [`${E}.hint.plural`]: 'Vor einer Mehrzahl bekommt das Adjektiv immer -e, mit und ohne Artikel.',
    [`${E}.hint.tiles-pred`]: 'Nach «is» bleibt das Adjektiv ohne Endung: {adj2}.',
    [`${E}.hint.rule`]: `Die eine Frage: ${het}-Wort, Einzahl, mit ${een} oder ohne Artikel? Dann kein -e. Sonst -e (vor dem Nomen).`,
    [`${E}.hint.spelling-long`]:
      'Achtung Schreibung: Der lange Vokal steht vor -e in einer offenen Silbe und wird nur einmal geschrieben: {stem} → {e}.',
    [`${E}.hint.spelling-short`]:
      'Achtung Schreibung: Nach einem kurzen Vokal wird der Konsonant vor -e verdoppelt: {stem} → {e}.',
    [`${E}.hint.spelling-fv`]: 'Achtung Schreibung: Vor -e wird f zu v: {stem} → {e}.',
    [`${E}.hint.spelling-sz`]: 'Achtung Schreibung: Vor -e wird s zu z: {stem} → {e}.',
    [`${E}.feedback.no-e`]: `Vor dem Nomen nach ${de}, ${het}, ${nl('dit')}, ${nl('mijn')} und in der Mehrzahl braucht das Adjektiv -e: {right}.`,
    [`${E}.feedback.e-on-het`]: `{noun} ist ein ${het}-Wort. Mit ${een} oder ohne Artikel in der Einzahl bleibt das Adjektiv ohne -e: {right}.`,
    [`${E}.feedback.e-predicative`]:
      'Nach «is» oder «zijn» bleibt das Adjektiv unverändert: {right}.',
    [`${E}.feedback.no-e-plural`]: `In der Mehrzahl bekommt das Adjektiv immer -e, auch bei ${het}-Wörtern: {right}.`,
    [`${E}.feedback.het-with-de`]: `{noun} ist ein ${de}-Wort. Ohne -e geht es nur bei ${het}-Wörtern: {right}.`,
    [`${E}.feedback.spelling-long`]:
      'Die Endung stimmt, aber der lange Vokal wird vor -e nur einmal geschrieben: {right}, nicht {wrong}.',
    [`${E}.feedback.spelling-short`]:
      'Die Endung stimmt, aber nach dem kurzen Vokal wird der Konsonant verdoppelt: {right}, nicht {wrong}.',
    [`${E}.feedback.spelling-fv`]: 'Die Endung stimmt, aber vor -e wird f zu v: {right}.',
    [`${E}.feedback.spelling-sz`]: 'Die Endung stimmt, aber vor -e wird s zu z: {right}.',
    [`${E}.feedback.german-ending`]:
      'Das ist die deutsche Endung («{german}»). Niederländisch kennt nur -e oder nichts: {right}.',
    [`${E}.step.pred`]: 'Nach dem Verb bleibt das Adjektiv ohne Endung: {stem}.',
    [`${E}.step.def`]: `Vor dem Nomen nach ${de}, ${het}, ${nl('dit')}, ${nl('deze')} oder ${nl('mijn')}: immer -e.`,
    [`${E}.step.een-het`]: `{noun} ist ein ${het}-Wort, Einzahl, mit ${een}: kein -e.`,
    [`${E}.step.een-de`]: `{noun} ist ein ${de}-Wort: auch nach ${een} -e.`,
    [`${E}.step.bare-het`]: `{noun} ist ein ${het}-Wort ohne Artikel, Einzahl: kein -e.`,
    [`${E}.step.bare-de`]: `{noun} ist ein ${de}-Wort: auch ohne Artikel -e.`,
    [`${E}.step.plural`]: 'Vor einer Mehrzahl: immer -e.',
    [`${E}.step.spelling-long`]: 'Langer Vokal vor -e: nur ein Buchstabe, {stem} → {e}.',
    [`${E}.step.spelling-short`]: 'Kurzer Vokal: der Konsonant wird verdoppelt, {stem} → {e}.',
    [`${E}.step.spelling-fv`]: 'f wird zu v: {stem} → {e}.',
    [`${E}.step.spelling-sz`]: 's wird zu z: {stem} → {e}.',
    [`${E}.step.answer`]: 'Der Satz heisst: {dutch}',
    [`${E}.lesson.explain`]: `Niederländisch hat keine Fälle: Das Adjektiv bekommt -e oder nichts. Nach dem Verb nie: ${nl('Het huis is groot.')} Vor dem Nomen fast immer: ${nl('het grote huis')}, ${nl('de grote auto')}, ${nl('grote huizen')}.`,
    [`${E}.lesson.een`]: `Die eine Ausnahme: ${een} (oder kein Artikel) mit einem ${het}-Wort in der Einzahl. ${nl('een groot huis')}, ${nl('koud water')}, aber ${nl('een grote auto')}. Im Deutschen wäre das «ein grosses Haus».`,
    [`${E}.lesson.spelling`]: `Vor -e ändert sich die Schreibung: ${nl('groot')} → ${nl('grote')}, ${nl('dik')} → ${nl('dikke')}, ${nl('lief')} → ${nl('lieve')}, ${nl('grijs')} → ${nl('grijze')}.`,
    [`${E}.lesson.practice`]: 'Jetzt du: mit oder ohne -e?',

    // Comparison
    [`${C}.prompt.than`]: 'Welches Wort fehlt? {sentence}',
    [`${C}.prompt.choice`]: 'Welche Form passt? {sentence} («{german}»)',
    [`${C}.prompt.tiles`]: 'Bau den Satz auf Niederländisch: «{german}»',
    [`${C}.prompt.tiles.spoken`]: 'Bau den Satz auf Niederländisch: {german}',
    [`${C}.prompt.text`]: 'Setz {stem} in der richtigen Form ein: {sentence} («{german}»)',
    [`${C}.hint.than`]:
      'Bei Ungleichheit (grösser, kleiner) heisst «als» auf Niederländisch {dan}.',
    [`${C}.hint.than-german`]: `Das deutsche «als» ist hier eine Falle: ${nl('groter dan jij')}, nicht ${nl('groter als jij')}.`,
    [`${C}.hint.equal`]: 'Bei Gleichheit sagst du {netzo} … {als}.',
    [`${C}.hint.equal-german`]:
      'Deutsch «so gross wie» heisst {netzo} … {als}: «so» wird zu «net zo», «wie» wird zu «als».',
    [`${C}.hint.comp`]: 'Komparativ: Adjektiv + -er, wie im Deutschen, aber ohne Umlaut.',
    [`${C}.hint.supVerb`]: `Nach dem Verb steht der Superlativ mit ${het}: «am grössten» heisst ${nl('het grootst')}.`,
    [`${C}.hint.supNoun`]: 'Vor einem Nomen bekommt der Superlativ -e: -ste.',
    [`${C}.hint.spelling-plain`]: 'Hier ändert sich die Schreibung nicht: {stem} → {comp}, {sup}.',
    [`${C}.hint.spelling-long`]:
      'Wie vor -e: Der lange Vokal wird vor -er nur einmal geschrieben ({comp}). Der Superlativ behält den Stamm: {sup}.',
    [`${C}.hint.spelling-short`]:
      'Wie vor -e: Nach dem kurzen Vokal wird der Konsonant verdoppelt ({comp}). Der Superlativ nicht: {sup}.',
    [`${C}.hint.spelling-r`]: 'Das Adjektiv endet auf -r. Dann heisst der Komparativ -der: {comp}.',
    [`${C}.hint.spelling-irregular`]:
      'Dieses Wort ist unregelmässig, wie im Deutschen «gut, besser, am besten».',
    [`${C}.feedback.als-for-dan`]: 'Nach einem Komparativ heisst es {dan}, nicht {als}.',
    [`${C}.feedback.dan-for-als`]: `Bei Gleichheit (${nl('net zo')} …) heisst es {als}, nicht {dan}.`,
    [`${C}.feedback.wie-for-als`]: '«wie» ist deutsch. Bei Gleichheit heisst es {als}.',
    [`${C}.feedback.meer-groot`]: `Mit ${nl('meer')} und ${nl('meest')} vergleicht man Mengen. Das Adjektiv selbst bekommt -er oder -st: {right}.`,
    [`${C}.feedback.german-so`]: `«so» ist deutsch. Bei Gleichheit heisst es ${nl('net zo')} … {als}.`,
    [`${C}.feedback.spelling-vowel`]:
      'Fast richtig: Der lange Vokal wird vor -er nur einmal geschrieben, {comp}.',
    [`${C}.feedback.spelling-doubling`]:
      'Fast richtig: Nach dem kurzen Vokal wird der Konsonant verdoppelt, {comp}.',
    [`${C}.feedback.no-der`]: 'Nach -r heisst der Komparativ -der: {comp}.',
    [`${C}.feedback.umlaut`]: 'Niederländisch hat keinen Umlaut: {comp}.',
    [`${C}.feedback.regular-irregular`]: 'Dieses Wort ist unregelmässig: {stem}, {comp}, {sup}.',
    [`${C}.feedback.superlative-het`]: `Nach dem Verb steht der Superlativ mit ${het}: {right}.`,
    [`${C}.feedback.superlative-st`]: 'Der Superlativ ist Stamm + -st, ohne e dazwischen: {right}.',
    [`${C}.feedback.german-word`]: '«{german}» ist deutsch. Auf Niederländisch: {comp}.',
    [`${C}.step.comp`]: 'Ungleich: Komparativ {comp} und dann {dan}.',
    [`${C}.step.equal`]: 'Gleich: {netzo} + Adjektiv ohne Endung + {als}.',
    [`${C}.step.supVerb`]: `Superlativ nach dem Verb: ${het} + {sup}.`,
    [`${C}.step.supNoun`]: 'Superlativ vor einem Nomen: {supE}.',
    [`${C}.step.spelling-long`]:
      'Langer Vokal: {stem} → {comp}; der Superlativ behält den Stamm, {sup}.',
    [`${C}.step.spelling-short`]:
      'Kurzer Vokal: {stem} → {comp}; der Superlativ ohne Verdoppelung, {sup}.',
    [`${C}.step.spelling-r`]: 'Nach -r: {stem} → {comp}.',
    [`${C}.step.spelling-irregular`]: 'Unregelmässig: {stem}, {comp}, {sup}.',
    [`${C}.step.answer`]: '«{german}» heisst {dutch}',
    [`${C}.lesson.explain`]: `Wie im Deutschen: -er und -st, aber ohne Umlaut. ${nl('groot, groter, het grootst')}; ${nl('oud, ouder, het oudst')}.`,
    [`${C}.lesson.than`]: `Die Falle ist «als»: ${nl('Mijn huis is groter dan jouw huis.')} Bei Gleichheit: ${nl('Hij is net zo oud als ik.')}`,
    [`${C}.lesson.sup`]: `Nach dem Verb: ${nl('Hij is het grootst.')} Vor dem Nomen: ${nl('de grootste stad')}. Unregelmässig: ${nl('goed, beter, best')}; ${nl('veel, meer, meest')}.`,
    [`${C}.lesson.practice`]: `Jetzt du: ${nl('dan')} oder ${nl('als')}?`,

    // Summary
    [`${K}.h-ending`]: 'Die Endung -e',
    [`${K}.ending`]: `Vor dem Nomen bekommt das Adjektiv -e: ${nl('het grote huis')}, ${nl('de grote auto')}, ${nl('mijn nieuwe fiets')}, ${nl('grote huizen')}. Nach dem Verb nie: ${nl('Het huis is groot.')}`,
    [`${K}.rule`]: `Kein -e nur bei ${een} (oder ohne Artikel) mit einem ${het}-Wort in der Einzahl: ${nl('een groot huis')}, ${nl('koud water')}.`,
    [`${K}.spelling`]: `Schreibung vor -e: ${nl('groot → grote')}, ${nl('dik → dikke')}, ${nl('lief → lieve')}, ${nl('grijs → grijze')}.`,
    [`${K}.h-comparison`]: 'Vergleichen',
    [`${K}.comparison`]: `-er und -st ohne Umlaut, «als» heisst ${nl('dan')}: ${nl('groter dan jij')}. Gleich: ${nl('net zo groot als jij')}.`,
    [`${K}.superlative`]: `Nach dem Verb ${nl('het grootst')}, vor dem Nomen ${nl('de grootste')}. Nach -r: ${nl('duurder')}. Unregelmässig: ${nl('beter, best')}; ${nl('meer, meest')}; ${nl('liever, liefst')}.`,
    [`${K}.w.adjective`]: nl('het bijvoeglijk naamwoord'),
    [`${K}.w.adjective.meaning`]: 'das Adjektiv',
    [`${K}.w.comparative`]: nl('de vergrotende trap'),
    [`${K}.w.comparative.meaning`]: 'der Komparativ',
    [`${K}.w.superlative`]: nl('de overtreffende trap'),
    [`${K}.w.superlative.meaning`]: 'der Superlativ',

    // Uses
    [`${U}.flat.who`]: 'Auf Wohnungssuche in Amsterdam',
    [`${U}.flat`]: `In Inseraten und bei der Besichtigung vergleichst du: ${nl('Deze woning is groter en goedkoper dan die.')} Und du sagst, was du suchst: ${nl('een lichte kamer, een grote keuken')}.`,
    [`${U}.shop.who`]: 'Beim Einkaufen',
    [`${U}.shop`]: `Im Velogeschäft sagst du: ${nl('Ik wil een nieuwe, rode fiets.')} Die Verkäuferin antwortet vielleicht: ${nl('Deze is goedkoper, maar die is beter.')}`,
  },
}
