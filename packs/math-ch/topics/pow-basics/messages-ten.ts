/**
 * Messages of pow.ten and pow.sci (vocabulary: theory.md section 9). German
 * keeps "Hochzahl" as in pow.eval; the decimal separator is "Punkt", "virgule",
 * "virgola", "point", "punct" as in the decimal topics.
 * Romansh is AI-written and unreviewed (gate G4).
 */
import type { Messages } from '@openmathesis/pack-sdk'
import { NBSP, NNBSP } from '@openmathesis/pack-sdk'

export const messagesTen: Messages = {
  'de-CH': {
    'pow.box': 'Kästchen',
    'pow.ten.prompt.value': 'Schreibe {expr} als Zahl.',
    'pow.ten.prompt.exponent': 'Welche Hochzahl gehört ins Kästchen? {eq}',
    'pow.ten.prompt.name':
      'Schreibe {name, select, hundred {hundert} thousand {tausend} million {eine Million} other {eine Milliarde}} als Zehnerpotenz. Welche Hochzahl gehört ins Kästchen? {eq}',
    'pow.ten.step.name':
      '{name, select, hundred {Hundert} thousand {Tausend} million {Eine Million} other {Eine Milliarde}} ist {x}: eine 1 mit {n} Nullen.',
    'pow.ten.step.factors':
      'Die Hochzahl {n} heisst: {n, plural, one {ein Faktor 10} other {# Faktoren 10}}. {eq}',
    'pow.ten.step.zeros':
      'Jeder Faktor 10 gibt eine Null mehr. Also eine 1 mit {n, plural, one {einer Null} other {# Nullen}}: {x}',
    'pow.ten.step.shift':
      'Mal {p} heisst: Jede Ziffer von {m} rückt um {n, plural, one {# Stelle} other {# Stellen}} nach links.',
    'pow.ten.step.count-shift':
      'Vergleiche {m} und {x} in der Stellenwerttafel: Jede Ziffer ist um {n, plural, one {# Stelle} other {# Stellen}} nach links gerückt.',
    'pow.ten.step.fill': 'Die leeren Stellen bis zu den Einern füllst du mit Nullen.',
    'pow.ten.hint.name': 'Schreibe die Zahl mit Ziffern. Wie viele Nullen hat sie?',
    'pow.ten.hint.count-zeros': 'Zähle die Nullen nach der 1.',
    'pow.ten.hint.factors': 'Schreibe {p} als Produkt von Faktoren 10.',
    'pow.ten.hint.zeros': 'Jeder Faktor 10 gibt eine Null mehr.',
    'pow.ten.hint.factors-back': 'Wie viele Faktoren 10 stecken in der Zahl?',
    'pow.ten.hint.table':
      'Denke an die Stellenwerttafel: Mal 10 rückt jede Ziffer um eine Stelle nach links.',
    'pow.ten.hint.shift':
      'Hier rückt jede Ziffer um {n, plural, one {# Stelle} other {# Stellen}} nach links.',
    'pow.ten.hint.count-shift':
      'Um wie viele Stellen müssen die Ziffern von {m} nach links rücken?',
    'pow.ten.feedback.digit-count':
      'Die Hochzahl zählt die Faktoren 10, also die Nullen, nicht alle Ziffern: {eq} hat {n, plural, one {eine Null} other {# Nullen}}.',
    'pow.ten.feedback.zeros-appended':
      'Hänge nicht einfach Nullen an. Die Ziffern von {m} rücken um {n, plural, one {# Stelle} other {# Stellen}} nach links, und der Punkt bleibt, wo er ist.',

    'pow.sci.prompt.to-number': 'Schreibe {expr} als Zahl ohne Zehnerpotenz.',
    'pow.sci.prompt.display':
      'Ein Taschenrechner zeigt {display}. Schreibe die Zahl ohne Zehnerpotenz.',
    'pow.sci.prompt.to-exponent':
      'Wissenschaftliche Schreibweise: Welche Hochzahl gehört ins Kästchen? {eq}',
    'pow.sci.prompt.write': 'Schreibe {x} in wissenschaftlicher Schreibweise.',
    'pow.sci.prompt.is-sci': 'Ist {expr} in wissenschaftlicher Schreibweise geschrieben?',
    'pow.sci.option.yes': 'Ja',
    'pow.sci.option.no': 'Nein',
    'pow.sci.prompt.normalise':
      'Schreibe in wissenschaftlicher Schreibweise. Welche Hochzahl gehört ins Kästchen? {eq}',
    'pow.sci.prompt.compare': 'Was gehört ins Kästchen: <, = oder >? {pair}',
    'pow.sci.prompt.compare.spoken':
      'Vergleiche: {pair}. Ist die erste Zahl kleiner, gleich gross oder grösser?',
    'pow.sci.prompt.largest': 'Welche Zahl ist am grössten?',
    'pow.sci.prompt.round':
      'Runde auf eine Stelle nach dem Punkt. Welche Zahl gehört ins Kästchen? {eq}',
    'pow.sci.step.point': 'Setze den Punkt nach der ersten Ziffer, die nicht 0 ist: {m}.',
    'pow.sci.step.jumps':
      'Von {x} bis {m} springt der Punkt um {n, plural, one {# Stelle} other {# Stellen}} nach links. Die Hochzahl ist also {n}.',
    'pow.sci.step.check':
      'Kontrolle: {x} hat {k} Ziffern vor dem Punkt, also ist die Hochzahl {eq}.',
    'pow.sci.step.convert': 'Schreibe zuerst in wissenschaftlicher Schreibweise: {eq}',
    'pow.sci.step.display': 'Die Anzeige {display} bedeutet {expr}.',
    'pow.sci.step.shift':
      'Mal {p} heisst: Jede Ziffer von {m} rückt um {n, plural, one {# Stelle} other {# Stellen}} nach links. Leere Stellen bis zu den Einern füllst du mit Nullen.',
    'pow.sci.step.digits': 'Kontrolle: Hochzahl {n} heisst {k} Ziffern vor dem Punkt.',
    'pow.sci.step.rule':
      'In der wissenschaftlichen Schreibweise steht vor der Zehnerpotenz eine Zahl von 1 bis unter 10.',
    'pow.sci.step.is-sci-yes':
      '{a} liegt zwischen 1 und 10. Also ja: {expr} ist in wissenschaftlicher Schreibweise.',
    'pow.sci.step.is-sci-no':
      '{a} ist {side, select, big {grösser als 10} other {kleiner als 1}}. Also nein. In wissenschaftlicher Schreibweise: {eq}',
    'pow.sci.step.split':
      'Schreibe die Zahl vor der Zehnerpotenz mit einer Zahl von 1 bis unter 10: {eq}',
    'pow.sci.step.normalise-up':
      'Die Zahl vorne wird {f}-mal kleiner. Dafür wird die Hochzahl um {count} grösser: Aus {n} wird {k}.',
    'pow.sci.step.normalise-down':
      'Die Zahl vorne wird {f}-mal grösser. Dafür wird die Hochzahl um {count} kleiner: Aus {n} wird {k}.',
    'pow.sci.step.same-rung':
      'Beide Zahlen haben die Hochzahl {n}. Dann entscheiden die Zahlen davor: {a} und {b}.',
    'pow.sci.step.rung':
      'Vergleiche zuerst die Hochzahlen: {a} und {b}. Die grössere Hochzahl gibt die grössere Zahl, egal was davor steht.',
    'pow.sci.step.relation': 'Also: {pair}',
    'pow.sci.word.less': 'ist kleiner als',
    'pow.sci.word.equal': 'ist gleich',
    'pow.sci.word.greater': 'ist grösser als',
    'pow.sci.step.largest-rung':
      '{count, plural, one {Nur eine Zahl hat die grösste Hochzahl {n}.} other {# Zahlen haben die grösste Hochzahl {n}. Bei ihnen entscheidet die Zahl davor.}}',
    'pow.sci.step.largest': 'Am grössten ist {x}.',
    'pow.sci.step.exact': 'Schreibe die Zahl zuerst genau: {eq}',
    'pow.sci.step.round': 'Runde {a} auf eine Stelle nach dem Punkt: {b}.',
    'pow.sci.hint.point': 'Setze den Punkt nach der ersten Ziffer, die nicht 0 ist.',
    'pow.sci.hint.count': 'Zähle, um wie viele Stellen der Punkt dabei springt.',
    'pow.sci.hint.rule':
      'Wissenschaftliche Schreibweise: vorne eine Zahl von 1 bis unter 10, dann mal eine Zehnerpotenz.',
    'pow.sci.hint.normalise':
      'Die Zahl vorne muss von 1 bis unter 10 sein. Wird sie kleiner, wird die Hochzahl grösser.',
    'pow.sci.hint.split': 'Schreibe {a} als {b} mal eine Zehnerpotenz.',
    'pow.sci.hint.rung': 'Vergleiche zuerst die Hochzahlen.',
    'pow.sci.hint.same-rung': 'Nur bei gleicher Hochzahl entscheidet die Zahl davor.',
    'pow.sci.hint.exact': 'Schreibe die Zahl zuerst genau als Zahl von 1 bis unter 10 mal {p}.',
    'pow.sci.hint.round': 'Runde dann die Zahl vorne auf eine Stelle nach dem Punkt.',
    'pow.sci.feedback.digits-counted':
      'Die Hochzahl zählt nicht die Ziffern: {eq} hat {n} Nullen, aber {k} Ziffern. Zähle, um wie viele Stellen der Punkt springt.',
    'pow.sci.feedback.zeros-counted':
      'Zähle nicht nur die Nullen. Der Punkt springt von {x} bis hinter die erste Ziffer: {m}. Jede Stelle zählt, auch die Ziffern, die keine Nullen sind.',
    'pow.sci.feedback.wrong-way':
      'Schreibe die Zahl aus: {x}. Wird die Zahl vorne {side, select, big {kleiner, muss die Hochzahl grösser werden} other {grösser, muss die Hochzahl kleiner werden}}.',
    'pow.sci.feedback.compare-by-factor':
      'Vergleiche zuerst die Hochzahlen: Jede Stufe ist zehnmal so gross wie die Stufe darunter. Die Zahl davor entscheidet nur bei gleicher Hochzahl.',
  },
  'fr-CH': {
    'pow.box': 'case',
    'pow.ten.prompt.value': 'Écris {expr} comme un nombre.',
    'pow.ten.prompt.exponent': `Quel exposant va dans la case${NNBSP}? {eq}`,
    'pow.ten.prompt.name': `Écris {name, select, hundred {cent} thousand {mille} million {un million} other {un milliard}} comme puissance de dix. Quel exposant va dans la case${NNBSP}? {eq}`,
    'pow.ten.step.name': `{name, select, hundred {Cent} thousand {Mille} million {Un million} other {Un milliard}}, c’est {x}${NBSP}: un 1 suivi de {n} zéros.`,
    'pow.ten.step.factors': `L’exposant {n} veut dire${NBSP}: {n, plural, one {un facteur 10} other {# facteurs 10}}. {eq}`,
    'pow.ten.step.zeros': `Chaque facteur 10 ajoute un zéro. C’est donc un 1 suivi de {n, plural, one {un zéro} other {# zéros}}${NBSP}: {x}`,
    'pow.ten.step.shift': `Fois {p} veut dire${NBSP}: chaque chiffre de {m} avance de {n, plural, one {# rang} other {# rangs}} vers la gauche.`,
    'pow.ten.step.count-shift': `Compare {m} et {x} dans le tableau de numération${NBSP}: chaque chiffre a avancé de {n, plural, one {# rang} other {# rangs}} vers la gauche.`,
    'pow.ten.step.fill': 'Remplis les rangs vides jusqu’aux unités avec des zéros.',
    'pow.ten.hint.name': `Écris le nombre avec des chiffres. Combien de zéros a-t-il${NNBSP}?`,
    'pow.ten.hint.count-zeros': 'Compte les zéros après le 1.',
    'pow.ten.hint.factors': 'Écris {p} comme un produit de facteurs 10.',
    'pow.ten.hint.zeros': 'Chaque facteur 10 ajoute un zéro.',
    'pow.ten.hint.factors-back': `Combien de facteurs 10 y a-t-il dans le nombre${NNBSP}?`,
    'pow.ten.hint.table': `Pense au tableau de numération${NBSP}: fois 10 fait avancer chaque chiffre d’un rang vers la gauche.`,
    'pow.ten.hint.shift':
      'Ici, chaque chiffre avance de {n, plural, one {# rang} other {# rangs}} vers la gauche.',
    'pow.ten.hint.count-shift': `De combien de rangs les chiffres de {m} doivent-ils avancer vers la gauche${NNBSP}?`,
    'pow.ten.feedback.digit-count': `L’exposant compte les facteurs 10, donc les zéros, pas tous les chiffres${NBSP}: {eq} a {n, plural, one {un zéro} other {# zéros}}.`,
    'pow.ten.feedback.zeros-appended':
      'N’ajoute pas simplement des zéros. Les chiffres de {m} avancent de {n, plural, one {# rang} other {# rangs}} vers la gauche, et la virgule reste à sa place.',

    'pow.sci.prompt.to-number': 'Écris {expr} comme un nombre sans puissance de dix.',
    'pow.sci.prompt.display':
      'Une calculatrice affiche {display}. Écris ce nombre sans puissance de dix.',
    'pow.sci.prompt.to-exponent': `Notation scientifique${NBSP}: quel exposant va dans la case${NNBSP}? {eq}`,
    'pow.sci.prompt.write': 'Écris {x} en notation scientifique.',
    'pow.sci.prompt.is-sci': `{expr} est-il écrit en notation scientifique${NNBSP}?`,
    'pow.sci.option.yes': 'Oui',
    'pow.sci.option.no': 'Non',
    'pow.sci.prompt.normalise': `Écris en notation scientifique. Quel exposant va dans la case${NNBSP}? {eq}`,
    'pow.sci.prompt.compare': `Que mets-tu dans la case${NBSP}: <, = ou >${NNBSP}? {pair}`,
    'pow.sci.prompt.compare.spoken': `Compare${NBSP}: {pair}. Le premier nombre est-il plus petit, égal ou plus grand${NNBSP}?`,
    'pow.sci.prompt.largest': `Quel nombre est le plus grand${NNBSP}?`,
    'pow.sci.prompt.round': `Arrondis à un chiffre après la virgule. Quel nombre va dans la case${NNBSP}? {eq}`,
    'pow.sci.step.point': `Place la virgule après le premier chiffre qui n’est pas 0${NBSP}: {m}.`,
    'pow.sci.step.jumps': `De {x} à {m}, la virgule saute de {n, plural, one {# rang} other {# rangs}} vers la gauche. L’exposant est donc {n}.`,
    'pow.sci.step.check': `Vérification${NBSP}: {x} a {k} chiffres avant la virgule, donc l’exposant est {eq}.`,
    'pow.sci.step.convert': `Écris d’abord en notation scientifique${NBSP}: {eq}`,
    'pow.sci.step.display': 'L’affichage {display} veut dire {expr}.',
    'pow.sci.step.shift': `Fois {p} veut dire${NBSP}: chaque chiffre de {m} avance de {n, plural, one {# rang} other {# rangs}} vers la gauche. Remplis les rangs vides jusqu’aux unités avec des zéros.`,
    'pow.sci.step.digits': `Vérification${NBSP}: l’exposant {n} veut dire {k} chiffres avant la virgule.`,
    'pow.sci.step.rule':
      'En notation scientifique, devant la puissance de dix, il y a un nombre de 1 à moins de 10.',
    'pow.sci.step.is-sci-yes': `{a} est entre 1 et 10. Donc oui${NBSP}: {expr} est en notation scientifique.`,
    'pow.sci.step.is-sci-no': `{a} est {side, select, big {plus grand que 10} other {plus petit que 1}}. Donc non. En notation scientifique${NBSP}: {eq}`,
    'pow.sci.step.split': `Écris le nombre devant la puissance de dix avec un nombre de 1 à moins de 10${NBSP}: {eq}`,
    'pow.sci.step.normalise-up': `Le nombre devant devient {f} fois plus petit. L’exposant augmente donc de {count}${NBSP}: {n} devient {k}.`,
    'pow.sci.step.normalise-down': `Le nombre devant devient {f} fois plus grand. L’exposant diminue donc de {count}${NBSP}: {n} devient {k}.`,
    'pow.sci.step.same-rung': `Les deux nombres ont l’exposant {n}. Ce sont alors les nombres devant qui décident${NBSP}: {a} et {b}.`,
    'pow.sci.step.rung': `Compare d’abord les exposants${NBSP}: {a} et {b}. Le plus grand exposant donne le plus grand nombre, quel que soit le nombre devant.`,
    'pow.sci.step.relation': `Donc${NBSP}: {pair}`,
    'pow.sci.word.less': 'est plus petit que',
    'pow.sci.word.equal': 'est égal à',
    'pow.sci.word.greater': 'est plus grand que',
    'pow.sci.step.largest-rung':
      '{count, plural, one {Un seul nombre a le plus grand exposant, {n}.} other {# nombres ont le plus grand exposant, {n}. Entre eux, c’est le nombre devant qui décide.}}',
    'pow.sci.step.largest': 'Le plus grand est {x}.',
    'pow.sci.step.exact': `Écris d’abord le nombre exactement${NBSP}: {eq}`,
    'pow.sci.step.round': `Arrondis {a} à un chiffre après la virgule${NBSP}: {b}.`,
    'pow.sci.hint.point': 'Place la virgule après le premier chiffre qui n’est pas 0.',
    'pow.sci.hint.count': 'Compte de combien de rangs la virgule saute.',
    'pow.sci.hint.rule': `Notation scientifique${NBSP}: devant, un nombre de 1 à moins de 10, puis fois une puissance de dix.`,
    'pow.sci.hint.normalise':
      'Le nombre devant doit être de 1 à moins de 10. S’il devient plus petit, l’exposant devient plus grand.',
    'pow.sci.hint.split': 'Écris {a} comme {b} fois une puissance de dix.',
    'pow.sci.hint.rung': 'Compare d’abord les exposants.',
    'pow.sci.hint.same-rung': 'Le nombre devant ne décide que si les exposants sont égaux.',
    'pow.sci.hint.exact':
      'Écris d’abord le nombre exactement, comme un nombre de 1 à moins de 10 fois {p}.',
    'pow.sci.hint.round': 'Arrondis ensuite le nombre devant à un chiffre après la virgule.',
    'pow.sci.feedback.digits-counted': `L’exposant ne compte pas les chiffres${NBSP}: {eq} a {n} zéros, mais {k} chiffres. Compte de combien de rangs la virgule saute.`,
    'pow.sci.feedback.zeros-counted': `Ne compte pas seulement les zéros. La virgule saute de {x} jusqu’après le premier chiffre${NBSP}: {m}. Chaque rang compte, aussi ceux des chiffres qui ne sont pas des zéros.`,
    'pow.sci.feedback.wrong-way': `Écris le nombre en entier${NBSP}: {x}. Si le nombre devant devient {side, select, big {plus petit, l’exposant doit devenir plus grand} other {plus grand, l’exposant doit devenir plus petit}}.`,
    'pow.sci.feedback.compare-by-factor': `Compare d’abord les exposants${NBSP}: chaque marche est dix fois plus grande que celle du dessous. Le nombre devant ne décide que si les exposants sont égaux.`,
  },
  'it-CH': {
    'pow.box': 'casella',
    'pow.ten.prompt.value': 'Scrivi {expr} come numero.',
    'pow.ten.prompt.exponent': 'Quale esponente va nella casella? {eq}',
    'pow.ten.prompt.name':
      'Scrivi {name, select, hundred {cento} thousand {mille} million {un milione} other {un miliardo}} come potenza di dieci. Quale esponente va nella casella? {eq}',
    'pow.ten.step.name':
      '{name, select, hundred {Cento} thousand {Mille} million {Un milione} other {Un miliardo}} è {x}: un 1 seguito da {n} zeri.',
    'pow.ten.step.factors':
      'L’esponente {n} vuol dire: {n, plural, one {un fattore 10} other {# fattori 10}}. {eq}',
    'pow.ten.step.zeros':
      'Ogni fattore 10 aggiunge uno zero. Quindi un 1 seguito da {n, plural, one {uno zero} other {# zeri}}: {x}',
    'pow.ten.step.shift':
      'Per {p} vuol dire: ogni cifra di {m} si sposta di {n, plural, one {# posizione} other {# posizioni}} verso sinistra.',
    'pow.ten.step.count-shift':
      'Confronta {m} e {x} nella tabella delle posizioni: ogni cifra si è spostata di {n, plural, one {# posizione} other {# posizioni}} verso sinistra.',
    'pow.ten.step.fill': 'Riempi con zeri le posizioni vuote fino alle unità.',
    'pow.ten.hint.name': 'Scrivi il numero con le cifre. Quanti zeri ha?',
    'pow.ten.hint.count-zeros': 'Conta gli zeri dopo l’1.',
    'pow.ten.hint.factors': 'Scrivi {p} come prodotto di fattori 10.',
    'pow.ten.hint.zeros': 'Ogni fattore 10 aggiunge uno zero.',
    'pow.ten.hint.factors-back': 'Quanti fattori 10 ci sono nel numero?',
    'pow.ten.hint.table':
      'Pensa alla tabella delle posizioni: per 10 sposta ogni cifra di una posizione verso sinistra.',
    'pow.ten.hint.shift':
      'Qui ogni cifra si sposta di {n, plural, one {# posizione} other {# posizioni}} verso sinistra.',
    'pow.ten.hint.count-shift':
      'Di quante posizioni devono spostarsi verso sinistra le cifre di {m}?',
    'pow.ten.feedback.digit-count':
      'L’esponente conta i fattori 10, cioè gli zeri, non tutte le cifre: {eq} ha {n, plural, one {uno zero} other {# zeri}}.',
    'pow.ten.feedback.zeros-appended':
      'Non aggiungere semplicemente degli zeri. Le cifre di {m} si spostano di {n, plural, one {# posizione} other {# posizioni}} verso sinistra e la virgola resta al suo posto.',

    'pow.sci.prompt.to-number': 'Scrivi {expr} come numero senza potenza di dieci.',
    'pow.sci.prompt.display':
      'Una calcolatrice mostra {display}. Scrivi questo numero senza potenza di dieci.',
    'pow.sci.prompt.to-exponent': 'Notazione scientifica: quale esponente va nella casella? {eq}',
    'pow.sci.prompt.write': 'Scrivi {x} in notazione scientifica.',
    'pow.sci.prompt.is-sci': '{expr} è scritto in notazione scientifica?',
    'pow.sci.option.yes': 'Sì',
    'pow.sci.option.no': 'No',
    'pow.sci.prompt.normalise':
      'Scrivi in notazione scientifica. Quale esponente va nella casella? {eq}',
    'pow.sci.prompt.compare': 'Che cosa va nella casella: <, = o >? {pair}',
    'pow.sci.prompt.compare.spoken':
      'Confronta: {pair}. Il primo numero è più piccolo, uguale o più grande?',
    'pow.sci.prompt.largest': 'Quale numero è il più grande?',
    'pow.sci.prompt.round':
      'Arrotonda a una cifra dopo la virgola. Quale numero va nella casella? {eq}',
    'pow.sci.step.point': 'Metti la virgola dopo la prima cifra diversa da 0: {m}.',
    'pow.sci.step.jumps':
      'Da {x} a {m} la virgola salta di {n, plural, one {# posizione} other {# posizioni}} verso sinistra. L’esponente è quindi {n}.',
    'pow.sci.step.check':
      'Controllo: {x} ha {k} cifre prima della virgola, quindi l’esponente è {eq}.',
    'pow.sci.step.convert': 'Scrivi prima in notazione scientifica: {eq}',
    'pow.sci.step.display': 'Il display {display} vuol dire {expr}.',
    'pow.sci.step.shift':
      'Per {p} vuol dire: ogni cifra di {m} si sposta di {n, plural, one {# posizione} other {# posizioni}} verso sinistra. Riempi con zeri le posizioni vuote fino alle unità.',
    'pow.sci.step.digits': 'Controllo: l’esponente {n} vuol dire {k} cifre prima della virgola.',
    'pow.sci.step.rule':
      'Nella notazione scientifica, davanti alla potenza di dieci c’è un numero da 1 a meno di 10.',
    'pow.sci.step.is-sci-yes': '{a} è tra 1 e 10. Quindi sì: {expr} è in notazione scientifica.',
    'pow.sci.step.is-sci-no':
      '{a} è {side, select, big {più grande di 10} other {più piccolo di 1}}. Quindi no. In notazione scientifica: {eq}',
    'pow.sci.step.split':
      'Scrivi il numero davanti alla potenza di dieci con un numero da 1 a meno di 10: {eq}',
    'pow.sci.step.normalise-up':
      'Il numero davanti diventa {f} volte più piccolo. Per questo l’esponente aumenta di {count}: {n} diventa {k}.',
    'pow.sci.step.normalise-down':
      'Il numero davanti diventa {f} volte più grande. Per questo l’esponente diminuisce di {count}: {n} diventa {k}.',
    'pow.sci.step.same-rung':
      'I due numeri hanno l’esponente {n}. Allora decidono i numeri davanti: {a} e {b}.',
    'pow.sci.step.rung':
      'Confronta prima gli esponenti: {a} e {b}. L’esponente più grande dà il numero più grande, qualunque sia il numero davanti.',
    'pow.sci.step.relation': 'Quindi: {pair}',
    'pow.sci.word.less': 'è minore di',
    'pow.sci.word.equal': 'è uguale a',
    'pow.sci.word.greater': 'è maggiore di',
    'pow.sci.step.largest-rung':
      '{count, plural, one {Un solo numero ha l’esponente più grande, {n}.} other {# numeri hanno l’esponente più grande, {n}. Tra loro decide il numero davanti.}}',
    'pow.sci.step.largest': 'Il più grande è {x}.',
    'pow.sci.step.exact': 'Scrivi prima il numero in modo esatto: {eq}',
    'pow.sci.step.round': 'Arrotonda {a} a una cifra dopo la virgola: {b}.',
    'pow.sci.hint.point': 'Metti la virgola dopo la prima cifra diversa da 0.',
    'pow.sci.hint.count': 'Conta di quante posizioni salta la virgola.',
    'pow.sci.hint.rule':
      'Notazione scientifica: davanti un numero da 1 a meno di 10, poi per una potenza di dieci.',
    'pow.sci.hint.normalise':
      'Il numero davanti deve essere da 1 a meno di 10. Se diventa più piccolo, l’esponente diventa più grande.',
    'pow.sci.hint.split': 'Scrivi {a} come {b} per una potenza di dieci.',
    'pow.sci.hint.rung': 'Confronta prima gli esponenti.',
    'pow.sci.hint.same-rung': 'Il numero davanti decide solo se gli esponenti sono uguali.',
    'pow.sci.hint.exact':
      'Scrivi prima il numero in modo esatto, come numero da 1 a meno di 10 per {p}.',
    'pow.sci.hint.round': 'Poi arrotonda il numero davanti a una cifra dopo la virgola.',
    'pow.sci.feedback.digits-counted':
      'L’esponente non conta le cifre: {eq} ha {n} zeri, ma {k} cifre. Conta di quante posizioni salta la virgola.',
    'pow.sci.feedback.zeros-counted':
      'Non contare solo gli zeri. La virgola salta da {x} fino a dopo la prima cifra: {m}. Ogni posizione conta, anche quelle delle cifre che non sono zeri.',
    'pow.sci.feedback.wrong-way':
      'Scrivi il numero per esteso: {x}. Se il numero davanti diventa {side, select, big {più piccolo, l’esponente deve diventare più grande} other {più grande, l’esponente deve diventare più piccolo}}.',
    'pow.sci.feedback.compare-by-factor':
      'Confronta prima gli esponenti: ogni gradino è dieci volte più grande di quello sotto. Il numero davanti decide solo se gli esponenti sono uguali.',
  },
  en: {
    'pow.box': 'box',
    'pow.ten.prompt.value': 'Write {expr} as a number.',
    'pow.ten.prompt.exponent': 'Which exponent goes in the box? {eq}',
    'pow.ten.prompt.name':
      'Write {name, select, hundred {a hundred} thousand {a thousand} million {a million} other {a billion}} as a power of ten. Which exponent goes in the box? {eq}',
    'pow.ten.step.name':
      '{name, select, hundred {A hundred} thousand {A thousand} million {A million} other {A billion}} is {x}: a 1 with {n} zeros.',
    'pow.ten.step.factors':
      'The exponent {n} means: {n, plural, one {one factor 10} other {# factors 10}}. {eq}',
    'pow.ten.step.zeros':
      'Each factor 10 gives one more zero. So it is a 1 with {n, plural, one {one zero} other {# zeros}}: {x}',
    'pow.ten.step.shift':
      'Times {p} means: every digit of {m} moves {n, plural, one {# place} other {# places}} to the left.',
    'pow.ten.step.count-shift':
      'Compare {m} and {x} in the place-value table: every digit has moved {n, plural, one {# place} other {# places}} to the left.',
    'pow.ten.step.fill': 'Fill the empty places up to the ones with zeros.',
    'pow.ten.hint.name': 'Write the number with digits. How many zeros does it have?',
    'pow.ten.hint.count-zeros': 'Count the zeros after the 1.',
    'pow.ten.hint.factors': 'Write {p} as a product of factors 10.',
    'pow.ten.hint.zeros': 'Each factor 10 gives one more zero.',
    'pow.ten.hint.factors-back': 'How many factors 10 are in the number?',
    'pow.ten.hint.table':
      'Think of the place-value table: times 10 moves every digit one place to the left.',
    'pow.ten.hint.shift':
      'Here every digit moves {n, plural, one {# place} other {# places}} to the left.',
    'pow.ten.hint.count-shift': 'How many places to the left must the digits of {m} move?',
    'pow.ten.feedback.digit-count':
      'The exponent counts the factors 10, so the zeros, not all the digits: {eq} has {n, plural, one {one zero} other {# zeros}}.',
    'pow.ten.feedback.zeros-appended':
      'Do not just add zeros. The digits of {m} move {n, plural, one {# place} other {# places}} to the left, and the point stays where it is.',

    'pow.sci.prompt.to-number': 'Write {expr} as a number without a power of ten.',
    'pow.sci.prompt.display':
      'A calculator shows {display}. Write the number without a power of ten.',
    'pow.sci.prompt.to-exponent': 'Scientific notation: which exponent goes in the box? {eq}',
    'pow.sci.prompt.write': 'Write {x} in scientific notation.',
    'pow.sci.prompt.is-sci': 'Is {expr} written in scientific notation?',
    'pow.sci.option.yes': 'Yes',
    'pow.sci.option.no': 'No',
    'pow.sci.prompt.normalise':
      'Write in scientific notation. Which exponent goes in the box? {eq}',
    'pow.sci.prompt.compare': 'What goes in the box: <, = or >? {pair}',
    'pow.sci.prompt.compare.spoken':
      'Compare: {pair}. Is the first number smaller, equal or larger?',
    'pow.sci.prompt.largest': 'Which number is the largest?',
    'pow.sci.prompt.round': 'Round to one decimal place. Which number goes in the box? {eq}',
    'pow.sci.step.point': 'Put the point after the first digit that is not 0: {m}.',
    'pow.sci.step.jumps':
      'From {x} to {m} the point jumps {n, plural, one {# place} other {# places}} to the left. So the exponent is {n}.',
    'pow.sci.step.check': 'Check: {x} has {k} digits before the point, so the exponent is {eq}.',
    'pow.sci.step.convert': 'First write it in scientific notation: {eq}',
    'pow.sci.step.display': 'The display {display} means {expr}.',
    'pow.sci.step.shift':
      'Times {p} means: every digit of {m} moves {n, plural, one {# place} other {# places}} to the left. Fill the empty places up to the ones with zeros.',
    'pow.sci.step.digits': 'Check: exponent {n} means {k} digits before the point.',
    'pow.sci.step.rule':
      'In scientific notation, the number in front of the power of ten is from 1 to under 10.',
    'pow.sci.step.is-sci-yes': '{a} is between 1 and 10. So yes: {expr} is in scientific notation.',
    'pow.sci.step.is-sci-no':
      '{a} is {side, select, big {larger than 10} other {smaller than 1}}. So no. In scientific notation: {eq}',
    'pow.sci.step.split':
      'Write the number in front of the power of ten with a number from 1 to under 10: {eq}',
    'pow.sci.step.normalise-up':
      'The number in front gets {f} times smaller. So the exponent gets {count} larger: {n} becomes {k}.',
    'pow.sci.step.normalise-down':
      'The number in front gets {f} times larger. So the exponent gets {count} smaller: {n} becomes {k}.',
    'pow.sci.step.same-rung':
      'Both numbers have the exponent {n}. Then the numbers in front decide: {a} and {b}.',
    'pow.sci.step.rung':
      'First compare the exponents: {a} and {b}. The larger exponent gives the larger number, whatever stands in front.',
    'pow.sci.step.relation': 'So: {pair}',
    'pow.sci.word.less': 'is less than',
    'pow.sci.word.equal': 'is equal to',
    'pow.sci.word.greater': 'is greater than',
    'pow.sci.step.largest-rung':
      '{count, plural, one {Only one number has the largest exponent, {n}.} other {# numbers have the largest exponent, {n}. Among them, the number in front decides.}}',
    'pow.sci.step.largest': 'The largest is {x}.',
    'pow.sci.step.exact': 'First write the number exactly: {eq}',
    'pow.sci.step.round': 'Round {a} to one decimal place: {b}.',
    'pow.sci.hint.point': 'Put the point after the first digit that is not 0.',
    'pow.sci.hint.count': 'Count how many places the point jumps.',
    'pow.sci.hint.rule':
      'Scientific notation: in front a number from 1 to under 10, then times a power of ten.',
    'pow.sci.hint.normalise':
      'The number in front must be from 1 to under 10. If it gets smaller, the exponent gets larger.',
    'pow.sci.hint.split': 'Write {a} as {b} times a power of ten.',
    'pow.sci.hint.rung': 'First compare the exponents.',
    'pow.sci.hint.same-rung': 'The number in front only decides when the exponents are equal.',
    'pow.sci.hint.exact':
      'First write the number exactly, as a number from 1 to under 10 times {p}.',
    'pow.sci.hint.round': 'Then round the number in front to one decimal place.',
    'pow.sci.feedback.digits-counted':
      'The exponent does not count the digits: {eq} has {n} zeros but {k} digits. Count how many places the point jumps.',
    'pow.sci.feedback.zeros-counted':
      'Do not count only the zeros. The point jumps from {x} to just after the first digit: {m}. Every place counts, also those of digits that are not zeros.',
    'pow.sci.feedback.wrong-way':
      'Write the number out: {x}. If the number in front gets {side, select, big {smaller, the exponent must get larger} other {larger, the exponent must get smaller}}.',
    'pow.sci.feedback.compare-by-factor':
      'First compare the exponents: each step is ten times the one below. The number in front only decides when the exponents are equal.',
  },
  rm: {
    'pow.box': 'chaschetta',
    'pow.ten.prompt.value': 'Scriva {expr} sco dumber.',
    'pow.ten.prompt.exponent': 'Tge exponent tutga en la chaschetta? {eq}',
    'pow.ten.prompt.name':
      'Scriva {name, select, hundred {tschient} thousand {milli} million {in milliun} other {ina milliarda}} sco potenza da diesch. Tge exponent tutga en la chaschetta? {eq}',
    'pow.ten.step.name':
      '{name, select, hundred {Tschient} thousand {Milli} million {In milliun} other {Ina milliarda}} è {x}: in 1 cun {n} nullas.',
    'pow.ten.step.factors':
      'L’exponent {n} vul dir: {n, plural, one {in factur 10} other {# facturs 10}}. {eq}',
    'pow.ten.step.zeros':
      'Mintga factur 10 dat ina nulla dapli. Pia in 1 cun {n, plural, one {ina nulla} other {# nullas}}: {x}',
    'pow.ten.step.shift':
      'Giada {p} vul dir: mintga cifra da {m} sa mova {n, plural, one {# posiziun} other {# posiziuns}} a sanestra.',
    'pow.ten.step.count-shift':
      'Cumpareglia {m} e {x} en la tabella da las posiziuns: mintga cifra è sa movida {n, plural, one {# posiziun} other {# posiziuns}} a sanestra.',
    'pow.ten.step.fill': 'Las posiziuns vidas fin a las unitads emplenas ti cun nullas.',
    'pow.ten.hint.name': 'Scriva il dumber cun cifras. Quantas nullas ha el?',
    'pow.ten.hint.count-zeros': 'Dumbra las nullas suenter il 1.',
    'pow.ten.hint.factors': 'Scriva {p} sco product da facturs 10.',
    'pow.ten.hint.zeros': 'Mintga factur 10 dat ina nulla dapli.',
    'pow.ten.hint.factors-back': 'Quants facturs 10 èn en il dumber?',
    'pow.ten.hint.table':
      'Pensa a la tabella da las posiziuns: giada 10 mova mintga cifra ina posiziun a sanestra.',
    'pow.ten.hint.shift':
      'Qua sa mova mintga cifra {n, plural, one {# posiziun} other {# posiziuns}} a sanestra.',
    'pow.ten.hint.count-shift': 'Quantas posiziuns ston las cifras da {m} sa mover a sanestra?',
    'pow.ten.feedback.digit-count':
      'L’exponent dumbra ils facturs 10, pia las nullas, betg tut las cifras: {eq} ha {n, plural, one {ina nulla} other {# nullas}}.',
    'pow.ten.feedback.zeros-appended':
      'Na agiunta betg simplamain nullas. Las cifras da {m} sa movan {n, plural, one {# posiziun} other {# posiziuns}} a sanestra, ed il punct resta nua ch’el è.',

    'pow.sci.prompt.to-number': 'Scriva {expr} sco dumber senza potenza da diesch.',
    'pow.sci.prompt.display':
      'Ina maschina da quintar mussa {display}. Scriva il dumber senza potenza da diesch.',
    'pow.sci.prompt.to-exponent': 'Notaziun scientifica: Tge exponent tutga en la chaschetta? {eq}',
    'pow.sci.prompt.write': 'Scriva {x} en notaziun scientifica.',
    'pow.sci.prompt.is-sci': 'È {expr} scrit en notaziun scientifica?',
    'pow.sci.option.yes': 'Gea',
    'pow.sci.option.no': 'Na',
    'pow.sci.prompt.normalise':
      'Scriva en notaziun scientifica. Tge exponent tutga en la chaschetta? {eq}',
    'pow.sci.prompt.compare': 'Tge tutga en la chaschetta: <, = u >? {pair}',
    'pow.sci.prompt.compare.spoken':
      'Cumpareglia: {pair}. È l’emprim dumber pli pitschen, egual u pli grond?',
    'pow.sci.prompt.largest': 'Tge dumber è il pli grond?',
    'pow.sci.prompt.round':
      'Arrunda sin ina posiziun suenter il punct. Tge dumber tutga en la chaschetta? {eq}',
    'pow.sci.step.point': 'Metta il punct suenter l’emprima cifra che n’è betg 0: {m}.',
    'pow.sci.step.jumps':
      'Da {x} fin {m} siglia il punct {n, plural, one {# posiziun} other {# posiziuns}} a sanestra. L’exponent è pia {n}.',
    'pow.sci.step.check': 'Controlla: {x} ha {k} cifras davant il punct, pia è l’exponent {eq}.',
    'pow.sci.step.convert': 'Scriva l’emprim en notaziun scientifica: {eq}',
    'pow.sci.step.display': 'L’indicaziun {display} vul dir {expr}.',
    'pow.sci.step.shift':
      'Giada {p} vul dir: mintga cifra da {m} sa mova {n, plural, one {# posiziun} other {# posiziuns}} a sanestra. Las posiziuns vidas fin a las unitads emplenas ti cun nullas.',
    'pow.sci.step.digits': 'Controlla: l’exponent {n} vul dir {k} cifras davant il punct.',
    'pow.sci.step.rule':
      'En la notaziun scientifica stat avant la potenza da diesch in dumber da 1 fin sut 10.',
    'pow.sci.step.is-sci-yes': '{a} è tranter 1 e 10. Pia gea: {expr} è en notaziun scientifica.',
    'pow.sci.step.is-sci-no':
      '{a} è {side, select, big {pli grond che 10} other {pli pitschen che 1}}. Pia na. En notaziun scientifica: {eq}',
    'pow.sci.step.split':
      'Scriva il dumber avant la potenza da diesch cun in dumber da 1 fin sut 10: {eq}',
    'pow.sci.step.normalise-up':
      'Il dumber davant daventa {f} giadas pli pitschen. Perquai daventa l’exponent {count} pli grond: ord {n} vegn {k}.',
    'pow.sci.step.normalise-down':
      'Il dumber davant daventa {f} giadas pli grond. Perquai daventa l’exponent {count} pli pitschen: ord {n} vegn {k}.',
    'pow.sci.step.same-rung':
      'Omadus dumbers han l’exponent {n}. Lura decidan ils dumbers davant: {a} e {b}.',
    'pow.sci.step.rung':
      'Cumpareglia l’emprim ils exponents: {a} e {b}. L’exponent pli grond dat il dumber pli grond, tge che stat davant.',
    'pow.sci.step.relation': 'Pia: {pair}',
    'pow.sci.word.less': 'è pli pitschen che',
    'pow.sci.word.equal': 'è egual a',
    'pow.sci.word.greater': 'è pli grond che',
    'pow.sci.step.largest-rung':
      '{count, plural, one {Mo in dumber ha il pli grond exponent, {n}.} other {# dumbers han il pli grond exponent, {n}. Tranter quels decida il dumber davant.}}',
    'pow.sci.step.largest': 'Il pli grond è {x}.',
    'pow.sci.step.exact': 'Scriva l’emprim il dumber exactamain: {eq}',
    'pow.sci.step.round': 'Arrunda {a} sin ina posiziun suenter il punct: {b}.',
    'pow.sci.hint.point': 'Metta il punct suenter l’emprima cifra che n’è betg 0.',
    'pow.sci.hint.count': 'Dumbra quantas posiziuns ch’il punct siglia.',
    'pow.sci.hint.rule':
      'Notaziun scientifica: davant in dumber da 1 fin sut 10, lura giada ina potenza da diesch.',
    'pow.sci.hint.normalise':
      'Il dumber davant sto esser da 1 fin sut 10. Sch’el daventa pli pitschen, daventa l’exponent pli grond.',
    'pow.sci.hint.split': 'Scriva {a} sco {b} giada ina potenza da diesch.',
    'pow.sci.hint.rung': 'Cumpareglia l’emprim ils exponents.',
    'pow.sci.hint.same-rung': 'Il dumber davant decida mo, sch’ils exponents èn eguals.',
    'pow.sci.hint.exact':
      'Scriva l’emprim il dumber exactamain, sco dumber da 1 fin sut 10 giada {p}.',
    'pow.sci.hint.round': 'Arrunda lura il dumber davant sin ina posiziun suenter il punct.',
    'pow.sci.feedback.digits-counted':
      'L’exponent na dumbra betg las cifras: {eq} ha {n} nullas, ma {k} cifras. Dumbra quantas posiziuns ch’il punct siglia.',
    'pow.sci.feedback.zeros-counted':
      'Na dumbra betg mo las nullas. Il punct siglia da {x} fin suenter l’emprima cifra: {m}. Mintga posiziun dumbra, era quellas da las cifras che n’èn betg nullas.',
    'pow.sci.feedback.wrong-way':
      'Scriva ora il dumber: {x}. Sch’il dumber davant daventa {side, select, big {pli pitschen, sto l’exponent daventar pli grond} other {pli grond, sto l’exponent daventar pli pitschen}}.',
    'pow.sci.feedback.compare-by-factor':
      'Cumpareglia l’emprim ils exponents: mintga stgalim è diesch giadas uschè grond sco quel sut el. Il dumber davant decida mo, sch’ils exponents èn eguals.',
  },
}
