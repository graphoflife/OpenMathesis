/** Messages of num.place1000 (vocabulary: theory.md section 9). Romansh is AI-written and unreviewed (G4). */
import type { Messages } from '@openmathesis/pack-sdk'
import { NBSP, NNBSP } from '@openmathesis/pack-sdk'

const DE_HTE = '{h} Hunderter, {t} Zehner und {u} Einer'
const FR_HTE =
  '{h, plural, one {# centaine} other {# centaines}}, {t, plural, one {# dizaine} other {# dizaines}} et {u, plural, one {# unité} other {# unités}}'
const IT_HTE =
  '{h, plural, one {# centinaio} other {# centinaia}}, {t, plural, one {# decina} other {# decine}} e {u} unità'
const EN_HTE =
  '{h, plural, one {# hundred} other {# hundreds}}, {t, plural, one {# ten} other {# tens}} and {u, plural, one {# one} other {# ones}}'
const RM_HTE =
  '{h, plural, one {# tschientaner} other {# tschientaners}}, {t, plural, one {# diescher} other {# dieschers}} e {u, plural, one {# unitad} other {# unitads}}'

/** "{v} hundreds", "{v} tens", "{v} ones" with the plural of the locale. */
const plural = (one: string, other: string) => (v: string) =>
  `{${v}, plural, one {# ${one}} other {# ${other}}}`
const FR_H = plural('centaine', 'centaines')
const FR_Z = plural('dizaine', 'dizaines')
const FR_E = plural('unité', 'unités')
const IT_H = plural('centinaio', 'centinaia')
const IT_Z = plural('decina', 'decine')
const IT_E = plural('unità', 'unità')
const EN_H = plural('hundred', 'hundreds')
const EN_Z = plural('ten', 'tens')
const EN_E = plural('one', 'ones')
const RM_H = plural('tschientaner', 'tschientaners')
const RM_Z = plural('diescher', 'dieschers')
const RM_E = plural('unitad', 'unitads')

