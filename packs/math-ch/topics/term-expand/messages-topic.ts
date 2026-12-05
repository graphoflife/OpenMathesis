/**
 * Messages of the term.expand lessons, summary and "Wozu?" cards.
 * Romansh is AI-written and unreviewed (gate G4).
 */
import type { Messages } from '@openmathesis/pack-sdk'
import { NBSP, NNBSP } from '../../src/lib.ts'

export const topicMessages: Messages = {
  'de-CH': {
    'term.expand.lesson.area':
      'Stell dir {term} als Rechteck vor. Es zerfällt in zwei Teile: {a} und {b}. Kein Teil fällt weg, also wird jeder Summand multipliziert: {result}',
    'term.expand.lesson.area-minus':
      'Mit einem Minus gibt es keine Fläche mehr. Die Regel bleibt: Jeder Summand wird mit dem Faktor multipliziert, mit seinem Vorzeichen. {eq}',
    'term.expand.lesson.arcs':
      'Zeichne von {factor} einen Bogen zu jedem Summanden in der Klammer. Jeder Bogen ist ein Produkt: {eq}. Zusammen: {result}.',
    'term.expand.lesson.minus':
      'Ein Minus vor der Klammer heisst mal (−1): {eq}. Jedes Vorzeichen in der Klammer kehrt sich um. So wird daraus {result}.',
    'term.expand.lesson.order':
      'Punkt vor Strich gilt auch vor einer Klammer. In {term} rechnest du zuerst das Produkt {product} aus. Erst dann kommt der Rest dazu.',
    'term.factor.lesson.backwards':
      'Ausmultiplizieren: {forward}. Ausklammern ist derselbe Weg rückwärts: {backward}.',
    'term.factor.lesson.common':
      'Welcher Faktor steckt in jedem Summanden? {a} und {b}. Also klammerst du {k} aus und teilst jeden Summanden durch {k}. Zur Probe multiplizierst du wieder aus.',
    'term.binomial.lesson.area':
      '{term} ist ein Rechteck mit vier Teilen: Jeder Summand der ersten Klammer mal jeder Summand der zweiten. Die zwei mittleren Teile sind gleichartig. Zusammengefasst: {result}.',
    'term.binomial.lesson.grid':
      'Mit einem Minus gibt es keine Flächen mehr. Das Malkreuz hilft trotzdem: In jedes Feld kommt ein Produkt, mit Vorzeichen. Für {term} gibt das {result}.',
    'term.binomial-formulas.lesson.square':
      'Das grosse Quadrat besteht aus zwei Quadraten und zwei gleichen Rechtecken. Die zwei Rechtecke sind der mittlere Summand: {formula}',
    'term.binomial-formulas.lesson.test':
      'Stimmt {claim}? Setze {value} ein: {right}, aber {wrong}. Es fehlen {gap}: Das ist der mittlere Summand {middle}.',
    'term.binomial-formulas.lesson.others':
      'Die zweite Formel: {minus}. Die dritte Formel: {diff}. Bei der dritten heben sich die mittleren Produkte auf.',
    'term.factor.binomial.lesson.backwards':
      'Die binomischen Formeln gelten auch rückwärts. Zwei Quadrate mit Minus: {diff}. Drei Summanden, die ein Quadrat bilden: {square}.',
    'term.factor.binomial.lesson.check':
      'Drei Summanden bilden nur ein Quadrat, wenn der mittlere das Doppelte des Produkts ist. Bei {term} ist {last}, aber {middle}. Der mittlere Summand passt nicht, also ist der Term kein Quadrat.',

    'term.expand.summary.heading.expand': 'Klammern auflösen',
    'term.expand.summary.expand':
      'Jeder Summand in der Klammer wird mit dem Faktor multipliziert, mit seinem Vorzeichen.',
    'term.expand.summary.area': 'Das Rechteck {term} zerfällt in {a} und {b}. Kein Teil fällt weg.',
    'term.expand.summary.minus':
      'Ein Minus vor der Klammer heisst mal (−1): Jedes Vorzeichen in der Klammer kehrt sich um.',
    'term.expand.summary.heading.factor': 'Ausklammern',
    'term.expand.summary.factor':
      'Ausklammern ist Ausmultiplizieren rückwärts. Der gemeinsame Faktor: der grösste gemeinsame Teiler der Zahlen und jede Variable, die in jedem Summanden steckt. Probe durch Ausmultiplizieren.',
    'term.expand.summary.heading.binomial': 'Binome und binomische Formeln',
    'term.expand.summary.binomial':
      'Jeder Summand der ersten Klammer mal jeder Summand der zweiten: {eq}',
    'term.expand.summary.square':
      'Im Quadrat stecken zwei gleiche Rechtecke. Sie sind der mittlere Summand: {formula}',
    'term.expand.summary.formulas':
      'Die zweite und die dritte binomische Formel. Bei der dritten heben sich die mittleren Produkte auf.',
    'term.expand.summary.factor-binomial':
      'Rückwärts gelesen faktorisieren die Formeln. Ein gemeinsamer Faktor kommt zuerst heraus.',
    'term.expand.summary.check':
      'Probe mit einer Zahl, zum Beispiel {value}: Beide Seiten müssen denselben Wert haben. Eine Summe von zwei Quadraten wie {term} lässt sich nicht faktorisieren.',
    'term.expand.summary.word.distributive': 'Distributivgesetz',
    'term.expand.summary.word.distributive.meaning':
      'Ein Faktor vor einer Klammer wird mit jedem Summanden multipliziert.',
    'term.expand.summary.word.expand': 'ausmultiplizieren',
    'term.expand.summary.word.expand.meaning':
      'Die Klammern auflösen: Aus einem Produkt wird eine Summe.',
    'term.expand.summary.word.factor': 'ausklammern, faktorisieren',
    'term.expand.summary.word.factor.meaning': 'Eine Summe als Produkt schreiben.',
    'term.expand.summary.word.binomial': 'Binom',
    'term.expand.summary.word.binomial.meaning': 'Eine Summe oder Differenz aus zwei Summanden.',
    'term.expand.summary.word.formulas': 'binomische Formeln',
    'term.expand.summary.word.formulas.meaning':
      'Drei Abkürzungen für das Quadrat eines Binoms und für das Produkt aus Summe und Differenz.',
    'term.expand.summary.word.middle': 'mittlerer Summand',
    'term.expand.summary.word.middle.meaning':
      'In der ersten und zweiten Formel das Doppelte des Produkts der beiden Summanden.',

    'term.expand.use.shopping.who': 'Beim Einkaufen',
    'term.expand.use.shopping.said':
      'Sechs Artikel kosten je {price} Franken. Im Kopf rechnest du mit 5 Franken und ziehst den Rest ab: {eq}. Das macht {total} Franken.',
    'term.expand.use.shopping.count': 'Anzahl Artikel',
    'term.expand.use.shopping.total': 'Preis',
    'term.expand.use.counter.who': 'Ein Detailhandelsfachmann',
    'term.expand.use.counter.said':
      'Eine Kundin fragt, was vier Artikel zu {price} Franken kosten. Er rechnet ohne Taschenrechner: {eq}, also {total} Franken.',
    'term.expand.use.counter.count': 'Anzahl Artikel',
    'term.expand.use.counter.total': 'Preis',
    'term.expand.use.path.who': 'Eine Landschaftsgärtnerin',
    'term.expand.use.path.said':
      'Um einen quadratischen Rasen mit der Seitenlänge {x} (in Metern) legt sie einen Weg, der 1 m breit ist. Die Fläche des Wegs in Quadratmetern: {eq}.',
    'term.expand.use.path.side': 'Seitenlänge des Rasens in m',
    'term.expand.use.path.area': 'Fläche des Wegs',
    'term.expand.use.border.who': 'Ein Schreiner',
    'term.expand.use.border.said':
      'Er setzt einen 5 cm breiten Rahmen um eine quadratische Platte mit der Seitenlänge {x} (in cm). Die Fläche des Rahmens in Quadratzentimetern: {eq}.',
    'term.expand.use.border.side': 'Seitenlänge der Platte in cm',
    'term.expand.use.border.area': 'Fläche des Rahmens',
    'term.expand.use.vat.who': 'Eine Kauffrau',
    'term.expand.use.vat.said': `Zum Nettopreis {x} kommt die Mehrwertsteuer dazu, zum Beispiel {rate}${NNBSP}%: {eq}. Sie klammert {x} aus und rechnet nur noch eine Multiplikation.`,
    'term.expand.use.vat.net': 'Nettopreis',
    'term.expand.use.vat.tax': 'Mehrwertsteuer',
    'term.expand.use.vat.gross': 'Bruttopreis',
    'term.expand.use.later.who': 'Weiter in der Mathematik',
    'term.expand.use.later.said':
      'Mit Ausklammern löst du später Gleichungen wie {eq}: {factored}. Ein Produkt ist nur 0, wenn ein Faktor 0 ist. Auch quadratische Funktionen brauchen die binomischen Formeln.',
  },
  'fr-CH': {
    'term.expand.lesson.area': `Imagine {term} comme un rectangle. Il se partage en deux parties${NBSP}: {a} et {b}. Aucune partie ne disparaît, donc chaque terme est multiplié${NBSP}: {result}`,
    'term.expand.lesson.area-minus': `Avec un moins, il n’y a plus d’aire. La règle reste${NBSP}: chaque terme est multiplié par le facteur, avec son signe. {eq}`,
    'term.expand.lesson.arcs': `Dessine un arc de {factor} vers chaque terme de la parenthèse. Chaque arc est un produit${NBSP}: {eq}. Ensemble${NBSP}: {result}.`,
    'term.expand.lesson.minus': `Un moins devant la parenthèse veut dire fois (−1)${NBSP}: {eq}. Chaque signe dans la parenthèse change. Cela donne {result}.`,
    'term.expand.lesson.order':
      'Les multiplications d’abord, aussi devant une parenthèse. Dans {term}, tu calcules d’abord le produit {product}. Ensuite seulement vient le reste.',
    'term.factor.lesson.backwards': `Développer${NBSP}: {forward}. Mettre en évidence, c’est le même chemin à l’envers${NBSP}: {backward}.`,
    'term.factor.lesson.common': `Quel facteur se trouve dans chaque terme${NNBSP}? {a} et {b}. Tu mets donc {k} en évidence et tu divises chaque terme par {k}. Pour vérifier, tu développes à nouveau.`,
    'term.binomial.lesson.area': `{term} est un rectangle en quatre parties${NBSP}: chaque terme de la première parenthèse fois chaque terme de la deuxième. Les deux parties du milieu sont semblables. Réduit${NBSP}: {result}.`,
    'term.binomial.lesson.grid': `Avec un moins, il n’y a plus d’aires. Le tableau de multiplication aide quand même${NBSP}: chaque case reçoit un produit, avec son signe. Pour {term}, cela donne {result}.`,
    'term.binomial-formulas.lesson.square': `Le grand carré est fait de deux carrés et de deux rectangles égaux. Les deux rectangles sont le double produit${NBSP}: {formula}`,
    'term.binomial-formulas.lesson.test': `Est-ce que {claim}${NNBSP}? Prends {value}${NBSP}: {right}, mais {wrong}. Il manque {gap}${NBSP}: c’est le double produit {middle}.`,
    'term.binomial-formulas.lesson.others': `La deuxième identité${NBSP}: {minus}. La troisième identité${NBSP}: {diff}. Dans la troisième, les produits du milieu s’annulent.`,
    'term.factor.binomial.lesson.backwards': `Les identités remarquables se lisent aussi à l’envers. Deux carrés avec un moins${NBSP}: {diff}. Trois termes qui forment un carré${NBSP}: {square}.`,
    'term.factor.binomial.lesson.check':
      'Trois termes ne forment un carré que si celui du milieu est le double produit. Pour {term}, on a {last}, mais {middle}. Le terme du milieu ne convient pas, donc ce n’est pas un carré.',

    'term.expand.summary.heading.expand': 'Développer',
    'term.expand.summary.expand':
      'Chaque terme de la parenthèse est multiplié par le facteur, avec son signe.',
    'term.expand.summary.area':
      'Le rectangle {term} se partage en {a} et {b}. Aucune partie ne disparaît.',
    'term.expand.summary.minus': `Un moins devant la parenthèse veut dire fois (−1)${NBSP}: chaque signe dans la parenthèse change.`,
    'term.expand.summary.heading.factor': 'Mettre en évidence',
    'term.expand.summary.factor': `Mettre en évidence, c’est développer à l’envers. Le facteur commun${NBSP}: le plus grand diviseur commun des nombres et chaque lettre présente dans chaque terme. Vérification en développant.`,
    'term.expand.summary.heading.binomial': 'Binômes et identités remarquables',
    'term.expand.summary.binomial': `Chaque terme de la première parenthèse fois chaque terme de la deuxième${NBSP}: {eq}`,
    'term.expand.summary.square': `Le carré contient deux rectangles égaux. Ils forment le double produit${NBSP}: {formula}`,
    'term.expand.summary.formulas':
      'La deuxième et la troisième identité remarquable. Dans la troisième, les produits du milieu s’annulent.',
    'term.expand.summary.factor-binomial':
      'Lues à l’envers, les identités factorisent. Un facteur commun se met d’abord en évidence.',
    'term.expand.summary.check': `Vérifie avec un nombre, par exemple {value}${NBSP}: les deux côtés doivent avoir la même valeur. Une somme de deux carrés comme {term} n’est pas factorisable.`,
    'term.expand.summary.word.distributive': 'distributivité',
    'term.expand.summary.word.distributive.meaning':
      'Un facteur devant une parenthèse est multiplié par chaque terme.',
    'term.expand.summary.word.expand': 'développer',
    'term.expand.summary.word.expand.meaning': `Supprimer les parenthèses${NBSP}: un produit devient une somme.`,
    'term.expand.summary.word.factor': 'mettre en évidence, factoriser',
    'term.expand.summary.word.factor.meaning': 'Écrire une somme comme un produit.',
    'term.expand.summary.word.binomial': 'binôme',
    'term.expand.summary.word.binomial.meaning': 'Une somme ou une différence de deux termes.',
    'term.expand.summary.word.formulas': 'identités remarquables',
    'term.expand.summary.word.formulas.meaning':
      'Trois raccourcis pour le carré d’un binôme et pour le produit d’une somme par une différence.',
    'term.expand.summary.word.middle': 'double produit',
    'term.expand.summary.word.middle.meaning':
      'Dans la première et la deuxième identité, deux fois le produit des deux termes.',

    'term.expand.use.shopping.who': 'En faisant les courses',
    'term.expand.use.shopping.said': `Six articles coûtent chacun {price} francs. De tête, tu calcules avec 5 francs et tu enlèves le reste${NBSP}: {eq}. Cela fait {total} francs.`,
    'term.expand.use.shopping.count': 'Nombre d’articles',
    'term.expand.use.shopping.total': 'Prix',
    'term.expand.use.counter.who': 'Un gestionnaire du commerce de détail',
    'term.expand.use.counter.said': `Une cliente demande combien coûtent quatre articles à {price} francs. Il calcule sans calculatrice${NBSP}: {eq}, donc {total} francs.`,
    'term.expand.use.counter.count': 'Nombre d’articles',
    'term.expand.use.counter.total': 'Prix',
    'term.expand.use.path.who': 'Une paysagiste',
    'term.expand.use.path.said': `Autour d’une pelouse carrée de côté {x} (en mètres), elle pose un chemin de 1 m de large. L’aire du chemin en mètres carrés${NBSP}: {eq}.`,
    'term.expand.use.path.side': 'Côté de la pelouse en m',
    'term.expand.use.path.area': 'Aire du chemin',
    'term.expand.use.border.who': 'Un menuisier',
    'term.expand.use.border.said': `Il pose un cadre de 5 cm de large autour d’un panneau carré de côté {x} (en cm). L’aire du cadre en centimètres carrés${NBSP}: {eq}.`,
    'term.expand.use.border.side': 'Côté du panneau en cm',
    'term.expand.use.border.area': 'Aire du cadre',
    'term.expand.use.vat.who': 'Une employée de commerce',
    'term.expand.use.vat.said': `Au prix net {x} s’ajoute la TVA, par exemple {rate}${NNBSP}%${NBSP}: {eq}. Elle met {x} en évidence et ne fait plus qu’une multiplication.`,
    'term.expand.use.vat.net': 'Prix net',
    'term.expand.use.vat.tax': 'TVA',
    'term.expand.use.vat.gross': 'Prix brut',
    'term.expand.use.later.who': 'Plus loin en mathématiques',
    'term.expand.use.later.said': `En mettant en évidence, tu résoudras plus tard des équations comme {eq}${NBSP}: {factored}. Un produit vaut 0 seulement si un facteur vaut 0. Les fonctions du second degré utilisent aussi les identités remarquables.`,
  },
  'it-CH': {
    'term.expand.lesson.area':
      'Immagina {term} come un rettangolo. Si divide in due parti: {a} e {b}. Nessuna parte sparisce, quindi ogni termine viene moltiplicato: {result}',
    'term.expand.lesson.area-minus':
      'Con un meno non c’è più un’area. La regola resta: ogni termine viene moltiplicato per il fattore, con il suo segno. {eq}',
    'term.expand.lesson.arcs':
      'Disegna un arco da {factor} verso ogni termine nella parentesi. Ogni arco è un prodotto: {eq}. Insieme: {result}.',
    'term.expand.lesson.minus':
      'Un meno davanti alla parentesi vuol dire per (−1): {eq}. Ogni segno nella parentesi cambia. Si ottiene {result}.',
    'term.expand.lesson.order':
      'Prima le moltiplicazioni, anche davanti a una parentesi. In {term} calcoli prima il prodotto {product}. Solo dopo viene il resto.',
    'term.factor.lesson.backwards':
      'Moltiplicare: {forward}. Raccogliere è la stessa strada al contrario: {backward}.',
    'term.factor.lesson.common':
      'Quale fattore c’è in ogni termine? {a} e {b}. Quindi raccogli {k} e dividi ogni termine per {k}. Per verificare moltiplichi di nuovo.',
    'term.binomial.lesson.area':
      '{term} è un rettangolo con quattro parti: ogni termine della prima parentesi per ogni termine della seconda. Le due parti centrali sono simili. Ridotto: {result}.',
    'term.binomial.lesson.grid':
      'Con un meno non ci sono più aree. La tabella di moltiplicazione aiuta lo stesso: in ogni casella va un prodotto, con il segno. Per {term} si ottiene {result}.',
    'term.binomial-formulas.lesson.square':
      'Il quadrato grande è fatto di due quadrati e di due rettangoli uguali. I due rettangoli sono il doppio prodotto: {formula}',
    'term.binomial-formulas.lesson.test':
      'Vale {claim}? Sostituisci {value}: {right}, ma {wrong}. Mancano {gap}: è il doppio prodotto {middle}.',
    'term.binomial-formulas.lesson.others':
      'La seconda formula: {minus}. La terza formula: {diff}. Nella terza i prodotti centrali si annullano.',
    'term.factor.binomial.lesson.backwards':
      'I prodotti notevoli valgono anche al contrario. Due quadrati con un meno: {diff}. Tre termini che formano un quadrato: {square}.',
    'term.factor.binomial.lesson.check':
      'Tre termini formano un quadrato solo se quello centrale è il doppio prodotto. In {term} vale {last}, ma {middle}. Il termine centrale non va bene, quindi non è un quadrato.',

    'term.expand.summary.heading.expand': 'Eliminare le parentesi',
    'term.expand.summary.expand':
      'Ogni termine nella parentesi viene moltiplicato per il fattore, con il suo segno.',
    'term.expand.summary.area':
      'Il rettangolo {term} si divide in {a} e {b}. Nessuna parte sparisce.',
    'term.expand.summary.minus':
      'Un meno davanti alla parentesi vuol dire per (−1): ogni segno nella parentesi cambia.',
    'term.expand.summary.heading.factor': 'Raccogliere',
    'term.expand.summary.factor':
      'Raccogliere è moltiplicare al contrario. Il fattore comune: il massimo comune divisore dei numeri e ogni lettera che c’è in ogni termine. Verifica moltiplicando.',
    'term.expand.summary.heading.binomial': 'Binomi e prodotti notevoli',
    'term.expand.summary.binomial':
      'Ogni termine della prima parentesi per ogni termine della seconda: {eq}',
    'term.expand.summary.square':
      'Nel quadrato ci sono due rettangoli uguali. Sono il doppio prodotto: {formula}',
    'term.expand.summary.formulas':
      'Il secondo e il terzo prodotto notevole. Nel terzo i prodotti centrali si annullano.',
    'term.expand.summary.factor-binomial':
      'Letti al contrario, i prodotti notevoli scompongono. Un fattore comune si raccoglie per primo.',
    'term.expand.summary.check':
      'Verifica con un numero, per esempio {value}: i due lati devono avere lo stesso valore. Una somma di due quadrati come {term} non è scomponibile.',
    'term.expand.summary.word.distributive': 'proprietà distributiva',
    'term.expand.summary.word.distributive.meaning':
      'Un fattore davanti a una parentesi viene moltiplicato per ogni termine.',
    'term.expand.summary.word.expand': 'sviluppare, moltiplicare',
    'term.expand.summary.word.expand.meaning':
      'Eliminare le parentesi: un prodotto diventa una somma.',
    'term.expand.summary.word.factor': 'raccogliere, scomporre',
    'term.expand.summary.word.factor.meaning': 'Scrivere una somma come prodotto.',
    'term.expand.summary.word.binomial': 'binomio',
    'term.expand.summary.word.binomial.meaning': 'Una somma o una differenza di due termini.',
    'term.expand.summary.word.formulas': 'prodotti notevoli',
    'term.expand.summary.word.formulas.meaning':
      'Tre scorciatoie per il quadrato di un binomio e per il prodotto di una somma per una differenza.',
    'term.expand.summary.word.middle': 'doppio prodotto',
    'term.expand.summary.word.middle.meaning':
      'Nella prima e nella seconda formula, due volte il prodotto dei due termini.',

    'term.expand.use.shopping.who': 'Facendo la spesa',
    'term.expand.use.shopping.said':
      'Sei articoli costano {price} franchi l’uno. A mente calcoli con 5 franchi e togli il resto: {eq}. Fanno {total} franchi.',
    'term.expand.use.shopping.count': 'Numero di articoli',
    'term.expand.use.shopping.total': 'Prezzo',
    'term.expand.use.counter.who': 'Un impiegato del commercio al dettaglio',
    'term.expand.use.counter.said':
      'Una cliente chiede quanto costano quattro articoli a {price} franchi. Lui calcola senza calcolatrice: {eq}, quindi {total} franchi.',
    'term.expand.use.counter.count': 'Numero di articoli',
    'term.expand.use.counter.total': 'Prezzo',
    'term.expand.use.path.who': 'Una giardiniera paesaggista',
    'term.expand.use.path.said':
      'Intorno a un prato quadrato di lato {x} (in metri) posa un sentiero largo 1 m. L’area del sentiero in metri quadrati: {eq}.',
    'term.expand.use.path.side': 'Lato del prato in m',
    'term.expand.use.path.area': 'Area del sentiero',
    'term.expand.use.border.who': 'Un falegname',
    'term.expand.use.border.said':
      'Mette una cornice larga 5 cm intorno a un pannello quadrato di lato {x} (in cm). L’area della cornice in centimetri quadrati: {eq}.',
    'term.expand.use.border.side': 'Lato del pannello in cm',
    'term.expand.use.border.area': 'Area della cornice',
    'term.expand.use.vat.who': 'Un’impiegata di commercio',
    'term.expand.use.vat.said': `Al prezzo netto {x} si aggiunge l’IVA, per esempio del {rate}${NNBSP}%: {eq}. Raccoglie {x} e fa una sola moltiplicazione.`,
    'term.expand.use.vat.net': 'Prezzo netto',
    'term.expand.use.vat.tax': 'IVA',
    'term.expand.use.vat.gross': 'Prezzo lordo',
    'term.expand.use.later.who': 'Più avanti in matematica',
    'term.expand.use.later.said':
      'Raccogliendo risolverai più avanti equazioni come {eq}: {factored}. Un prodotto è 0 solo se un fattore è 0. Anche le funzioni quadratiche usano i prodotti notevoli.',
  },
  en: {
    'term.expand.lesson.area':
      'Think of {term} as a rectangle. It splits into two parts: {a} and {b}. No part is left out, so every term is multiplied: {result}',
    'term.expand.lesson.area-minus':
      'With a minus there is no area any more. The rule stays: every term is multiplied by the factor, with its sign. {eq}',
    'term.expand.lesson.arcs':
      'Draw an arc from {factor} to each term in the bracket. Each arc is a product: {eq}. Together: {result}.',
    'term.expand.lesson.minus':
      'A minus before a bracket means times (−1): {eq}. Every sign in the bracket changes. That gives {result}.',
    'term.expand.lesson.order':
      'Multiplication first, also before a bracket. In {term} you work out the product {product} first. Only then comes the rest.',
    'term.factor.lesson.backwards':
      'Expanding: {forward}. Factoring is the same way backwards: {backward}.',
    'term.factor.lesson.common':
      'Which factor is in every term? {a} and {b}. So you take out {k} and divide every term by {k}. To check, you expand again.',
    'term.binomial.lesson.area':
      '{term} is a rectangle with four parts: each term of the first bracket times each term of the second. The two middle parts are like terms. Collected: {result}.',
    'term.binomial.lesson.grid':
      'With a minus there are no areas any more. The multiplication grid still helps: each box gets a product, with its sign. For {term} that gives {result}.',
    'term.binomial-formulas.lesson.square':
      'The big square is made of two squares and two equal rectangles. The two rectangles are the middle term: {formula}',
    'term.binomial-formulas.lesson.test':
      'Is {claim} true? Put in {value}: {right}, but {wrong}. {gap} is missing: that is the middle term {middle}.',
    'term.binomial-formulas.lesson.others':
      'The second formula: {minus}. The third formula: {diff}. In the third, the middle products cancel.',
    'term.factor.binomial.lesson.backwards':
      'The binomial formulas also work backwards. Two squares with a minus: {diff}. Three terms that form a square: {square}.',
    'term.factor.binomial.lesson.check':
      'Three terms form a square only if the middle one is twice the product. For {term}, {last}, but {middle}. The middle term does not fit, so it is not a square.',

    'term.expand.summary.heading.expand': 'Expanding brackets',
    'term.expand.summary.expand':
      'Every term in the bracket is multiplied by the factor, with its sign.',
    'term.expand.summary.area':
      'The rectangle {term} splits into {a} and {b}. No part is left out.',
    'term.expand.summary.minus':
      'A minus before a bracket means times (−1): every sign in the bracket changes.',
    'term.expand.summary.heading.factor': 'Factoring',
    'term.expand.summary.factor':
      'Factoring is expanding backwards. The common factor: the highest common factor of the numbers and every letter that is in every term. Check by expanding.',
    'term.expand.summary.heading.binomial': 'Binomials and binomial formulas',
    'term.expand.summary.binomial':
      'Each term of the first bracket times each term of the second: {eq}',
    'term.expand.summary.square':
      'The square holds two equal rectangles. They are the middle term: {formula}',
    'term.expand.summary.formulas':
      'The second and the third binomial formula. In the third, the middle products cancel.',
    'term.expand.summary.factor-binomial':
      'Read backwards, the formulas factorise. A common factor comes out first.',
    'term.expand.summary.check':
      'Check with a number, for example {value}: both sides must have the same value. A sum of two squares like {term} cannot be factorised.',
    'term.expand.summary.word.distributive': 'distributive law',
    'term.expand.summary.word.distributive.meaning':
      'A factor in front of a bracket is multiplied by every term.',
    'term.expand.summary.word.expand': 'expand',
    'term.expand.summary.word.expand.meaning': 'Remove the brackets: a product becomes a sum.',
    'term.expand.summary.word.factor': 'factor out, factorise',
    'term.expand.summary.word.factor.meaning': 'Write a sum as a product.',
    'term.expand.summary.word.binomial': 'binomial',
    'term.expand.summary.word.binomial.meaning': 'A sum or difference of two terms.',
    'term.expand.summary.word.formulas': 'binomial formulas',
    'term.expand.summary.word.formulas.meaning':
      'Three shortcuts for the square of a binomial and for a sum times a difference.',
    'term.expand.summary.word.middle': 'middle term',
    'term.expand.summary.word.middle.meaning':
      'In the first and second formula, twice the product of the two terms.',

    'term.expand.use.shopping.who': 'Out shopping',
    'term.expand.use.shopping.said':
      'Six items cost {price} francs each. In your head you use 5 francs and take off the rest: {eq}. That makes {total} francs.',
    'term.expand.use.shopping.count': 'Number of items',
    'term.expand.use.shopping.total': 'Price',
    'term.expand.use.counter.who': 'A retail sales assistant',
    'term.expand.use.counter.said':
      'A customer asks what four items at {price} francs cost. He works it out without a calculator: {eq}, so {total} francs.',
    'term.expand.use.counter.count': 'Number of items',
    'term.expand.use.counter.total': 'Price',
    'term.expand.use.path.who': 'A landscape gardener',
    'term.expand.use.path.said':
      'Around a square lawn with side {x} (in metres) she lays a path 1 m wide. The area of the path in square metres: {eq}.',
    'term.expand.use.path.side': 'Side of the lawn in m',
    'term.expand.use.path.area': 'Area of the path',
    'term.expand.use.border.who': 'A joiner',
    'term.expand.use.border.said':
      'He puts a 5 cm wide frame around a square panel with side {x} (in cm). The area of the frame in square centimetres: {eq}.',
    'term.expand.use.border.side': 'Side of the panel in cm',
    'term.expand.use.border.area': 'Area of the frame',
    'term.expand.use.vat.who': 'An office clerk',
    'term.expand.use.vat.said': `VAT is added to the net price {x}, for example {rate}${NNBSP}%: {eq}. She factors out {x} and does a single multiplication.`,
    'term.expand.use.vat.net': 'Net price',
    'term.expand.use.vat.tax': 'VAT',
    'term.expand.use.vat.gross': 'Gross price',
    'term.expand.use.later.who': 'Further on in mathematics',
    'term.expand.use.later.said':
      'Factoring lets you solve equations like {eq} later: {factored}. A product is 0 only if a factor is 0. Quadratic functions use the binomial formulas too.',
  },
  rm: {
    'term.expand.lesson.area':
      'Imaginescha {term} sco rectangel. El sa parta en duas parts: {a} e {b}. Nagina part na croda davent, pia vegn mintga summand multiplitgà: {result}',
    'term.expand.lesson.area-minus':
      'Cun in minus n’èsi nagina surfatscha pli. La regla resta: Mintga summand vegn multiplitgà cun il factur, cun ses segn. {eq}',
    'term.expand.lesson.arcs':
      'Dissegna in artg da {factor} tar mintga summand en la parantesa. Mintga artg è in product: {eq}. Ensemen: {result}.',
    'term.expand.lesson.minus':
      'In minus avant la parantesa munta giada (−1): {eq}. Mintga segn en la parantesa sa mida. Uschia dat quai {result}.',
    'term.expand.lesson.order':
      'Punct avant stritg vala er avant ina parantesa. En {term} quintas ti l’emprim il product {product}. Pir lura vegn il rest.',
    'term.factor.lesson.backwards':
      'Multiplitgar ora: {forward}. Metter avant la parantesa è la medema via enavos: {backward}.',
    'term.factor.lesson.common':
      'Tge factur è en mintga summand? {a} e {b}. Pia mettas ti {k} avant la parantesa e dividas mintga summand tras {k}. Per empruvar multiplitgeschas ti puspè ora.',
    'term.binomial.lesson.area':
      '{term} è in rectangel cun quatter parts: Mintga summand da l’emprima parantesa giada mintga summand da la segunda. Las duas parts dal center èn sumegliantas. Resumà: {result}.',
    'term.binomial.lesson.grid':
      'Cun in minus n’èsi naginas surfatschas pli. Il crusch da multiplicar gida tuttina: En mintga champ vegn in product, cun segn. Per {term} dat quai {result}.',
    'term.binomial-formulas.lesson.square':
      'Il grond quadrat consista da dus quadrats e da dus rectangels tuttina gronds. Ils dus rectangels èn il summand dal center: {formula}',
    'term.binomial-formulas.lesson.test':
      'Stat {claim}? Remplazza {value}: {right}, ma {wrong}. I mancan {gap}: Quai è il summand dal center {middle}.',
    'term.binomial-formulas.lesson.others':
      'La segunda furmla: {minus}. La terza furmla: {diff}. Tar la terza s’annulleschan ils products dal center.',
    'term.factor.binomial.lesson.backwards':
      'Las furmlas binomicas valan er enavos. Dus quadrats cun minus: {diff}. Trais summands che furman in quadrat: {square}.',
    'term.factor.binomial.lesson.check':
      'Trais summands furman mo in quadrat, sch’il summand dal center è il dubel dal product. Tar {term} è {last}, ma {middle}. Il summand dal center na va betg, pia n’è il term nagin quadrat.',

    'term.expand.summary.heading.expand': 'Multiplitgar ora parantesas',
    'term.expand.summary.expand':
      'Mintga summand en la parantesa vegn multiplitgà cun il factur, cun ses segn.',
    'term.expand.summary.area':
      'Il rectangel {term} sa parta en {a} e {b}. Nagina part na croda davent.',
    'term.expand.summary.minus':
      'In minus avant la parantesa munta giada (−1): Mintga segn en la parantesa sa mida.',
    'term.expand.summary.heading.factor': 'Metter avant la parantesa',
    'term.expand.summary.factor':
      'Metter avant la parantesa è multiplitgar ora enavos. Il factur cuminaivel: il pli grond divisur cuminaivel dals dumbers e mintga variabla che è en mintga summand. Emprova cun multiplitgar ora.',
    'term.expand.summary.heading.binomial': 'Binoms e furmlas binomicas',
    'term.expand.summary.binomial':
      'Mintga summand da l’emprima parantesa giada mintga summand da la segunda: {eq}',
    'term.expand.summary.square':
      'En il quadrat èn dus rectangels tuttina gronds. Els èn il summand dal center: {formula}',
    'term.expand.summary.formulas':
      'La segunda e la terza furmla binomica. Tar la terza s’annulleschan ils products dal center.',
    'term.expand.summary.factor-binomial':
      'Legidas enavos factoriseschan las furmlas. In factur cuminaivel vegn l’emprim avant la parantesa.',
    'term.expand.summary.check':
      'Emprova cun in dumber, per exempel {value}: Omaduas varts ston avair la medema valur. Ina summa da dus quadrats sco {term} n’è betg factorisabla.',
    'term.expand.summary.word.distributive': 'lescha distributiva',
    'term.expand.summary.word.distributive.meaning':
      'In factur avant ina parantesa vegn multiplitgà cun mintga summand.',
    'term.expand.summary.word.expand': 'multiplitgar ora',
    'term.expand.summary.word.expand.meaning':
      'Allontanar las parantesas: Ord in product vegn ina summa.',
    'term.expand.summary.word.factor': 'metter avant la parantesa, factorisar',
    'term.expand.summary.word.factor.meaning': 'Scriver ina summa sco product.',
    'term.expand.summary.word.binomial': 'binom',
    'term.expand.summary.word.binomial.meaning': 'Ina summa u ina differenza da dus summands.',
    'term.expand.summary.word.formulas': 'furmlas binomicas',
    'term.expand.summary.word.formulas.meaning':
      'Trais scursanidas per il quadrat d’in binom e per il product d’ina summa cun ina differenza.',
    'term.expand.summary.word.middle': 'summand dal center',
    'term.expand.summary.word.middle.meaning':
      'En l’emprima e la segunda furmla il dubel dal product dals dus summands.',

    'term.expand.use.shopping.who': 'Cun far cumpras',
    'term.expand.use.shopping.said':
      'Sis artitgels custan mintgin {price} francs. A chau quintas ti cun 5 francs e prendas davent il rest: {eq}. Quai fa {total} francs.',
    'term.expand.use.shopping.count': 'Dumber d’artitgels',
    'term.expand.use.shopping.total': 'Pretsch',
    'term.expand.use.counter.who': 'In vendider',
    'term.expand.use.counter.said':
      'Ina clienta dumonda quant che quatter artitgels a {price} francs custan. El quinta senza maschina da quintar: {eq}, pia {total} francs.',
    'term.expand.use.counter.count': 'Dumber d’artitgels',
    'term.expand.use.counter.total': 'Pretsch',
    'term.expand.use.path.who': 'Ina giardiniera da cuntrada',
    'term.expand.use.path.said':
      'Enturn in prà quadratic cun la lunghezza da la vart {x} (en meters) fa ella ina via lada 1 m. La surfatscha da la via en meters quadrat: {eq}.',
    'term.expand.use.path.side': 'Vart dal prà en m',
    'term.expand.use.path.area': 'Surfatscha da la via',
    'term.expand.use.border.who': 'In scrinari',
    'term.expand.use.border.said':
      'El metta in rom lad 5 cm enturn ina platta quadratica cun la lunghezza da la vart {x} (en cm). La surfatscha dal rom en centimeters quadrat: {eq}.',
    'term.expand.use.border.side': 'Vart da la platta en cm',
    'term.expand.use.border.area': 'Surfatscha dal rom',
    'term.expand.use.vat.who': 'Ina commerzianta',
    'term.expand.use.vat.said': `Al pretsch net {x} vegn la taglia sin la plivalur tiers, per exempel {rate}${NNBSP}%: {eq}. Ella metta {x} avant la parantesa e quinta mo pli ina multiplicaziun.`,
    'term.expand.use.vat.net': 'Pretsch net',
    'term.expand.use.vat.tax': 'Taglia sin la plivalur',
    'term.expand.use.vat.gross': 'Pretsch brut',
    'term.expand.use.later.who': 'Vinavant en la matematica',
    'term.expand.use.later.said':
      'Cun metter avant la parantesa schliias ti pli tard equaziuns sco {eq}: {factored}. In product è mo 0, sch’in factur è 0. Er las funcziuns quadraticas dovran las furmlas binomicas.',
  },
}
