/**
 * Messages of nl.pronouns, German only (the pack declares `locales:
 * ['de-CH']`). Dutch words are marked as Dutch, either as arguments
 * (`t.foreign`) or written as ⟦nl-NL|…⟧, so the Dutch voice reads them.
 * Swiss spelling: never ß.
 */
import { NO_MESSAGES, type Messages } from '@openmathesis/pack-sdk'

const SUB = 'nl.pronouns.subject'
const VERB = 'nl.pronouns.verb'
const Z = 'nl.pronouns.zijn'
const H = 'nl.pronouns.hebben'
const K = 'nl.pronouns.summary'

/** Dutch words inside a message. */
const nl = (s: string) => `⟦nl-NL|${s}⟧`

export const messages: Messages = {
  ...NO_MESSAGES,
  'de-CH': {
    // Subject pronouns
    [`${SUB}.prompt.german`]: 'Wie heisst «{german}» auf Niederländisch?',
    [`${SUB}.prompt.german.spoken`]: 'Wie heisst {german} auf Niederländisch?',
    [`${SUB}.prompt.about`]: '{situation} Welches Pronomen brauchst du?',
    [`${SUB}.prompt.formal`]: `{situation} Sagst du ${nl('jij')} oder ${nl('u')}?`,
    [`${SUB}.hint.one`]: 'Zähl die Personen: Es geht um eine Person.',
    [`${SUB}.hint.many`]: 'Zähl die Personen: Es geht um mehrere.',
    [`${SUB}.hint.german`]: 'Auf Deutsch hiesse es «{german}».',
    [`${SUB}.hint.formal`]: 'Würdest du die Person auf Deutsch duzen oder siezen?',
    [`${SUB}.hint.formal.sie`]: `${nl('u')} ist wie «Sie», ${nl('jij')} wie «du».`,
    [`${SUB}.feedback.german`]:
      '«{german}» ist das deutsche Pronomen. Wie heisst es auf Niederländisch?',
    [`${SUB}.feedback.number`]: 'Achte auf die Zahl: eine Person oder mehrere?',
    [`${SUB}.feedback.jij-for-u`]: `Mit Fremden, im Laden und mit älteren Leuten sagt man ${nl('u')}, wie «Sie».`,
    [`${SUB}.feedback.u-for-jij`]: `Mit Freunden, in der Familie und mit Kindern sagt man ${nl('jij')}, wie «du».`,
    [`${SUB}.step.about`]: 'Auf Deutsch sagst du hier «{german}».',
    [`${SUB}.step.short`]:
      'Es gibt eine betonte und eine kurze Form: {long} und {short}. Im Gespräch ist die kurze normal.',
    [`${SUB}.step.formal.u`]: `Hier würdest du auf Deutsch siezen. Die höfliche Form ist ${nl('u')}.`,
    [`${SUB}.step.formal.jij`]: `Hier würdest du auf Deutsch duzen. Das heisst ${nl('jij')} oder ${nl('je')}.`,
    [`${SUB}.step.answer`]: '«{german}» heisst {dutch}.',
    [`${SUB}.lesson.explain`]: `Die Pronomen sind nah am Deutschen: ${nl('ik')} (ich), ${nl('jij')} (du), ${nl('hij')} (er), ${nl('zij')} (sie), ${nl('het')} (es), ${nl('wij')} (wir), ${nl('jullie')} (ihr), ${nl('zij')} (sie, mehrere).`,
    [`${SUB}.lesson.short`]: `Drei haben eine kurze Form, die man meistens hört: ${nl('je')} für ${nl('jij')}, ${nl('ze')} für ${nl('zij')}, ${nl('we')} für ${nl('wij')}.`,
    [`${SUB}.lesson.u`]: `Höflich, wie «Sie», ist ${nl('u')}: im Laden, mit Fremden, mit älteren Leuten.`,
    [`${SUB}.lesson.practice`]: 'Jetzt du: Welches Pronomen passt?',

    // zijn and hebben
    [`${VERB}.prompt.gap`]: 'Setz die richtige Form von {verb} ({germanVerb}) ein: «{german}»',
    [`${VERB}.prompt.gap.spoken`]: 'Setz die richtige Form von {verb} ein: {german}',
    [`${VERB}.prompt.tiles`]: 'Bau den Satz auf Niederländisch: «{german}»',
    [`${VERB}.prompt.tiles.spoken`]: 'Bau den Satz auf Niederländisch: {german}',
    [`${VERB}.hint.german`]: 'Auf Deutsch: «{german}». Welche Form gehört zu {pronoun}?',
    [`${VERB}.hint.question`]: `In der Frage steht das Verb vorne, und nach ${nl('jij')} oder ${nl('je')} fällt das -t weg.`,
    [`${Z}.hint.chant`]: 'Sag die Reihe auf: {chant}.',
    [`${H}.hint.chant`]: 'Sag die Reihe auf: {chant}.',
    [`${VERB}.feedback.german`]:
      '«{typed}» ist die deutsche Form. Auf Niederländisch heisst die Reihe: {chant}.',
    [`${VERB}.feedback.person`]:
      '{typed} gehört zu einer anderen Person. Schau aufs Subjekt: {pronoun}.',
    [`${Z}.feedback.no-t`]: `Nach {pronoun} hat das Verb ein -t, wie «du bist»: ${nl('jij bent')}, ${nl('u bent')}.`,
    [`${H}.feedback.no-t`]: `Nach {pronoun} hat das Verb ein -t, wie «du hast»: ${nl('jij hebt')}.`,
    [`${H}.feedback.hij-hebt`]: `${nl('hebt')} gehört zu ${nl('jij')}. Zu {pronoun} gehört die unregelmässige Form ${nl('heeft')}, wie «hat».`,
    [`${VERB}.feedback.question`]: `In der Frage fällt das -t nach ${nl('jij')} und ${nl('je')} weg: nicht {typed}, sondern {form}.`,
    [`${VERB}.step.form`]: 'Zu {pronoun} gehört {form}, auf Deutsch «{german}».',
    [`${VERB}.step.drop`]: `In der Frage steht das Verb vorne. Nach ${nl('jij')} und ${nl('je')} fällt das -t weg: {pair}`,
    [`${VERB}.step.keep`]: 'In der Frage steht das Verb vorne, wie im Deutschen: {pair}',
    [`${H}.step.u`]: `Nach ${nl('u')} geht auch ${nl('hebt')}; ${nl('heeft')} hört man öfter.`,
    [`${VERB}.step.answer`]: 'Der Satz: {dutch}',
    [`${Z}.lesson.explain`]: `${nl('zijn')} heisst «sein»: ${nl('ik ben, jij bent, u bent, hij is, wij zijn, jullie zijn, zij zijn')}.`,
    [`${Z}.lesson.german`]: `Vergleich mit Deutsch: ${nl('hij is')} = er ist, ${nl('wij zijn')} = wir sind. Anders sind ${nl('ik ben')} (ich bin) und ${nl('jullie zijn')} (ihr seid).`,
    [`${Z}.lesson.question`]: `In der Frage steht das Verb vorne. Nach ${nl('jij')} und ${nl('je')} fällt das -t weg: ${nl('Ben je moe?')} Bei ${nl('u')} bleibt es: ${nl('Bent u klaar?')}`,
    [`${Z}.lesson.practice`]: `Jetzt du: Setz die Form von ${nl('zijn')} ein.`,
    [`${H}.lesson.explain`]: `${nl('hebben')} heisst «haben»: ${nl('ik heb, jij hebt, hij heeft, wij hebben, jullie hebben, zij hebben')}.`,
    [`${H}.lesson.heeft`]: `${nl('heeft')} ist unregelmässig, wie «hat». Höflich sagt man ${nl('u heeft')}, seltener ${nl('u hebt')}.`,
    [`${H}.lesson.question`]: `Auch hier fällt das -t in der Frage nach ${nl('jij')} und ${nl('je')} weg: ${nl('Heb je honger?')} (Hast du Hunger?)`,
    [`${H}.lesson.practice`]: `Jetzt du: Setz die Form von ${nl('hebben')} ein.`,

    // Uses
    'nl.pronouns.use.everyday.who': 'Neu in der Nachbarschaft',
    'nl.pronouns.use.everyday':
      'Du stellst dich und einen Freund bei den Nachbarn vor: {s} Dafür brauchst du die Pronomen und zijn.',
    'nl.pronouns.use.kitchen.who': 'Ein Koch EFZ',
    'nl.pronouns.use.kitchen':
      'Ein Gast aus den Niederlanden bestellt. Höflich fragt der Koch: {q} So spricht man Gäste an: mit u.',
    // Summary
    [`${K}.h-pronouns`]: 'Die Pronomen',
    [`${K}.pronouns`]: `Einzahl: ${nl('ik')} (ich), ${nl('jij')} oder ${nl('je')} (du), ${nl('u')} (Sie), ${nl('hij')} (er), ${nl('zij')} oder ${nl('ze')} (sie), ${nl('het')} (es).`,
    [`${K}.pronouns.plural`]: `Mehrzahl: ${nl('wij')} oder ${nl('we')} (wir), ${nl('jullie')} (ihr), ${nl('zij')} oder ${nl('ze')} (sie).`,
    [`${K}.short`]: `Die kurzen Formen ${nl('je')}, ${nl('ze')} und ${nl('we')} sind im Gespräch normal; die langen betonen.`,
    [`${K}.u`]: `${nl('u')} ist höflich, wie «Sie»: mit Fremden, im Laden, mit älteren Leuten. Mit Freunden und Kindern: ${nl('jij')}.`,
    [`${K}.h-zijn`]: 'zijn (sein)',
    [`${K}.zijn`]: `${nl('ik ben, jij bent, u bent, hij is, wij zijn, jullie zijn, zij zijn')}`,
    [`${K}.h-hebben`]: 'hebben (haben)',
    [`${K}.hebben`]: `${nl('ik heb, jij hebt, u heeft, hij heeft, wij hebben, jullie hebben, zij hebben')}`,
    [`${K}.question`]: `Frage: Das Verb steht vorne. Nach ${nl('jij')} und ${nl('je')} fällt das -t weg: ${nl('Ben je moe? Heb je tijd?')} Aber: ${nl('Bent u klaar?')}`,
    [`${K}.w.subject`]: 'das Subjekt',
    [`${K}.w.zijn`]: 'sein',
    [`${K}.w.hebben`]: 'haben',
  },
}