export const placeMessages: Messages = {
  'de-CH': {
    'num.numbers-1000.read.box': 'wie viel',
    'num.numbers-1000.read.plus': 'plus',
    'num.numbers-1000.read.equals': 'gleich',
    'num.place1000.prompt.blocks': 'Welche Zahl zeigen die Blöcke?',
    'num.place1000.prompt.table': 'Welche Zahl steht in der Stellenwerttafel?',
    'num.place1000.prompt.parts': 'Welche Zahl ist {sum}?',
    'num.place1000.prompt.gap': 'Welche Zahl gehört in das leere Feld? {task}',
    'num.place1000.prompt.value': 'Wie viel ist die Ziffer {digit} in der Zahl {n} wert?',
    'num.place1000.prompt.word': 'Schreibe die Zahl mit Ziffern: {word}',
    'num.place1000.prompt.bundles': `Welche Zahl ist das? {h, plural, =0 {} other {{h} Hunderter, }}{t} Zehner und {u} Einer`,
    'num.place1000.prompt.thousand':
      '1000 sind wie viele {unit, select, h {Hunderter} other {Zehner}}?',
    'num.place1000.step.places': `Schau die Stellen an: ${DE_HTE}.`,
    'num.place1000.step.listen': `«{word}» hat ${DE_HTE}.`,
    'num.place1000.step.order':
      'Im Zahlwort hörst du die Einer vor den Zehnern. Schreibe trotzdem zuerst die Zehner, dann die Einer.',
    'num.place1000.step.zero':
      'Bei den {place, select, tens {Zehnern} other {Einern}} ist nichts. Die leere Stelle bekommt eine 0, sonst rutschen die Ziffern an die falsche Stelle.',
    'num.place1000.step.write': 'Also: {eq}',
    'num.place1000.step.split': `{n} hat ${DE_HTE}.`,
    'num.place1000.step.gap': 'In das leere Feld gehört {value}: {eq}',
    'num.place1000.step.where':
      'Die {digit} steht an der {place, select, hundreds {Hunderterstelle} tens {Zehnerstelle} other {Einerstelle}}.',
    'num.place1000.step.value':
      'Sie zählt {digit} {place, select, hundreds {Hunderter} tens {Zehner} other {Einer}}: {eq}',
    'num.place1000.step.bundle':
      '{count} {place, select, tens {Zehner} other {Einer}} sind {big} {place, select, tens {Hunderter} other {Zehner}} und {rest} {place, select, tens {Zehner} other {Einer}}. Bündle sie.',
    'num.place1000.step.thousand':
      '{unit, select, h {10 Hunderter sind 1000: {eq}} other {Ein Hunderter hat 10 Zehner. 10 Hunderter haben also 100 Zehner: {eq}}}',
    'num.place1000.hint.places': 'Zähle zuerst die Hunderter, dann die Zehner, dann die Einer.',
    'num.place1000.hint.three': 'Zeichne drei Stellen: H, Z, E. Fülle sie der Reihe nach.',
    'num.place1000.hint.empty': 'Eine Stelle ist leer. Sie bekommt eine 0.',
    'num.place1000.hint.count': `${DE_HTE}.`,
    'num.place1000.hint.split': 'Zerlege {n} in Hunderter, Zehner und Einer.',
    'num.place1000.hint.value':
      'Eine Ziffer an der {place, select, hundreds {Hunderterstelle zählt Hunderter} tens {Zehnerstelle zählt Zehner} other {Einerstelle zählt Einer}}.',
    'num.place1000.hint.bundle':
      'Mache aus 10 {place, select, tens {Zehnern einen Hunderter} other {Einern einen Zehner}}.',
    'num.place1000.hint.one-digit': 'In jede Stelle passt nur eine Ziffer.',
    'num.place1000.hint.thousand':
      'Wie viele Hunderter braucht es für 1000? Ein Hunderter hat 10 Zehner.',
    'num.place1000.feedback.zero-dropped':
      'Deine Zahl hat nur zwei Stellen. {n} braucht drei: Die leere Stelle bekommt eine 0.',
    'num.place1000.feedback.written-as-heard':
      'Deine Zahl hat zu viele Stellen. Die Hunderter brauchen nur eine Ziffer: Schreibe alles in die drei Stellen H, Z, E.',
    'num.place1000.feedback.tens-ones-reversed':
      'Zehner und Einer sind vertauscht. Schreibe zuerst die Zehner, dann die Einer, auch wenn du die Einer zuerst hörst.',
    'num.place1000.feedback.digit-not-value':
      'Die Ziffer ist {digit}. Gefragt ist ihr Wert: {digit} {place, select, hundreds {Hunderter} tens {Zehner} other {Einer}} sind {value}.',
    'num.place1000.feedback.overfull-place-joined':
      'Bündle zuerst: 10 Zehner sind 1 Hunderter, 10 Einer sind 1 Zehner. Dann hat jede Stelle nur eine Ziffer.',
  },
  'fr-CH': {
    'num.numbers-1000.read.box': 'combien',
    'num.numbers-1000.read.plus': 'plus',
    'num.numbers-1000.read.equals': 'égale',
    'num.place1000.prompt.blocks': `Quel nombre montrent les blocs${NNBSP}?`,
    'num.place1000.prompt.table': `Quel nombre est écrit dans le tableau de numération${NNBSP}?`,
    'num.place1000.prompt.parts': `Quel nombre est {sum}${NNBSP}?`,
    'num.place1000.prompt.gap': `Quel nombre va dans la case vide${NNBSP}? {task}`,
    'num.place1000.prompt.value': `Combien vaut le chiffre {digit} dans le nombre {n}${NNBSP}?`,
    'num.place1000.prompt.word': `Écris le nombre en chiffres${NBSP}: {word}`,
    'num.place1000.prompt.bundles': `Quel nombre est-ce${NNBSP}? {h, plural, =0 {} one {# centaine, } other {# centaines, }}{t, plural, one {# dizaine} other {# dizaines}} et {u, plural, one {# unité} other {# unités}}`,
    'num.place1000.prompt.thousand': `1000, c’est combien de {unit, select, h {centaines} other {dizaines}}${NNBSP}?`,
    'num.place1000.step.places': `Regarde les positions${NBSP}: ${FR_HTE}.`,
    'num.place1000.step.listen': `«${NNBSP}{word}${NNBSP}», c’est ${FR_HTE}.`,
    'num.place1000.step.order': `Écris les chiffres dans l’ordre${NBSP}: d’abord les centaines, puis les dizaines, puis les unités.`,
    'num.place1000.step.zero':
      'Il n’y a rien aux {place, select, tens {dizaines} other {unités}}. La place vide reçoit un 0, sinon les chiffres glissent à la mauvaise place.',
    'num.place1000.step.write': `Donc${NBSP}: {eq}`,
    'num.place1000.step.split': `{n}, c’est ${FR_HTE}.`,
    'num.place1000.step.gap': `Dans la case vide va {value}${NBSP}: {eq}`,
    'num.place1000.step.where':
      'Le {digit} est à la position des {place, select, hundreds {centaines} tens {dizaines} other {unités}}.',
    'num.place1000.step.value': `Il compte {place, select, hundreds {${FR_H('digit')}} tens {${FR_Z('digit')}} other {${FR_E('digit')}}}${NBSP}: {eq}`,
    'num.place1000.step.bundle': `{count} {place, select, tens {dizaines} other {unités}}, c’est {place, select, tens {${FR_H('big')} et ${FR_Z('rest')}} other {${FR_Z('big')} et ${FR_E('rest')}}}. Regroupe-les.`,
    'num.place1000.step.thousand': `{unit, select, h {10 centaines font 1000${NBSP}: {eq}} other {Une centaine a 10 dizaines. 10 centaines ont donc 100 dizaines${NBSP}: {eq}}}`,
    'num.place1000.hint.places':
      'Compte d’abord les centaines, puis les dizaines, puis les unités.',
    'num.place1000.hint.three': `Dessine trois positions${NBSP}: c, d, u. Remplis-les dans l’ordre.`,
    'num.place1000.hint.empty': 'Une position est vide. Elle reçoit un 0.',
    'num.place1000.hint.count': `${FR_HTE}.`,
    'num.place1000.hint.split': 'Décompose {n} en centaines, dizaines et unités.',
    'num.place1000.hint.value':
      'Un chiffre à la position des {place, select, hundreds {centaines compte des centaines} tens {dizaines compte des dizaines} other {unités compte des unités}}.',
    'num.place1000.hint.bundle':
      'Avec 10 {place, select, tens {dizaines, fais une centaine} other {unités, fais une dizaine}}.',
    'num.place1000.hint.one-digit': 'Chaque position ne contient qu’un seul chiffre.',
    'num.place1000.hint.thousand': `Combien de centaines faut-il pour 1000${NNBSP}? Une centaine a 10 dizaines.`,
    'num.place1000.feedback.zero-dropped': `Ton nombre n’a que deux chiffres. {n} en a besoin de trois${NBSP}: la place vide reçoit un 0.`,
    'num.place1000.feedback.written-as-heard': `Ton nombre a trop de chiffres. Les centaines n’ont besoin que d’un chiffre${NBSP}: écris tout dans les trois positions c, d, u.`,
    'num.place1000.feedback.tens-ones-reversed':
      'Les dizaines et les unités sont inversées. Écris d’abord les dizaines, puis les unités.',
    'num.place1000.feedback.digit-not-value': `Le chiffre est {digit}. On demande sa valeur${NBSP}: {place, select, hundreds {${FR_H('digit')}} tens {${FR_Z('digit')}} other {${FR_E('digit')}}}, c’est {value}.`,
    'num.place1000.feedback.overfull-place-joined': `Regroupe d’abord${NBSP}: 10 dizaines font 1 centaine, 10 unités font 1 dizaine. Ensuite, chaque position n’a qu’un chiffre.`,
  },
  'it-CH': {
    'num.numbers-1000.read.box': 'quanto',
    'num.numbers-1000.read.plus': 'più',
    'num.numbers-1000.read.equals': 'uguale',
    'num.place1000.prompt.blocks': 'Quale numero mostrano i blocchi?',
    'num.place1000.prompt.table': 'Quale numero c’è nella tabella dei valori posizionali?',
    'num.place1000.prompt.parts': 'Quale numero è {sum}?',
    'num.place1000.prompt.gap': 'Quale numero va nella casella vuota? {task}',
    'num.place1000.prompt.value': 'Quanto vale la cifra {digit} nel numero {n}?',
    'num.place1000.prompt.word': 'Scrivi il numero in cifre: {word}',
    'num.place1000.prompt.bundles':
      'Che numero è? {h, plural, =0 {} one {# centinaio, } other {# centinaia, }}{t, plural, one {# decina} other {# decine}} e {u} unità',
    'num.place1000.prompt.thousand':
      '1000 sono quante {unit, select, h {centinaia} other {decine}}?',
    'num.place1000.step.places': `Guarda le posizioni: ${IT_HTE}.`,
    'num.place1000.step.listen': `«{word}» ha ${IT_HTE}.`,
    'num.place1000.step.order':
      'Scrivi le cifre in ordine: prima le centinaia, poi le decine, poi le unità.',
    'num.place1000.step.zero':
      'Nelle {place, select, tens {decine} other {unità}} non c’è niente. La posizione vuota riceve uno 0, altrimenti le cifre scivolano nella posizione sbagliata.',
    'num.place1000.step.write': 'Quindi: {eq}',
    'num.place1000.step.split': `{n} ha ${IT_HTE}.`,
    'num.place1000.step.gap': 'Nella casella vuota va {value}: {eq}',
    'num.place1000.step.where':
      'Il {digit} sta nella posizione delle {place, select, hundreds {centinaia} tens {decine} other {unità}}.',
    'num.place1000.step.value': `Conta {place, select, hundreds {${IT_H('digit')}} tens {${IT_Z('digit')}} other {${IT_E('digit')}}}: {eq}`,
    'num.place1000.step.bundle': `{count} {place, select, tens {decine} other {unità}} sono {place, select, tens {${IT_H('big')} e ${IT_Z('rest')}} other {${IT_Z('big')} e ${IT_E('rest')}}}. Raggruppale.`,
    'num.place1000.step.thousand':
      '{unit, select, h {10 centinaia fanno 1000: {eq}} other {Un centinaio ha 10 decine. 10 centinaia hanno quindi 100 decine: {eq}}}',
    'num.place1000.hint.places': 'Conta prima le centinaia, poi le decine, poi le unità.',
    'num.place1000.hint.three': 'Disegna tre posizioni: h, da, u. Riempile in ordine.',
    'num.place1000.hint.empty': 'Una posizione è vuota. Riceve uno 0.',
    'num.place1000.hint.count': `${IT_HTE}.`,
    'num.place1000.hint.split': 'Scomponi {n} in centinaia, decine e unità.',
    'num.place1000.hint.value':
      'Una cifra nella posizione delle {place, select, hundreds {centinaia conta centinaia} tens {decine conta decine} other {unità conta unità}}.',
    'num.place1000.hint.bundle':
      'Con 10 {place, select, tens {decine fai un centinaio} other {unità fai una decina}}.',
    'num.place1000.hint.one-digit': 'In ogni posizione ci sta una sola cifra.',
    'num.place1000.hint.thousand':
      'Quante centinaia servono per fare 1000? Un centinaio ha 10 decine.',
    'num.place1000.feedback.zero-dropped':
      'Il tuo numero ha solo due cifre. {n} ne ha bisogno di tre: la posizione vuota riceve uno 0.',
    'num.place1000.feedback.written-as-heard':
      'Il tuo numero ha troppe cifre. Le centinaia hanno bisogno di una sola cifra: scrivi tutto nelle tre posizioni h, da, u.',
    'num.place1000.feedback.tens-ones-reversed':
      'Decine e unità sono scambiate. Scrivi prima le decine, poi le unità.',
    'num.place1000.feedback.digit-not-value': `La cifra è {digit}. Si chiede il suo valore: {place, select, hundreds {${IT_H('digit')}} tens {${IT_Z('digit')}} other {${IT_E('digit')}}} {digit, plural, one {fa} other {fanno}} {value}.`,
    'num.place1000.feedback.overfull-place-joined':
      'Prima raggruppa: 10 decine fanno 1 centinaio, 10 unità fanno 1 decina. Poi ogni posizione ha una sola cifra.',
  },
  en: {
    'num.numbers-1000.read.box': 'how much',
    'num.numbers-1000.read.plus': 'plus',
    'num.numbers-1000.read.equals': 'equals',
    'num.place1000.prompt.blocks': 'Which number do the blocks show?',
    'num.place1000.prompt.table': 'Which number is in the place-value table?',
    'num.place1000.prompt.parts': 'Which number is {sum}?',
    'num.place1000.prompt.gap': 'Which number goes in the empty box? {task}',
    'num.place1000.prompt.value': 'What is the digit {digit} in the number {n} worth?',
    'num.place1000.prompt.word': 'Write the number in digits: {word}',
    'num.place1000.prompt.bundles':
      'Which number is this? {h, plural, =0 {} one {# hundred, } other {# hundreds, }}{t, plural, one {# ten} other {# tens}} and {u, plural, one {# one} other {# ones}}',
    'num.place1000.prompt.thousand': '1000 is how many {unit, select, h {hundreds} other {tens}}?',
    'num.place1000.step.places': `Look at the places: ${EN_HTE}.`,
    'num.place1000.step.listen': `“{word}” has ${EN_HTE}.`,
    'num.place1000.step.order':
      'Write the digits in order: first the hundreds, then the tens, then the ones.',
    'num.place1000.step.zero':
      'There is nothing in the {place, select, tens {tens} other {ones}}. The empty place gets a 0, or the digits slide into the wrong places.',
    'num.place1000.step.write': 'So: {eq}',
    'num.place1000.step.split': `{n} has ${EN_HTE}.`,
    'num.place1000.step.gap': 'The empty box gets {value}: {eq}',
    'num.place1000.step.where':
      'The {digit} is in the {place, select, hundreds {hundreds} tens {tens} other {ones}} place.',
    'num.place1000.step.value': `It counts {place, select, hundreds {${EN_H('digit')}} tens {${EN_Z('digit')}} other {${EN_E('digit')}}}: {eq}`,
    'num.place1000.step.bundle': `{count} {place, select, tens {tens} other {ones}} are {place, select, tens {${EN_H('big')} and ${EN_Z('rest')}} other {${EN_Z('big')} and ${EN_E('rest')}}}. Bundle them.`,
    'num.place1000.step.thousand':
      '{unit, select, h {10 hundreds make 1000: {eq}} other {A hundred has 10 tens. So 10 hundreds have 100 tens: {eq}}}',
    'num.place1000.hint.places': 'Count the hundreds first, then the tens, then the ones.',
    'num.place1000.hint.three': 'Draw three places: H, T, O. Fill them in order.',
    'num.place1000.hint.empty': 'One place is empty. It gets a 0.',
    'num.place1000.hint.count': `${EN_HTE}.`,
    'num.place1000.hint.split': 'Split {n} into hundreds, tens and ones.',
    'num.place1000.hint.value':
      'A digit in the {place, select, hundreds {hundreds place counts hundreds} tens {tens place counts tens} other {ones place counts ones}}.',
    'num.place1000.hint.bundle':
      'Make 10 {place, select, tens {tens into one hundred} other {ones into one ten}}.',
    'num.place1000.hint.one-digit': 'Each place holds only one digit.',
    'num.place1000.hint.thousand': 'How many hundreds make 1000? A hundred has 10 tens.',
    'num.place1000.feedback.zero-dropped':
      'Your number has only two digits. {n} needs three: the empty place gets a 0.',
    'num.place1000.feedback.written-as-heard':
      'Your number has too many digits. The hundreds need only one digit: write everything in the three places H, T, O.',
    'num.place1000.feedback.tens-ones-reversed':
      'The tens and the ones are swapped. Write the tens first, then the ones.',
    'num.place1000.feedback.digit-not-value': `The digit is {digit}. The question is its value: {place, select, hundreds {${EN_H('digit')}} tens {${EN_Z('digit')}} other {${EN_E('digit')}}} {digit, plural, one {is} other {are}} {value}.`,
    'num.place1000.feedback.overfull-place-joined':
      'Bundle first: 10 tens make 1 hundred, 10 ones make 1 ten. Then each place has only one digit.',
  },
  rm: {
    'num.numbers-1000.read.box': 'quant',
    'num.numbers-1000.read.plus': 'plus',
    'num.numbers-1000.read.equals': 'egual',
    'num.place1000.prompt.blocks': 'Tge dumber mussan ils blocs?',
    'num.place1000.prompt.table': 'Tge dumber stat en la tabella da las posiziuns?',
    'num.place1000.prompt.parts': 'Tge dumber è {sum}?',
    'num.place1000.prompt.gap': 'Tge dumber tutga en il champ vid? {task}',
    'num.place1000.prompt.value': 'Quant vala la cifra {digit} en il dumber {n}?',
    'num.place1000.prompt.word': 'Scriva il dumber cun cifras: {word}',
    'num.place1000.prompt.bundles':
      'Tge dumber è quai? {h, plural, =0 {} one {# tschientaner, } other {# tschientaners, }}{t, plural, one {# diescher} other {# dieschers}} e {u, plural, one {# unitad} other {# unitads}}',
    'num.place1000.prompt.thousand':
      '1000 èn quants {unit, select, h {tschientaners} other {dieschers}}?',
    'num.place1000.step.places': `Guarda las posiziuns: ${RM_HTE}.`,
    'num.place1000.step.listen': `«{word}» ha ${RM_HTE}.`,
    'num.place1000.step.order':
      'Scriva las cifras en urden: l’emprim ils tschientaners, lura ils dieschers, lura las unitads.',
    'num.place1000.step.zero':
      'Tar {place, select, tens {ils dieschers} other {las unitads}} na hai nagut. La posiziun vida survegn ina 0, uschiglio sglischan las cifras en la posiziun sbagliada.',
    'num.place1000.step.write': 'Pia: {eq}',
    'num.place1000.step.split': `{n} ha ${RM_HTE}.`,
    'num.place1000.step.gap': 'En il champ vid tutga {value}: {eq}',
    'num.place1000.step.where':
      'La {digit} stat en la posiziun dals {place, select, hundreds {tschientaners} tens {dieschers} other {unitads}}.',
    'num.place1000.step.value': `Ella dumbra {place, select, hundreds {${RM_H('digit')}} tens {${RM_Z('digit')}} other {${RM_E('digit')}}}: {eq}`,
    'num.place1000.step.bundle': `{count} {place, select, tens {dieschers} other {unitads}} èn {place, select, tens {${RM_H('big')} e ${RM_Z('rest')}} other {${RM_Z('big')} e ${RM_E('rest')}}}. Fa fasch.`,
    'num.place1000.step.thousand':
      '{unit, select, h {10 tschientaners fan 1000: {eq}} other {In tschientaner ha 10 dieschers. 10 tschientaners han pia 100 dieschers: {eq}}}',
    'num.place1000.hint.places':
      'Dumbra l’emprim ils tschientaners, lura ils dieschers, lura las unitads.',
    'num.place1000.hint.three': 'Dissegna trais posiziuns: T, D, U. Emplenescha ellas en urden.',
    'num.place1000.hint.empty': 'Ina posiziun è vida. Ella survegn ina 0.',
    'num.place1000.hint.count': `${RM_HTE}.`,
    'num.place1000.hint.split': 'Decumpona {n} en tschientaners, dieschers ed unitads.',
    'num.place1000.hint.value':
      'Ina cifra en la posiziun dals {place, select, hundreds {tschientaners dumbra tschientaners} tens {dieschers dumbra dieschers} other {unitads dumbra unitads}}.',
    'num.place1000.hint.bundle':
      'Fa da 10 {place, select, tens {dieschers in tschientaner} other {unitads in diescher}}.',
    'num.place1000.hint.one-digit': 'En mintga posiziun ha plaz mo ina cifra.',
    'num.place1000.hint.thousand':
      'Quants tschientaners dovri per 1000? In tschientaner ha 10 dieschers.',
    'num.place1000.feedback.zero-dropped':
      'Tes dumber ha mo duas cifras. {n} dovra trais: La posiziun vida survegn ina 0.',
    'num.place1000.feedback.written-as-heard':
      'Tes dumber ha memia bleras cifras. Ils tschientaners dovran mo ina cifra: Scriva tut en las trais posiziuns T, D, U.',
    'num.place1000.feedback.tens-ones-reversed':
      'Dieschers ed unitads èn barattads. Scriva l’emprim ils dieschers, lura las unitads.',
    'num.place1000.feedback.digit-not-value': `La cifra è {digit}. Dumandada è sia valur: {place, select, hundreds {${RM_H('digit')}} tens {${RM_Z('digit')}} other {${RM_E('digit')}}} {digit, plural, one {è} other {èn}} {value}.`,
    'num.place1000.feedback.overfull-place-joined':
      'Fa l’emprim fasch: 10 dieschers fan 1 tschientaner, 10 unitads fan 1 diescher. Lura ha mintga posiziun mo ina cifra.',
  },
}
