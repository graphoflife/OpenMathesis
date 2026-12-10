/**
 * Messages of the topic eq.linear (vocabulary: theory.md section 9). An
 * operation (`eq.op.*`) is a sentence part used in steps, hints and feedback.
 * Romansh is AI-written and unreviewed (gate G4).
 */
import type { Messages } from '@openmathesis/pack-sdk'
import { bracketsMessages } from './messages-brackets.ts'
import { fractionsMessages } from './messages-fractions.ts'
import { lessonMessages } from './messages-lessons.ts'
import { tryMessages } from './messages-try.ts'
import { wordMessages } from './messages-word.ts'
import { mergeMessages, NBSP, NNBSP } from '@openmathesis/pack-sdk'

const equationMessages: Messages = {
  'de-CH': {
    'eq.prompt': 'Löse die Gleichung {eq}.',
    'eq.step': '{op}: {eq}',
    'eq.op.add': 'Addiere {n} auf beiden Seiten',
    'eq.op.sub': 'Subtrahiere {n} auf beiden Seiten',
    'eq.op.mul': 'Multipliziere beide Seiten mit {n}',
    'eq.op.div': 'Dividiere beide Seiten durch {n}',
    'eq.op.expand': 'Löse die Klammer auf',
    'eq.op.expand-all': 'Löse die Klammern auf',
    'eq.op.collect': 'Fasse auf jeder Seite zusammen',
    'eq.step.check-one': 'Probe: {check}. Das stimmt, also ist {sol} die Lösung.',
    'eq.step.check-two':
      'Probe: Links {left}, rechts {right}. Beide Seiten sind gleich, also ist {sol} die Lösung.',
    'eq.hint.op': '{op}.',
    'eq.onestep.hint.undo':
      'Was wurde mit {x} gemacht? Mache es rückgängig: Rechne auf beiden Seiten das Gegenteil.',
    'eq.linear.hint.goal':
      'Ziel: {x} steht allein auf einer Seite. Was du auf der einen Seite machst, machst du auch auf der anderen.',
    'eq.onestep.feedback.same-operation':
      'Probe mit {wrong}: {check}, nicht {target}. Mache die Rechnung rückgängig, statt sie zu wiederholen. {op}.',
    'eq.onestep.feedback.same-operation-divide':
      'Hier wurde {x} durch {a} dividiert. Das machst du mit Multiplizieren rückgängig. {op}.',
    'eq.onestep.feedback.coefficient-subtracted':
      '{ax} bedeutet {a} mal {x}. Darum dividierst du, statt zu subtrahieren. {op}.',
    'eq.linear.feedback.constant-sign-kept':
      'Eine Zahl wechselt nicht einfach mit dem gleichen Vorzeichen die Seite. {op}: Aus {before} wird {after}.',
    'eq.linear.feedback.variable-sign-kept':
      'Ein Term mit {x} wechselt nicht einfach mit dem gleichen Vorzeichen die Seite. {op}: Aus {before} wird {after}.',
    'eq.linear.feedback.sign-kept-general':
      'Wechselt ein Summand die Seite, so ändert sich sein Vorzeichen: Du rechnest auf beiden Seiten die Gegenoperation. Schreibe sie hinter den Strich.',
    'eq.linear.feedback.bracket-partial':
      'Die {k} vor der Klammer multipliziert jeden Summanden in der Klammer: {eq}.',
    'eq.linear.feedback.negative-divisor-sign':
      'Achte auf das Vorzeichen: Aus {before} folgt {after}, denn du dividierst durch eine negative Zahl. Einfacher geht es, wenn du den kleineren Term mit {x} subtrahierst. Dann bleibt die Zahl vor {x} positiv.',
    'eq.onestep.lesson.explain':
      'Die Waage ist im Gleichgewicht: {eq}. Nimm auf beiden Seiten {n} Gewichte weg. Die Waage bleibt im Gleichgewicht, und es bleibt {sol}.',
    'eq.linear.lesson.explain':
      'Die Waage ist im Gleichgewicht: {eq}. Was du auf einer Seite machst, machst du auch auf der anderen. Nimm auf beiden Seiten {boxes} Kisten weg, dann {weights} Gewichte. Jetzt halten {left} Kisten {right} Gewichte im Gleichgewicht. Eine Kiste wiegt also so viel wie {sol} Gewichte: {solEq}.',
  },
  'fr-CH': {
    'eq.prompt': 'Résous l’équation {eq}.',
    'eq.step': `{op}${NBSP}: {eq}`,
    'eq.op.add': 'Ajoute {n} aux deux membres',
    'eq.op.sub': 'Soustrais {n} aux deux membres',
    'eq.op.mul': 'Multiplie les deux membres par {n}',
    'eq.op.div': 'Divise les deux membres par {n}',
    'eq.op.expand': 'Développe le produit',
    'eq.op.expand-all': 'Développe les produits',
    'eq.op.collect': 'Réduis chaque membre',
    'eq.step.check-one': `Vérification${NBSP}: {check}. C’est juste, donc {sol} est la solution.`,
    'eq.step.check-two': `Vérification${NBSP}: à gauche {left}, à droite {right}. Les deux membres sont égaux, donc {sol} est la solution.`,
    'eq.hint.op': '{op}.',
    'eq.onestep.hint.undo': `Qu’a-t-on fait avec {x}${NNBSP}? Annule-le avec l’opération inverse, dans les deux membres.`,
    'eq.linear.hint.goal': `But${NBSP}: {x} seul dans un membre. Ce que tu fais dans un membre, tu le fais aussi dans l’autre.`,
    'eq.onestep.feedback.same-operation': `Vérifie avec {wrong}${NBSP}: {check}, et non {target}. Il faut annuler l’opération, pas la répéter. {op}.`,
    'eq.onestep.feedback.same-operation-divide':
      'Ici, {x} a été divisé par {a}. On annule une division en multipliant. {op}.',
    'eq.onestep.feedback.coefficient-subtracted':
      '{ax} veut dire {a} fois {x}. Il faut donc diviser, pas soustraire. {op}.',
    'eq.linear.feedback.constant-sign-kept': `Un nombre ne change pas simplement de membre en gardant son signe. {op}${NBSP}: {before} devient {after}.`,
    'eq.linear.feedback.variable-sign-kept': `Un terme en {x} ne change pas simplement de membre en gardant son signe. {op}${NBSP}: {before} devient {after}.`,
    'eq.linear.feedback.sign-kept-general': `Quand un terme change de membre, son signe change${NBSP}: tu fais l’opération inverse dans les deux membres. Écris-la après la barre.`,
    'eq.linear.feedback.bracket-partial': `Le {k} devant la parenthèse multiplie chaque terme de la parenthèse${NBSP}: {eq}.`,
    'eq.linear.feedback.negative-divisor-sign': `Attention au signe${NBSP}: de {before}, on tire {after}, car tu divises par un nombre négatif. C’est plus simple si tu soustrais le plus petit terme en {x}. Ainsi, le nombre devant {x} reste positif.`,
    'eq.onestep.lesson.explain': `La balance est en équilibre${NBSP}: {eq}. Enlève {n} poids de chaque côté. La balance reste en équilibre, et il reste {sol}.`,
    'eq.linear.lesson.explain': `La balance est en équilibre${NBSP}: {eq}. Ce que tu fais d’un côté, tu le fais aussi de l’autre. Enlève {boxes} boîtes de chaque côté, puis {weights} poids. Maintenant, {left} boîtes font équilibre à {right} poids. Une boîte pèse donc autant que {sol} poids${NBSP}: {solEq}.`,
  },
  'it-CH': {
    'eq.prompt': 'Risolvi l’equazione {eq}.',
    'eq.step': '{op}: {eq}',
    'eq.op.add': 'Aggiungi {n} a entrambi i membri',
    'eq.op.sub': 'Sottrai {n} da entrambi i membri',
    'eq.op.mul': 'Moltiplica entrambi i membri per {n}',
    'eq.op.div': 'Dividi entrambi i membri per {n}',
    'eq.op.expand': 'Togli la parentesi',
    'eq.op.expand-all': 'Togli le parentesi',
    'eq.op.collect': 'Riduci ciascun membro',
    'eq.step.check-one': 'Verifica: {check}. È giusto, quindi {sol} è la soluzione.',
    'eq.step.check-two':
      'Verifica: a sinistra {left}, a destra {right}. I due membri sono uguali, quindi {sol} è la soluzione.',
    'eq.hint.op': '{op}.',
    'eq.onestep.hint.undo':
      'Che cosa è stato fatto con {x}? Annullalo con l’operazione inversa, in entrambi i membri.',
    'eq.linear.hint.goal':
      'Obiettivo: {x} da solo in un membro. Quello che fai in un membro, lo fai anche nell’altro.',
    'eq.onestep.feedback.same-operation':
      'Verifica con {wrong}: {check}, non {target}. Devi annullare l’operazione, non ripeterla. {op}.',
    'eq.onestep.feedback.same-operation-divide':
      'Qui {x} è stato diviso per {a}. Una divisione si annulla moltiplicando. {op}.',
    'eq.onestep.feedback.coefficient-subtracted':
      '{ax} significa {a} per {x}. Quindi devi dividere, non sottrarre. {op}.',
    'eq.linear.feedback.constant-sign-kept':
      'Un numero non passa semplicemente nell’altro membro con lo stesso segno. {op}: {before} diventa {after}.',
    'eq.linear.feedback.variable-sign-kept':
      'Un termine con {x} non passa semplicemente nell’altro membro con lo stesso segno. {op}: {before} diventa {after}.',
    'eq.linear.feedback.sign-kept-general':
      'Quando un termine passa nell’altro membro, il suo segno cambia: fai l’operazione inversa in entrambi i membri. Scrivila dopo la barra.',
    'eq.linear.feedback.bracket-partial':
      'Il {k} davanti alla parentesi moltiplica ogni termine nella parentesi: {eq}.',
    'eq.linear.feedback.negative-divisor-sign':
      'Attenzione al segno: da {before} segue {after}, perché dividi per un numero negativo. È più semplice se sottrai il termine con {x} più piccolo. Così il numero davanti a {x} resta positivo.',
    'eq.onestep.lesson.explain':
      'La bilancia è in equilibrio: {eq}. Togli {n} pesi da entrambi i piatti. La bilancia resta in equilibrio e rimane {sol}.',
    'eq.linear.lesson.explain':
      'La bilancia è in equilibrio: {eq}. Quello che fai su un piatto, lo fai anche sull’altro. Togli {boxes} scatole da entrambi i piatti, poi {weights} pesi. Ora {left} scatole sono in equilibrio con {right} pesi. Una scatola pesa quindi come {sol} pesi: {solEq}.',
  },
  en: {
    'eq.prompt': 'Solve the equation {eq}.',
    'eq.step': '{op}: {eq}',
    'eq.op.add': 'Add {n} to both sides',
    'eq.op.sub': 'Subtract {n} from both sides',
    'eq.op.mul': 'Multiply both sides by {n}',
    'eq.op.div': 'Divide both sides by {n}',
    'eq.op.expand': 'Expand the bracket',
    'eq.op.expand-all': 'Expand the brackets',
    'eq.op.collect': 'Collect like terms on each side',
    'eq.step.check-one': 'Check: {check}. That is right, so {sol} is the solution.',
    'eq.step.check-two':
      'Check: on the left {left}, on the right {right}. Both sides are equal, so {sol} is the solution.',
    'eq.hint.op': '{op}.',
    'eq.onestep.hint.undo':
      'What was done to {x}? Undo it with the opposite operation on both sides.',
    'eq.linear.hint.goal':
      'Goal: {x} on its own on one side. Whatever you do to one side, you also do to the other.',
    'eq.onestep.feedback.same-operation':
      'Check with {wrong}: {check}, not {target}. Undo the operation instead of repeating it. {op}.',
    'eq.onestep.feedback.same-operation-divide':
      'Here {x} was divided by {a}. You undo dividing by multiplying. {op}.',
    'eq.onestep.feedback.coefficient-subtracted':
      '{ax} means {a} times {x}. So you divide, you do not subtract. {op}.',
    'eq.linear.feedback.constant-sign-kept':
      'A number does not just move to the other side with the same sign. {op}: {before} becomes {after}.',
    'eq.linear.feedback.variable-sign-kept':
      'A term with {x} does not just move to the other side with the same sign. {op}: {before} becomes {after}.',
    'eq.linear.feedback.sign-kept-general':
      'When a term moves to the other side, its sign changes: you do the opposite operation on both sides. Write it after the bar.',
    'eq.linear.feedback.bracket-partial':
      'The {k} in front of the bracket multiplies every term inside the bracket: {eq}.',
    'eq.linear.feedback.negative-divisor-sign':
      'Watch the sign: {before} gives {after}, because you divide by a negative number. It is easier to subtract the smaller term with {x}. Then the number in front of {x} stays positive.',
    'eq.onestep.lesson.explain':
      'The scale is balanced: {eq}. Take {n} weights off each pan. The scale stays balanced, and what is left is {sol}.',
    'eq.linear.lesson.explain':
      'The scale is balanced: {eq}. Whatever you do to one pan, you also do to the other. Take {boxes} boxes off each pan, then {weights} weights. Now {left} boxes balance {right} weights. So one box weighs as much as {sol} weights: {solEq}.',
  },
  rm: {
    'eq.prompt': 'Schlia l’equaziun {eq}.',
    'eq.step': '{op}: {eq}',
    'eq.op.add': 'Addescha {n} sin omaduas varts',
    'eq.op.sub': 'Subtrahescha {n} sin omaduas varts',
    'eq.op.mul': 'Multiplitgescha omaduas varts cun {n}',
    'eq.op.div': 'Dividescha omaduas varts tras {n}',
    'eq.op.expand': 'Dissolva la parantesa',
    'eq.op.expand-all': 'Dissolva las parantesas',
    'eq.op.collect': 'Resuma mintga vart',
    'eq.step.check-one': 'Prova: {check}. Quai è correct, pia è {sol} la soluziun.',
    'eq.step.check-two':
      'Prova: a sanestra {left}, a dretga {right}. Omaduas varts èn eguals, pia è {sol} la soluziun.',
    'eq.hint.op': '{op}.',
    'eq.onestep.hint.undo': 'Tge è vegnì fatg cun {x}? Fa il cuntrari sin omaduas varts.',
    'eq.linear.hint.goal':
      'Finamira: {x} stat sulet sin ina vart. Tge che ti fas sin ina vart, fas ti era sin l’autra.',
    'eq.onestep.feedback.same-operation':
      'Prova cun {wrong}: {check}, betg {target}. Fa il cuntrari, betg la medema operaziun. {op}.',
    'eq.onestep.feedback.same-operation-divide':
      'Qua è {x} vegnì dividì tras {a}. Il cuntrari da divider è multiplitgar. {op}.',
    'eq.onestep.feedback.coefficient-subtracted':
      '{ax} munta {a} giada {x}. Perquai dividas ti, enstagl da subtrahar. {op}.',
    'eq.linear.feedback.constant-sign-kept':
      'In dumber na mida betg simplamain la vart cun il medem segn. {op}: Ord {before} daventa {after}.',
    'eq.linear.feedback.variable-sign-kept':
      'In term cun {x} na mida betg simplamain la vart cun il medem segn. {op}: Ord {before} daventa {after}.',
    'eq.linear.feedback.sign-kept-general':
      'Sch’in summand mida la vart, mida era ses segn: Ti quintas sin omaduas varts l’operaziun cuntraria. Scriva quella suenter la stritga.',
    'eq.linear.feedback.bracket-partial':
      'Il {k} davant la parantesa multiplitgescha mintga summand en la parantesa: {eq}.',
    'eq.linear.feedback.negative-divisor-sign':
      'Fa attenziun al segn: Ord {before} resulta {after}, perquai che ti dividas tras in dumber negativ. I è pli simpel, sche ti subtraheschas il term pli pitschen cun {x}. Lura resta il dumber davant {x} positiv.',
    'eq.onestep.lesson.explain':
      'La stadera è en equiliber: {eq}. Prenda davent {n} paisas sin omaduas varts. La stadera resta en equiliber, e resta {sol}.',
    'eq.linear.lesson.explain':
      'La stadera è en equiliber: {eq}. Tge che ti fas sin ina vart, fas ti era sin l’autra. Prenda davent {boxes} scatlas sin omaduas varts, lura {weights} paisas. Ussa èn {left} scatlas en equiliber cun {right} paisas. Ina scatla paisa pia uschè bler sco {sol} paisas: {solEq}.',
  },
}

export const messages: Messages = mergeMessages(
  equationMessages,
  tryMessages,
  bracketsMessages,
  wordMessages,
  fractionsMessages,
  lessonMessages,
)
