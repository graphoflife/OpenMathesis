/** Messages of `num.doubles20` and `num.halves20`. Romansh is AI-written and unreviewed (G4). */
import type { Messages } from '@openmathesis/pack-sdk'
import { NBSP, NNBSP } from '../../src/lib.ts'

export const doublesMessages: Messages = {
  'de-CH': {
    'num.doubles20.prompt.dots': 'Zwei gleiche Reihen. Wie viele Punkte sind es zusammen?',
    'num.doubles20.prompt.word': 'Wie viel ist das Doppelte von {a}?',
    'num.doubles20.step.word': 'Das Doppelte von {a} heisst: {expr}.',
    'num.doubles20.step.rows':
      '{a, plural, one {Zwei gleiche Reihen mit je # Punkt.} other {Zwei gleiche Reihen mit je # Punkten.}}',
    'num.doubles20.step.fives': 'Jede Reihe ist 5 und {k}: {fives} und {rest}.',
    'num.doubles20.step.result': 'Also ist {eq}.',
    'num.doubles20.hint.double': 'Verdoppeln heisst: zweimal die gleiche Zahl.',
    'num.doubles20.hint.rows': 'Wie viele Punkte hat eine Reihe? Die andere hat gleich viele.',
    'num.doubles20.hint.small': 'Lege {a} Plättchen hin und noch einmal {a}.',
    'num.doubles20.hint.fives': 'Jede Reihe ist 5 und {k}. Zwei Fünfer sind 10.',
    'num.doubles20.hint.tens': 'Zwei volle Zehner.',
    'num.doubles20.lesson.explain':
      'Verdoppeln heisst: zweimal gleich viel. Zwei Reihen mit je 6 Punkten: {eq}.',

    'num.halves20.prompt.share':
      'Verteile {n} Plättchen gerecht auf 2 Teller. Wie viele kommen auf jeden Teller?',
    'num.halves20.prompt.half': 'Wie viel ist die Hälfte von {n}?',
    'num.halves20.prompt.double': 'Setze zweimal die gleiche Zahl ein: {eq}',
    'num.halves20.prompt.double.spoken': 'Welche Zahl plus die gleiche Zahl gibt {n}?',
    'num.halves20.step.ask': 'Die Hälfte von {n}: Welche Zahl plus die gleiche Zahl gibt {n}?',
    'num.halves20.step.split':
      'Teile {n} in 10 und {u}. Die Hälfte von 10 ist 5, die Hälfte von {u} ist {uh}.',
    'num.halves20.step.result': '{eq}. Die Hälfte von {n} ist {h}.',
    'num.halves20.hint.double': 'Welche Zahl plus die gleiche Zahl gibt {n}?',
    'num.halves20.hint.share': 'Lege die Plättchen abwechselnd auf die 2 Teller.',
    'num.halves20.hint.split': 'Halbiere zuerst die 10, dann die {u}.',
    'num.halves20.hint.twenty': '20 sind zwei Zehner. Jeder Teller bekommt einen Zehner.',
    'num.halves20.feedback.ten': 'Halbiere auch den Zehner: Die Hälfte von 10 ist 5.',
    'num.halves20.feedback.doubled':
      'Du hast verdoppelt. Die Hälfte ist weniger: Teile in zwei gleiche Teile.',
    'num.halves20.feedback.neighbour':
      'Prüfe mit dem Verdoppeln: Gibt deine Zahl plus die gleiche Zahl {n}?',
    'num.halves20.lesson.explain':
      'Halbieren heisst gerecht teilen. 14 Plättchen auf 2 Teller: Jeder Teller bekommt 7, denn {eq}.',
  },
  'fr-CH': {
    'num.doubles20.prompt.dots': `Deux rangées pareilles. Combien de points y a-t-il en tout${NNBSP}?`,
    'num.doubles20.prompt.word': `Combien fait le double de {a}${NNBSP}?`,
    'num.doubles20.step.word': `Le double de {a}, c’est${NBSP}: {expr}.`,
    'num.doubles20.step.rows':
      '{a, plural, one {Deux rangées pareilles de # point.} other {Deux rangées pareilles de # points.}}',
    'num.doubles20.step.fives': `Chaque rangée, c’est 5 et {k}${NBSP}: {fives} et {rest}.`,
    'num.doubles20.step.result': 'Donc {eq}.',
    'num.doubles20.hint.double': `Doubler veut dire${NBSP}: deux fois le même nombre.`,
    'num.doubles20.hint.rows': `Combien de points a une rangée${NNBSP}? L’autre en a autant.`,
    'num.doubles20.hint.small':
      'Pose {a, plural, one {# jeton} other {# jetons}}, puis encore {a}.',
    'num.doubles20.hint.fives': 'Chaque rangée, c’est 5 et {k}. Deux fois 5 font 10.',
    'num.doubles20.hint.tens': 'Deux dizaines complètes.',
    'num.doubles20.lesson.explain': `Doubler veut dire${NBSP}: deux fois autant. Deux rangées de 6 points${NBSP}: {eq}.`,

    'num.halves20.prompt.share': `Partage {n} jetons équitablement sur 2 assiettes. Combien y en a-t-il sur chaque assiette${NNBSP}?`,
    'num.halves20.prompt.half': `Combien fait la moitié de {n}${NNBSP}?`,
    'num.halves20.prompt.double': `Écris deux fois le même nombre${NBSP}: {eq}`,
    'num.halves20.prompt.double.spoken': `Quel nombre plus le même nombre font {n}${NNBSP}?`,
    'num.halves20.step.ask': `La moitié de {n}${NBSP}: quel nombre, pris deux fois, fait {n}${NNBSP}?`,
    'num.halves20.step.split':
      'Partage {n} en 10 et {u}. La moitié de 10 est 5, la moitié de {u} est {uh}.',
    'num.halves20.step.result': '{eq}. La moitié de {n} est {h}.',
    'num.halves20.hint.double': `Quel nombre, pris deux fois, fait {n}${NNBSP}?`,
    'num.halves20.hint.share':
      'Pose les jetons sur les 2 assiettes, un à la fois, chacune son tour.',
    'num.halves20.hint.split': 'Partage d’abord le 10, puis le {u}.',
    'num.halves20.hint.twenty': '20, ce sont deux dizaines. Chaque assiette reçoit une dizaine.',
    'num.halves20.feedback.ten': `Partage aussi la dizaine${NBSP}: la moitié de 10 est 5.`,
    'num.halves20.feedback.doubled': `Tu as doublé. La moitié, c’est moins${NBSP}: partage en deux parts égales.`,
    'num.halves20.feedback.neighbour': `Vérifie en doublant${NBSP}: ton nombre, pris deux fois, fait-il {n}${NNBSP}?`,
    'num.halves20.lesson.explain': `Prendre la moitié, c’est partager équitablement. 14 jetons sur 2 assiettes${NBSP}: chaque assiette en reçoit 7, car {eq}.`,
  },
  'it-CH': {
    'num.doubles20.prompt.dots': 'Due file uguali. Quanti punti ci sono in tutto?',
    'num.doubles20.prompt.word': 'Quanto fa il doppio di {a}?',
    'num.doubles20.step.word': 'Il doppio di {a} vuol dire: {expr}.',
    'num.doubles20.step.rows':
      '{a, plural, one {Due file uguali di # punto.} other {Due file uguali di # punti.}}',
    'num.doubles20.step.fives': 'Ogni fila è 5 e {k}: {fives} e {rest}.',
    'num.doubles20.step.result': 'Quindi {eq}.',
    'num.doubles20.hint.double': 'Raddoppiare vuol dire: due volte lo stesso numero.',
    'num.doubles20.hint.rows': 'Quanti punti ha una fila? L’altra ne ha altrettanti.',
    'num.doubles20.hint.small':
      'Metti {a, plural, one {# gettone} other {# gettoni}} e poi ancora {a}.',
    'num.doubles20.hint.fives': 'Ogni fila è 5 e {k}. Due volte 5 fa 10.',
    'num.doubles20.hint.tens': 'Due decine piene.',
    'num.doubles20.lesson.explain':
      'Raddoppiare vuol dire: due volte tanto. Due file di 6 punti: {eq}.',

    'num.halves20.prompt.share':
      'Dividi {n} gettoni in parti uguali su 2 piatti. Quanti ne vanno su ogni piatto?',
    'num.halves20.prompt.half': 'Quanto fa la metà di {n}?',
    'num.halves20.prompt.double': 'Scrivi due volte lo stesso numero: {eq}',
    'num.halves20.prompt.double.spoken': 'Quale numero più lo stesso numero fa {n}?',
    'num.halves20.step.ask': 'La metà di {n}: quale numero, preso due volte, fa {n}?',
    'num.halves20.step.split': 'Dividi {n} in 10 e {u}. La metà di 10 è 5, la metà di {u} è {uh}.',
    'num.halves20.step.result': '{eq}. La metà di {n} è {h}.',
    'num.halves20.hint.double': 'Quale numero, preso due volte, fa {n}?',
    'num.halves20.hint.share': 'Metti i gettoni sui 2 piatti, uno alla volta, a turno.',
    'num.halves20.hint.split': 'Dividi prima il 10, poi le {u} unità.',
    'num.halves20.hint.twenty': '20 sono due decine. Ogni piatto riceve una decina.',
    'num.halves20.feedback.ten': 'Dividi anche la decina: la metà di 10 è 5.',
    'num.halves20.feedback.doubled': 'Hai raddoppiato. La metà è meno: dividi in due parti uguali.',
    'num.halves20.feedback.neighbour':
      'Controlla raddoppiando: il tuo numero, preso due volte, fa {n}?',
    'num.halves20.lesson.explain':
      'Dimezzare vuol dire dividere in parti uguali. 14 gettoni su 2 piatti: ogni piatto ne riceve 7, perché {eq}.',
  },
  en: {
    'num.doubles20.prompt.dots': 'Two equal rows. How many dots are there altogether?',
    'num.doubles20.prompt.word': 'What is double {a}?',
    'num.doubles20.step.word': 'Double {a} means: {expr}.',
    'num.doubles20.step.rows':
      '{a, plural, one {Two equal rows of # dot.} other {Two equal rows of # dots.}}',
    'num.doubles20.step.fives': 'Each row is 5 and {k}: {fives} and {rest}.',
    'num.doubles20.step.result': 'So {eq}.',
    'num.doubles20.hint.double': 'Doubling means: the same number twice.',
    'num.doubles20.hint.rows': 'How many dots are in one row? The other row has the same.',
    'num.doubles20.hint.small':
      'Lay out {a, plural, one {# counter} other {# counters}} and {a} more.',
    'num.doubles20.hint.fives': 'Each row is 5 and {k}. Two fives make 10.',
    'num.doubles20.hint.tens': 'Two full tens.',
    'num.doubles20.lesson.explain': 'Doubling means: twice as many. Two rows of 6 dots: {eq}.',

    'num.halves20.prompt.share':
      'Share {n} counters fairly onto 2 plates. How many go on each plate?',
    'num.halves20.prompt.half': 'What is half of {n}?',
    'num.halves20.prompt.double': 'Put the same number in both boxes: {eq}',
    'num.halves20.prompt.double.spoken': 'Which number plus the same number makes {n}?',
    'num.halves20.step.ask': 'Half of {n}: which number twice makes {n}?',
    'num.halves20.step.split': 'Split {n} into 10 and {u}. Half of 10 is 5, half of {u} is {uh}.',
    'num.halves20.step.result': '{eq}. Half of {n} is {h}.',
    'num.halves20.hint.double': 'Which number twice makes {n}?',
    'num.halves20.hint.share': 'Put the counters on the 2 plates one at a time, taking turns.',
    'num.halves20.hint.split': 'Halve the 10 first, then the {u}.',
    'num.halves20.hint.twenty': '20 is two tens. Each plate gets one ten.',
    'num.halves20.feedback.ten': 'Halve the ten too: half of 10 is 5.',
    'num.halves20.feedback.doubled': 'You doubled. Half is less: share into two equal parts.',
    'num.halves20.feedback.neighbour': 'Check by doubling: does your number twice make {n}?',
    'num.halves20.lesson.explain':
      'Halving means sharing fairly. 14 counters on 2 plates: each plate gets 7, because {eq}.',
  },
  rm: {
    'num.doubles20.prompt.dots': 'Duas retschas eguals. Quants puncts èn quai ensemen?',
    'num.doubles20.prompt.word': 'Quant è il dubel da {a}?',
    'num.doubles20.step.word': 'Il dubel da {a} vul dir: {expr}.',
    'num.doubles20.step.rows':
      '{a, plural, one {Duas retschas eguals cun mintgamai # punct.} other {Duas retschas eguals cun mintgamai # puncts.}}',
    'num.doubles20.step.fives': 'Mintga retscha è 5 e {k}: {fives} e {rest}.',
    'num.doubles20.step.result': 'Pia: {eq}.',
    'num.doubles20.hint.double': 'Dublar vul dir: duas giadas il medem dumber.',
    'num.doubles20.hint.rows': 'Quants puncts ha ina retscha? L’autra ha tuttina blers.',
    'num.doubles20.hint.small':
      'Metta {a, plural, one {# plattina} other {# plattinas}} ed anc ina giada {a}.',
    'num.doubles20.hint.fives': 'Mintga retscha è 5 e {k}. Duas giadas 5 fan 10.',
    'num.doubles20.hint.tens': 'Duas dieschs plainas.',
    'num.doubles20.lesson.explain':
      'Dublar vul dir: duas giadas tuttina bler. Duas retschas cun mintgamai 6 puncts: {eq}.',

    'num.halves20.prompt.share':
      'Parta {n} plattinas gistamain sin 2 tagliers. Quantas van sin mintga taglier?',
    'num.halves20.prompt.half': 'Quant è la mesadad da {n}?',
    'num.halves20.prompt.double': 'Scriva duas giadas il medem dumber: {eq}',
    'num.halves20.prompt.double.spoken': 'Tge dumber plus il medem dumber dat {n}?',
    'num.halves20.step.ask': 'La mesadad da {n}: Tge dumber plus il medem dumber dat {n}?',
    'num.halves20.step.split':
      'Parta {n} en 10 e {u}. La mesadad da 10 è 5, la mesadad da {u} è {uh}.',
    'num.halves20.step.result': '{eq}. La mesadad da {n} è {h}.',
    'num.halves20.hint.double': 'Tge dumber plus il medem dumber dat {n}?',
    'num.halves20.hint.share': 'Metta las plattinas ina suenter l’autra sin ils 2 tagliers.',
    'num.halves20.hint.split': 'Mesadescha l’emprim il 10, lura il {u}.',
    'num.halves20.hint.twenty': '20 èn duas dieschs. Mintga taglier survegn ina diesch.',
    'num.halves20.feedback.ten': 'Mesadescha er la diesch: la mesadad da 10 è 5.',
    'num.halves20.feedback.doubled':
      'Ti has dublà. La mesadad è pli pauc: parta en duas parts eguals.',
    'num.halves20.feedback.neighbour':
      'Controllescha cun dublar: dat tes dumber plus il medem dumber {n}?',
    'num.halves20.lesson.explain':
      'Mesadar vul dir partir gistamain. 14 plattinas sin 2 tagliers: mintga taglier survegn 7, perquai che {eq}.',
  },
}
