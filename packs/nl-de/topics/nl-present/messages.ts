/**
 * Messages of nl.present, German only (the pack declares `locales:
 * ['de-CH']`). Dutch words come in as arguments marked with `t.foreign`, so
 * the Dutch voice reads them. Swiss spelling: never ß.
 */
import { NO_MESSAGES, type Messages } from '@openmathesis/pack-sdk'

const S = 'nl.present.stem'
const E = 'nl.present.endings'
const I = 'nl.present.inversion'
const K = 'nl.present.summary'

export const messages: Messages = {
  ...NO_MESSAGES,
  'de-CH': {
    // Stem
    [`${S}.prompt`]: 'Wie heisst der Stamm von {inf} («{german}»)?',
    [`${S}.hint1`]: 'Nimm -en weg und sprich den Rest laut. Klingt er noch wie in der Grundform?',
    [`${S}.hint2.none`]: 'Bei {inf} ändert sich nach dem Wegnehmen von -en nichts mehr.',
    [`${S}.hint2.vowel`]:
      'Der Vokal in {inf} ist lang. Am Ende der Silbe schreibt man ihn doppelt, wie bei «Boot».',
    [`${S}.hint2.consonant`]:
      'In {inf} steht ein Doppelkonsonant. Am Wortende reicht ein Konsonant.',
    [`${S}.hint2.vz`]:
      'Ein niederländisches Wort endet nie auf v oder z. Was steht stattdessen am Ende?',
    [`${S}.hint2.short`]:
      'Bei {inf} gibt es kein -en zum Wegnehmen. Lass nur das -n weg; aus aa wird am Wortende a.',
    [`${S}.feedback.single-vowel`]:
      'Fast: Der Vokal in {inf} ist lang. Im Stamm schreibt man ihn doppelt, sonst klingt er kurz.',
    [`${S}.feedback.double-consonant-kept`]:
      'Fast: Am Wortende reicht ein Konsonant. Der doppelte zeigte nur den kurzen Vokal an.',
    [`${S}.feedback.v-z-kept`]:
      'Fast: Am Wortende schreibt man kein v und kein z, sondern f und s.',
    [`${S}.feedback.infinitive`]: 'Das ist die Grundform. Der Stamm ist die Grundform ohne -en.',
    [`${S}.step.remove`]: 'Nimm -en weg: {inf} → {raw}.',
    [`${S}.step.none`]: 'Sonst ändert sich nichts.',
    [`${S}.step.vowel`]:
      'Der Vokal ist lang. Am Ende der Silbe braucht er zwei Buchstaben, damit er lang bleibt.',
    [`${S}.step.consonant`]:
      'Der Doppelkonsonant zeigte nur den kurzen Vokal an. Am Wortende reicht einer.',
    [`${S}.step.vz`]: 'Am Wortende wird v zu f und z zu s.',
    [`${S}.step.short`]:
      'Bei {inf} gibt es kein -en zum Wegnehmen. Das -n fällt weg, aus aa wird a: {stem}.',
    [`${S}.step.answer`]: 'Der Stamm ist {stem}, zugleich die Form für «ich»: {ik}.',
    [`${S}.lesson.explain`]:
      'Der Stamm ist die Grundform ohne -en: {werken} → {werk}. Er ist zugleich die Form für «ich»: {ikWerk}.',
    [`${S}.lesson.rules`]:
      'Der Klang bleibt gleich, dafür gibt es drei Schreibregeln: Ein langer Vokal wird doppelt ({lopen} → {loop}), ein Doppelkonsonant wird einfach ({zitten} → {zit}), v und z werden f und s ({schrijven} → {schrijf}). Bei {gaan}, {doen} und {zien} heisst der Stamm {ga}, {doe} und {zie}.',
    [`${S}.lesson.practice`]: 'Jetzt du: Bilde den Stamm.',

    // Endings
    [`${E}.prompt`]: 'Setz {inf} in der richtigen Form ein. Auf Deutsch: «{german}»',
    [`${E}.prompt.choice`]: 'Welche Form von {inf} passt? {gap} Auf Deutsch: «{german}»',
    [`${E}.prompt.choice.spoken`]: 'Welche Form von {inf} passt? {gapSpoken} Auf Deutsch: {german}',
    [`${E}.polite`]: ' (höflich)',
    [`${E}.plural`]: ' (Mehrzahl)',
    [`${E}.hint1`]:
      'Die Regel: {ik} = Stamm; {jij}, {u}, {hij}, {zij} = Stamm + t; Mehrzahl = Grundform.',
    [`${E}.hint2.ik`]:
      'Im Deutschen heisst es «ich arbeite» mit -e. Im Niederländischen fällt es weg.',
    [`${E}.hint2.plural`]:
      'Wie im Deutschen «wir arbeiten»: Die Mehrzahl hat -en, auch {jullie} (ihr).',
    [`${E}.hint2.jij`]: 'Aus dem deutschen -st («du arbeitest») wird nur -t.',
    [`${E}.hint2.u`]: '{u} ist die höfliche Form. Sie hat immer das -t.',
    [`${E}.hint2.hij`]: 'Wie im Deutschen «er arbeitet»: Es kommt ein -t dazu.',
    [`${E}.hint2.t-stem`]: 'Endet der Stamm schon auf t, kommt kein zweites t dazu.',
    [`${E}.hint2.d-stem`]:
      'Denk an die Grundform {inf}: Das d bleibt geschrieben, auch wenn man es nicht hört.',
    [`${E}.feedback.ik-e`]:
      'Das -e kommt aus dem Deutschen («ich arbeite»). Bei {ik} steht nur der Stamm.',
    [`${E}.feedback.ik-t`]:
      'Bei {ik} gibt es kein -t. Das -t gehört zu {jij}, {u}, {hij} und {zij}.',
    [`${E}.feedback.infinitive-singular`]:
      'Die Grundform steht nur in der Mehrzahl. Bei {pron} heisst es {right}.',
    [`${E}.feedback.jij-no-t`]: 'Bei {jij} und {je} kommt -t dazu: {right}.',
    [`${E}.feedback.hij-no-t`]: 'Bei {hij} und {zij} kommt -t dazu: {right}.',
    [`${E}.feedback.jij-st`]:
      'Das -st kommt aus dem Deutschen («du arbeitest»). Niederländisch hat nur -t.',
    [`${E}.feedback.plural-t`]:
      'Das -t passt zum deutschen «ihr arbeitet». In der Mehrzahl steht aber die Grundform: {right}.',
    [`${E}.feedback.double-t`]: 'Der Stamm endet schon auf t. Ein zweites t kommt nicht dazu.',
    [`${E}.feedback.d-dropped`]:
      'Man hört nur ein t, aber das d der Grundform {inf} bleibt: {right}.',
    [`${E}.feedback.u-no-t`]: '{u} ist höflich, hat aber immer das -t: {right}.',
    [`${E}.step.stem`]: 'Der Stamm von {inf} ist {stem}.',
    [`${E}.step.ik`]: 'Bei {ik} steht nur der Stamm: {form}.',
    [`${E}.step.t`]: 'Bei {pron} kommt -t dazu: {form}.',
    [`${E}.step.t-short`]: 'Bei {pron} kommt -t dazu: {form}.',
    [`${E}.step.t-t`]: 'Bei {pron} käme -t dazu, aber der Stamm endet schon auf t: {form}.',
    [`${E}.step.t-d`]: 'Bei {pron} kommt -t dazu, das d bleibt: {form}.',
    [`${E}.step.plural`]: 'In der Mehrzahl ({wij}, {jullie}, {zij}) steht die Grundform: {form}.',
    [`${E}.step.answer`]: '{dutch} heisst «{german}»',
    [`${E}.lesson.explain`]:
      'Ein Stamm, drei Formen: {ikWerk}. Mit -t: {jijWerkt}, {uWerkt}, {hijWerkt}. Die Mehrzahl hat die Grundform: {wijWerken}, {jullieWerken}, {zijWerken}.',
    [`${E}.lesson.german`]:
      'Vom Deutschen her: Lass das -e bei «ich» und das -st bei «du» weg. Der Rest ist fast wie im Deutschen: «er arbeitet» → {hijWerkt}. Aber «ihr arbeitet» → {jullieWerken}.',
    [`${E}.lesson.practice`]: 'Jetzt du: Wähl die richtige Form.',

    // Inversion
    [`${I}.prompt`]: 'Bau die Frage auf Niederländisch: «{german}»',
    [`${I}.prompt.text`]: 'Mach aus dem Satz eine Frage: {dutch} («{german}»)',
    [`${I}.hint1`]: 'Wie im Deutschen steht in der Frage das Verb am Anfang.',
    [`${I}.hint2.jij`]: 'Achtung: Steht das Verb vor {jij} oder {je}, fällt das -t weg.',
    [`${I}.hint2.other`]: 'Nur {jij} und {je} verlieren das -t. Bei {pron} bleibt es.',
    [`${I}.feedback.t-kept`]: 'Fast: Steht das Verb vor {jij} oder {je}, fällt das -t weg: {verb}.',
    [`${I}.feedback.t-dropped`]:
      'Nur {jij} und {je} verlieren das -t. Bei {pron} bleibt es: {verb}.',
    [`${I}.feedback.statement-order`]:
      'So ist es eine Aussage. In der Frage steht das Verb vorne, wie im Deutschen.',
    [`${I}.step.front`]: 'In der Frage kommt das Verb an den Anfang, vor {pron}.',
    [`${I}.step.jij`]: 'Nach dem Verb verliert {pron} das -t: {t} → {stem}.',
    [`${I}.step.other`]: 'Bei {pron} bleibt das -t: {t}. Nur {jij} und {je} verlieren es.',
    [`${I}.step.answer`]: '«{german}» heisst {dutch}',
    [`${I}.lesson.explain`]:
      'In der Frage steht das Verb vorne, wie im Deutschen. Nur bei {jij} und {je} fällt dann das -t weg: {jijWerkt} → {werkJij}, {werkJe}',
    [`${I}.lesson.others`]: 'Alle anderen behalten das -t: {werktU}, {werktHij}, {werktZij}',
    [`${I}.lesson.practice`]: 'Jetzt du: Bau die Frage.',

    // Summary
    [`${K}.h-stem`]: 'Der Stamm',
    [`${K}.stem`]:
      'Der Stamm ist die Grundform ohne -en: {werken} → {werk}. Er ist die Form für «ich».',
    [`${K}.stem-rules`]:
      'Damit der Klang gleich bleibt: langer Vokal doppelt ({lopen} → {loop}), Doppelkonsonant einfach ({zitten} → {zit}), v → f und z → s ({schrijven} → {schrijf}, {reizen} → {reis}). {gaan} → {ga}, {doen} → {doe}.',
    [`${K}.h-endings`]: 'Die Endungen',
    [`${K}.endings`]:
      'Ein Stamm, drei Formen: {ik} = Stamm; {jij}, {u}, {hij}, {zij} = Stamm + t; Mehrzahl ({wij}, {jullie}, {zij}) = Grundform.',
    [`${K}.german`]:
      'Vom Deutschen her: kein -e bei «ich», kein -st bei «du», und «ihr» hat -en: {jullieWerken}.',
    [`${K}.td`]:
      'Endet der Stamm auf t, kommt kein t dazu: {hijPraat}. Endet er auf d, bleibt das d: {hijVindt}.',
    [`${K}.h-inversion`]: 'Fragen',
    [`${K}.inversion`]:
      'In der Frage steht das Verb vorne. Nur {jij} und {je} verlieren dann das -t: {werkJij} Aber: {werktHij}, {werktU}',
    [`${K}.h-words`]: 'Wörter',
    [`${K}.w.verb`]: 'das Verb',
    [`${K}.w.infinitive`]: 'die Grundform',
    [`${K}.w.stem`]: 'der Stamm',
    [`${K}.w.ending`]: 'die Endung',
    [`${K}.w.present`]: 'die Gegenwart',
    [`${K}.w.question`]: 'die Frage',

    // Uses
    'nl.present.use.everyday.who': 'Im Alltag',
    'nl.present.use.everyday':
      'Du lernst Nachbarn in Utrecht kennen. Du sagst, wo du wohnst und arbeitest: {s1} {s2} Und du fragst zurück: {q}',
    'nl.present.use.shop.who': 'Eine Detailhandelsfachfrau',
    'nl.present.use.shop':
      'Eine Kundin aus den Niederlanden kommt in den Laden. Die Verkäuferin fragt höflich {q} und sagt: {s}',
  },
}
