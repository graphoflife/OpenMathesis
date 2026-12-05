/**
 * Messages of the skill term.evaluate (theory.md sections 5, 6 and 8 C).
 * Romansh is AI-written and unreviewed (gate G4).
 */
import type { Messages } from '@openmathesis/pack-sdk'
import { NBSP, NNBSP } from '../../src/lib.ts'

export const evaluateMessages: Messages = {
  'de-CH': {
    'term.evaluate.values-two': '{a} und {b}',
    'term.evaluate.prompt': 'Berechne den Wert des Terms {term} für {values}.',
    'term.evaluate.prompt.compare': 'Welcher Term ist gleichwertig zu {term}? Teste mit {values}.',
    'term.evaluate.prompt.ctx.sticks':
      'Für {n} Quadrate in einer Reihe braucht man {term} Streichhölzer. Wie viele Streichhölzer braucht man für {count} Quadrate?',
    'term.evaluate.prompt.ctx.tables':
      'An {n} Tischen in einer Reihe haben {term} Personen Platz. Wie viele Personen haben an {count} Tischen Platz?',
    'term.evaluate.prompt.ctx.tiles':
      'Um einen quadratischen Boden aus {n} mal {n} Platten legt man {term} Randplatten. Wie viele Randplatten braucht es für {count} mal {count} Platten?',
    'term.evaluate.prompt.ctx.ride':
      'An der Chilbi kostet der Eintritt {c} Franken und jede Fahrt {k} Franken. Für {n} Fahrten bezahlst du {term} Franken. Wie viele Franken bezahlst du für {count} Fahrten?',
    'term.evaluate.step.substitute': 'Setze {values} ein: {expr}',
    'term.evaluate.step.substitute-negative':
      'Setze {values} ein. Die negative Zahl kommt in Klammern: {expr}',
    'term.evaluate.step.calc': 'Rechne: zuerst Klammern und Potenzen, dann Punkt vor Strich.',
    'term.evaluate.step.value': 'Für {values} hat der Term den Wert {value}.',
    'term.evaluate.step.ctx.sticks': 'Für {count} Quadrate braucht man {value} Streichhölzer.',
    'term.evaluate.step.ctx.tables': 'An {count} Tischen haben {value} Personen Platz.',
    'term.evaluate.step.ctx.tiles':
      'Für {count} mal {count} Platten braucht es {value} Randplatten.',
    'term.evaluate.step.ctx.ride': 'Für {count} Fahrten bezahlst du {value} Franken.',
    'term.evaluate.step.compare-term': 'Setze {values} in den Term ein: {eq}',
    'term.evaluate.step.compare-option':
      '{option} ergibt {eq}. {same, select, yes {Das ist der gleiche Wert.} other {Ein anderer Wert, also nicht gleichwertig.}}',
    'term.evaluate.step.compare-proof':
      'Ein gleicher Wert allein beweist noch nichts. Fasst du den Term zusammen, siehst du: {eq}. Die beiden Terme sind gleichwertig.',
    'term.evaluate.hint.substitute':
      'Ersetze die Variable durch die Zahl. Dann rechne: Punkt vor Strich.',
    'term.evaluate.hint.brackets':
      'Setze die negative Zahl in Klammern ein. Die Klammern halten das Minus bei der Zahl.',
    'term.evaluate.hint.written': 'Mit der Zahl eingesetzt: {expr}',
    'term.evaluate.hint.compare': 'Setze {values} in den Term und in jeden Vorschlag ein.',
    'term.evaluate.hint.compare-value':
      'Für {values} hat der Term den Wert {value}. Welcher Vorschlag hat denselben Wert?',
    'term.evaluate.feedback.digit-joined':
      '{term} ist ein Produkt. Setze mit Malpunkt ein: {eq}, nicht {wrong}.',
    'term.evaluate.feedback.no-brackets':
      'Setze die negative Zahl in Klammern: {right}. Ohne Klammern rechnest du {wrong}.',
    'term.evaluate.feedback.compare':
      'Teste mit {values}: {term} hat den Wert {a}, {option} aber den Wert {b}. Diese Terme sind nicht gleichwertig.',
  },
  'fr-CH': {
    'term.evaluate.values-two': '{a} et {b}',
    'term.evaluate.prompt': 'Calcule la valeur de l’expression {term} pour {values}.',
    'term.evaluate.prompt.compare': `Quelle expression est équivalente à {term}${NNBSP}? Vérifie avec {values}.`,
    'term.evaluate.prompt.ctx.sticks': `Pour {n} carrés alignés, il faut {term} allumettes. Combien d’allumettes faut-il pour {count} carrés${NNBSP}?`,
    'term.evaluate.prompt.ctx.tables': `Autour de {n} tables mises bout à bout, {term} personnes trouvent place. Combien de personnes trouvent place autour de {count} tables${NNBSP}?`,
    'term.evaluate.prompt.ctx.tiles': `Autour d’un sol carré de {n} sur {n} dalles, on pose {term} dalles de bordure. Combien de dalles de bordure faut-il pour {count} sur {count} dalles${NNBSP}?`,
    'term.evaluate.prompt.ctx.ride': `À la fête foraine, l’entrée coûte {c} francs et chaque tour {k} francs. Pour {n} tours, tu paies {term} francs. Combien de francs paies-tu pour {count} tours${NNBSP}?`,
    'term.evaluate.step.substitute': `Avec {values}${NBSP}: {expr}`,
    'term.evaluate.step.substitute-negative': `Avec {values}. Le nombre négatif se met entre parenthèses${NBSP}: {expr}`,
    'term.evaluate.step.calc': `Calcule${NBSP}: d’abord les parenthèses et les puissances, puis la multiplication avant l’addition.`,
    'term.evaluate.step.value': 'Pour {values}, l’expression vaut {value}.',
    'term.evaluate.step.ctx.sticks': 'Pour {count} carrés, il faut {value} allumettes.',
    'term.evaluate.step.ctx.tables': 'Autour de {count} tables, {value} personnes trouvent place.',
    'term.evaluate.step.ctx.tiles':
      'Pour {count} sur {count} dalles, il faut {value} dalles de bordure.',
    'term.evaluate.step.ctx.ride': 'Pour {count} tours, tu paies {value} francs.',
    'term.evaluate.step.compare-term': `Calcule l’expression avec {values}${NBSP}: {eq}`,
    'term.evaluate.step.compare-option':
      '{option} donne {eq}. {same, select, yes {C’est la même valeur.} other {Une autre valeur, donc pas équivalente.}}',
    'term.evaluate.step.compare-proof': `Une même valeur ne prouve encore rien. En réduisant l’expression, tu vois${NBSP}: {eq}. Les deux expressions sont équivalentes.`,
    'term.evaluate.hint.substitute': `Remplace la lettre par le nombre. Ensuite calcule${NBSP}: la multiplication avant l’addition.`,
    'term.evaluate.hint.brackets':
      'Écris le nombre négatif entre parenthèses. Les parenthèses gardent le signe moins avec le nombre.',
    'term.evaluate.hint.written': `Avec le nombre à la place de la lettre${NBSP}: {expr}`,
    'term.evaluate.hint.compare': 'Calcule l’expression et chaque proposition avec {values}.',
    'term.evaluate.hint.compare-value': `Pour {values}, l’expression vaut {value}. Quelle proposition a la même valeur${NNBSP}?`,
    'term.evaluate.feedback.digit-joined': `{term} est un produit. Remplace avec le point de multiplication${NBSP}: {eq}, pas {wrong}.`,
    'term.evaluate.feedback.no-brackets': `Mets le nombre négatif entre parenthèses${NBSP}: {right}. Sans parenthèses, tu calcules {wrong}.`,
    'term.evaluate.feedback.compare': `Vérifie avec {values}${NBSP}: {term} vaut {a}, mais {option} vaut {b}. Ces expressions ne sont pas équivalentes.`,
  },
  'it-CH': {
    'term.evaluate.values-two': '{a} e {b}',
    'term.evaluate.prompt': 'Calcola il valore dell’espressione {term} per {values}.',
    'term.evaluate.prompt.compare':
      'Quale espressione è equivalente a {term}? Verifica con {values}.',
    'term.evaluate.prompt.ctx.sticks':
      'Per {n} quadrati in fila servono {term} fiammiferi. Quanti fiammiferi servono per {count} quadrati?',
    'term.evaluate.prompt.ctx.tables':
      'Attorno a {n} tavoli messi in fila trovano posto {term} persone. Quante persone trovano posto attorno a {count} tavoli?',
    'term.evaluate.prompt.ctx.tiles':
      'Attorno a un pavimento quadrato di {n} per {n} piastrelle si posano {term} piastrelle di bordo. Quante piastrelle di bordo servono per {count} per {count} piastrelle?',
    'term.evaluate.prompt.ctx.ride':
      'Alla fiera l’entrata costa {c} franchi e ogni giro {k} franchi. Per {n} giri paghi {term} franchi. Quanti franchi paghi per {count} giri?',
    'term.evaluate.step.substitute': 'Sostituisci {values}: {expr}',
    'term.evaluate.step.substitute-negative':
      'Sostituisci {values}. Il numero negativo va tra parentesi: {expr}',
    'term.evaluate.step.calc':
      'Calcola: prima parentesi e potenze, poi moltiplicazioni prima delle addizioni.',
    'term.evaluate.step.value': 'Per {values} l’espressione vale {value}.',
    'term.evaluate.step.ctx.sticks': 'Per {count} quadrati servono {value} fiammiferi.',
    'term.evaluate.step.ctx.tables': 'Attorno a {count} tavoli trovano posto {value} persone.',
    'term.evaluate.step.ctx.tiles':
      'Per {count} per {count} piastrelle servono {value} piastrelle di bordo.',
    'term.evaluate.step.ctx.ride': 'Per {count} giri paghi {value} franchi.',
    'term.evaluate.step.compare-term': 'Sostituisci {values} nell’espressione: {eq}',
    'term.evaluate.step.compare-option':
      '{option} dà {eq}. {same, select, yes {È lo stesso valore.} other {Un altro valore, quindi non equivalente.}}',
    'term.evaluate.step.compare-proof':
      'Un valore uguale da solo non prova ancora niente. Riducendo l’espressione vedi: {eq}. Le due espressioni sono equivalenti.',
    'term.evaluate.hint.substitute':
      'Sostituisci la lettera con il numero. Poi calcola: moltiplicazioni prima delle addizioni.',
    'term.evaluate.hint.brackets':
      'Scrivi il numero negativo tra parentesi. Le parentesi tengono il segno meno vicino al numero.',
    'term.evaluate.hint.written': 'Con il numero al posto della lettera: {expr}',
    'term.evaluate.hint.compare': 'Sostituisci {values} nell’espressione e in ogni proposta.',
    'term.evaluate.hint.compare-value':
      'Per {values} l’espressione vale {value}. Quale proposta ha lo stesso valore?',
    'term.evaluate.feedback.digit-joined':
      '{term} è un prodotto. Sostituisci con il segno per: {eq}, non {wrong}.',
    'term.evaluate.feedback.no-brackets':
      'Metti il numero negativo tra parentesi: {right}. Senza parentesi calcoli {wrong}.',
    'term.evaluate.feedback.compare':
      'Verifica con {values}: {term} vale {a}, ma {option} vale {b}. Queste espressioni non sono equivalenti.',
  },
  en: {
    'term.evaluate.values-two': '{a} and {b}',
    'term.evaluate.prompt': 'Work out the value of {term} for {values}.',
    'term.evaluate.prompt.compare': 'Which expression is equivalent to {term}? Test with {values}.',
    'term.evaluate.prompt.ctx.sticks':
      'For {n} squares in a row you need {term} matchsticks. How many matchsticks do you need for {count} squares?',
    'term.evaluate.prompt.ctx.tables':
      'At {n} tables pushed together in a row, {term} people can sit. How many people can sit at {count} tables?',
    'term.evaluate.prompt.ctx.tiles':
      'Around a square floor of {n} by {n} tiles you lay {term} border tiles. How many border tiles do you need for {count} by {count} tiles?',
    'term.evaluate.prompt.ctx.ride':
      'At the fair, entry costs {c} francs and each ride {k} francs. For {n} rides you pay {term} francs. How many francs do you pay for {count} rides?',
    'term.evaluate.step.substitute': 'Put in {values}: {expr}',
    'term.evaluate.step.substitute-negative':
      'Put in {values}. The negative number goes in brackets: {expr}',
    'term.evaluate.step.calc':
      'Calculate: brackets and powers first, then multiplication before addition.',
    'term.evaluate.step.value': 'For {values} the expression has the value {value}.',
    'term.evaluate.step.ctx.sticks': 'For {count} squares you need {value} matchsticks.',
    'term.evaluate.step.ctx.tables': '{value} people can sit at {count} tables.',
    'term.evaluate.step.ctx.tiles': 'For {count} by {count} tiles you need {value} border tiles.',
    'term.evaluate.step.ctx.ride': 'For {count} rides you pay {value} francs.',
    'term.evaluate.step.compare-term': 'Put {values} into the expression: {eq}',
    'term.evaluate.step.compare-option':
      '{option} gives {eq}. {same, select, yes {That is the same value.} other {A different value, so not equivalent.}}',
    'term.evaluate.step.compare-proof':
      'One equal value alone proves nothing yet. Collecting the expression shows: {eq}. The two expressions are equivalent.',
    'term.evaluate.hint.substitute':
      'Replace the letter by the number. Then calculate: multiplication before addition.',
    'term.evaluate.hint.brackets':
      'Put the negative number in brackets. The brackets keep the minus with the number.',
    'term.evaluate.hint.written': 'With the number put in: {expr}',
    'term.evaluate.hint.compare': 'Put {values} into the expression and into each option.',
    'term.evaluate.hint.compare-value':
      'For {values} the expression has the value {value}. Which option has the same value?',
    'term.evaluate.feedback.digit-joined':
      '{term} is a product. Put the number in with a times sign: {eq}, not {wrong}.',
    'term.evaluate.feedback.no-brackets':
      'Put the negative number in brackets: {right}. Without brackets you work out {wrong}.',
    'term.evaluate.feedback.compare':
      'Test with {values}: {term} has the value {a}, but {option} has the value {b}. These expressions are not equivalent.',
  },
  rm: {
    'term.evaluate.values-two': '{a} e {b}',
    'term.evaluate.prompt': 'Quinta la valur dal term {term} per {values}.',
    'term.evaluate.prompt.compare': 'Tge term è equivalent a {term}? Emprova cun {values}.',
    'term.evaluate.prompt.ctx.sticks':
      'Per {n} quadrats en ina retscha dovri {term} zulprins. Quants zulprins dovri per {count} quadrats?',
    'term.evaluate.prompt.ctx.tables':
      'Vi da {n} maisas en ina retscha han {term} persunas plaz. Quantas persunas han plaz vi da {count} maisas?',
    'term.evaluate.prompt.ctx.tiles':
      'Enturn in fundament quadratic da {n} giada {n} plattas metta ins {term} plattas da rom. Quantas plattas da rom dovri per {count} giada {count} plattas?',
    'term.evaluate.prompt.ctx.ride':
      'A la fiera custa l’entrada {c} francs e mintga cursa {k} francs. Per {n} cursas pajas ti {term} francs. Quants francs pajas ti per {count} cursas?',
    'term.evaluate.step.substitute': 'Remplazza cun {values}: {expr}',
    'term.evaluate.step.substitute-negative':
      'Remplazza cun {values}. Il dumber negativ vegn en parantesas: {expr}',
    'term.evaluate.step.calc':
      'Quinta: l’emprim parantesas e potenzas, lura multiplicaziun avant addiziun.',
    'term.evaluate.step.value': 'Per {values} ha il term la valur {value}.',
    'term.evaluate.step.ctx.sticks': 'Per {count} quadrats dovri {value} zulprins.',
    'term.evaluate.step.ctx.tables': 'Vi da {count} maisas han {value} persunas plaz.',
    'term.evaluate.step.ctx.tiles':
      'Per {count} giada {count} plattas dovri {value} plattas da rom.',
    'term.evaluate.step.ctx.ride': 'Per {count} cursas pajas ti {value} francs.',
    'term.evaluate.step.compare-term': 'Remplazza cun {values} en il term: {eq}',
    'term.evaluate.step.compare-option':
      '{option} dat {eq}. {same, select, yes {Quai è la medema valur.} other {In’autra valur, pia betg equivalent.}}',
    'term.evaluate.step.compare-proof':
      'Ina medema valur sulet na cumprova anc nagut. Sche ti resumas il term, vesas ti: {eq}. Ils dus terms èn equivalents.',
    'term.evaluate.hint.substitute':
      'Remplazza la variabla cun il dumber. Lura quinta: multiplicaziun avant addiziun.',
    'term.evaluate.hint.brackets':
      'Scriva il dumber negativ en parantesas. Las parantesas tegnan il minus tar il dumber.',
    'term.evaluate.hint.written': 'Cun il dumber remplazzà: {expr}',
    'term.evaluate.hint.compare': 'Remplazza cun {values} en il term ed en mintga proposta.',
    'term.evaluate.hint.compare-value':
      'Per {values} ha il term la valur {value}. Tge proposta ha la medema valur?',
    'term.evaluate.feedback.digit-joined':
      '{term} è in product. Remplazza cun il punct da multiplicaziun: {eq}, betg {wrong}.',
    'term.evaluate.feedback.no-brackets':
      'Scriva il dumber negativ en parantesas: {right}. Senza parantesas quintas ti {wrong}.',
    'term.evaluate.feedback.compare':
      'Emprova cun {values}: {term} ha la valur {a}, ma {option} ha la valur {b}. Quests terms n’èn betg equivalents.',
  },
}
