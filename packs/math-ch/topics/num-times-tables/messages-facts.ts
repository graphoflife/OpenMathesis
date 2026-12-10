/**
 * Messages of num.div.facts and num.mul.tens (theory.md sections 8 C and D,
 * vocabulary: section 9). Romansh is AI-written and unreviewed (gate G4).
 */
import type { Messages } from '@openmathesis/pack-sdk'
import { NBSP, NNBSP } from '@openmathesis/pack-sdk'

export const factMessages: Messages = {
  'de-CH': {
    'num.div.facts.prompt.missing': 'Welche Zahl fehlt? {eq}',
    'num.div.facts.prompt.missing.spoken':
      '{missing, select, dividend {Welche Zahl durch {d} gibt {q}?} other {{a} durch welche Zahl gibt {q}?}}',
    'num.div.facts.step.inverse': 'Umkehraufgabe: {eq} heisst {mul}.',
    'num.div.facts.step.found': 'Also {eq}. Die fehlende Zahl ist {x}.',
    'num.div.facts.step.think': 'Denke bei {div} an die Malrechnung: {eq}',
    'num.div.facts.step.so': '{fact}, also {eq}.',
    'num.div.facts.hint.inverse':
      'Welche Zahl gibt durch {d} geteilt {q}? Denke an die Umkehraufgabe.',
    'num.div.facts.hint.multiply': 'Rechne {mul}.',
    'num.div.facts.hint.think': 'Denke bei {div} an die Malrechnung.',
    'num.div.facts.feedback.neighbour':
      'Knapp daneben: Das ist das Ergebnis einer Nachbaraufgabe. Rechne {mul} nochmals.',
    'num.div.facts.feedback.subtracted':
      'Du hast {a} minus {d} gerechnet. Teilen heisst: Wie oft passt {d} in {a}?',

    'num.mul.tens.step.unit': '{T} sind {m} Zehner.',
    'num.mul.tens.step.fact':
      'Rechne die kleine Aufgabe: {eq}. Also: {order, select, tens {{m} Zehner mal {k}} other {{k} mal {m} Zehner}} sind {s} Zehner.',
    'num.mul.tens.step.inverse-fact':
      '{eq}, denn {check}. Also sind {s} Zehner durch {k} genau {m} Zehner.',
    'num.mul.tens.step.tens': '{s} Zehner sind {p}.',
    'num.mul.tens.hint.unit': 'Denke in Zehnern: {T} sind {m} Zehner.',
    'num.mul.tens.hint.how-many': 'Wie viele Zehner sind {a}?',
    'num.mul.tens.hint.fact': 'Rechne zuerst {fact}.',
    'num.mul.tens.feedback.zeros':
      'Sage es in Zehnern: Es sind {s} Zehner. Wie viel sind {s} Zehner?',
    'num.mul.tens.feedback.zeros-inverse':
      '{a} sind {s} Zehner. {s} Zehner durch {k} gibt wieder Zehner.',
  },
  'fr-CH': {
    'num.div.facts.prompt.missing': `Quel nombre manque${NNBSP}? {eq}`,
    'num.div.facts.prompt.missing.spoken': `{missing, select, dividend {Quel nombre divisé par {d} donne {q}${NNBSP}?} other {{a} divisé par quel nombre donne {q}${NNBSP}?}}`,
    'num.div.facts.step.inverse': `Calcul inverse${NBSP}: {eq} veut dire {mul}.`,
    'num.div.facts.step.found': 'Donc {eq}. Le nombre qui manque est {x}.',
    'num.div.facts.step.think': `Pour {div}, pense à la multiplication${NBSP}: {eq}`,
    'num.div.facts.step.so': '{fact}, donc {eq}.',
    'num.div.facts.hint.inverse': `Quel nombre divisé par {d} donne {q}${NNBSP}? Pense au calcul inverse.`,
    'num.div.facts.hint.multiply': 'Calcule {mul}.',
    'num.div.facts.hint.think': 'Pour {div}, pense à la multiplication.',
    'num.div.facts.feedback.neighbour': `Presque${NBSP}: c’est le résultat d’un calcul voisin. Calcule encore une fois {mul}.`,
    'num.div.facts.feedback.subtracted': `Tu as calculé {a} moins {d}. Diviser, c’est se demander${NBSP}: combien de fois {d} va-t-il dans {a}${NNBSP}?`,

    'num.mul.tens.step.unit': '{T}, ce sont {m} dizaines.',
    'num.mul.tens.step.fact': `Fais le petit calcul${NBSP}: {eq}. Donc {order, select, tens {{m} dizaines fois {k}} other {{k} fois {m} dizaines}}, cela fait {s} dizaines.`,
    'num.mul.tens.step.inverse-fact':
      '{eq}, car {check}. Donc {s} dizaines divisées par {k}, cela fait {m} dizaines.',
    'num.mul.tens.step.tens': '{s} dizaines, cela fait {p}.',
    'num.mul.tens.hint.unit': `Pense en dizaines${NBSP}: {T}, ce sont {m} dizaines.`,
    'num.mul.tens.hint.how-many': `Combien de dizaines y a-t-il dans {a}${NNBSP}?`,
    'num.mul.tens.hint.fact': 'Calcule d’abord {fact}.',
    'num.mul.tens.feedback.zeros': `Dis-le en dizaines${NBSP}: ce sont {s} dizaines. Combien font {s} dizaines${NNBSP}?`,
    'num.mul.tens.feedback.zeros-inverse':
      '{a}, ce sont {s} dizaines. {s} dizaines divisées par {k} donnent de nouveau des dizaines.',
  },
  'it-CH': {
    'num.div.facts.prompt.missing': 'Quale numero manca? {eq}',
    'num.div.facts.prompt.missing.spoken':
      '{missing, select, dividend {Quale numero diviso {d} fa {q}?} other {{a} diviso quale numero fa {q}?}}',
    'num.div.facts.step.inverse': 'Operazione inversa: {eq} vuol dire {mul}.',
    'num.div.facts.step.found': 'Quindi {eq}. Il numero mancante è {x}.',
    'num.div.facts.step.think': 'Per {div} pensa alla moltiplicazione: {eq}',
    'num.div.facts.step.so': '{fact}, quindi {eq}.',
    'num.div.facts.hint.inverse': 'Quale numero diviso {d} fa {q}? Pensa all’operazione inversa.',
    'num.div.facts.hint.multiply': 'Calcola {mul}.',
    'num.div.facts.hint.think': 'Per {div} pensa alla moltiplicazione.',
    'num.div.facts.feedback.neighbour':
      'Quasi: questo è il risultato di un calcolo vicino. Calcola di nuovo {mul}.',
    'num.div.facts.feedback.subtracted':
      'Hai calcolato {a} meno {d}. Dividere vuol dire: quante volte sta {d} in {a}?',

    'num.mul.tens.step.unit': '{T} sono {m} decine.',
    'num.mul.tens.step.fact':
      'Fai il calcolo piccolo: {eq}. Quindi {order, select, tens {{m} decine per {k}} other {{k} per {m} decine}} fa {s} decine.',
    'num.mul.tens.step.inverse-fact':
      '{eq}, perché {check}. Quindi {s} decine diviso {k} fa {m} decine.',
    'num.mul.tens.step.tens': '{s} decine sono {p}.',
    'num.mul.tens.hint.unit': 'Pensa in decine: {T} sono {m} decine.',
    'num.mul.tens.hint.how-many': 'Quante decine ci sono in {a}?',
    'num.mul.tens.hint.fact': 'Calcola prima {fact}.',
    'num.mul.tens.feedback.zeros': 'Dillo in decine: sono {s} decine. Quanto fanno {s} decine?',
    'num.mul.tens.feedback.zeros-inverse':
      '{a} sono {s} decine. {s} decine diviso {k} dà di nuovo decine.',
  },
  en: {
    'num.div.facts.prompt.missing': 'Which number is missing? {eq}',
    'num.div.facts.prompt.missing.spoken':
      '{missing, select, dividend {What divided by {d} makes {q}?} other {{a} divided by what makes {q}?}}',
    'num.div.facts.step.inverse': 'Inverse task: {eq} means {mul}.',
    'num.div.facts.step.found': 'So {eq}. The missing number is {x}.',
    'num.div.facts.step.think': 'For {div}, think of the multiplication: {eq}',
    'num.div.facts.step.so': '{fact}, so {eq}.',
    'num.div.facts.hint.inverse': 'What divided by {d} makes {q}? Think of the inverse task.',
    'num.div.facts.hint.multiply': 'Work out {mul}.',
    'num.div.facts.hint.think': 'For {div}, think of the multiplication.',
    'num.div.facts.feedback.neighbour':
      'Nearly: that is the answer to a neighbouring fact. Work out {mul} again.',
    'num.div.facts.feedback.subtracted':
      'You worked out {a} minus {d}. Dividing asks: how many times does {d} go into {a}?',

    'num.mul.tens.step.unit': '{T} is {m} tens.',
    'num.mul.tens.step.fact':
      'Work out the small fact: {eq}. So {order, select, tens {{m} tens times {k}} other {{k} times {m} tens}} is {s} tens.',
    'num.mul.tens.step.inverse-fact':
      '{eq}, because {check}. So {s} tens divided by {k} is {m} tens.',
    'num.mul.tens.step.tens': '{s} tens are {p}.',
    'num.mul.tens.hint.unit': 'Think in tens: {T} is {m} tens.',
    'num.mul.tens.hint.how-many': 'How many tens are in {a}?',
    'num.mul.tens.hint.fact': 'Work out {fact} first.',
    'num.mul.tens.feedback.zeros': 'Say it in tens: it is {s} tens. How much is {s} tens?',
    'num.mul.tens.feedback.zeros-inverse':
      '{a} is {s} tens. {s} tens divided by {k} gives tens again.',
  },
  rm: {
    'num.div.facts.prompt.missing': 'Tge dumber manca? {eq}',
    'num.div.facts.prompt.missing.spoken':
      '{missing, select, dividend {Tge dumber dividì tras {d} dat {q}?} other {{a} dividì tras tge dumber dat {q}?}}',
    'num.div.facts.step.inverse': 'Quint invers: {eq} munta {mul}.',
    'num.div.facts.step.found': 'Pia {eq}. Il dumber che manca è {x}.',
    'num.div.facts.step.think': 'Pensa tar {div} a la multiplicaziun: {eq}',
    'num.div.facts.step.so': '{fact}, pia {eq}.',
    'num.div.facts.hint.inverse': 'Tge dumber dividì tras {d} dat {q}? Pensa al quint invers.',
    'num.div.facts.hint.multiply': 'Quinta {mul}.',
    'num.div.facts.hint.think': 'Pensa tar {div} a la multiplicaziun.',
    'num.div.facts.feedback.neighbour':
      'Quasi: quai è il resultat d’in quint vischin. Quinta anc ina giada {mul}.',
    'num.div.facts.feedback.subtracted':
      'Ti has quintà {a} minus {d}. Divider munta: quantas giadas va {d} en {a}?',

    'num.mul.tens.step.unit': '{T} èn {m} dieschers.',
    'num.mul.tens.step.fact':
      'Quinta il pitschen quint: {eq}. Pia: {order, select, tens {{m} dieschers giadas {k}} other {{k} giadas {m} dieschers}} èn {s} dieschers.',
    'num.mul.tens.step.inverse-fact':
      '{eq}, perquai che {check}. Pia: {s} dieschers dividì tras {k} èn {m} dieschers.',
    'num.mul.tens.step.tens': '{s} dieschers èn {p}.',
    'num.mul.tens.hint.unit': 'Pensa en dieschers: {T} èn {m} dieschers.',
    'num.mul.tens.hint.how-many': 'Quants dieschers èn {a}?',
    'num.mul.tens.hint.fact': 'Quinta l’emprim {fact}.',
    'num.mul.tens.feedback.zeros':
      'Di quai en dieschers: i èn {s} dieschers. Quant èn {s} dieschers?',
    'num.mul.tens.feedback.zeros-inverse':
      '{a} èn {s} dieschers. {s} dieschers dividì tras {k} dat puspè dieschers.',
  },
}
