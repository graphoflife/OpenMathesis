/**
 * Messages of term.expand and term.factor (theory.md sections 5, 6 and 8).
 * Romansh is AI-written and unreviewed (gate G4).
 */
import type { Messages } from '@openmathesis/pack-sdk'
import { NBSP, NNBSP } from '@openmathesis/pack-sdk'

export const expandMessages: Messages = {
  'de-CH': {
    'term.expand.box': 'Kästchen',
    'term.expand.prompt': 'Multipliziere aus und fasse zusammen: {term}',
    'term.expand.prompt.box': 'Welche Zahl gehört ins Kästchen? {eq}',
    'term.expand.step.products': 'Multipliziere jeden Summanden der Klammer mit {factor}:',
    'term.expand.step.minus':
      'Ein Minus vor der Klammer heisst mal (−1): Jedes Vorzeichen in der Klammer kehrt sich um. {eq}',
    'term.expand.step.plus': 'Vor der Klammer steht ein Plus: Die Klammer fällt einfach weg. {eq}',
    'term.expand.step.collect':
      'Ohne Klammern heisst der Term {term}. Fasse jetzt gleichartige Summanden zusammen.',
    'term.expand.step.box-first': 'Jeder Summand der Klammer wird mit {factor} multipliziert:',
    'term.expand.step.box-last': '{factor} mal die gesuchte Zahl gibt {value}. Also: {eq}',
    'term.expand.hint.every':
      'Multipliziere jeden Summanden in der Klammer mit {factor}, nicht nur den ersten.',
    'term.expand.hint.box': 'Welche Zahl gibt mal {factor} genau {value}?',
    'term.expand.hint.minus': 'Ein Minus vor der Klammer kehrt jedes Vorzeichen in der Klammer um.',
    'term.expand.hint.order': 'Punkt vor Strich: Rechne zuerst das Produkt {product} aus.',
    'term.expand.hint.count':
      '{brackets, plural, one {In der Klammer stehen} other {In den Klammern stehen}} {count} Summanden. Das gibt {count} Produkte, dann fasst du zusammen.',
    'term.expand.feedback.sign-kept': 'Das Minus gilt für jeden Summanden in der Klammer: {eq}.',
    'term.expand.feedback.first-only': 'Auch {s} wird mit {factor} multipliziert: {eq}.',
    'term.expand.feedback.box-first-only':
      'In der Klammer steht die Zahl vor dem Multiplizieren. {factor} mal diese Zahl gibt {value}.',
    'term.expand.feedback.left-to-right':
      'Punkt vor Strich gilt auch vor einer Klammer: Rechne zuerst {eq}. Erst dann rechnest du mit {lead}.',
    'term.factor.prompt': 'Klammere den grössten gemeinsamen Faktor aus: {term}',
    'term.factor.prompt.bracket': 'Was gehört in die Klammer? {eq}',
    'term.factor.prompt.factor': 'Welcher Faktor gehört ins Kästchen? {eq}',
    'term.factor.step.gcd': 'Der grösste gemeinsame Teiler der Zahlen {nums} ist {g}.',
    'term.factor.step.letter': '{v} steckt in jedem Summanden.',
    'term.factor.step.negative':
      'Der erste Summand ist negativ. Darum klammerst du {k} aus, mit dem Minus.',
    'term.factor.step.divide': 'Der gemeinsame Faktor ist {k}. Teile jeden Summanden durch {k}:',
    'term.factor.step.check': 'Probe durch Ausmultiplizieren: {eq}',
    'term.factor.hint.common':
      'Welcher Faktor steckt in jedem Summanden? Suche die grösste gemeinsame Zahl und die Variablen, die in jedem Summanden vorkommen.',
    'term.factor.hint.factor': 'Der gemeinsame Faktor ist {k}. Teile jeden Summanden durch {k}.',
    'term.factor.feedback.one-dropped':
      '{s} geteilt durch {k} gibt nicht 0: {eq}. Diese Zahl bleibt in der Klammer stehen.',
    'term.factor.feedback.first-only-divided':
      'Jeder Summand wird durch {k} geteilt. Probe durch Ausmultiplizieren: {eq}.',
  },
  'fr-CH': {
    'term.expand.box': 'case',
    'term.expand.prompt': `Développe et réduis${NBSP}: {term}`,
    'term.expand.prompt.box': `Quel nombre va dans la case${NNBSP}? {eq}`,
    'term.expand.step.products': `Multiplie chaque terme de la parenthèse par {factor}${NBSP}:`,
    'term.expand.step.minus': `Un moins devant la parenthèse veut dire fois (−1)${NBSP}: chaque signe dans la parenthèse change. {eq}`,
    'term.expand.step.plus': `Devant la parenthèse, il y a un plus${NBSP}: la parenthèse disparaît simplement. {eq}`,
    'term.expand.step.collect':
      'Sans parenthèses, l’expression s’écrit {term}. Réduis maintenant les termes semblables.',
    'term.expand.step.box-first': `Chaque terme de la parenthèse est multiplié par {factor}${NBSP}:`,
    'term.expand.step.box-last': `{factor} fois le nombre cherché donne {value}. Donc${NBSP}: {eq}`,
    'term.expand.hint.every':
      'Multiplie chaque terme de la parenthèse par {factor}, pas seulement le premier.',
    'term.expand.hint.box': `Quel nombre fois {factor} donne exactement {value}${NNBSP}?`,
    'term.expand.hint.minus':
      'Un moins devant la parenthèse change chaque signe dans la parenthèse.',
    'term.expand.hint.order': `Les multiplications d’abord${NBSP}: calcule d’abord le produit {product}.`,
    'term.expand.hint.count':
      '{brackets, plural, one {La parenthèse contient} other {Les parenthèses contiennent}} {count} termes. Cela donne {count} produits, puis tu réduis.',
    'term.expand.feedback.sign-kept': `Le moins vaut pour chaque terme de la parenthèse${NBSP}: {eq}.`,
    'term.expand.feedback.first-only': `{s} aussi est multiplié par {factor}${NBSP}: {eq}.`,
    'term.expand.feedback.box-first-only':
      'Dans la parenthèse, il y a le nombre avant la multiplication. {factor} fois ce nombre donne {value}.',
    'term.expand.feedback.left-to-right': `Les multiplications d’abord, aussi devant une parenthèse${NBSP}: calcule d’abord {eq}. Ensuite seulement, tu calcules avec {lead}.`,
    'term.factor.prompt': `Mets en évidence le plus grand facteur commun${NBSP}: {term}`,
    'term.factor.prompt.bracket': `Qu’est-ce qui va dans la parenthèse${NNBSP}? {eq}`,
    'term.factor.prompt.factor': `Quel facteur va dans la case${NNBSP}? {eq}`,
    'term.factor.step.gcd': 'Le plus grand diviseur commun des nombres {nums} est {g}.',
    'term.factor.step.letter': '{v} se trouve dans chaque terme.',
    'term.factor.step.negative':
      'Le premier terme est négatif. Tu mets donc {k} en évidence, avec le moins.',
    'term.factor.step.divide': `Le facteur commun est {k}. Divise chaque terme par {k}${NBSP}:`,
    'term.factor.step.check': `Vérifie en développant${NBSP}: {eq}`,
    'term.factor.hint.common': `Quel facteur se trouve dans chaque terme${NNBSP}? Cherche le plus grand nombre commun et les lettres présentes dans chaque terme.`,
    'term.factor.hint.factor': 'Le facteur commun est {k}. Divise chaque terme par {k}.',
    'term.factor.feedback.one-dropped': `{s} divisé par {k} ne donne pas 0${NBSP}: {eq}. Ce nombre reste dans la parenthèse.`,
    'term.factor.feedback.first-only-divided': `Chaque terme est divisé par {k}. Vérifie en développant${NBSP}: {eq}.`,
  },
  'it-CH': {
    'term.expand.box': 'casella',
    'term.expand.prompt': 'Sviluppa e riduci: {term}',
    'term.expand.prompt.box': 'Quale numero va nella casella? {eq}',
    'term.expand.step.products': 'Moltiplica ogni termine della parentesi per {factor}:',
    'term.expand.step.minus':
      'Un meno davanti alla parentesi significa per (−1): ogni segno nella parentesi cambia. {eq}',
    'term.expand.step.plus':
      'Davanti alla parentesi c’è un più: la parentesi sparisce e basta. {eq}',
    'term.expand.step.collect':
      'Senza parentesi l’espressione è {term}. Ora riduci i termini simili.',
    'term.expand.step.box-first': 'Ogni termine della parentesi viene moltiplicato per {factor}:',
    'term.expand.step.box-last': '{factor} per il numero cercato dà {value}. Quindi: {eq}',
    'term.expand.hint.every':
      'Moltiplica ogni termine della parentesi per {factor}, non solo il primo.',
    'term.expand.hint.box': 'Quale numero per {factor} dà esattamente {value}?',
    'term.expand.hint.minus': 'Un meno davanti alla parentesi cambia ogni segno nella parentesi.',
    'term.expand.hint.order': 'Prima le moltiplicazioni: calcola prima il prodotto {product}.',
    'term.expand.hint.count':
      '{brackets, plural, one {Nella parentesi ci sono} other {Nelle parentesi ci sono}} {count} termini. Questo dà {count} prodotti, poi riduci.',
    'term.expand.feedback.sign-kept': 'Il meno vale per ogni termine nella parentesi: {eq}.',
    'term.expand.feedback.first-only': 'Anche {s} va moltiplicato per {factor}: {eq}.',
    'term.expand.feedback.box-first-only':
      'Nella parentesi c’è il numero prima della moltiplicazione. {factor} per questo numero dà {value}.',
    'term.expand.feedback.left-to-right':
      'Prima le moltiplicazioni, anche davanti a una parentesi: calcola prima {eq}. Solo dopo calcoli con {lead}.',
    'term.factor.prompt': 'Raccogli il massimo fattore comune: {term}',
    'term.factor.prompt.bracket': 'Che cosa va nella parentesi? {eq}',
    'term.factor.prompt.factor': 'Quale fattore va nella casella? {eq}',
    'term.factor.step.gcd': 'Il massimo comune divisore dei numeri {nums} è {g}.',
    'term.factor.step.letter': '{v} si trova in ogni termine.',
    'term.factor.step.negative':
      'Il primo termine è negativo. Per questo raccogli {k}, con il meno.',
    'term.factor.step.divide': 'Il fattore comune è {k}. Dividi ogni termine per {k}:',
    'term.factor.step.check': 'Verifica sviluppando: {eq}',
    'term.factor.hint.common':
      'Quale fattore si trova in ogni termine? Cerca il numero comune più grande e le lettere presenti in ogni termine.',
    'term.factor.hint.factor': 'Il fattore comune è {k}. Dividi ogni termine per {k}.',
    'term.factor.feedback.one-dropped':
      '{s} diviso {k} non dà 0: {eq}. Questo numero resta nella parentesi.',
    'term.factor.feedback.first-only-divided':
      'Ogni termine va diviso per {k}. Verifica sviluppando: {eq}.',
  },
  en: {
    'term.expand.box': 'box',
    'term.expand.prompt': 'Expand and collect: {term}',
    'term.expand.prompt.box': 'Which number goes in the box? {eq}',
    'term.expand.step.products': 'Multiply each term in the bracket by {factor}:',
    'term.expand.step.minus':
      'A minus before the bracket means times (−1): every sign in the bracket changes. {eq}',
    'term.expand.step.plus': 'There is a plus before the bracket: the bracket simply goes. {eq}',
    'term.expand.step.collect': 'Without brackets the term is {term}. Now collect like terms.',
    'term.expand.step.box-first': 'Each term in the bracket is multiplied by {factor}:',
    'term.expand.step.box-last': '{factor} times the missing number gives {value}. So: {eq}',
    'term.expand.hint.every': 'Multiply each term in the bracket by {factor}, not just the first.',
    'term.expand.hint.box': 'Which number times {factor} gives exactly {value}?',
    'term.expand.hint.minus': 'A minus before the bracket changes every sign in the bracket.',
    'term.expand.hint.order': 'Multiplication first: work out the product {product} first.',
    'term.expand.hint.count':
      '{brackets, plural, one {The bracket holds} other {The brackets hold}} {count} terms. That gives {count} products, then you collect.',
    'term.expand.feedback.sign-kept': 'The minus applies to every term in the bracket: {eq}.',
    'term.expand.feedback.first-only': '{s} is multiplied by {factor} as well: {eq}.',
    'term.expand.feedback.box-first-only':
      'The bracket holds the number before multiplying. {factor} times this number gives {value}.',
    'term.expand.feedback.left-to-right':
      'Multiplication comes first, also before a bracket: work out {eq} first. Only then work with {lead}.',
    'term.factor.prompt': 'Factor out the greatest common factor: {term}',
    'term.factor.prompt.bracket': 'What goes in the bracket? {eq}',
    'term.factor.prompt.factor': 'Which factor goes in the box? {eq}',
    'term.factor.step.gcd': 'The greatest common divisor of the numbers {nums} is {g}.',
    'term.factor.step.letter': '{v} is in every term.',
    'term.factor.step.negative':
      'The first term is negative. So you factor out {k}, with the minus.',
    'term.factor.step.divide': 'The common factor is {k}. Divide each term by {k}:',
    'term.factor.step.check': 'Check by expanding: {eq}',
    'term.factor.hint.common':
      'Which factor is in every term? Look for the greatest common number and the letters that are in every term.',
    'term.factor.hint.factor': 'The common factor is {k}. Divide each term by {k}.',
    'term.factor.feedback.one-dropped':
      '{s} divided by {k} does not give 0: {eq}. This number stays in the bracket.',
    'term.factor.feedback.first-only-divided':
      'Every term is divided by {k}. Check by expanding: {eq}.',
  },
  rm: {
    'term.expand.box': 'chaschetta',
    'term.expand.prompt': 'Multiplitgescha ora e resuma: {term}',
    'term.expand.prompt.box': 'Tge dumber tutga en la chaschetta? {eq}',
    'term.expand.step.products': 'Multiplitgescha mintga summand da la parantesa cun {factor}:',
    'term.expand.step.minus':
      'In minus avant la parantesa munta giada (−1): Mintga segn en la parantesa sa mida. {eq}',
    'term.expand.step.plus':
      'Avant la parantesa stat in plus: La parantesa croda simplamain davent. {eq}',
    'term.expand.step.collect':
      'Senza parantesas è il term {term}. Resuma ussa ils summands sumegliants.',
    'term.expand.step.box-first': 'Mintga summand da la parantesa vegn multiplitgà cun {factor}:',
    'term.expand.step.box-last': '{factor} giada il dumber tschertgà dat {value}. Pia: {eq}',
    'term.expand.hint.every':
      'Multiplitgescha mintga summand en la parantesa cun {factor}, betg mo l’emprim.',
    'term.expand.hint.box': 'Tge dumber giada {factor} dat exactamain {value}?',
    'term.expand.hint.minus': 'In minus avant la parantesa mida mintga segn en la parantesa.',
    'term.expand.hint.order': 'Punct avant stritg: Quinta l’emprim il product {product}.',
    'term.expand.hint.count':
      '{brackets, plural, one {En la parantesa stattan} other {En las parantesas stattan}} {count} summands. Quai dat {count} products, lura resumas ti.',
    'term.expand.feedback.sign-kept': 'Il minus vala per mintga summand en la parantesa: {eq}.',
    'term.expand.feedback.first-only': 'Er {s} vegn multiplitgà cun {factor}: {eq}.',
    'term.expand.feedback.box-first-only':
      'En la parantesa stat il dumber avant il multiplitgar. {factor} giada quest dumber dat {value}.',
    'term.expand.feedback.left-to-right':
      'Punct avant stritg vala er avant ina parantesa: Quinta l’emprim {eq}. Pir lura quintas ti cun {lead}.',
    'term.factor.prompt': 'Metta avant la parantesa il pli grond factur cuminaivel: {term}',
    'term.factor.prompt.bracket': 'Tge tutga en la parantesa? {eq}',
    'term.factor.prompt.factor': 'Tge factur tutga en la chaschetta? {eq}',
    'term.factor.step.gcd': 'Il pli grond divisur cuminaivel dals dumbers {nums} è {g}.',
    'term.factor.step.letter': '{v} è en mintga summand.',
    'term.factor.step.negative':
      'L’emprim summand è negativ. Perquai mettas ti {k} avant la parantesa, cun il minus.',
    'term.factor.step.divide': 'Il factur cuminaivel è {k}. Divida mintga summand tras {k}:',
    'term.factor.step.check': 'Emprova cun multiplitgar ora: {eq}',
    'term.factor.hint.common':
      'Tge factur è en mintga summand? Tschertga il pli grond dumber cuminaivel e las variablas che èn en mintga summand.',
    'term.factor.hint.factor': 'Il factur cuminaivel è {k}. Divida mintga summand tras {k}.',
    'term.factor.feedback.one-dropped':
      '{s} dividì tras {k} na dat betg 0: {eq}. Quest dumber resta en la parantesa.',
    'term.factor.feedback.first-only-divided':
      'Mintga summand vegn dividì tras {k}. Emprova cun multiplitgar ora: {eq}.',
  },
}
