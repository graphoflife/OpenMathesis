/**
 * Messages of eq.try (theory.md sections 5, 8 E and 9). Year 6: short
 * sentences, "Probieren mit System". Romansh is AI-written and unreviewed (G4).
 */
import type { Messages } from '@openmathesis/pack-sdk'
import { NBSP, NNBSP } from '@openmathesis/pack-sdk'

export const tryMessages: Messages = {
  'de-CH': {
    'eq.try.prompt': 'Welche Zahl passt für {x}? {eq}',
    'eq.try.prompt.natural': 'Welche natürliche Zahl passt für {x}? {eq}',
    'eq.try.prompt.choose': 'Welche Zahl löst die Gleichung {eq}? Setze ein und prüfe.',
    'eq.try.step.undo': 'Rechne rückwärts: {calc}.',
    'eq.try.step.inner': 'Rechne rückwärts. Zuerst den Wert von {inner}: {calc}.',
    'eq.try.step.last': 'Dann {x}: {calc}.',
    'eq.try.step.check-each': 'Setze die Zahlen der Reihe nach für {x} ein.',
    'eq.try.step.try-one':
      'Mit {xv}: {calc}, {res, select, small {zu klein} big {zu gross} other {das stimmt}}.',
    'eq.try.step.try-two':
      'Mit {xv}: links {left}, rechts {right}, {res, select, small {links ist kleiner} big {links ist grösser} other {beide Seiten sind gleich}}.',
    'eq.try.step.start':
      'Probiere mit System: Beginne mit 10. Ist das Ergebnis zu klein, nimm eine grössere Zahl, sonst eine kleinere.',
    'eq.try.step.found': 'Die Lösung ist {sol}.',
    'eq.try.hint.undo':
      'Rechne rückwärts: Mache die Rechnungen in umgekehrter Reihenfolge rückgängig.',
    'eq.try.hint.which': 'Welche Zahl macht {eq} wahr? Rechne mit der Gegenoperation.',
    'eq.try.hint.inner': 'Wie gross muss {inner} sein, damit {eq} stimmt?',
    'eq.try.hint.try':
      'Setze eine Zahl für {x} ein und rechne. Zu klein? Nimm eine grössere Zahl. Zu gross? Nimm eine kleinere.',
    'eq.try.feedback.same-operation':
      'Probe mit {wrong}: {check}, nicht {target}. Rechne rückwärts mit der Gegenoperation.',
    'eq.try.feedback.same-operation-divide':
      'Hier wurde {x} durch {a} geteilt. Rückwärts rechnest du mal {a}.',
    'eq.try.feedback.last-step-only':
      '{wrong} ist der Wert von {inner}, noch nicht von {x}. Mache auch die Multiplikation rückgängig.',
    'eq.try.feedback.undo-wrong-order':
      'Probe mit {wrong}: {check}, nicht {target}. Rückwärts heisst: Mache zuerst die letzte Rechnung rückgängig, also zuerst plus oder minus, dann das Mal.',
    'eq.try.feedback.left-to-right':
      'Punkt vor Strich: {check}, nicht {target}. Rechne bei der Probe zuerst das Produkt.',
    'eq.try.lesson.explain':
      'Probieren mit System: Setze eine Zahl für {x} ein und rechne. Bei {eq} gibt {low} zu wenig und {high} zu viel. Die Lösung liegt dazwischen: {hit}.',
    'eq.try.lesson.undo':
      'Kommt {x} nur einmal vor, geht es schneller: Rechne rückwärts. Bei {eq} zuerst {first}, dann {second}.',
  },
  'fr-CH': {
    'eq.try.prompt': `Quel nombre convient pour {x}${NNBSP}? {eq}`,
    'eq.try.prompt.natural': `Quel nombre naturel convient pour {x}${NNBSP}? {eq}`,
    'eq.try.prompt.choose': `Quel nombre est solution de l’équation {eq}${NNBSP}? Remplace et vérifie.`,
    'eq.try.step.undo': `Calcule à rebours${NBSP}: {calc}.`,
    'eq.try.step.inner': `Calcule à rebours. D’abord la valeur de {inner}${NBSP}: {calc}.`,
    'eq.try.step.last': `Puis {x}${NBSP}: {calc}.`,
    'eq.try.step.check-each': 'Remplace {x} par les nombres, l’un après l’autre.',
    'eq.try.step.try-one': `Avec {xv}${NBSP}: {calc}, {res, select, small {trop petit} big {trop grand} other {c’est juste}}.`,
    'eq.try.step.try-two': `Avec {xv}${NBSP}: à gauche {left}, à droite {right}, {res, select, small {la gauche est plus petite} big {la gauche est plus grande} other {les deux membres sont égaux}}.`,
    'eq.try.step.start': `Essaie avec méthode${NBSP}: commence par 10. Si le résultat est trop petit, prends un nombre plus grand, sinon un plus petit.`,
    'eq.try.step.found': 'La solution est {sol}.',
    'eq.try.hint.undo': `Calcule à rebours${NBSP}: annule les opérations dans l’ordre inverse.`,
    'eq.try.hint.which': `Quel nombre rend {eq} vraie${NNBSP}? Utilise l’opération inverse.`,
    'eq.try.hint.inner': `Combien doit valoir {inner} pour que {eq} soit juste${NNBSP}?`,
    'eq.try.hint.try': `Remplace {x} par un nombre et calcule. Trop petit${NNBSP}? Prends un nombre plus grand. Trop grand${NNBSP}? Prends-en un plus petit.`,
    'eq.try.feedback.same-operation': `Vérifie avec {wrong}${NBSP}: {check}, et non {target}. Calcule à rebours avec l’opération inverse.`,
    'eq.try.feedback.same-operation-divide':
      'Ici, {x} a été divisé par {a}. À rebours, tu multiplies par {a}.',
    'eq.try.feedback.last-step-only':
      '{wrong} est la valeur de {inner}, pas encore celle de {x}. Annule aussi la multiplication.',
    'eq.try.feedback.undo-wrong-order': `Vérifie avec {wrong}${NBSP}: {check}, et non {target}. À rebours, on annule d’abord la dernière opération${NBSP}: d’abord le plus ou le moins, puis la multiplication.`,
    'eq.try.feedback.left-to-right': `La multiplication d’abord${NBSP}: {check}, et non {target}. Dans la vérification, calcule d’abord le produit.`,
    'eq.try.lesson.explain': `Essayer avec méthode${NBSP}: remplace {x} par un nombre et calcule. Pour {eq}, {low} donne trop peu et {high} trop. La solution se trouve entre les deux${NBSP}: {hit}.`,
    'eq.try.lesson.undo': `Si {x} n’apparaît qu’une fois, c’est plus rapide${NBSP}: calcule à rebours. Pour {eq}, d’abord {first}, puis {second}.`,
  },
  'it-CH': {
    'eq.try.prompt': 'Quale numero va bene per {x}? {eq}',
    'eq.try.prompt.natural': 'Quale numero naturale va bene per {x}? {eq}',
    'eq.try.prompt.choose': 'Quale numero risolve l’equazione {eq}? Sostituisci e verifica.',
    'eq.try.step.undo': 'Calcola a ritroso: {calc}.',
    'eq.try.step.inner': 'Calcola a ritroso. Prima il valore di {inner}: {calc}.',
    'eq.try.step.last': 'Poi {x}: {calc}.',
    'eq.try.step.check-each': 'Sostituisci {x} con i numeri, uno dopo l’altro.',
    'eq.try.step.try-one':
      'Con {xv}: {calc}, {res, select, small {troppo piccolo} big {troppo grande} other {è giusto}}.',
    'eq.try.step.try-two':
      'Con {xv}: a sinistra {left}, a destra {right}, {res, select, small {la sinistra è più piccola} big {la sinistra è più grande} other {i due membri sono uguali}}.',
    'eq.try.step.start':
      'Prova con metodo: comincia con 10. Se il risultato è troppo piccolo, prendi un numero più grande, altrimenti uno più piccolo.',
    'eq.try.step.found': 'La soluzione è {sol}.',
    'eq.try.hint.undo': 'Calcola a ritroso: annulla le operazioni in ordine inverso.',
    'eq.try.hint.which': 'Quale numero rende vera {eq}? Usa l’operazione inversa.',
    'eq.try.hint.inner': 'Quanto deve valere {inner} perché {eq} sia giusta?',
    'eq.try.hint.try':
      'Sostituisci {x} con un numero e calcola. Troppo piccolo? Prendi un numero più grande. Troppo grande? Prendine uno più piccolo.',
    'eq.try.feedback.same-operation':
      'Verifica con {wrong}: {check}, non {target}. Calcola a ritroso con l’operazione inversa.',
    'eq.try.feedback.same-operation-divide':
      'Qui {x} è stato diviso per {a}. A ritroso moltiplichi per {a}.',
    'eq.try.feedback.last-step-only':
      '{wrong} è il valore di {inner}, non ancora quello di {x}. Annulla anche la moltiplicazione.',
    'eq.try.feedback.undo-wrong-order':
      'Verifica con {wrong}: {check}, non {target}. A ritroso si annulla prima l’ultima operazione: prima il più o il meno, poi la moltiplicazione.',
    'eq.try.feedback.left-to-right':
      'Prima la moltiplicazione: {check}, non {target}. Nella verifica calcola prima il prodotto.',
    'eq.try.lesson.explain':
      'Provare con metodo: sostituisci {x} con un numero e calcola. Per {eq}, {low} dà troppo poco e {high} troppo. La soluzione sta in mezzo: {hit}.',
    'eq.try.lesson.undo':
      'Se {x} compare una volta sola, si fa prima: calcola a ritroso. Per {eq} prima {first}, poi {second}.',
  },
  en: {
    'eq.try.prompt': 'Which number fits for {x}? {eq}',
    'eq.try.prompt.natural': 'Which whole number fits for {x}? {eq}',
    'eq.try.prompt.choose': 'Which number solves the equation {eq}? Put it in and check.',
    'eq.try.step.undo': 'Work backwards: {calc}.',
    'eq.try.step.inner': 'Work backwards. First the value of {inner}: {calc}.',
    'eq.try.step.last': 'Then {x}: {calc}.',
    'eq.try.step.check-each': 'Put the numbers in for {x}, one after the other.',
    'eq.try.step.try-one':
      'With {xv}: {calc}, {res, select, small {too small} big {too big} other {that is right}}.',
    'eq.try.step.try-two':
      'With {xv}: on the left {left}, on the right {right}, {res, select, small {the left is smaller} big {the left is bigger} other {both sides are equal}}.',
    'eq.try.step.start':
      'Try with a system: start with 10. If the result is too small, take a bigger number, otherwise a smaller one.',
    'eq.try.step.found': 'The solution is {sol}.',
    'eq.try.hint.undo': 'Work backwards: undo the operations in reverse order.',
    'eq.try.hint.which': 'Which number makes {eq} true? Use the opposite operation.',
    'eq.try.hint.inner': 'How big must {inner} be so that {eq} is true?',
    'eq.try.hint.try':
      'Put a number in for {x} and work it out. Too small? Take a bigger number. Too big? Take a smaller one.',
    'eq.try.feedback.same-operation':
      'Check with {wrong}: {check}, not {target}. Work backwards with the opposite operation.',
    'eq.try.feedback.same-operation-divide':
      'Here {x} was divided by {a}. Backwards, you multiply by {a}.',
    'eq.try.feedback.last-step-only':
      '{wrong} is the value of {inner}, not yet of {x}. Undo the multiplication as well.',
    'eq.try.feedback.undo-wrong-order':
      'Check with {wrong}: {check}, not {target}. Working backwards means undoing the last operation first: first the plus or minus, then the times.',
    'eq.try.feedback.left-to-right':
      'Multiplication first: {check}, not {target}. When you check, work out the product first.',
    'eq.try.lesson.explain':
      'Trying with a system: put a number in for {x} and work it out. For {eq}, {low} gives too little and {high} too much. The solution lies in between: {hit}.',
    'eq.try.lesson.undo':
      'If {x} appears only once, it is quicker to work backwards. For {eq} first {first}, then {second}.',
  },
  rm: {
    'eq.try.prompt': 'Tge dumber va per {x}? {eq}',
    'eq.try.prompt.natural': 'Tge dumber natiral va per {x}? {eq}',
    'eq.try.prompt.choose': 'Tge dumber schlia l’equaziun {eq}? Remplazza e verifitgescha.',
    'eq.try.step.undo': 'Quinta enavos: {calc}.',
    'eq.try.step.inner': 'Quinta enavos. L’emprim la valur da {inner}: {calc}.',
    'eq.try.step.last': 'Lura {x}: {calc}.',
    'eq.try.step.check-each': 'Remplazza {x} cun ils dumbers, in suenter l’auter.',
    'eq.try.step.try-one':
      'Cun {xv}: {calc}, {res, select, small {memia pitschen} big {memia grond} other {quai è correct}}.',
    'eq.try.step.try-two':
      'Cun {xv}: a sanestra {left}, a dretga {right}, {res, select, small {la vart sanestra è pli pitschna} big {la vart sanestra è pli gronda} other {omaduas varts èn eguals}}.',
    'eq.try.step.start':
      'Emprova cun sistem: Cumenza cun 10. Sch’il resultat è memia pitschen, prenda in dumber pli grond, uschiglio in pli pitschen.',
    'eq.try.step.found': 'La soluziun è {sol}.',
    'eq.try.hint.undo': 'Quinta enavos: Fa ils quints en la successiun inversa.',
    'eq.try.hint.which': 'Tge dumber fa vair {eq}? Quinta cun l’operaziun cuntraria.',
    'eq.try.hint.inner': 'Quant grond sto {inner} esser, per che {eq} stettia?',
    'eq.try.hint.try':
      'Remplazza {x} cun in dumber e quinta. Memia pitschen? Prenda in dumber pli grond. Memia grond? Prenda in pli pitschen.',
    'eq.try.feedback.same-operation':
      'Prova cun {wrong}: {check}, betg {target}. Quinta enavos cun l’operaziun cuntraria.',
    'eq.try.feedback.same-operation-divide':
      'Qua è {x} vegnì dividì tras {a}. Enavos multiplitgeschas ti cun {a}.',
    'eq.try.feedback.last-step-only':
      '{wrong} è la valur da {inner}, anc betg da {x}. Fa era la multiplicaziun enavos.',
    'eq.try.feedback.undo-wrong-order':
      'Prova cun {wrong}: {check}, betg {target}. Enavos vul dir: L’emprim l’ultim quint, pia l’emprim plus u minus, lura la giada.',
    'eq.try.feedback.left-to-right':
      'L’emprim la multiplicaziun: {check}, betg {target}. Quinta tar la prova l’emprim il product.',
    'eq.try.lesson.explain':
      'Empruvar cun sistem: Remplazza {x} cun in dumber e quinta. Tar {eq} dat {low} memia pauc e {high} memia bler. La soluziun è tranteren: {hit}.',
    'eq.try.lesson.undo':
      'Sche {x} cumpara mo ina giada, vai pli svelt: Quinta enavos. Tar {eq} l’emprim {first}, lura {second}.',
  },
}
