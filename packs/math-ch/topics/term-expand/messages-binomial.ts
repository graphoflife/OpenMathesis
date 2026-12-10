/**
 * Messages of term.binomial, term.binomial-formulas and term.factor.binomial
 * (theory.md sections 5, 6 and 8). Romansh is AI-written and unreviewed (gate G4).
 */
import type { Messages } from '@openmathesis/pack-sdk'
import { NBSP, NNBSP } from '@openmathesis/pack-sdk'

export const binomialMessages: Messages = {
  'de-CH': {
    'term.binomial.prompt': 'Multipliziere aus und fasse zusammen: {term}',
    'term.binomial.prompt.box': 'Welche Zahl gehört ins Kästchen? {eq}',
    'term.binomial.step.every':
      'Multipliziere jeden Summanden der ersten Klammer mit jedem Summanden der zweiten: vier Produkte.',
    'term.binomial.step.collect': 'Die beiden mittleren Produkte sind gleichartig: {eq}',
    'term.binomial.step.box': 'Ins Kästchen gehört {value}.',
    'term.binomial.hint.four':
      'Jeder Summand der ersten Klammer mal jeder Summand der zweiten: Das gibt vier Produkte.',
    'term.binomial.hint.products':
      'Die vier Produkte sind {a}, {b}, {c} und {d}. Fasse jetzt zusammen.',
    'term.binomial.hint.middle': 'Die mittleren Produkte sind {b} und {c}. Zähle sie zusammen.',
    'term.binomial.feedback.firsts-and-lasts':
      'Es fehlen zwei Produkte: {b} und {c}. Jeder Summand mal jeder Summand gibt vier Produkte.',
    'term.binomial.feedback.last-sign': 'Achte auf das Vorzeichen im letzten Produkt: {eq}.',

    'term.binomial-formulas.prompt': 'Multipliziere mit einer binomischen Formel aus: {term}',
    'term.binomial-formulas.prompt.mental': 'Rechne im Kopf mit einer binomischen Formel: {term}',
    'term.binomial-formulas.prompt.box': 'Welche Zahl gehört ins Kästchen? {eq}',
    'term.binomial-formulas.step.formula':
      '{which, select, plus {Die erste} minus {Die zweite} other {Die dritte}} binomische Formel: {formula}',
    'term.binomial-formulas.step.parts': 'Hier ist {a} und {b}.',
    'term.binomial-formulas.step.terms':
      'Der erste Summand im Quadrat, das Doppelte des Produkts, der zweite Summand im Quadrat:',
    'term.binomial-formulas.step.squares':
      'Die beiden mittleren Produkte heben sich auf. Es bleiben die beiden Quadrate:',
    'term.binomial-formulas.step.mental': 'Schreibe die Rechnung als Binom: {eq}',
    'term.binomial-formulas.step.middle': 'Der mittlere Summand ist das Doppelte des Produkts:',
    'term.binomial-formulas.step.find-q':
      'Der letzte Summand ist ein Quadrat: {eq}. Prüfe mit dem mittleren Summanden:',
    'term.binomial-formulas.step.last': 'Der zweite Summand ist das Quadrat der Zahl:',
    'term.binomial-formulas.step.box': 'Ins Kästchen gehört {value}.',
    'term.binomial-formulas.hint.which': 'Welche Formel passt? {formula}',
    'term.binomial-formulas.hint.middle':
      'Vergiss den mittleren Summanden nicht: das Doppelte des Produkts der beiden Summanden.',
    'term.binomial-formulas.hint.last': 'Der letzte Summand ist das Quadrat der gesuchten Zahl.',
    'term.binomial-formulas.hint.cancel':
      'Bei dieser Formel heben sich die beiden mittleren Produkte auf. Es bleibt die Differenz der Quadrate.',
    'term.binomial-formulas.hint.mental': 'Schreibe die Rechnung als Binom: {eq}',
    'term.binomial-formulas.feedback.middle-missing':
      'Probe mit einer Zahl: {right}, aber {wrong}. Es fehlt der mittlere Summand {middle}.',
    'term.binomial-formulas.feedback.middle-missing-mental':
      'Es fehlt der mittlere Summand: {middle}.',
    'term.binomial-formulas.feedback.middle-not-doubled': 'Das Produkt kommt zweimal vor: {eq}.',
    'term.binomial-formulas.feedback.last-sign':
      'Der letzte Summand ist ein Quadrat und darum positiv: {eq}.',
    'term.binomial-formulas.feedback.coefficient-not-squared':
      'Auch der Koeffizient wird quadriert: {eq}.',

    'term.factor.binomial.prompt': 'Faktorisiere mit einer binomischen Formel: {term}',
    'term.factor.binomial.prompt.choose': 'Faktorisiere so weit wie möglich: {term}',
    'term.factor.binomial.option.none': 'nicht faktorisierbar',
    'term.factor.binomial.step.diff':
      'Zwei Quadrate mit einem Minus dazwischen: Das ist die dritte binomische Formel, rückwärts gelesen. {formula}',
    'term.factor.binomial.step.square':
      'Die äusseren Summanden sind Quadrate, der mittlere ist das Doppelte ihres Produkts. Das ist eine binomische Formel, rückwärts gelesen: {formula}',
    'term.factor.binomial.step.sign':
      'Der mittlere Summand ist negativ. Darum steht in der Klammer ein Minus.',
    'term.factor.binomial.step.check': 'Probe durch Ausmultiplizieren: {eq}',
    'term.factor.binomial.step.common': 'Klammere zuerst den gemeinsamen Faktor aus: {eq}',
    'term.factor.binomial.step.choose': 'Ganz faktorisiert: {result}',
    'term.factor.binomial.step.not':
      '{term} ist eine Summe von zwei Quadraten. Keine Formel passt: {square} hat einen mittleren Summanden, und {diff} hat ein Minus. Der Term ist nicht faktorisierbar.',
    'term.factor.binomial.hint.squares':
      'Sind beide Summanden Quadrate? Welche Formel hat nur zwei Summanden mit einem Minus?',
    'term.factor.binomial.hint.formula': 'Lies die dritte binomische Formel rückwärts: {formula}',
    'term.factor.binomial.hint.outer':
      'Sind der erste und der letzte Summand Quadrate? Von welchen Termen?',
    'term.factor.binomial.hint.middle':
      'Das Vorzeichen des mittleren Summanden ist das Vorzeichen in der Klammer.',
    'term.factor.binomial.hint.common':
      'Gibt es einen gemeinsamen Faktor? Klammere ihn zuerst aus, dann suche eine binomische Formel.',
    'term.factor.binomial.hint.formulas':
      'Passt eine binomische Formel? Achte auf die Vorzeichen und auf den mittleren Summanden.',
    'term.factor.binomial.hint.back': 'Multipliziere die Antworten zur Probe aus.',
    'term.factor.binomial.feedback.difference-as-square':
      'Multipliziere zur Probe aus: {eq}. Da entsteht ein mittlerer Summand. Für eine Differenz von zwei Quadraten gilt {formula}.',
    'term.factor.binomial.feedback.sign-ignored':
      'Multipliziere zur Probe aus: {eq}. Der mittlere Summand hat das andere Vorzeichen. Das Vorzeichen in der Klammer ist das Vorzeichen des mittleren Summanden.',
    'term.factor.binomial.feedback.sum-of-squares':
      'Multipliziere zur Probe aus: {eq}. Da entsteht ein mittlerer Summand. Eine Summe von zwei Quadraten lässt sich nicht faktorisieren.',
  },
  'fr-CH': {
    'term.binomial.prompt': `Développe et réduis${NBSP}: {term}`,
    'term.binomial.prompt.box': `Quel nombre va dans la case${NNBSP}? {eq}`,
    'term.binomial.step.every': `Multiplie chaque terme de la première parenthèse par chaque terme de la deuxième${NBSP}: quatre produits.`,
    'term.binomial.step.collect': `Les deux produits du milieu sont des termes semblables${NBSP}: {eq}`,
    'term.binomial.step.box': 'Le nombre dans la case est {value}.',
    'term.binomial.hint.four': `Chaque terme de la première parenthèse fois chaque terme de la deuxième${NBSP}: cela donne quatre produits.`,
    'term.binomial.hint.products':
      'Les quatre produits sont {a}, {b}, {c} et {d}. Réduis maintenant.',
    'term.binomial.hint.middle': 'Les produits du milieu sont {b} et {c}. Additionne-les.',
    'term.binomial.feedback.firsts-and-lasts': `Il manque deux produits${NBSP}: {b} et {c}. Chaque terme fois chaque terme donne quatre produits.`,
    'term.binomial.feedback.last-sign': `Attention au signe du dernier produit${NBSP}: {eq}.`,

    'term.binomial-formulas.prompt': `Développe avec une identité remarquable${NBSP}: {term}`,
    'term.binomial-formulas.prompt.mental': `Calcule de tête avec une identité remarquable${NBSP}: {term}`,
    'term.binomial-formulas.prompt.box': `Quel nombre va dans la case${NNBSP}? {eq}`,
    'term.binomial-formulas.step.formula': `{which, select, plus {La première} minus {La deuxième} other {La troisième}} identité remarquable${NBSP}: {formula}`,
    'term.binomial-formulas.step.parts': 'Ici, {a} et {b}.',
    'term.binomial-formulas.step.terms': `Le carré du premier terme, le double produit, le carré du second terme${NBSP}:`,
    'term.binomial-formulas.step.squares': `Les deux produits du milieu s’annulent. Il reste les deux carrés${NBSP}:`,
    'term.binomial-formulas.step.mental': `Écris le calcul comme un binôme${NBSP}: {eq}`,
    'term.binomial-formulas.step.middle': `Le terme du milieu est le double produit${NBSP}:`,
    'term.binomial-formulas.step.find-q': `Le dernier terme est un carré${NBSP}: {eq}. Vérifie avec le double produit${NBSP}:`,
    'term.binomial-formulas.step.last': `Le second terme est le carré du nombre${NBSP}:`,
    'term.binomial-formulas.step.box': 'Le nombre dans la case est {value}.',
    'term.binomial-formulas.hint.which': `Quelle identité convient${NNBSP}? {formula}`,
    'term.binomial-formulas.hint.middle': 'N’oublie pas le double produit des deux termes.',
    'term.binomial-formulas.hint.last': 'Le dernier terme est le carré du nombre cherché.',
    'term.binomial-formulas.hint.cancel':
      'Avec cette identité, les deux produits du milieu s’annulent. Il reste la différence des carrés.',
    'term.binomial-formulas.hint.mental': `Écris le calcul comme un binôme${NBSP}: {eq}`,
    'term.binomial-formulas.feedback.middle-missing': `Vérifie avec un nombre${NBSP}: {right}, mais {wrong}. Il manque le double produit {middle}.`,
    'term.binomial-formulas.feedback.middle-missing-mental': `Il manque le double produit${NBSP}: {middle}.`,
    'term.binomial-formulas.feedback.middle-not-doubled': `Le produit apparaît deux fois${NBSP}: {eq}.`,
    'term.binomial-formulas.feedback.last-sign': `Le dernier terme est un carré, donc positif${NBSP}: {eq}.`,
    'term.binomial-formulas.feedback.coefficient-not-squared': `Le coefficient aussi est élevé au carré${NBSP}: {eq}.`,

    'term.factor.binomial.prompt': `Factorise avec une identité remarquable${NBSP}: {term}`,
    'term.factor.binomial.prompt.choose': `Factorise le plus possible${NBSP}: {term}`,
    'term.factor.binomial.option.none': 'pas factorisable',
    'term.factor.binomial.step.diff': `Deux carrés séparés par un moins${NBSP}: c’est la troisième identité remarquable, lue à l’envers. {formula}`,
    'term.factor.binomial.step.square': `Les termes extérieurs sont des carrés, celui du milieu est leur double produit. C’est une identité remarquable, lue à l’envers${NBSP}: {formula}`,
    'term.factor.binomial.step.sign':
      'Le terme du milieu est négatif. Donc la parenthèse contient un moins.',
    'term.factor.binomial.step.check': `Vérification en développant${NBSP}: {eq}`,
    'term.factor.binomial.step.common': `Mets d’abord le facteur commun en évidence${NBSP}: {eq}`,
    'term.factor.binomial.step.choose': `Entièrement factorisé${NBSP}: {result}`,
    'term.factor.binomial.step.not': `{term} est une somme de deux carrés. Aucune identité ne convient${NBSP}: {square} a un terme du milieu, et {diff} a un moins. L’expression n’est pas factorisable.`,
    'term.factor.binomial.hint.squares': `Les deux termes sont-ils des carrés${NNBSP}? Quelle identité a seulement deux termes avec un moins${NNBSP}?`,
    'term.factor.binomial.hint.formula': `Lis la troisième identité remarquable à l’envers${NBSP}: {formula}`,
    'term.factor.binomial.hint.outer': `Le premier et le dernier terme sont-ils des carrés${NNBSP}? Carrés de quoi${NNBSP}?`,
    'term.factor.binomial.hint.middle':
      'Le signe du terme du milieu est le signe dans la parenthèse.',
    'term.factor.binomial.hint.common': `Y a-t-il un facteur commun${NNBSP}? Mets-le d’abord en évidence, puis cherche une identité remarquable.`,
    'term.factor.binomial.hint.formulas': `Une identité remarquable convient-elle${NNBSP}? Regarde les signes et le terme du milieu.`,
    'term.factor.binomial.hint.back': 'Développe les réponses pour vérifier.',
    'term.factor.binomial.feedback.difference-as-square': `Développe pour vérifier${NBSP}: {eq}. Il y a un terme du milieu. Pour une différence de deux carrés${NBSP}: {formula}.`,
    'term.factor.binomial.feedback.sign-ignored': `Développe pour vérifier${NBSP}: {eq}. Le terme du milieu a l’autre signe. Le signe dans la parenthèse est celui du terme du milieu.`,
    'term.factor.binomial.feedback.sum-of-squares': `Développe pour vérifier${NBSP}: {eq}. Il y a un terme du milieu. Une somme de deux carrés n’est pas factorisable.`,
  },
  'it-CH': {
    'term.binomial.prompt': 'Moltiplica e riduci: {term}',
    'term.binomial.prompt.box': 'Quale numero va nella casella? {eq}',
    'term.binomial.step.every':
      'Moltiplica ogni termine della prima parentesi per ogni termine della seconda: quattro prodotti.',
    'term.binomial.step.collect': 'I due prodotti centrali sono termini simili: {eq}',
    'term.binomial.step.box': 'Nella casella va {value}.',
    'term.binomial.hint.four':
      'Ogni termine della prima parentesi per ogni termine della seconda: sono quattro prodotti.',
    'term.binomial.hint.products': 'I quattro prodotti sono {a}, {b}, {c} e {d}. Ora riduci.',
    'term.binomial.hint.middle': 'I prodotti centrali sono {b} e {c}. Sommali.',
    'term.binomial.feedback.firsts-and-lasts':
      'Mancano due prodotti: {b} e {c}. Ogni termine per ogni termine dà quattro prodotti.',
    'term.binomial.feedback.last-sign': 'Attenzione al segno dell’ultimo prodotto: {eq}.',

    'term.binomial-formulas.prompt': 'Sviluppa con un prodotto notevole: {term}',
    'term.binomial-formulas.prompt.mental': 'Calcola a mente con un prodotto notevole: {term}',
    'term.binomial-formulas.prompt.box': 'Quale numero va nella casella? {eq}',
    'term.binomial-formulas.step.formula':
      '{which, select, plus {Il primo} minus {Il secondo} other {Il terzo}} prodotto notevole: {formula}',
    'term.binomial-formulas.step.parts': 'Qui {a} e {b}.',
    'term.binomial-formulas.step.terms':
      'Il quadrato del primo termine, il doppio prodotto, il quadrato del secondo termine:',
    'term.binomial-formulas.step.squares':
      'I due prodotti centrali si annullano. Restano i due quadrati:',
    'term.binomial-formulas.step.mental': 'Scrivi il calcolo come binomio: {eq}',
    'term.binomial-formulas.step.middle': 'Il termine centrale è il doppio prodotto:',
    'term.binomial-formulas.step.find-q':
      'L’ultimo termine è un quadrato: {eq}. Controlla con il doppio prodotto:',
    'term.binomial-formulas.step.last': 'Il secondo termine è il quadrato del numero:',
    'term.binomial-formulas.step.box': 'Nella casella va {value}.',
    'term.binomial-formulas.hint.which': 'Quale formula va bene? {formula}',
    'term.binomial-formulas.hint.middle': 'Non dimenticare il doppio prodotto dei due termini.',
    'term.binomial-formulas.hint.last': 'L’ultimo termine è il quadrato del numero cercato.',
    'term.binomial-formulas.hint.cancel':
      'Con questa formula i due prodotti centrali si annullano. Resta la differenza dei quadrati.',
    'term.binomial-formulas.hint.mental': 'Scrivi il calcolo come binomio: {eq}',
    'term.binomial-formulas.feedback.middle-missing':
      'Prova con un numero: {right}, ma {wrong}. Manca il doppio prodotto {middle}.',
    'term.binomial-formulas.feedback.middle-missing-mental': 'Manca il doppio prodotto: {middle}.',
    'term.binomial-formulas.feedback.middle-not-doubled': 'Il prodotto compare due volte: {eq}.',
    'term.binomial-formulas.feedback.last-sign':
      'L’ultimo termine è un quadrato, quindi positivo: {eq}.',
    'term.binomial-formulas.feedback.coefficient-not-squared':
      'Anche il coefficiente va elevato al quadrato: {eq}.',

    'term.factor.binomial.prompt': 'Scomponi con un prodotto notevole: {term}',
    'term.factor.binomial.prompt.choose': 'Scomponi il più possibile: {term}',
    'term.factor.binomial.option.none': 'non scomponibile',
    'term.factor.binomial.step.diff':
      'Due quadrati con un meno in mezzo: è il terzo prodotto notevole letto al contrario. {formula}',
    'term.factor.binomial.step.square':
      'I termini esterni sono quadrati, quello centrale è il loro doppio prodotto. È un prodotto notevole letto al contrario: {formula}',
    'term.factor.binomial.step.sign':
      'Il termine centrale è negativo. Quindi nella parentesi c’è un meno.',
    'term.factor.binomial.step.check': 'Verifica moltiplicando: {eq}',
    'term.factor.binomial.step.common': 'Raccogli prima il fattore comune: {eq}',
    'term.factor.binomial.step.choose': 'Scomposto del tutto: {result}',
    'term.factor.binomial.step.not':
      '{term} è una somma di due quadrati. Nessuna formula va bene: {square} ha un termine centrale e {diff} ha un meno. Il termine non è scomponibile.',
    'term.factor.binomial.hint.squares':
      'I due termini sono quadrati? Quale formula ha solo due termini con un meno?',
    'term.factor.binomial.hint.formula': 'Leggi il terzo prodotto notevole al contrario: {formula}',
    'term.factor.binomial.hint.outer':
      'Il primo e l’ultimo termine sono quadrati? Quadrati di che cosa?',
    'term.factor.binomial.hint.middle': 'Il segno del termine centrale è il segno nella parentesi.',
    'term.factor.binomial.hint.common':
      'C’è un fattore comune? Raccoglilo prima, poi cerca un prodotto notevole.',
    'term.factor.binomial.hint.formulas':
      'Va bene un prodotto notevole? Guarda i segni e il termine centrale.',
    'term.factor.binomial.hint.back': 'Moltiplica le risposte per verificare.',
    'term.factor.binomial.feedback.difference-as-square':
      'Moltiplica per verificare: {eq}. Compare un termine centrale. Per una differenza di due quadrati vale {formula}.',
    'term.factor.binomial.feedback.sign-ignored':
      'Moltiplica per verificare: {eq}. Il termine centrale ha l’altro segno. Il segno nella parentesi è quello del termine centrale.',
    'term.factor.binomial.feedback.sum-of-squares':
      'Moltiplica per verificare: {eq}. Compare un termine centrale. Una somma di due quadrati non è scomponibile.',
  },
  en: {
    'term.binomial.prompt': 'Expand and collect: {term}',
    'term.binomial.prompt.box': 'Which number goes in the box? {eq}',
    'term.binomial.step.every':
      'Multiply each term of the first bracket by each term of the second: four products.',
    'term.binomial.step.collect': 'The two middle products are like terms: {eq}',
    'term.binomial.step.box': 'The box holds {value}.',
    'term.binomial.hint.four':
      'Each term of the first bracket times each term of the second: that makes four products.',
    'term.binomial.hint.products': 'The four products are {a}, {b}, {c} and {d}. Now collect.',
    'term.binomial.hint.middle': 'The middle products are {b} and {c}. Add them.',
    'term.binomial.feedback.firsts-and-lasts':
      'Two products are missing: {b} and {c}. Each term times each term gives four products.',
    'term.binomial.feedback.last-sign': 'Watch the sign of the last product: {eq}.',

    'term.binomial-formulas.prompt': 'Expand with a binomial formula: {term}',
    'term.binomial-formulas.prompt.mental':
      'Work it out in your head with a binomial formula: {term}',
    'term.binomial-formulas.prompt.box': 'Which number goes in the box? {eq}',
    'term.binomial-formulas.step.formula':
      '{which, select, plus {The first} minus {The second} other {The third}} binomial formula: {formula}',
    'term.binomial-formulas.step.parts': 'Here {a} and {b}.',
    'term.binomial-formulas.step.terms':
      'The first term squared, twice the product, the second term squared:',
    'term.binomial-formulas.step.squares':
      'The two middle products cancel. The two squares are left:',
    'term.binomial-formulas.step.mental': 'Write the calculation as a binomial: {eq}',
    'term.binomial-formulas.step.middle': 'The middle term is twice the product:',
    'term.binomial-formulas.step.find-q':
      'The last term is a square: {eq}. Check with the middle term:',
    'term.binomial-formulas.step.last': 'The second term is the square of the number:',
    'term.binomial-formulas.step.box': 'The box holds {value}.',
    'term.binomial-formulas.hint.which': 'Which formula fits? {formula}',
    'term.binomial-formulas.hint.middle':
      'Do not forget the middle term: twice the product of the two terms.',
    'term.binomial-formulas.hint.last': 'The last term is the square of the missing number.',
    'term.binomial-formulas.hint.cancel':
      'With this formula the two middle products cancel. The difference of the squares is left.',
    'term.binomial-formulas.hint.mental': 'Write the calculation as a binomial: {eq}',
    'term.binomial-formulas.feedback.middle-missing':
      'Test with a number: {right}, but {wrong}. The middle term {middle} is missing.',
    'term.binomial-formulas.feedback.middle-missing-mental':
      'The middle term is missing: {middle}.',
    'term.binomial-formulas.feedback.middle-not-doubled': 'The product comes twice: {eq}.',
    'term.binomial-formulas.feedback.last-sign':
      'The last term is a square, so it is positive: {eq}.',
    'term.binomial-formulas.feedback.coefficient-not-squared':
      'The coefficient is squared too: {eq}.',

    'term.factor.binomial.prompt': 'Factorise with a binomial formula: {term}',
    'term.factor.binomial.prompt.choose': 'Factorise as far as possible: {term}',
    'term.factor.binomial.option.none': 'cannot be factorised',
    'term.factor.binomial.step.diff':
      'Two squares with a minus between them: the third binomial formula, read backwards. {formula}',
    'term.factor.binomial.step.square':
      'The outer terms are squares, the middle one is twice their product. That is a binomial formula, read backwards: {formula}',
    'term.factor.binomial.step.sign': 'The middle term is negative, so the bracket has a minus.',
    'term.factor.binomial.step.check': 'Check by expanding: {eq}',
    'term.factor.binomial.step.common': 'First take out the common factor: {eq}',
    'term.factor.binomial.step.choose': 'Fully factorised: {result}',
    'term.factor.binomial.step.not':
      '{term} is a sum of two squares. No formula fits: {square} has a middle term, and {diff} has a minus. It cannot be factorised.',
    'term.factor.binomial.hint.squares':
      'Are both terms squares? Which formula has only two terms with a minus?',
    'term.factor.binomial.hint.formula': 'Read the third binomial formula backwards: {formula}',
    'term.factor.binomial.hint.outer': 'Are the first and the last term squares? Squares of what?',
    'term.factor.binomial.hint.middle': 'The sign of the middle term is the sign in the bracket.',
    'term.factor.binomial.hint.common':
      'Is there a common factor? Take it out first, then look for a binomial formula.',
    'term.factor.binomial.hint.formulas':
      'Does a binomial formula fit? Look at the signs and at the middle term.',
    'term.factor.binomial.hint.back': 'Expand the answers to check them.',
    'term.factor.binomial.feedback.difference-as-square':
      'Expand to check: {eq}. A middle term appears. For a difference of two squares: {formula}.',
    'term.factor.binomial.feedback.sign-ignored':
      'Expand to check: {eq}. The middle term has the other sign. The sign in the bracket is the sign of the middle term.',
    'term.factor.binomial.feedback.sum-of-squares':
      'Expand to check: {eq}. A middle term appears. A sum of two squares cannot be factorised.',
  },
  rm: {
    'term.binomial.prompt': 'Multiplitgescha ora e resuma: {term}',
    'term.binomial.prompt.box': 'Tge dumber tutga en la chaschetta? {eq}',
    'term.binomial.step.every':
      'Multiplitgescha mintga summand da l’emprima parantesa cun mintga summand da la segunda: quatter products.',
    'term.binomial.step.collect': 'Ils dus products dal center èn sumegliants: {eq}',
    'term.binomial.step.box': 'En la chaschetta tutga {value}.',
    'term.binomial.hint.four':
      'Mintga summand da l’emprima parantesa giada mintga summand da la segunda: Quai dat quatter products.',
    'term.binomial.hint.products': 'Ils quatter products èn {a}, {b}, {c} e {d}. Resuma ussa.',
    'term.binomial.hint.middle': 'Ils products dal center èn {b} e {c}. Fa la summa.',
    'term.binomial.feedback.firsts-and-lasts':
      'I mancan dus products: {b} e {c}. Mintga summand giada mintga summand dat quatter products.',
    'term.binomial.feedback.last-sign': 'Fa attenziun al segn en l’ultim product: {eq}.',

    'term.binomial-formulas.prompt': 'Multiplitgescha ora cun ina furmla binomica: {term}',
    'term.binomial-formulas.prompt.mental': 'Quinta a chau cun ina furmla binomica: {term}',
    'term.binomial-formulas.prompt.box': 'Tge dumber tutga en la chaschetta? {eq}',
    'term.binomial-formulas.step.formula':
      '{which, select, plus {L’emprima} minus {La segunda} other {La terza}} furmla binomica: {formula}',
    'term.binomial-formulas.step.parts': 'Qua è {a} e {b}.',
    'term.binomial-formulas.step.terms':
      'L’emprim summand en quadrat, il dubel dal product, il segund summand en quadrat:',
    'term.binomial-formulas.step.squares':
      'Ils dus products dal center s’annulleschan. I restan ils dus quadrats:',
    'term.binomial-formulas.step.mental': 'Scriva il quint sco binom: {eq}',
    'term.binomial-formulas.step.middle': 'Il summand dal center è il dubel dal product:',
    'term.binomial-formulas.step.find-q':
      'L’ultim summand è in quadrat: {eq}. Emprova cun il summand dal center:',
    'term.binomial-formulas.step.last': 'Il segund summand è il quadrat dal dumber:',
    'term.binomial-formulas.step.box': 'En la chaschetta tutga {value}.',
    'term.binomial-formulas.hint.which': 'Tge furmla va? {formula}',
    'term.binomial-formulas.hint.middle':
      'Na emblida betg il summand dal center: il dubel dal product dals dus summands.',
    'term.binomial-formulas.hint.last': 'L’ultim summand è il quadrat dal dumber tschertgà.',
    'term.binomial-formulas.hint.cancel':
      'Tar questa furmla s’annulleschan ils dus products dal center. I resta la differenza dals quadrats.',
    'term.binomial-formulas.hint.mental': 'Scriva il quint sco binom: {eq}',
    'term.binomial-formulas.feedback.middle-missing':
      'Emprova cun in dumber: {right}, ma {wrong}. I manca il summand dal center {middle}.',
    'term.binomial-formulas.feedback.middle-missing-mental':
      'I manca il summand dal center: {middle}.',
    'term.binomial-formulas.feedback.middle-not-doubled':
      'Il product vegn avant duas giadas: {eq}.',
    'term.binomial-formulas.feedback.last-sign':
      'L’ultim summand è in quadrat e perquai positiv: {eq}.',
    'term.binomial-formulas.feedback.coefficient-not-squared':
      'Er il coefficient vegn quadrà: {eq}.',

    'term.factor.binomial.prompt': 'Factorisescha cun ina furmla binomica: {term}',
    'term.factor.binomial.prompt.choose': 'Factorisescha uschè lunsch sco pussaivel: {term}',
    'term.factor.binomial.option.none': 'betg factorisabel',
    'term.factor.binomial.step.diff':
      'Dus quadrats cun in minus tranter els: Quai è la terza furmla binomica, legida enavos. {formula}',
    'term.factor.binomial.step.square':
      'Ils summands dador èn quadrats, quel dal center è il dubel da lur product. Quai è ina furmla binomica, legida enavos: {formula}',
    'term.factor.binomial.step.sign':
      'Il summand dal center è negativ. Perquai stat en la parantesa in minus.',
    'term.factor.binomial.step.check': 'Emprova cun multiplitgar ora: {eq}',
    'term.factor.binomial.step.common':
      'Metta l’emprim il factur cuminaivel avant la parantesa: {eq}',
    'term.factor.binomial.step.choose': 'Dal tuttafatg factorisà: {result}',
    'term.factor.binomial.step.not':
      '{term} è ina summa da dus quadrats. Nagina furmla na va: {square} ha in summand dal center, e {diff} ha in minus. Il term n’è betg factorisabel.',
    'term.factor.binomial.hint.squares':
      'Èn omadus summands quadrats? Tge furmla ha mo dus summands cun in minus?',
    'term.factor.binomial.hint.formula': 'Legia la terza furmla binomica enavos: {formula}',
    'term.factor.binomial.hint.outer': 'Èn l’emprim e l’ultim summand quadrats? Quadrats da tge?',
    'term.factor.binomial.hint.middle': 'Il segn dal summand dal center è il segn en la parantesa.',
    'term.factor.binomial.hint.common':
      'Datti in factur cuminaivel? Metta el l’emprim avant la parantesa, lura tschertga ina furmla binomica.',
    'term.factor.binomial.hint.formulas':
      'Va ina furmla binomica? Fa attenziun als segns ed al summand dal center.',
    'term.factor.binomial.hint.back': 'Multiplitgescha ora las respostas per empruvar.',
    'term.factor.binomial.feedback.difference-as-square':
      'Multiplitgescha ora per empruvar: {eq}. I resulta in summand dal center. Per ina differenza da dus quadrats vala {formula}.',
    'term.factor.binomial.feedback.sign-ignored':
      'Multiplitgescha ora per empruvar: {eq}. Il summand dal center ha l’auter segn. Il segn en la parantesa è il segn dal summand dal center.',
    'term.factor.binomial.feedback.sum-of-squares':
      'Multiplitgescha ora per empruvar: {eq}. I resulta in summand dal center. Ina summa da dus quadrats n’è betg factorisabla.',
  },
}
