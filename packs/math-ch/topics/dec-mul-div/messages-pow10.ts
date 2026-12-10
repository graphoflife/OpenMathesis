/** Messages of dec.pow10.basic. Romansh is AI-written and unreviewed (gate G4). */
import type { Messages } from '@openmathesis/pack-sdk'
import { unitName } from './messages-shared.ts'
import { NBSP, NNBSP } from '@openmathesis/pack-sdk'

export const pow10Messages: Messages = {
  'de-CH': {
    'dec.pow10.prompt.convert': `Wie viele ${unitName('de-CH', 'to', 'other')} sind {q}?`,
    'dec.pow10.prompt.missing': 'Welche Zahl fehlt? {eq}',
    'dec.pow10.prompt.missing.spoken':
      '{a} {op, select, times {mal} other {durch}} welche Zahl ergibt {r}?',
    'dec.pow10.prompt.operator': 'Welche Rechnung passt? {eq}',
    'dec.pow10.prompt.operator.spoken': 'Aus {a} wird {r}. Welche Rechnung passt?',
    'dec.pow10.option': '{op, select, times {· {f}} other {: {f}}}',
    'dec.pow10.step.relation':
      '1 {big} = {f} {small}. {op, select, times {Darum rechnest du mal {f}.} other {Darum rechnest du durch {f}.}}',
    'dec.pow10.step.relation.spoken': `1 ${unitName('de-CH', 'big', 'one')} sind {f} ${unitName('de-CH', 'small', 'other')}. {op, select, times {Darum rechnest du mal {f}.} other {Darum rechnest du durch {f}.}}`,
    'dec.pow10.step.shift':
      '{op, select, times {Mal {f}: Jede Ziffer wird {f}-mal so viel wert und rückt {k, plural, one {eine Stelle} other {# Stellen}} nach links.} other {Durch {f}: Jede Ziffer rückt {k, plural, one {eine Stelle} other {# Stellen}} nach rechts.}}',
    'dec.pow10.step.zeros': 'Leere Stellen bis zu den Einern füllst du mit 0: {r}.',
    'dec.pow10.step.convert-result': 'Ergebnis: {given} = {result}',
    'dec.pow10.step.convert-result.spoken': 'Ergebnis: {given} sind {result}',
    'dec.pow10.step.size':
      '{r} ist {op, select, times {grösser} other {kleiner}} als {a}. Also wird {op, select, times {multipliziert} other {dividiert}}.',
    'dec.pow10.step.moved':
      'Von {a} zu {r} rückt jede Ziffer {k, plural, one {eine Stelle} other {# Stellen}} nach {dir, select, left {links} other {rechts}}.',
    'dec.pow10.step.which':
      '{k, plural, one {Eine Stelle} other {# Stellen}} nach {op, select, times {links heisst mal {f}} other {rechts heisst durch {f}}}.',
    'dec.pow10.step.operator-result': 'Die Rechnung ist {eq}.',
    'dec.pow10.hint.left':
      'Mal 10 rückt jede Ziffer eine Stelle nach links, mal 100 zwei Stellen, mal 1000 drei.',
    'dec.pow10.hint.zeros-end':
      'Nicht einfach eine 0 anhängen. Wenn eine Stelle vor dem Punkt leer bleibt, schreibst du dort eine 0.',
    'dec.pow10.hint.right':
      'Durch 10 rückt jede Ziffer eine Stelle nach rechts, durch 100 zwei Stellen, durch 1000 drei.',
    'dec.pow10.hint.zeros-front':
      'Wenn die Einer oder Stellen nach dem Punkt leer bleiben, schreibst du dort eine 0.',
    'dec.pow10.hint.unit': 'Wie viele {small} sind 1 {big}?',
    'dec.pow10.hint.unit.spoken': `Wie viele ${unitName('de-CH', 'small', 'other')} sind 1 ${unitName('de-CH', 'big', 'one')}?`,
    'dec.pow10.hint.direction':
      'Von der grösseren zur kleineren Einheit wird die Zahl grösser: mal. Von der kleineren zur grösseren wird sie kleiner: durch.',
    'dec.pow10.hint.count': 'Vergleiche die Ziffern: Um wie viele Stellen sind sie gerückt?',
    'dec.pow10.hint.size':
      'Wird die Zahl grösser, rechnest du mal. Wird sie kleiner, rechnest du durch.',
    'dec.pow10.feedback.wrong-direction':
      '{op, select, times {Mal {f} macht die Zahl grösser. Die Ziffern rücken nach links, nicht nach rechts.} other {Durch {f} macht die Zahl kleiner. Die Ziffern rücken nach rechts, nicht nach links.}}',
    'dec.pow10.feedback.wrong-direction-unit':
      '{op, select, times {Von {from} zu {to} braucht es mehr Einheiten: Die Zahl wird grösser, also mal {f}.} other {Von {from} zu {to} braucht es weniger Einheiten: Die Zahl wird kleiner, also durch {f}.}}',
    'dec.pow10.feedback.wrong-direction-unit.spoken': `{op, select, times {Von ${unitName('de-CH', 'from', 'other')} zu ${unitName('de-CH', 'to', 'other')} braucht es mehr Einheiten: Die Zahl wird grösser, also mal {f}.} other {Von ${unitName('de-CH', 'from', 'other')} zu ${unitName('de-CH', 'to', 'other')} braucht es weniger Einheiten: Die Zahl wird kleiner, also durch {f}.}}`,
    'dec.pow10.feedback.zero-appended':
      '{wrong} ist dieselbe Zahl wie {a}: Eine 0 am Ende nach dem Punkt ändert nichts. Mal {f} rücken die Ziffern nach links.',
    'dec.pow10.feedback.no-zeros-end':
      'Die Ziffern rücken {k, plural, one {eine Stelle} other {# Stellen}}, auch wenn danach keine Ziffer mehr kommt. Leere Stellen bis zu den Einern füllst du mit 0.',
    'dec.pow10.feedback.no-zeros-front':
      'Die Ziffern rücken {k, plural, one {eine Stelle} other {# Stellen}} nach rechts. Leere Stellen bis zu den Einern füllst du mit 0.',
  },
  'fr-CH': {
    'dec.pow10.prompt.convert': `Combien de ${unitName('fr-CH', 'to', 'other')} font {q}${NNBSP}?`,
    'dec.pow10.prompt.missing': `Quel nombre manque${NNBSP}? {eq}`,
    'dec.pow10.prompt.missing.spoken': `{a} {op, select, times {fois} other {divisé par}} quel nombre donne {r}${NNBSP}?`,
    'dec.pow10.prompt.operator': `Quelle opération convient${NNBSP}? {eq}`,
    'dec.pow10.prompt.operator.spoken': `{a} devient {r}. Quelle opération convient${NNBSP}?`,
    'dec.pow10.option': '{op, select, times {· {f}} other {: {f}}}',
    'dec.pow10.step.relation':
      '1 {big} = {f} {small}. {op, select, times {Tu multiplies donc par {f}.} other {Tu divises donc par {f}.}}',
    'dec.pow10.step.relation.spoken': `1 ${unitName('fr-CH', 'big', 'one')}, c’est {f} ${unitName('fr-CH', 'small', 'other')}. {op, select, times {Tu multiplies donc par {f}.} other {Tu divises donc par {f}.}}`,
    'dec.pow10.step.shift': `{op, select, times {Fois {f}${NBSP}: chaque chiffre vaut {f} fois plus et se déplace de {k, plural, one {# rang} other {# rangs}} vers la gauche.} other {Divisé par {f}${NBSP}: chaque chiffre se déplace de {k, plural, one {# rang} other {# rangs}} vers la droite.}}`,
    'dec.pow10.step.zeros': `Les rangs vides jusqu’aux unités reçoivent un 0${NBSP}: {r}.`,
    'dec.pow10.step.convert-result': `Résultat${NBSP}: {given} = {result}`,
    'dec.pow10.step.convert-result.spoken': `Résultat${NBSP}: {given}, c’est {result}`,
    'dec.pow10.step.size':
      '{r} est {op, select, times {plus grand} other {plus petit}} que {a}. On {op, select, times {multiplie} other {divise}} donc.',
    'dec.pow10.step.moved':
      'De {a} à {r}, chaque chiffre se déplace de {k, plural, one {# rang} other {# rangs}} vers la {dir, select, left {gauche} other {droite}}.',
    'dec.pow10.step.which':
      '{k, plural, one {# rang} other {# rangs}} vers la {op, select, times {gauche, c’est fois {f}} other {droite, c’est divisé par {f}}}.',
    'dec.pow10.step.operator-result': 'L’opération est {eq}.',
    'dec.pow10.hint.left':
      'Fois 10 déplace chaque chiffre d’un rang vers la gauche, fois 100 de deux rangs, fois 1000 de trois.',
    'dec.pow10.hint.zeros-end':
      'N’ajoute pas simplement un 0. Si un rang reste vide avant la virgule, écris-y un 0.',
    'dec.pow10.hint.right':
      'Divisé par 10 déplace chaque chiffre d’un rang vers la droite, divisé par 100 de deux rangs, divisé par 1000 de trois.',
    'dec.pow10.hint.zeros-front':
      'Si les unités ou des rangs après la virgule restent vides, écris-y un 0.',
    'dec.pow10.hint.unit': `Combien de {small} font 1 {big}${NNBSP}?`,
    'dec.pow10.hint.unit.spoken': `Combien de ${unitName('fr-CH', 'small', 'other')} font 1 ${unitName('fr-CH', 'big', 'one')}${NNBSP}?`,
    'dec.pow10.hint.direction': `De la grande unité à la petite, le nombre devient plus grand${NBSP}: fois. De la petite à la grande, il devient plus petit${NBSP}: divisé par.`,
    'dec.pow10.hint.count': `Compare les chiffres${NBSP}: de combien de rangs se sont-ils déplacés${NNBSP}?`,
    'dec.pow10.hint.size':
      'Si le nombre devient plus grand, tu multiplies. S’il devient plus petit, tu divises.',
    'dec.pow10.feedback.wrong-direction':
      '{op, select, times {Fois {f} rend le nombre plus grand. Les chiffres vont vers la gauche, pas vers la droite.} other {Divisé par {f} rend le nombre plus petit. Les chiffres vont vers la droite, pas vers la gauche.}}',
    'dec.pow10.feedback.wrong-direction-unit': `{op, select, times {De {from} en {to}, il faut plus d’unités${NBSP}: le nombre devient plus grand, donc fois {f}.} other {De {from} en {to}, il faut moins d’unités${NBSP}: le nombre devient plus petit, donc divisé par {f}.}}`,
    'dec.pow10.feedback.wrong-direction-unit.spoken': `{op, select, times {Des ${unitName('fr-CH', 'from', 'other')} aux ${unitName('fr-CH', 'to', 'other')}, il faut plus d’unités${NBSP}: le nombre devient plus grand, donc fois {f}.} other {Des ${unitName('fr-CH', 'from', 'other')} aux ${unitName('fr-CH', 'to', 'other')}, il faut moins d’unités${NBSP}: le nombre devient plus petit, donc divisé par {f}.}}`,
    'dec.pow10.feedback.zero-appended': `{wrong} est le même nombre que {a}${NBSP}: un 0 à la fin après la virgule ne change rien. Fois {f}, les chiffres se déplacent vers la gauche.`,
    'dec.pow10.feedback.no-zeros-end':
      'Les chiffres se déplacent de {k, plural, one {# rang} other {# rangs}}, même s’il n’y a plus de chiffre après. Les rangs vides jusqu’aux unités reçoivent un 0.',
    'dec.pow10.feedback.no-zeros-front':
      'Les chiffres se déplacent de {k, plural, one {# rang} other {# rangs}} vers la droite. Les rangs vides jusqu’aux unités reçoivent un 0.',
  },
  'it-CH': {
    'dec.pow10.prompt.convert': `Quanti ${unitName('it-CH', 'to', 'other')} sono {q}?`,
    'dec.pow10.prompt.missing': 'Quale numero manca? {eq}',
    'dec.pow10.prompt.missing.spoken':
      '{a} {op, select, times {per} other {diviso}} quale numero fa {r}?',
    'dec.pow10.prompt.operator': 'Quale operazione va bene? {eq}',
    'dec.pow10.prompt.operator.spoken': '{a} diventa {r}. Quale operazione va bene?',
    'dec.pow10.option': '{op, select, times {· {f}} other {: {f}}}',
    'dec.pow10.step.relation':
      '1 {big} = {f} {small}. {op, select, times {Quindi moltiplichi per {f}.} other {Quindi dividi per {f}.}}',
    'dec.pow10.step.relation.spoken': `1 ${unitName('it-CH', 'big', 'one')} corrisponde a {f} ${unitName('it-CH', 'small', 'other')}. {op, select, times {Quindi moltiplichi per {f}.} other {Quindi dividi per {f}.}}`,
    'dec.pow10.step.shift':
      '{op, select, times {Per {f}: ogni cifra vale {f} volte di più e si sposta di {k, plural, one {una posizione} other {# posizioni}} verso sinistra.} other {Diviso {f}: ogni cifra si sposta di {k, plural, one {una posizione} other {# posizioni}} verso destra.}}',
    'dec.pow10.step.zeros': 'Le posizioni vuote fino alle unità ricevono uno 0: {r}.',
    'dec.pow10.step.convert-result': 'Risultato: {given} = {result}',
    'dec.pow10.step.convert-result.spoken': 'Risultato: {given} sono {result}',
    'dec.pow10.step.size':
      '{r} è {op, select, times {più grande} other {più piccolo}} di {a}. Quindi si {op, select, times {moltiplica} other {divide}}.',
    'dec.pow10.step.moved':
      'Da {a} a {r} ogni cifra si sposta di {k, plural, one {una posizione} other {# posizioni}} verso {dir, select, left {sinistra} other {destra}}.',
    'dec.pow10.step.which':
      '{k, plural, one {Una posizione} other {# posizioni}} verso {op, select, times {sinistra vuol dire per {f}} other {destra vuol dire diviso {f}}}.',
    'dec.pow10.step.operator-result': 'L’operazione è {eq}.',
    'dec.pow10.hint.left':
      'Per 10 sposta ogni cifra di una posizione verso sinistra, per 100 di due, per 1000 di tre.',
    'dec.pow10.hint.zeros-end':
      'Non aggiungere semplicemente uno 0. Se una posizione prima della virgola resta vuota, scrivi lì uno 0.',
    'dec.pow10.hint.right':
      'Diviso 10 sposta ogni cifra di una posizione verso destra, diviso 100 di due, diviso 1000 di tre.',
    'dec.pow10.hint.zeros-front':
      'Se le unità o delle posizioni dopo la virgola restano vuote, scrivi lì uno 0.',
    'dec.pow10.hint.unit': 'Quanti {small} sono 1 {big}?',
    'dec.pow10.hint.unit.spoken': `Quanti ${unitName('it-CH', 'small', 'other')} sono 1 ${unitName('it-CH', 'big', 'one')}?`,
    'dec.pow10.hint.direction':
      'Dall’unità più grande a quella più piccola il numero diventa più grande: per. Dalla più piccola alla più grande diventa più piccolo: diviso.',
    'dec.pow10.hint.count': 'Confronta le cifre: di quante posizioni si sono spostate?',
    'dec.pow10.hint.size':
      'Se il numero diventa più grande, moltiplichi. Se diventa più piccolo, dividi.',
    'dec.pow10.feedback.wrong-direction':
      '{op, select, times {Per {f} rende il numero più grande. Le cifre vanno verso sinistra, non verso destra.} other {Diviso {f} rende il numero più piccolo. Le cifre vanno verso destra, non verso sinistra.}}',
    'dec.pow10.feedback.wrong-direction-unit':
      '{op, select, times {Da {from} a {to} servono più unità: il numero diventa più grande, quindi per {f}.} other {Da {from} a {to} servono meno unità: il numero diventa più piccolo, quindi diviso {f}.}}',
    'dec.pow10.feedback.wrong-direction-unit.spoken': `{op, select, times {Da ${unitName('it-CH', 'from', 'other')} a ${unitName('it-CH', 'to', 'other')} servono più unità: il numero diventa più grande, quindi per {f}.} other {Da ${unitName('it-CH', 'from', 'other')} a ${unitName('it-CH', 'to', 'other')} servono meno unità: il numero diventa più piccolo, quindi diviso {f}.}}`,
    'dec.pow10.feedback.zero-appended':
      '{wrong} è lo stesso numero di {a}: uno 0 alla fine dopo la virgola non cambia niente. Per {f} le cifre si spostano verso sinistra.',
    'dec.pow10.feedback.no-zeros-end':
      'Le cifre si spostano di {k, plural, one {una posizione} other {# posizioni}}, anche se dopo non c’è più nessuna cifra. Le posizioni vuote fino alle unità ricevono uno 0.',
    'dec.pow10.feedback.no-zeros-front':
      'Le cifre si spostano di {k, plural, one {una posizione} other {# posizioni}} verso destra. Le posizioni vuote fino alle unità ricevono uno 0.',
  },
  en: {
    'dec.pow10.prompt.convert': `How many ${unitName('en', 'to', 'other')} are {q}?`,
    'dec.pow10.prompt.missing': 'Which number is missing? {eq}',
    'dec.pow10.prompt.missing.spoken':
      '{a} {op, select, times {times} other {divided by}} which number makes {r}?',
    'dec.pow10.prompt.operator': 'Which operation fits? {eq}',
    'dec.pow10.prompt.operator.spoken': '{a} becomes {r}. Which operation fits?',
    'dec.pow10.option': '{op, select, times {× {f}} other {÷ {f}}}',
    'dec.pow10.step.relation':
      '1 {big} = {f} {small}. {op, select, times {So you multiply by {f}.} other {So you divide by {f}.}}',
    'dec.pow10.step.relation.spoken': `1 ${unitName('en', 'big', 'one')} is {f} ${unitName('en', 'small', 'other')}. {op, select, times {So you multiply by {f}.} other {So you divide by {f}.}}`,
    'dec.pow10.step.shift':
      '{op, select, times {Times {f}: every digit is worth {f} times as much and moves {k, plural, one {one place} other {# places}} to the left.} other {Divided by {f}: every digit moves {k, plural, one {one place} other {# places}} to the right.}}',
    'dec.pow10.step.zeros': 'Empty places up to the ones get a 0: {r}.',
    'dec.pow10.step.convert-result': 'Result: {given} = {result}',
    'dec.pow10.step.convert-result.spoken': 'Result: {given} is {result}',
    'dec.pow10.step.size':
      '{r} is {op, select, times {larger} other {smaller}} than {a}. So you {op, select, times {multiply} other {divide}}.',
    'dec.pow10.step.moved':
      'From {a} to {r}, every digit moves {k, plural, one {one place} other {# places}} to the {dir, select, left {left} other {right}}.',
    'dec.pow10.step.which':
      '{k, plural, one {One place} other {# places}} to the {op, select, times {left means times {f}} other {right means divided by {f}}}.',
    'dec.pow10.step.operator-result': 'The operation is {eq}.',
    'dec.pow10.hint.left':
      'Times 10 moves every digit one place to the left, times 100 two places, times 1000 three.',
    'dec.pow10.hint.zeros-end':
      'Do not just add a 0. If a place before the point stays empty, write a 0 there.',
    'dec.pow10.hint.right':
      'Divided by 10 moves every digit one place to the right, divided by 100 two places, divided by 1000 three.',
    'dec.pow10.hint.zeros-front':
      'If the ones or places after the point stay empty, write a 0 there.',
    'dec.pow10.hint.unit': 'How many {small} are 1 {big}?',
    'dec.pow10.hint.unit.spoken': `How many ${unitName('en', 'small', 'other')} are 1 ${unitName('en', 'big', 'one')}?`,
    'dec.pow10.hint.direction':
      'From a larger unit to a smaller one the number gets larger: times. From a smaller unit to a larger one it gets smaller: divided by.',
    'dec.pow10.hint.count': 'Compare the digits: how many places did they move?',
    'dec.pow10.hint.size':
      'If the number gets larger, you multiply. If it gets smaller, you divide.',
    'dec.pow10.feedback.wrong-direction':
      '{op, select, times {Times {f} makes the number larger. The digits move to the left, not to the right.} other {Divided by {f} makes the number smaller. The digits move to the right, not to the left.}}',
    'dec.pow10.feedback.wrong-direction-unit':
      '{op, select, times {From {from} to {to} you need more units: the number gets larger, so times {f}.} other {From {from} to {to} you need fewer units: the number gets smaller, so divided by {f}.}}',
    'dec.pow10.feedback.wrong-direction-unit.spoken': `{op, select, times {From ${unitName('en', 'from', 'other')} to ${unitName('en', 'to', 'other')} you need more units: the number gets larger, so times {f}.} other {From ${unitName('en', 'from', 'other')} to ${unitName('en', 'to', 'other')} you need fewer units: the number gets smaller, so divided by {f}.}}`,
    'dec.pow10.feedback.zero-appended':
      '{wrong} is the same number as {a}: a 0 at the end after the point changes nothing. Times {f}, the digits move to the left.',
    'dec.pow10.feedback.no-zeros-end':
      'The digits move {k, plural, one {one place} other {# places}}, even if no digit follows. Empty places up to the ones get a 0.',
    'dec.pow10.feedback.no-zeros-front':
      'The digits move {k, plural, one {one place} other {# places}} to the right. Empty places up to the ones get a 0.',
  },
  rm: {
    'dec.pow10.prompt.convert': `Quants ${unitName('rm', 'to', 'other')} èn {q}?`,
    'dec.pow10.prompt.missing': 'Tge dumber manca? {eq}',
    'dec.pow10.prompt.missing.spoken':
      '{a} {op, select, times {giadas} other {tras}} tge dumber dat {r}?',
    'dec.pow10.prompt.operator': 'Tge quint va? {eq}',
    'dec.pow10.prompt.operator.spoken': 'Ord {a} daventa {r}. Tge quint va?',
    'dec.pow10.option': '{op, select, times {· {f}} other {: {f}}}',
    'dec.pow10.step.relation':
      '1 {big} = {f} {small}. {op, select, times {Ti quintas pia giadas {f}.} other {Ti quintas pia tras {f}.}}',
    'dec.pow10.step.relation.spoken': `1 ${unitName('rm', 'big', 'one')} è {f} ${unitName('rm', 'small', 'other')}. {op, select, times {Ti quintas pia giadas {f}.} other {Ti quintas pia tras {f}.}}`,
    'dec.pow10.step.shift':
      '{op, select, times {Giadas {f}: mintga cifra vala {f} giadas dapli e sa mova {k, plural, one {ina posiziun} other {# posiziuns}} a sanestra.} other {Tras {f}: mintga cifra sa mova {k, plural, one {ina posiziun} other {# posiziuns}} a dretga.}}',
    'dec.pow10.step.zeros': 'Las posiziuns vidas fin a las unitads survegnan in 0: {r}.',
    'dec.pow10.step.convert-result': 'Resultat: {given} = {result}',
    'dec.pow10.step.convert-result.spoken': 'Resultat: {given} èn {result}',
    'dec.pow10.step.size':
      '{r} è {op, select, times {pli grond} other {pli pitschen}} che {a}. Pia vegn {op, select, times {multiplitgà} other {dividì}}.',
    'dec.pow10.step.moved':
      'Da {a} a {r} sa mova mintga cifra {k, plural, one {ina posiziun} other {# posiziuns}} a {dir, select, left {sanestra} other {dretga}}.',
    'dec.pow10.step.which':
      '{k, plural, one {Ina posiziun} other {# posiziuns}} a {op, select, times {sanestra vul dir giadas {f}} other {dretga vul dir tras {f}}}.',
    'dec.pow10.step.operator-result': 'Il quint è {eq}.',
    'dec.pow10.hint.left':
      'Giadas 10 mova mintga cifra ina posiziun a sanestra, giadas 100 duas posiziuns, giadas 1000 trais.',
    'dec.pow10.hint.zeros-end':
      'Na tatga betg simplamain vi in 0. Sch’ina posiziun avant il punct resta vida, scriva là in 0.',
    'dec.pow10.hint.right':
      'Tras 10 mova mintga cifra ina posiziun a dretga, tras 100 duas posiziuns, tras 1000 trais.',
    'dec.pow10.hint.zeros-front':
      'Sche las unitads u posiziuns suenter il punct restan vidas, scriva là in 0.',
    'dec.pow10.hint.unit': 'Quants {small} èn 1 {big}?',
    'dec.pow10.hint.unit.spoken': `Quants ${unitName('rm', 'small', 'other')} èn 1 ${unitName('rm', 'big', 'one')}?`,
    'dec.pow10.hint.direction':
      'Da la pli gronda unitad a la pli pitschna vegn il dumber pli grond: giadas. Da la pli pitschna a la pli gronda vegn el pli pitschen: tras.',
    'dec.pow10.hint.count': 'Cumpareglia las cifras: per quantas posiziuns èn ellas sa movidas?',
    'dec.pow10.hint.size':
      'Sch’il dumber vegn pli grond, multiplitgeschas ti. Sch’el vegn pli pitschen, divideschas ti.',
    'dec.pow10.feedback.wrong-direction':
      '{op, select, times {Giadas {f} fa il dumber pli grond. Las cifras van a sanestra, betg a dretga.} other {Tras {f} fa il dumber pli pitschen. Las cifras van a dretga, betg a sanestra.}}',
    'dec.pow10.feedback.wrong-direction-unit':
      '{op, select, times {Da {from} a {to} dovri dapli unitads: il dumber vegn pli grond, pia giadas {f}.} other {Da {from} a {to} dovri pli paucas unitads: il dumber vegn pli pitschen, pia tras {f}.}}',
    'dec.pow10.feedback.wrong-direction-unit.spoken': `{op, select, times {Da ${unitName('rm', 'from', 'other')} a ${unitName('rm', 'to', 'other')} dovri dapli unitads: il dumber vegn pli grond, pia giadas {f}.} other {Da ${unitName('rm', 'from', 'other')} a ${unitName('rm', 'to', 'other')} dovri pli paucas unitads: il dumber vegn pli pitschen, pia tras {f}.}}`,
    'dec.pow10.feedback.zero-appended':
      '{wrong} è il medem dumber sco {a}: in 0 a la fin suenter il punct na mida nagut. Giadas {f} sa movan las cifras a sanestra.',
    'dec.pow10.feedback.no-zeros-end':
      'Las cifras sa movan {k, plural, one {ina posiziun} other {# posiziuns}}, er sche nagina cifra na suonda pli. Las posiziuns vidas fin a las unitads survegnan in 0.',
    'dec.pow10.feedback.no-zeros-front':
      'Las cifras sa movan {k, plural, one {ina posiziun} other {# posiziuns}} a dretga. Las posiziuns vidas fin a las unitads survegnan in 0.',
  },
}
