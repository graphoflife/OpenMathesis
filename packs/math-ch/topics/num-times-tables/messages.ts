/**
 * Messages of the topic num.times-tables (vocabulary: theory.md section 9).
 * Keys `num.mul.*` are shared by num.mul.core and num.mul.facts.
 * Romansh is AI-written and unreviewed (gate G4).
 */
import type { Messages } from '@openmathesis/pack-sdk'
import { NBSP, NNBSP } from '../../src/lib.ts'

export const messages: Messages = {
  'de-CH': {
    'num.mul.prompt.missing': 'Welche Zahl fehlt? {eq}',
    'num.mul.prompt.missing.spoken':
      '{missing, select, a {Welche Zahl mal {b} gibt {p}?} other {{a} mal welche Zahl gibt {p}?}}',
    'num.mul.step.one':
      '{a, plural, one {Eine Gruppe mit {b}} other {# Gruppen mit je {b}}}: Das sind {p}.',
    'num.mul.step.ten': 'Mal 10 gibt Zehner: {k} Zehner sind {p}.',
    'num.mul.step.twice': '{fact} ist das Doppelte von {k}: {eq}',
    'num.mul.step.half': '{fact} ist die Hälfte von {ten}. {tenEq}, die Hälfte davon ist {p}.',
    'num.mul.step.split': 'Nutze Kernaufgaben: {eq}',
    'num.mul.step.split-double': '{fact} ist das Doppelte von {half}.',
    'num.mul.step.core': 'Kernaufgabe: {eq}',
    'num.mul.step.add': 'Zähle zusammen: {eq}',
    'num.mul.step.subtract': 'Ziehe ab: {eq}',
    'num.mul.step.double': 'Verdopple: {eq}',
    'num.mul.step.try': 'Beginne bei einer Kernaufgabe: {eq}',
    'num.mul.step.more':
      '{p} ist mehr als {P}: {eq}. Das ist {r, plural, one {einmal {y}} other {# mal {y}}} mehr.',
    'num.mul.step.less':
      '{p} ist weniger als {P}: {eq}. Das ist {r, plural, one {einmal {y}} other {# mal {y}}} weniger.',
    'num.mul.step.halve': 'Die Hälfte von {p} ist {x}, denn {eq}.',
    'num.mul.step.tens-missing': '{p} sind {x} Zehner.',
    'num.mul.step.missing-result': 'Also {eq}. Die fehlende Zahl ist {x}.',
    'num.mul.hint.groups':
      '{fact} heisst: {a, plural, one {eine Gruppe mit {b}} other {# Gruppen mit je {b}}}.',
    'num.mul.hint.ten': 'Denke in Zehnern: {k} Zehner.',
    'num.mul.hint.twice': 'Verdopple {k}.',
    'num.mul.hint.half': 'Rechne zuerst {ten}. Nimm davon die Hälfte.',
    'num.mul.hint.derive': 'Leite die Aufgabe von einer Kernaufgabe ab: mal 2, mal 5 oder mal 10.',
    'num.mul.hint.start': 'Beginne mit {eq}.',
    'num.mul.hint.row': 'Welche Zahl mal {y} gibt {p}? Gehe die Reihe mit {y} durch.',
    'num.mul.hint.halve': 'Nimm die Hälfte von {p}.',
    'num.mul.hint.tens-missing': 'Wie viele Zehner sind {p}?',
    'num.mul.feedback.neighbour':
      'Das ist das Ergebnis einer Nachbaraufgabe. Prüfe mit Kernaufgaben: {eq}',
    'num.mul.feedback.added':
      'Du hast addiert. {fact} heisst {a} Gruppen mit je {b}, nicht {a} plus {b}.',
    'num.mul.feedback.off-by-one':
      'Knapp daneben. Rechne zur Probe deine Zahl mal {y}. Gibt das {p}?',
    'num.mul.feedback.count':
      'Knapp daneben: Beim Zählen ist ein Schritt zu viel oder zu wenig. {fact} sind genau {k} Schritte zu {s}.',
    'num.mul.core.lesson.explain':
      'Kernaufgaben helfen bei allen anderen Aufgaben. Mal 2 heisst verdoppeln. Mal 10 gibt Zehner. Mal 5 ist die Hälfte von mal 10: {ten}, also {five}. Auch Quadratzahlen wie {square} sind Kernaufgaben.',
    'num.mul.facts.lesson.explain':
      'Eine schwierige Aufgabe wie {fact} leitest du von Kernaufgaben ab. Zerlege 7 in 5 und 2: {first} und {second}. Zusammen: {sum}.',
  },
  'fr-CH': {
    'num.mul.prompt.missing': `Quel nombre manque${NNBSP}? {eq}`,
    'num.mul.prompt.missing.spoken': `{missing, select, a {Quel nombre fois {b} donne {p}${NNBSP}?} other {{a} fois quel nombre donne {p}${NNBSP}?}}`,
    'num.mul.step.one': `{a, plural, one {Un groupe de {b}} other {# groupes de {b}}}${NBSP}: cela fait {p}.`,
    'num.mul.step.ten': `Multiplier par 10 donne des dizaines${NBSP}: {k} dizaines font {p}.`,
    'num.mul.step.twice': `{fact}, c’est le double de {k}${NBSP}: {eq}`,
    'num.mul.step.half':
      '{fact}, c’est la moitié de {ten}. {tenEq}, et la moitié de ce nombre est {p}.',
    'num.mul.step.split': `Utilise des calculs de base${NBSP}: {eq}`,
    'num.mul.step.split-double': '{fact}, c’est le double de {half}.',
    'num.mul.step.core': `Calcul de base${NBSP}: {eq}`,
    'num.mul.step.add': `Additionne${NBSP}: {eq}`,
    'num.mul.step.subtract': `Soustrais${NBSP}: {eq}`,
    'num.mul.step.double': `Calcule le double${NBSP}: {eq}`,
    'num.mul.step.try': `Pars d’un calcul de base${NBSP}: {eq}`,
    'num.mul.step.more': `{p} est plus grand que {P}${NBSP}: {eq}. C’est {r, plural, one {une fois {y}} other {# fois {y}}} de plus.`,
    'num.mul.step.less': `{p} est plus petit que {P}${NBSP}: {eq}. C’est {r, plural, one {une fois {y}} other {# fois {y}}} de moins.`,
    'num.mul.step.halve': 'La moitié de {p} est {x}, car {eq}.',
    'num.mul.step.tens-missing':
      '{p}, {x, plural, one {c’est une dizaine} other {ce sont # dizaines}}.',
    'num.mul.step.missing-result': 'Donc {eq}. Le nombre qui manque est {x}.',
    'num.mul.hint.groups':
      '{fact}, c’est {a, plural, one {un groupe de {b}} other {# groupes de {b}}}.',
    'num.mul.hint.ten': `Pense en dizaines${NBSP}: {k} dizaines.`,
    'num.mul.hint.twice': 'Calcule le double de {k}.',
    'num.mul.hint.half': 'Calcule d’abord {ten}. Prends-en la moitié.',
    'num.mul.hint.derive': `Pars d’un calcul de base${NBSP}: fois 2, fois 5 ou fois 10.`,
    'num.mul.hint.start': 'Commence par {eq}.',
    'num.mul.hint.row': `Quel nombre fois {y} donne {p}${NNBSP}? Parcours le livret de {y}.`,
    'num.mul.hint.halve': 'Prends la moitié de {p}.',
    'num.mul.hint.tens-missing': `Combien de dizaines y a-t-il dans {p}${NNBSP}?`,
    'num.mul.feedback.neighbour': `C’est le résultat d’un calcul voisin. Vérifie avec des calculs de base${NBSP}: {eq}`,
    'num.mul.feedback.added':
      'Tu as additionné. {fact}, c’est {a} groupes de {b}, pas {a} plus {b}.',
    'num.mul.feedback.off-by-one': `Presque. Pour vérifier, calcule ton nombre fois {y}. Est-ce que cela donne {p}${NNBSP}?`,
    'num.mul.feedback.count': `Presque${NBSP}: en comptant, tu as fait un bond de trop ou de moins. {fact}, ce sont exactement {k} bonds de {s}.`,
    'num.mul.core.lesson.explain': `Les calculs de base aident pour tous les autres calculs. Fois 2, c’est doubler. Fois 10 donne des dizaines. Fois 5, c’est la moitié de fois 10${NBSP}: {ten}, donc {five}. Les nombres carrés comme {square} sont aussi des calculs de base.`,
    'num.mul.facts.lesson.explain': `Un calcul difficile comme {fact} se déduit de calculs de base. Décompose 7 en 5 et 2${NBSP}: {first} et {second}. Ensemble${NBSP}: {sum}.`,
  },
  'it-CH': {
    'num.mul.prompt.missing': 'Quale numero manca? {eq}',
    'num.mul.prompt.missing.spoken':
      '{missing, select, a {Quale numero per {b} fa {p}?} other {{a} per quale numero fa {p}?}}',
    'num.mul.step.one':
      '{a, plural, one {Un gruppo da {b}} other {# gruppi da {b}}}: in tutto sono {p}.',
    'num.mul.step.ten': 'Moltiplicare per 10 dà decine: {k} decine sono {p}.',
    'num.mul.step.twice': '{fact} è il doppio di {k}: {eq}',
    'num.mul.step.half': '{fact} è la metà di {ten}. {tenEq}, e la metà è {p}.',
    'num.mul.step.split': 'Usa i calcoli di base: {eq}',
    'num.mul.step.split-double': '{fact} è il doppio di {half}.',
    'num.mul.step.core': 'Calcolo di base: {eq}',
    'num.mul.step.add': 'Addiziona: {eq}',
    'num.mul.step.subtract': 'Sottrai: {eq}',
    'num.mul.step.double': 'Raddoppia: {eq}',
    'num.mul.step.try': 'Parti da un calcolo di base: {eq}',
    'num.mul.step.more':
      '{p} è più di {P}: {eq}. Sono {r, plural, one {una volta {y}} other {# volte {y}}} in più.',
    'num.mul.step.less':
      '{p} è meno di {P}: {eq}. Sono {r, plural, one {una volta {y}} other {# volte {y}}} in meno.',
    'num.mul.step.halve': 'La metà di {p} è {x}, perché {eq}.',
    'num.mul.step.tens-missing': '{p} sono {x, plural, one {una decina} other {# decine}}.',
    'num.mul.step.missing-result': 'Quindi {eq}. Il numero mancante è {x}.',
    'num.mul.hint.groups':
      '{fact} vuol dire {a, plural, one {un gruppo da {b}} other {# gruppi da {b}}}.',
    'num.mul.hint.ten': 'Pensa in decine: {k} decine.',
    'num.mul.hint.twice': 'Raddoppia {k}.',
    'num.mul.hint.half': 'Calcola prima {ten}. Poi prendi la metà.',
    'num.mul.hint.derive': 'Parti da un calcolo di base: per 2, per 5 o per 10.',
    'num.mul.hint.start': 'Comincia con {eq}.',
    'num.mul.hint.row': 'Quale numero per {y} fa {p}? Pensa alla tabellina con {y}.',
    'num.mul.hint.halve': 'Prendi la metà di {p}.',
    'num.mul.hint.tens-missing': 'Quante decine ci sono in {p}?',
    'num.mul.feedback.neighbour':
      'Questo è il risultato di un calcolo vicino. Controlla con i calcoli di base: {eq}',
    'num.mul.feedback.added':
      'Hai addizionato. {fact} vuol dire {a} gruppi da {b}, non {a} più {b}.',
    'num.mul.feedback.off-by-one': 'Quasi. Per controllare, calcola il tuo numero per {y}. Fa {p}?',
    'num.mul.feedback.count':
      'Quasi: contando hai fatto un salto in più o in meno. {fact} sono esattamente {k} salti da {s}.',
    'num.mul.core.lesson.explain':
      'I calcoli di base aiutano in tutti gli altri calcoli. Per 2 vuol dire raddoppiare. Per 10 dà decine. Per 5 è la metà di per 10: {ten}, quindi {five}. Anche i numeri quadrati come {square} sono calcoli di base.',
    'num.mul.facts.lesson.explain':
      'Un calcolo difficile come {fact} si ricava dai calcoli di base. Scomponi 7 in 5 e 2: {first} e {second}. Insieme: {sum}.',
  },
  en: {
    'num.mul.prompt.missing': 'Which number is missing? {eq}',
    'num.mul.prompt.missing.spoken':
      '{missing, select, a {What times {b} makes {p}?} other {{a} times what makes {p}?}}',
    'num.mul.step.one':
      '{a, plural, one {One group of {b}} other {# groups of {b}}}: that makes {p}.',
    'num.mul.step.ten': 'Times 10 gives tens: {k} tens are {p}.',
    'num.mul.step.twice': '{fact} is double {k}: {eq}',
    'num.mul.step.half': '{fact} is half of {ten}. {tenEq}, and half of that is {p}.',
    'num.mul.step.split': 'Use core facts: {eq}',
    'num.mul.step.split-double': '{fact} is double {half}.',
    'num.mul.step.core': 'Core fact: {eq}',
    'num.mul.step.add': 'Add: {eq}',
    'num.mul.step.subtract': 'Subtract: {eq}',
    'num.mul.step.double': 'Double it: {eq}',
    'num.mul.step.try': 'Start from a core fact: {eq}',
    'num.mul.step.more':
      '{p} is more than {P}: {eq}. That is {r, plural, one {one {y}} other {# times {y}}} more.',
    'num.mul.step.less':
      '{p} is less than {P}: {eq}. That is {r, plural, one {one {y}} other {# times {y}}} less.',
    'num.mul.step.halve': 'Half of {p} is {x}, because {eq}.',
    'num.mul.step.tens-missing': '{p} is {x, plural, one {one ten} other {# tens}}.',
    'num.mul.step.missing-result': 'So {eq}. The missing number is {x}.',
    'num.mul.hint.groups':
      '{fact} means {a, plural, one {one group of {b}} other {# groups of {b}}}.',
    'num.mul.hint.ten': 'Think in tens: {k} tens.',
    'num.mul.hint.twice': 'Double {k}.',
    'num.mul.hint.half': 'Work out {ten} first. Then take half of it.',
    'num.mul.hint.derive': 'Use a core fact: times 2, times 5 or times 10.',
    'num.mul.hint.start': 'Start with {eq}.',
    'num.mul.hint.row': 'What times {y} makes {p}? Go through the {y} times table.',
    'num.mul.hint.halve': 'Take half of {p}.',
    'num.mul.hint.tens-missing': 'How many tens are in {p}?',
    'num.mul.feedback.neighbour':
      'That is the answer to a neighbouring fact. Check with core facts: {eq}',
    'num.mul.feedback.added': 'You added. {fact} means {a} groups of {b}, not {a} plus {b}.',
    'num.mul.feedback.off-by-one':
      'Nearly. To check, multiply your number by {y}. Does it make {p}?',
    'num.mul.feedback.count':
      'Nearly: when counting, you made one step too many or too few. {fact} is exactly {k} steps of {s}.',
    'num.mul.core.lesson.explain':
      'Core facts help with all the other facts. Times 2 means doubling. Times 10 gives tens. Times 5 is half of times 10: {ten}, so {five}. Square numbers such as {square} are core facts too.',
    'num.mul.facts.lesson.explain':
      'You can work out a hard fact such as {fact} from core facts. Split 7 into 5 and 2: {first} and {second}. Together: {sum}.',
  },
  rm: {
    'num.mul.prompt.missing': 'Tge dumber manca? {eq}',
    'num.mul.prompt.missing.spoken':
      '{missing, select, a {Tge dumber giadas {b} dat {p}?} other {{a} giadas tge dumber dat {p}?}}',
    'num.mul.step.one':
      '{a, plural, one {Ina gruppa da {b}} other {# gruppas da {b}}}: quai fa {p}.',
    'num.mul.step.ten': 'Giadas 10 dat dieschers: {k} dieschers èn {p}.',
    'num.mul.step.twice': '{fact} è il dubel da {k}: {eq}',
    'num.mul.step.half': '{fact} è la mesadad da {ten}. {tenEq}, e la mesadad da quai è {p}.',
    'num.mul.step.split': 'Dovra quints da basa: {eq}',
    'num.mul.step.split-double': '{fact} è il dubel da {half}.',
    'num.mul.step.core': 'Quint da basa: {eq}',
    'num.mul.step.add': 'Adda: {eq}',
    'num.mul.step.subtract': 'Subtrahescha: {eq}',
    'num.mul.step.double': 'Dubla: {eq}',
    'num.mul.step.try': 'Cumenza cun in quint da basa: {eq}',
    'num.mul.step.more':
      '{p} è dapli che {P}: {eq}. Quai è {r, plural, one {ina giada {y}} other {# giadas {y}}} dapli.',
    'num.mul.step.less':
      '{p} è main che {P}: {eq}. Quai è {r, plural, one {ina giada {y}} other {# giadas {y}}} main.',
    'num.mul.step.halve': 'La mesadad da {p} è {x}, perquai che {eq}.',
    'num.mul.step.tens-missing': '{p} èn {x, plural, one {in diescher} other {# dieschers}}.',
    'num.mul.step.missing-result': 'Pia {eq}. Il dumber che manca è {x}.',
    'num.mul.hint.groups':
      '{fact} munta {a, plural, one {ina gruppa da {b}} other {# gruppas da {b}}}.',
    'num.mul.hint.ten': 'Pensa en dieschers: {k} dieschers.',
    'num.mul.hint.twice': 'Dubla {k}.',
    'num.mul.hint.half': 'Quinta l’emprim {ten}. Prenda lura la mesadad.',
    'num.mul.hint.derive': 'Dovra in quint da basa: giadas 2, giadas 5 u giadas 10.',
    'num.mul.hint.start': 'Cumenza cun {eq}.',
    'num.mul.hint.row': 'Tge dumber giadas {y} dat {p}? Pensa a la tabella da {y}.',
    'num.mul.hint.halve': 'Prenda la mesadad da {p}.',
    'num.mul.hint.tens-missing': 'Quants dieschers èn {p}?',
    'num.mul.feedback.neighbour':
      'Quai è il resultat d’in quint vischin. Controllescha cun quints da basa: {eq}',
    'num.mul.feedback.added': 'Ti has addà. {fact} munta {a} gruppas da {b}, betg {a} plus {b}.',
    'num.mul.feedback.off-by-one':
      'Quasi. Per controllar, quinta tes dumber giadas {y}. Dat quai {p}?',
    'num.mul.feedback.count':
      'Quasi: cun dumbrar has ti fatg in pass memia bler u memia pauc. {fact} èn exactamain {k} pass da {s}.',
    'num.mul.core.lesson.explain':
      'Ils quints da basa gidan tar tut ils auters quints. Giadas 2 munta dublar. Giadas 10 dat dieschers. Giadas 5 è la mesadad da giadas 10: {ten}, pia {five}. Er ils dumbers quadrats sco {square} èn quints da basa.',
    'num.mul.facts.lesson.explain':
      'In quint difficil sco {fact} deducas ti da quints da basa. Decumpona 7 en 5 e 2: {first} e {second}. Ensemen: {sum}.',
  },
}
