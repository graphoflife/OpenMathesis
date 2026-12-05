/**
 * Messages of the systems topic: items, steps, hints, feedback and word
 * problems (theory.md sections 5–9). Lesson, summary and uses texts are in
 * messages-lessons.ts. Romansh is AI-written and unreviewed (G4).
 */
import type { Messages } from '@openmathesis/pack-sdk'
import { NBSP, NNBSP, mergeMessages } from '../../src/lib.ts'
import { lessonMessages } from './messages-lessons.ts'

const itemMessages: Messages = {
  'de-CH': {
    'eq.system.pair.read': 'x gleich {x}, y gleich {y}',
    'eq.system.set.letter': 'L',
    'eq.system.set.read': 'L enthält das Paar x gleich {x}, y gleich {y}',
    'eq.system.read': 'Gleichung 1: {one}. Gleichung 2: {two}.',
    'eq.system.prompt.value': 'Löse das Gleichungssystem: {sys} Wie gross ist {v}?',
    'eq.system.prompt.pair': 'Löse das Gleichungssystem: {sys} Welches Zahlenpaar ist die Lösung?',
    'eq.system.prompt.tables': 'Welches Zahlenpaar erfüllt beide Gleichungen? {sys}',
    'eq.system.prompt.check': 'Ist {pair} eine Lösung dieses Gleichungssystems? {sys}',
    'eq.system.check.both': 'Ja, beide Gleichungen stimmen.',
    'eq.system.check.only-one': 'Nein, nur Gleichung I stimmt.',
    'eq.system.check.only-two': 'Nein, nur Gleichung II stimmt.',
    'eq.system.check.neither': 'Nein, keine der beiden Gleichungen stimmt.',
    'eq.system.step.solve': 'Also {eq}.',
    'eq.system.step.back': 'Setze {known} in {line} ein: {eq}, also {sol}.',
    'eq.system.step.standard': 'Bringe in {line} alle Variablen auf die linke Seite: {eq}.',
    'eq.system.step.multiply': 'Multipliziere {line} mit {k}: {eq}.',
    'eq.system.step.multiply-both': 'Multipliziere I mit {k1} und II mit {k2}:',
    'eq.system.step.add': 'Addiere die beiden Gleichungen, {v} fällt weg: {eq}.',
    'eq.system.step.subtract': 'Subtrahiere II von I, {v} fällt weg: {eq}.',
    'eq.system.step.substitute':
      '{from} sagt, was {v} ist. Setze diesen Term in Klammern in {into} ein: {eq}.',
    'eq.system.step.expand': 'Löse die Klammer auf und fasse zusammen: {eq}.',
    'eq.system.step.isolate': 'Variablen links, Zahlen rechts: {eq}.',
    'eq.system.step.equate':
      'Beide Gleichungen sagen, was {v} ist. Setze die beiden Terme gleich: {eq}.',
    'eq.system.step.check-yes': 'Gleichung {line}: {eq}. Stimmt.',
    'eq.system.step.check-no': 'Gleichung {line}: {eq}, nicht {c}. Stimmt nicht.',
    'eq.system.step.check-result':
      '{result, select, both {Das Paar erfüllt beide Gleichungen: Es ist eine Lösung des Systems.} other {Eine Lösung des Systems muss beide Gleichungen erfüllen. Dieses Paar ist keine.}}',
    'eq.system.step.tables':
      'Setze die Paare der Reihe nach in beide Gleichungen ein. Nur ein Paar erfüllt beide.',
    'eq.system.step.check': 'Probe in beiden Gleichungen: {a} und {b}.',
    'eq.system.step.set': 'Die Lösungsmenge ist {set}.',
    'eq.system.step.asked': 'Gesucht ist {eq}.',
    'eq.system.hint.both': 'Ein Zahlenpaar ist eine Lösung, wenn es beide Gleichungen erfüllt.',
    'eq.system.hint.put-in': 'Setze {x} und {y} in jede Gleichung ein.',
    'eq.system.hint.try-pairs':
      'Setze jedes Paar in beide Gleichungen ein. Im Paar steht zuerst x, dann y.',
    'eq.system.hint.substitute':
      'Gleichung {line} sagt: {v} ist dasselbe wie {term}. Setze diesen Term in Klammern in die andere Gleichung ein.',
    'eq.system.hint.result': 'Du erhältst {eq}.',
    'eq.system.hint.equate': 'Beide Gleichungen sagen, was {v} ist. Setze die beiden Terme gleich.',
    'eq.system.hint.standard':
      'Bringe in Gleichung {line} zuerst alle Variablen auf die linke Seite.',
    'eq.system.hint.add':
      'Bei {v} stehen Gegenzahlen. Addiere die beiden Gleichungen, dann fällt {v} weg.',
    'eq.system.hint.subtract':
      'Bei {v} steht zweimal dieselbe Zahl. Subtrahiere II von I, dann fällt {v} weg.',
    'eq.system.hint.multiply-one':
      'Mache die Zahlen bei {v} zu Gegenzahlen: Multipliziere {line} mit {k} und addiere dann.',
    'eq.system.hint.multiply-both':
      'Mache die Zahlen bei {v} zu Gegenzahlen: Multipliziere I mit {k1} und II mit {k2} und addiere dann.',
    'eq.system.feedback.subtraction-sign':
      'Beim Subtrahieren wird jeder Teil von II mit seinem Vorzeichen abgezogen: {sub}. Richtig ist {eq}. Sicherer: Multipliziere II mit −1 und addiere.',
    'eq.system.feedback.bracket-missing':
      'Setze den ganzen Term in Klammern ein: {eq}. Dann wird jeder Summand mit {k} multipliziert.',
    'eq.system.feedback.right-side':
      'Multipliziere jede Seite ganz, auch die Zahl rechts: {line} mal {k} gibt {eq}.',
    'eq.system.feedback.value-swapped': 'Das ist der Wert von {other}. Gesucht ist {asked}.',
    'eq.system.feedback.pair-swapped': 'Im Zahlenpaar steht zuerst x, dann y: {pair}.',
    'eq.system.word.step.facts': 'Die zwei Angaben im Text geben zwei Gleichungen: {sys}',
    'eq.system.word.tickets':
      'Ein Museum verlangt für Erwachsene {pa} Fr. und für Kinder {pc} Fr. Eintritt. An einem Tag kommen {n} Personen und bezahlen zusammen {total} Fr. Wie viele {which, select, x {Erwachsene} other {Kinder}} waren es?',
    'eq.system.word.tickets.after': '{which, select, x {Erwachsene} other {Kinder}}',
    'eq.system.word.tickets.unknowns': '{x} ist die Anzahl Erwachsene, {y} die Anzahl Kinder.',
    'eq.system.word.tickets.answer': 'Es kamen {x} Erwachsene und {y} Kinder.',
    'eq.system.word.tickets.hint':
      'Zwei Angaben: die Personen zusammen und die Franken zusammen. {x} ist die Anzahl Erwachsene, {y} die Anzahl Kinder.',
    'eq.system.word.tickets.swapped':
      'Das ist die Anzahl {which, select, x {Kinder} other {Erwachsene}}. Gefragt ist die Anzahl {which, select, x {Erwachsene} other {Kinder}}.',
    'eq.system.word.coins':
      'In einem Kässeli liegen {n} Münzen, nur Zweifränkler und Fünfliber, zusammen {total} Fr. Wie viele {which, select, x {Zweifränkler} other {Fünfliber}} sind es?',
    'eq.system.word.coins.after': '{which, select, x {Zweifränkler} other {Fünfliber}}',
    'eq.system.word.coins.unknowns': '{x} ist die Anzahl Zweifränkler, {y} die Anzahl Fünfliber.',
    'eq.system.word.coins.answer': 'Es sind {x} Zweifränkler und {y} Fünfliber.',
    'eq.system.word.coins.hint':
      'Zwei Angaben: die Anzahl Münzen und der Betrag. {x} ist die Anzahl Zweifränkler, {y} die Anzahl Fünfliber.',
    'eq.system.word.coins.swapped':
      'Das ist die Anzahl {which, select, x {Fünfliber} other {Zweifränkler}}. Gefragt ist die Anzahl {which, select, x {Zweifränkler} other {Fünfliber}}.',
    'eq.system.word.kiosk':
      'Am Schulkiosk kosten {g1} Gipfeli und {k1} Kakao zusammen {c1} Fr., {g2} Gipfeli und {k2} Kakao zusammen {c2} Fr. Was kostet {which, select, x {ein Gipfeli} other {ein Kakao}}?',
    'eq.system.word.kiosk.after': 'Fr.',
    'eq.system.word.kiosk.unknowns':
      '{x} ist der Preis eines Gipfelis in Franken, {y} der Preis eines Kakaos.',
    'eq.system.word.kiosk.answer': 'Ein Gipfeli kostet {x} Fr., ein Kakao {y} Fr.',
    'eq.system.word.kiosk.hint':
      'Jeder Einkauf gibt eine Gleichung. {x} ist der Preis eines Gipfelis, {y} der Preis eines Kakaos.',
    'eq.system.word.kiosk.swapped':
      'Das ist der Preis {which, select, x {eines Kakaos} other {eines Gipfelis}}. Gefragt ist der Preis {which, select, x {eines Gipfelis} other {eines Kakaos}}.',
    'eq.system.word.numbers':
      'Die Summe von zwei Zahlen ist {sum}, ihre Differenz ist {diff}. Wie heisst die {which, select, x {grössere} other {kleinere}} Zahl?',
    'eq.system.word.numbers.unknowns': '{x} ist die grössere Zahl, {y} die kleinere.',
    'eq.system.word.numbers.answer': 'Die Zahlen heissen {x} und {y}.',
    'eq.system.word.numbers.hint':
      'Summe und Differenz geben zwei Gleichungen. {x} ist die grössere Zahl, {y} die kleinere.',
    'eq.system.word.numbers.swapped':
      'Das ist die {which, select, x {kleinere} other {grössere}} Zahl. Gefragt ist die {which, select, x {grössere} other {kleinere}}.',
  },
  'fr-CH': {
    'eq.system.pair.read': 'x égale {x}, y égale {y}',
    'eq.system.set.letter': 'S',
    'eq.system.set.read': 'S contient le couple x égale {x}, y égale {y}',
    'eq.system.read': `Équation 1${NBSP}: {one}. Équation 2${NBSP}: {two}.`,
    'eq.system.prompt.value': `Résous le système d’équations${NBSP}: {sys} Que vaut {v}${NNBSP}?`,
    'eq.system.prompt.pair': `Résous le système d’équations${NBSP}: {sys} Quel couple est la solution${NNBSP}?`,
    'eq.system.prompt.tables': `Quel couple vérifie les deux équations${NNBSP}? {sys}`,
    'eq.system.prompt.check': `{pair} est-il une solution de ce système${NNBSP}? {sys}`,
    'eq.system.check.both': 'Oui, les deux équations sont vraies.',
    'eq.system.check.only-one': 'Non, seule l’équation I est vraie.',
    'eq.system.check.only-two': 'Non, seule l’équation II est vraie.',
    'eq.system.check.neither': 'Non, aucune des deux équations n’est vraie.',
    'eq.system.step.solve': 'Donc {eq}.',
    'eq.system.step.back': `Remplace {known} dans {line}${NBSP}: {eq}, donc {sol}.`,
    'eq.system.step.standard': `Dans {line}, mets toutes les variables à gauche${NBSP}: {eq}.`,
    'eq.system.step.multiply': `Multiplie {line} par {k}${NBSP}: {eq}.`,
    'eq.system.step.multiply-both': `Multiplie I par {k1} et II par {k2}${NBSP}:`,
    'eq.system.step.add': `Additionne les deux équations, {v} disparaît${NBSP}: {eq}.`,
    'eq.system.step.subtract': `Soustrais II de I, {v} disparaît${NBSP}: {eq}.`,
    'eq.system.step.substitute': `{from} dit ce que vaut {v}. Remplace-le, entre parenthèses, dans {into}${NBSP}: {eq}.`,
    'eq.system.step.expand': `Supprime la parenthèse et réduis${NBSP}: {eq}.`,
    'eq.system.step.isolate': `Variables à gauche, nombres à droite${NBSP}: {eq}.`,
    'eq.system.step.equate': `Les deux équations disent ce que vaut {v}. Égale les deux expressions${NBSP}: {eq}.`,
    'eq.system.step.check-yes': `Équation {line}${NBSP}: {eq}. C’est juste.`,
    'eq.system.step.check-no': `Équation {line}${NBSP}: {eq}, pas {c}. C’est faux.`,
    'eq.system.step.check-result': `{result, select, both {Le couple vérifie les deux équations${NBSP}: c’est une solution du système.} other {Une solution du système doit vérifier les deux équations. Ce couple n’en est pas une.}}`,
    'eq.system.step.tables':
      'Remplace les couples l’un après l’autre dans les deux équations. Un seul couple les vérifie toutes les deux.',
    'eq.system.step.check': `Vérification dans les deux équations${NBSP}: {a} et {b}.`,
    'eq.system.step.set': 'L’ensemble des solutions est {set}.',
    'eq.system.step.asked': 'On cherche {eq}.',
    'eq.system.hint.both': 'Un couple est une solution s’il vérifie les deux équations.',
    'eq.system.hint.put-in': 'Remplace {x} et {y} dans chaque équation.',
    'eq.system.hint.try-pairs':
      'Remplace chaque couple dans les deux équations. Dans un couple, x vient d’abord, puis y.',
    'eq.system.hint.substitute': `L’équation {line} dit${NBSP}: {v} est la même chose que {term}. Remplace-le, entre parenthèses, dans l’autre équation.`,
    'eq.system.hint.result': 'Tu obtiens {eq}.',
    'eq.system.hint.equate':
      'Les deux équations disent ce que vaut {v}. Égale les deux expressions.',
    'eq.system.hint.standard':
      'Dans l’équation {line}, mets d’abord toutes les variables à gauche.',
    'eq.system.hint.add':
      'Devant {v}, il y a des nombres opposés. Additionne les deux équations, et {v} disparaît.',
    'eq.system.hint.subtract':
      'Devant {v}, il y a deux fois le même nombre. Soustrais II de I, et {v} disparaît.',
    'eq.system.hint.multiply-one': `Rends opposés les nombres devant {v}${NBSP}: multiplie {line} par {k}, puis additionne.`,
    'eq.system.hint.multiply-both': `Rends opposés les nombres devant {v}${NBSP}: multiplie I par {k1} et II par {k2}, puis additionne.`,
    'eq.system.feedback.subtraction-sign': `En soustrayant, chaque terme de II est retiré avec son signe${NBSP}: {sub}. Juste${NBSP}: {eq}. Plus sûr${NBSP}: multiplie II par −1 et additionne.`,
    'eq.system.feedback.bracket-missing': `Remplace toute l’expression entre parenthèses${NBSP}: {eq}. Ainsi chaque terme est multiplié par {k}.`,
    'eq.system.feedback.right-side': `Multiplie chaque membre en entier, aussi le nombre à droite${NBSP}: {line} fois {k} donne {eq}.`,
    'eq.system.feedback.value-swapped': 'C’est la valeur de {other}. On cherche {asked}.',
    'eq.system.feedback.pair-swapped': `Dans un couple, x vient d’abord, puis y${NBSP}: {pair}.`,
    'eq.system.word.step.facts': `Les deux informations du texte donnent deux équations${NBSP}: {sys}`,
    'eq.system.word.tickets': `Un musée demande {pa} francs aux adultes et {pc} francs aux enfants. Un jour, {n} personnes viennent et paient en tout {total} francs. Combien {which, select, x {d’adultes} other {d’enfants}} y avait-il${NNBSP}?`,
    'eq.system.word.tickets.after': '{which, select, x {adultes} other {enfants}}',
    'eq.system.word.tickets.unknowns': '{x} est le nombre d’adultes, {y} le nombre d’enfants.',
    'eq.system.word.tickets.answer': 'Il y avait {x} adultes et {y} enfants.',
    'eq.system.word.tickets.hint': `Deux informations${NBSP}: le nombre de personnes et le montant en francs. {x} est le nombre d’adultes, {y} le nombre d’enfants.`,
    'eq.system.word.tickets.swapped':
      'C’est le nombre {which, select, x {d’enfants} other {d’adultes}}. On demande le nombre {which, select, x {d’adultes} other {d’enfants}}.',
    'eq.system.word.coins': `Une tirelire contient {n} pièces, seulement des pièces de 2 francs et de 5 francs, en tout {total} francs. Combien y a-t-il de pièces de {which, select, x {2 francs} other {5 francs}}${NNBSP}?`,
    'eq.system.word.coins.after':
      '{which, select, x {pièces de 2 francs} other {pièces de 5 francs}}',
    'eq.system.word.coins.unknowns':
      '{x} est le nombre de pièces de 2 francs, {y} le nombre de pièces de 5 francs.',
    'eq.system.word.coins.answer': 'Il y a {x} pièces de 2 francs et {y} pièces de 5 francs.',
    'eq.system.word.coins.hint': `Deux informations${NBSP}: le nombre de pièces et le montant. {x} est le nombre de pièces de 2 francs, {y} celui de pièces de 5 francs.`,
    'eq.system.word.coins.swapped':
      'C’est le nombre de pièces de {which, select, x {5 francs} other {2 francs}}. On demande les pièces de {which, select, x {2 francs} other {5 francs}}.',
    'eq.system.word.kiosk': `Au kiosque de l’école, {g1, plural, one {# croissant} other {# croissants}} et {k1, plural, one {# chocolat chaud} other {# chocolats chauds}} coûtent {c1} francs, {g2, plural, one {# croissant} other {# croissants}} et {k2, plural, one {# chocolat chaud} other {# chocolats chauds}} coûtent {c2} francs. Combien coûte {which, select, x {un croissant} other {un chocolat chaud}}${NNBSP}?`,
    'eq.system.word.kiosk.after': 'fr.',
    'eq.system.word.kiosk.unknowns':
      '{x} est le prix d’un croissant en francs, {y} le prix d’un chocolat chaud.',
    'eq.system.word.kiosk.answer': 'Un croissant coûte {x} francs, un chocolat chaud {y} francs.',
    'eq.system.word.kiosk.hint':
      'Chaque achat donne une équation. {x} est le prix d’un croissant, {y} celui d’un chocolat chaud.',
    'eq.system.word.kiosk.swapped':
      'C’est le prix {which, select, x {d’un chocolat chaud} other {d’un croissant}}. On demande le prix {which, select, x {d’un croissant} other {d’un chocolat chaud}}.',
    'eq.system.word.numbers': `La somme de deux nombres est {sum}, leur différence est {diff}. Quel est le {which, select, x {plus grand} other {plus petit}} nombre${NNBSP}?`,
    'eq.system.word.numbers.unknowns': '{x} est le plus grand nombre, {y} le plus petit.',
    'eq.system.word.numbers.answer': 'Les nombres sont {x} et {y}.',
    'eq.system.word.numbers.hint':
      'La somme et la différence donnent deux équations. {x} est le plus grand nombre, {y} le plus petit.',
    'eq.system.word.numbers.swapped':
      'C’est le {which, select, x {plus petit} other {plus grand}} nombre. On demande le {which, select, x {plus grand} other {plus petit}}.',
  },
  'it-CH': {
    'eq.system.pair.read': 'x uguale {x}, y uguale {y}',
    'eq.system.set.letter': 'S',
    'eq.system.set.read': 'S contiene la coppia x uguale {x}, y uguale {y}',
    'eq.system.read': 'Equazione 1: {one}. Equazione 2: {two}.',
    'eq.system.prompt.value': 'Risolvi il sistema di equazioni: {sys} Quanto vale {v}?',
    'eq.system.prompt.pair': 'Risolvi il sistema di equazioni: {sys} Quale coppia è la soluzione?',
    'eq.system.prompt.tables': 'Quale coppia soddisfa entrambe le equazioni? {sys}',
    'eq.system.prompt.check': '{pair} è una soluzione di questo sistema? {sys}',
    'eq.system.check.both': 'Sì, entrambe le equazioni sono vere.',
    'eq.system.check.only-one': 'No, solo l’equazione I è vera.',
    'eq.system.check.only-two': 'No, solo l’equazione II è vera.',
    'eq.system.check.neither': 'No, nessuna delle due equazioni è vera.',
    'eq.system.step.solve': 'Quindi {eq}.',
    'eq.system.step.back': 'Sostituisci {known} in {line}: {eq}, quindi {sol}.',
    'eq.system.step.standard': 'In {line} porta tutte le variabili a sinistra: {eq}.',
    'eq.system.step.multiply': 'Moltiplica {line} per {k}: {eq}.',
    'eq.system.step.multiply-both': 'Moltiplica I per {k1} e II per {k2}:',
    'eq.system.step.add': 'Somma le due equazioni, {v} sparisce: {eq}.',
    'eq.system.step.subtract': 'Sottrai II da I, {v} sparisce: {eq}.',
    'eq.system.step.substitute':
      '{from} dice quanto vale {v}. Sostituiscilo, tra parentesi, in {into}: {eq}.',
    'eq.system.step.expand': 'Togli la parentesi e riduci: {eq}.',
    'eq.system.step.isolate': 'Variabili a sinistra, numeri a destra: {eq}.',
    'eq.system.step.equate':
      'Entrambe le equazioni dicono quanto vale {v}. Uguaglia le due espressioni: {eq}.',
    'eq.system.step.check-yes': 'Equazione {line}: {eq}. È vera.',
    'eq.system.step.check-no': 'Equazione {line}: {eq}, non {c}. È falsa.',
    'eq.system.step.check-result':
      '{result, select, both {La coppia soddisfa entrambe le equazioni: è una soluzione del sistema.} other {Una soluzione del sistema deve soddisfare entrambe le equazioni. Questa coppia non lo è.}}',
    'eq.system.step.tables':
      'Sostituisci le coppie una dopo l’altra in entrambe le equazioni. Solo una coppia le soddisfa tutte e due.',
    'eq.system.step.check': 'Verifica in entrambe le equazioni: {a} e {b}.',
    'eq.system.step.set': 'L’insieme delle soluzioni è {set}.',
    'eq.system.step.asked': 'Si cerca {eq}.',
    'eq.system.hint.both': 'Una coppia è una soluzione se soddisfa entrambe le equazioni.',
    'eq.system.hint.put-in': 'Sostituisci {x} e {y} in ogni equazione.',
    'eq.system.hint.try-pairs':
      'Sostituisci ogni coppia in entrambe le equazioni. Nella coppia viene prima x, poi y.',
    'eq.system.hint.substitute':
      'L’equazione {line} dice: {v} è uguale a {term}. Sostituiscilo, tra parentesi, nell’altra equazione.',
    'eq.system.hint.result': 'Ottieni {eq}.',
    'eq.system.hint.equate':
      'Entrambe le equazioni dicono quanto vale {v}. Uguaglia le due espressioni.',
    'eq.system.hint.standard': 'Nell’equazione {line} porta prima tutte le variabili a sinistra.',
    'eq.system.hint.add':
      'Davanti a {v} ci sono numeri opposti. Somma le due equazioni, così {v} sparisce.',
    'eq.system.hint.subtract':
      'Davanti a {v} c’è due volte lo stesso numero. Sottrai II da I, così {v} sparisce.',
    'eq.system.hint.multiply-one':
      'Rendi opposti i numeri davanti a {v}: moltiplica {line} per {k} e poi somma.',
    'eq.system.hint.multiply-both':
      'Rendi opposti i numeri davanti a {v}: moltiplica I per {k1} e II per {k2} e poi somma.',
    'eq.system.feedback.subtraction-sign':
      'Sottraendo, ogni termine di II si toglie con il suo segno: {sub}. Giusto è {eq}. Più sicuro: moltiplica II per −1 e somma.',
    'eq.system.feedback.bracket-missing':
      'Sostituisci tutta l’espressione tra parentesi: {eq}. Così ogni termine viene moltiplicato per {k}.',
    'eq.system.feedback.right-side':
      'Moltiplica ogni membro per intero, anche il numero a destra: {line} per {k} dà {eq}.',
    'eq.system.feedback.value-swapped': 'Questo è il valore di {other}. Si cerca {asked}.',
    'eq.system.feedback.pair-swapped': 'Nella coppia viene prima x, poi y: {pair}.',
    'eq.system.word.step.facts': 'Le due informazioni del testo danno due equazioni: {sys}',
    'eq.system.word.tickets':
      'Un museo chiede {pa} franchi agli adulti e {pc} franchi ai bambini. Un giorno arrivano {n} persone e pagano in tutto {total} franchi. Quanti {which, select, x {adulti} other {bambini}} c’erano?',
    'eq.system.word.tickets.after': '{which, select, x {adulti} other {bambini}}',
    'eq.system.word.tickets.unknowns': '{x} è il numero di adulti, {y} il numero di bambini.',
    'eq.system.word.tickets.answer': 'C’erano {x} adulti e {y} bambini.',
    'eq.system.word.tickets.hint':
      'Due informazioni: il numero di persone e l’importo in franchi. {x} è il numero di adulti, {y} il numero di bambini.',
    'eq.system.word.tickets.swapped':
      'Questo è il numero di {which, select, x {bambini} other {adulti}}. Si chiede il numero di {which, select, x {adulti} other {bambini}}.',
    'eq.system.word.coins':
      'In un salvadanaio ci sono {n} monete, solo da 2 franchi e da 5 franchi, in tutto {total} franchi. Quante monete da {which, select, x {2 franchi} other {5 franchi}} ci sono?',
    'eq.system.word.coins.after':
      '{which, select, x {monete da 2 franchi} other {monete da 5 franchi}}',
    'eq.system.word.coins.unknowns':
      '{x} è il numero di monete da 2 franchi, {y} quello di monete da 5 franchi.',
    'eq.system.word.coins.answer': 'Ci sono {x} monete da 2 franchi e {y} monete da 5 franchi.',
    'eq.system.word.coins.hint':
      'Due informazioni: il numero di monete e l’importo. {x} è il numero di monete da 2 franchi, {y} quello di monete da 5 franchi.',
    'eq.system.word.coins.swapped':
      'Questo è il numero di monete da {which, select, x {5 franchi} other {2 franchi}}. Si chiedono le monete da {which, select, x {2 franchi} other {5 franchi}}.',
    'eq.system.word.kiosk':
      'Al chiosco della scuola {g1, plural, one {# cornetto} other {# cornetti}} e {k1, plural, one {# cioccolata calda} other {# cioccolate calde}} costano {c1} franchi, {g2, plural, one {# cornetto} other {# cornetti}} e {k2, plural, one {# cioccolata calda} other {# cioccolate calde}} costano {c2} franchi. Quanto costa {which, select, x {un cornetto} other {una cioccolata calda}}?',
    'eq.system.word.kiosk.after': 'fr.',
    'eq.system.word.kiosk.unknowns':
      '{x} è il prezzo di un cornetto in franchi, {y} quello di una cioccolata calda.',
    'eq.system.word.kiosk.answer':
      'Un cornetto costa {x} franchi, una cioccolata calda {y} franchi.',
    'eq.system.word.kiosk.hint':
      'Ogni acquisto dà un’equazione. {x} è il prezzo di un cornetto, {y} quello di una cioccolata calda.',
    'eq.system.word.kiosk.swapped':
      'Questo è il prezzo di {which, select, x {una cioccolata calda} other {un cornetto}}. Si chiede il prezzo di {which, select, x {un cornetto} other {una cioccolata calda}}.',
    'eq.system.word.numbers':
      'La somma di due numeri è {sum}, la loro differenza è {diff}. Qual è il numero {which, select, x {più grande} other {più piccolo}}?',
    'eq.system.word.numbers.unknowns': '{x} è il numero più grande, {y} il più piccolo.',
    'eq.system.word.numbers.answer': 'I numeri sono {x} e {y}.',
    'eq.system.word.numbers.hint':
      'Somma e differenza danno due equazioni. {x} è il numero più grande, {y} il più piccolo.',
    'eq.system.word.numbers.swapped':
      'Questo è il numero {which, select, x {più piccolo} other {più grande}}. Si chiede il {which, select, x {più grande} other {più piccolo}}.',
  },
  en: {
    'eq.system.pair.read': 'x equals {x}, y equals {y}',
    'eq.system.set.letter': 'S',
    'eq.system.set.read': 'S contains the pair x equals {x}, y equals {y}',
    'eq.system.read': 'Equation 1: {one}. Equation 2: {two}.',
    'eq.system.prompt.value': 'Solve the system of equations: {sys} What is {v}?',
    'eq.system.prompt.pair': 'Solve the system of equations: {sys} Which pair is the solution?',
    'eq.system.prompt.tables': 'Which pair fits both equations? {sys}',
    'eq.system.prompt.check': 'Is {pair} a solution of this system? {sys}',
    'eq.system.check.both': 'Yes, both equations are true.',
    'eq.system.check.only-one': 'No, only equation I is true.',
    'eq.system.check.only-two': 'No, only equation II is true.',
    'eq.system.check.neither': 'No, neither equation is true.',
    'eq.system.step.solve': 'So {eq}.',
    'eq.system.step.back': 'Put {known} into {line}: {eq}, so {sol}.',
    'eq.system.step.standard': 'In {line}, bring all variables to the left: {eq}.',
    'eq.system.step.multiply': 'Multiply {line} by {k}: {eq}.',
    'eq.system.step.multiply-both': 'Multiply I by {k1} and II by {k2}:',
    'eq.system.step.add': 'Add the two equations, {v} drops out: {eq}.',
    'eq.system.step.subtract': 'Subtract II from I, {v} drops out: {eq}.',
    'eq.system.step.substitute':
      '{from} says what {v} is. Put this term, in brackets, into {into}: {eq}.',
    'eq.system.step.expand': 'Expand the bracket and collect: {eq}.',
    'eq.system.step.isolate': 'Variables left, numbers right: {eq}.',
    'eq.system.step.equate': 'Both equations say what {v} is. Set the two terms equal: {eq}.',
    'eq.system.step.check-yes': 'Equation {line}: {eq}. True.',
    'eq.system.step.check-no': 'Equation {line}: {eq}, not {c}. False.',
    'eq.system.step.check-result':
      '{result, select, both {The pair fits both equations: it is a solution of the system.} other {A solution of the system must fit both equations. This pair is not one.}}',
    'eq.system.step.tables':
      'Put the pairs one after another into both equations. Only one pair fits both.',
    'eq.system.step.check': 'Check in both equations: {a} and {b}.',
    'eq.system.step.set': 'The solution set is {set}.',
    'eq.system.step.asked': 'The question asks for {eq}.',
    'eq.system.hint.both': 'A pair is a solution if it fits both equations.',
    'eq.system.hint.put-in': 'Put {x} and {y} into each equation.',
    'eq.system.hint.try-pairs':
      'Put each pair into both equations. In a pair, x comes first, then y.',
    'eq.system.hint.substitute':
      'Equation {line} says: {v} is the same as {term}. Put this term, in brackets, into the other equation.',
    'eq.system.hint.result': 'You get {eq}.',
    'eq.system.hint.equate': 'Both equations say what {v} is. Set the two terms equal.',
    'eq.system.hint.standard': 'In equation {line}, first bring all variables to the left.',
    'eq.system.hint.add':
      'The numbers in front of {v} are opposites. Add the two equations, and {v} drops out.',
    'eq.system.hint.subtract':
      'The same number stands in front of {v} twice. Subtract II from I, and {v} drops out.',
    'eq.system.hint.multiply-one':
      'Make the numbers in front of {v} opposites: multiply {line} by {k}, then add.',
    'eq.system.hint.multiply-both':
      'Make the numbers in front of {v} opposites: multiply I by {k1} and II by {k2}, then add.',
    'eq.system.feedback.subtraction-sign':
      'When subtracting, every term of II is taken away with its sign: {sub}. Correct is {eq}. Safer: multiply II by −1 and add.',
    'eq.system.feedback.bracket-missing':
      'Put the whole term in brackets: {eq}. Then every summand is multiplied by {k}.',
    'eq.system.feedback.right-side':
      'Multiply each side completely, the number on the right too: {line} times {k} gives {eq}.',
    'eq.system.feedback.value-swapped':
      'That is the value of {other}. The question asks for {asked}.',
    'eq.system.feedback.pair-swapped': 'In a pair, x comes first, then y: {pair}.',
    'eq.system.word.step.facts': 'The two facts in the text give two equations: {sys}',
    'eq.system.word.tickets':
      'A museum charges adults {pa} francs and children {pc} francs. One day {n} people come and pay {total} francs in all. How many {which, select, x {adults} other {children}} were there?',
    'eq.system.word.tickets.after': '{which, select, x {adults} other {children}}',
    'eq.system.word.tickets.unknowns': '{x} is the number of adults, {y} the number of children.',
    'eq.system.word.tickets.answer': 'There were {x} adults and {y} children.',
    'eq.system.word.tickets.hint':
      'Two facts: the number of people and the francs in all. {x} is the number of adults, {y} the number of children.',
    'eq.system.word.tickets.swapped':
      'That is the number of {which, select, x {children} other {adults}}. The question asks for the {which, select, x {adults} other {children}}.',
    'eq.system.word.coins':
      'A money box holds {n} coins, only 2-franc and 5-franc coins, worth {total} francs in all. How many {which, select, x {2-franc} other {5-franc}} coins are there?',
    'eq.system.word.coins.after': '{which, select, x {2-franc coins} other {5-franc coins}}',
    'eq.system.word.coins.unknowns':
      '{x} is the number of 2-franc coins, {y} the number of 5-franc coins.',
    'eq.system.word.coins.answer': 'There are {x} coins of 2 francs and {y} coins of 5 francs.',
    'eq.system.word.coins.hint':
      'Two facts: the number of coins and the amount. {x} is the number of 2-franc coins, {y} the number of 5-franc coins.',
    'eq.system.word.coins.swapped':
      'That is the number of {which, select, x {5-franc} other {2-franc}} coins. The question asks for the {which, select, x {2-franc} other {5-franc}} coins.',
    'eq.system.word.kiosk':
      'At the school kiosk, {g1, plural, one {# croissant} other {# croissants}} and {k1, plural, one {# hot chocolate} other {# hot chocolates}} cost {c1} francs, {g2, plural, one {# croissant} other {# croissants}} and {k2, plural, one {# hot chocolate} other {# hot chocolates}} cost {c2} francs. How much does {which, select, x {one croissant} other {one hot chocolate}} cost?',
    'eq.system.word.kiosk.after': 'francs',
    'eq.system.word.kiosk.unknowns':
      '{x} is the price of a croissant in francs, {y} the price of a hot chocolate.',
    'eq.system.word.kiosk.answer': 'A croissant costs {x} francs, a hot chocolate {y} francs.',
    'eq.system.word.kiosk.hint':
      'Each purchase gives one equation. {x} is the price of a croissant, {y} the price of a hot chocolate.',
    'eq.system.word.kiosk.swapped':
      'That is the price of {which, select, x {a hot chocolate} other {a croissant}}. The question asks for {which, select, x {a croissant} other {a hot chocolate}}.',
    'eq.system.word.numbers':
      'The sum of two numbers is {sum}, their difference is {diff}. What is the {which, select, x {larger} other {smaller}} number?',
    'eq.system.word.numbers.unknowns': '{x} is the larger number, {y} the smaller one.',
    'eq.system.word.numbers.answer': 'The numbers are {x} and {y}.',
    'eq.system.word.numbers.hint':
      'The sum and the difference give two equations. {x} is the larger number, {y} the smaller one.',
    'eq.system.word.numbers.swapped':
      'That is the {which, select, x {smaller} other {larger}} number. The question asks for the {which, select, x {larger} other {smaller}} one.',
  },
  rm: {
    'eq.system.pair.read': 'x egual {x}, y egual {y}',
    'eq.system.set.letter': 'L',
    'eq.system.set.read': 'L cuntegna il pèr x egual {x}, y egual {y}',
    'eq.system.read': 'Equaziun 1: {one}. Equaziun 2: {two}.',
    'eq.system.prompt.value': 'Schliai il sistem d’equaziuns: {sys} Quant grond è {v}?',
    'eq.system.prompt.pair':
      'Schliai il sistem d’equaziuns: {sys} Tge pèr da dumbers è la soluziun?',
    'eq.system.prompt.tables': 'Tge pèr da dumbers ademplescha omaduas equaziuns? {sys}',
    'eq.system.prompt.check': 'È {pair} ina soluziun da quest sistem d’equaziuns? {sys}',
    'eq.system.check.both': 'Gea, omaduas equaziuns èn correctas.',
    'eq.system.check.only-one': 'Na, mo l’equaziun I è correcta.',
    'eq.system.check.only-two': 'Na, mo l’equaziun II è correcta.',
    'eq.system.check.neither': 'Na, nagina da las duas equaziuns è correcta.',
    'eq.system.step.solve': 'Pia {eq}.',
    'eq.system.step.back': 'Remplazza {known} en {line}: {eq}, pia {sol}.',
    'eq.system.step.standard': 'Metta en {line} tut las variablas a sanestra: {eq}.',
    'eq.system.step.multiply': 'Multiplitgescha {line} cun {k}: {eq}.',
    'eq.system.step.multiply-both': 'Multiplitgescha I cun {k1} e II cun {k2}:',
    'eq.system.step.add': 'Addescha las duas equaziuns, {v} croda davent: {eq}.',
    'eq.system.step.subtract': 'Subtrahescha II da I, {v} croda davent: {eq}.',
    'eq.system.step.substitute':
      '{from} di, tge che {v} è. Remplazza quest term en parantesas en {into}: {eq}.',
    'eq.system.step.expand': 'Schlia la parantesa e fa la summa: {eq}.',
    'eq.system.step.isolate': 'Variablas a sanestra, dumbers a dretga: {eq}.',
    'eq.system.step.equate':
      'Omaduas equaziuns din, tge che {v} è. Metta ils dus terms egual: {eq}.',
    'eq.system.step.check-yes': 'Equaziun {line}: {eq}. Correct.',
    'eq.system.step.check-no': 'Equaziun {line}: {eq}, betg {c}. Betg correct.',
    'eq.system.step.check-result':
      '{result, select, both {Il pèr ademplescha omaduas equaziuns: El è ina soluziun dal sistem.} other {Ina soluziun dal sistem sto ademplir omaduas equaziuns. Quest pèr n’è nagina.}}',
    'eq.system.step.tables':
      'Remplazza ils pèrs in suenter l’auter en omaduas equaziuns. Mo in pèr ademplescha omaduas.',
    'eq.system.step.check': 'Prova en omaduas equaziuns: {a} e {b}.',
    'eq.system.step.set': 'La quantitad da soluziuns è {set}.',
    'eq.system.step.asked': 'Tschertgà è {eq}.',
    'eq.system.hint.both':
      'In pèr da dumbers è ina soluziun, sch’el ademplescha omaduas equaziuns.',
    'eq.system.hint.put-in': 'Remplazza {x} e {y} en mintga equaziun.',
    'eq.system.hint.try-pairs':
      'Remplazza mintga pèr en omaduas equaziuns. En il pèr stat l’emprim x, lura y.',
    'eq.system.hint.substitute':
      'L’equaziun {line} di: {v} è il medem sco {term}. Remplazza quest term en parantesas en l’autra equaziun.',
    'eq.system.hint.result': 'Ti survegns {eq}.',
    'eq.system.hint.equate': 'Omaduas equaziuns din, tge che {v} è. Metta ils dus terms egual.',
    'eq.system.hint.standard': 'Metta en l’equaziun {line} l’emprim tut las variablas a sanestra.',
    'eq.system.hint.add':
      'Avant {v} stattan dumbers cuntraris. Addescha las duas equaziuns, lura croda {v} davent.',
    'eq.system.hint.subtract':
      'Avant {v} stat duas giadas il medem dumber. Subtrahescha II da I, lura croda {v} davent.',
    'eq.system.hint.multiply-one':
      'Fa ord ils dumbers avant {v} dumbers cuntraris: Multiplitgescha {line} cun {k} ed addescha lura.',
    'eq.system.hint.multiply-both':
      'Fa ord ils dumbers avant {v} dumbers cuntraris: Multiplitgescha I cun {k1} e II cun {k2} ed addescha lura.',
    'eq.system.feedback.subtraction-sign':
      'Cun subtrahar vegn mintga part da II tratga giu cun ses segn: {sub}. Correct è {eq}. Pli segir: Multiplitgescha II cun −1 ed addescha.',
    'eq.system.feedback.bracket-missing':
      'Remplazza l’entir term en parantesas: {eq}. Lura vegn mintga summand multiplitgà cun {k}.',
    'eq.system.feedback.right-side':
      'Multiplitgescha mintga vart dal tut, er il dumber a dretga: {line} giada {k} dat {eq}.',
    'eq.system.feedback.value-swapped': 'Quai è la valur da {other}. Tschertgà è {asked}.',
    'eq.system.feedback.pair-swapped': 'En il pèr da dumbers stat l’emprim x, lura y: {pair}.',
    'eq.system.word.step.facts': 'Las duas indicaziuns en il text dattan duas equaziuns: {sys}',
    'eq.system.word.tickets':
      'In museum pretenda {pa} francs per creschids e {pc} francs per uffants. In di vegnan {n} persunas e pajan ensemen {total} francs. Quants {which, select, x {creschids} other {uffants}} èn stads là?',
    'eq.system.word.tickets.after': '{which, select, x {creschids} other {uffants}}',
    'eq.system.word.tickets.unknowns': '{x} è il dumber da creschids, {y} il dumber d’uffants.',
    'eq.system.word.tickets.answer': 'I èn vegnids {x} creschids e {y} uffants.',
    'eq.system.word.tickets.hint':
      'Duas indicaziuns: las persunas ensemen ed ils francs ensemen. {x} è il dumber da creschids, {y} il dumber d’uffants.',
    'eq.system.word.tickets.swapped':
      'Quai è il dumber {which, select, x {d’uffants} other {da creschids}}. Dumandà è il dumber {which, select, x {da creschids} other {d’uffants}}.',
    'eq.system.word.coins':
      'En ina chaschetta da spargn èn {n} munaidas, mo da 2 francs e da 5 francs, ensemen {total} francs. Quantas munaidas da {which, select, x {2 francs} other {5 francs}} èn quai?',
    'eq.system.word.coins.after':
      '{which, select, x {munaidas da 2 francs} other {munaidas da 5 francs}}',
    'eq.system.word.coins.unknowns':
      '{x} è il dumber da munaidas da 2 francs, {y} il dumber da munaidas da 5 francs.',
    'eq.system.word.coins.answer': 'I èn {x} munaidas da 2 francs e {y} munaidas da 5 francs.',
    'eq.system.word.coins.hint':
      'Duas indicaziuns: il dumber da munaidas e la summa. {x} è il dumber da munaidas da 2 francs, {y} quel da munaidas da 5 francs.',
    'eq.system.word.coins.swapped':
      'Quai è il dumber da munaidas da {which, select, x {5 francs} other {2 francs}}. Dumandadas èn las munaidas da {which, select, x {2 francs} other {5 francs}}.',
    'eq.system.word.kiosk':
      'Al kiosk da la scola custan {g1, plural, one {# gipfel} other {# gipfels}} e {k1, plural, one {# cacao} other {# cacaos}} ensemen {c1} francs, {g2, plural, one {# gipfel} other {# gipfels}} e {k2, plural, one {# cacao} other {# cacaos}} ensemen {c2} francs. Quant custa {which, select, x {in gipfel} other {in cacao}}?',
    'eq.system.word.kiosk.after': 'fr.',
    'eq.system.word.kiosk.unknowns':
      '{x} è il pretsch d’in gipfel en francs, {y} il pretsch d’in cacao.',
    'eq.system.word.kiosk.answer': 'In gipfel custa {x} francs, in cacao {y} francs.',
    'eq.system.word.kiosk.hint':
      'Mintga cumpra dat ina equaziun. {x} è il pretsch d’in gipfel, {y} il pretsch d’in cacao.',
    'eq.system.word.kiosk.swapped':
      'Quai è il pretsch {which, select, x {d’in cacao} other {d’in gipfel}}. Dumandà è il pretsch {which, select, x {d’in gipfel} other {d’in cacao}}.',
    'eq.system.word.numbers':
      'La summa da dus dumbers è {sum}, lur differenza è {diff}. Co sa numna il dumber {which, select, x {pli grond} other {pli pitschen}}?',
    'eq.system.word.numbers.unknowns': '{x} è il dumber pli grond, {y} il pli pitschen.',
    'eq.system.word.numbers.answer': 'Ils dumbers èn {x} e {y}.',
    'eq.system.word.numbers.hint':
      'Summa e differenza dattan duas equaziuns. {x} è il dumber pli grond, {y} il pli pitschen.',
    'eq.system.word.numbers.swapped':
      'Quai è il dumber {which, select, x {pli pitschen} other {pli grond}}. Dumandà è il {which, select, x {pli grond} other {pli pitschen}}.',
  },
}

export const messages: Messages = mergeMessages(itemMessages, lessonMessages)
