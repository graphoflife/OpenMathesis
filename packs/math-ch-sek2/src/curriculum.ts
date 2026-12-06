/**
 * Topics and skills of the Gymnasium and first-university-year pack (PLAN.md
 * phase 11; docs/curriculum-notes.md section 7). The topics sit in the three
 * areas of math-ch (Zahl und Variable; Form und Raum; Grössen, Funktionen,
 * Daten und Zufall), which this pack requires; prerequisites may name its
 * skills. Placement, tiers and prerequisites follow the topics' theory notes
 * (topics/<folder>/theory.md, section 2) and wait for a Gymnasium teacher's
 * review (the phase 11 gate).
 *
 * Skill indexes are stable forever and start at 1001, apart from math-ch's.
 * New skills take the next free number (NEXT_SKILL_INDEX).
 *
 * Romansh names are AI-written and unreviewed (gate G4).
 */
import type { LocalizedText } from '@openmathesis/core'
import {
  defineSkill,
  defineTopic,
  localized,
  type SkillDef,
  type SkillKind,
  type Tier,
  type TopicDef,
} from '@openmathesis/pack-sdk'

export const TOPICS: readonly TopicDef[] = [
  defineTopic({
    id: 'alg.powers-logs',
    icon: 'superscript',
    area: 'numbers',
    years: [10, 11],
    names: localized(
      'Potenzen, Wurzeln und Logarithmen',
      'Puissances, racines et logarithmes',
      'Potenze, radici e logaritmi',
      'Powers, roots and logarithms',
      'Potenzas, ragischs e logaritmus',
    ),
    skills: ['alg.pow.rational', 'alg.log.def', 'alg.log.laws'],
  }),
  defineTopic({
    id: 'eq.quadratic-formula',
    icon: 'equal',
    area: 'numbers',
    years: [10, 10],
    names: localized(
      'Quadratische Gleichungen lösen',
      'Résoudre des équations du second degré',
      'Risolvere equazioni di secondo grado',
      'Solving quadratic equations',
      'Schliar equaziuns quadraticas',
    ),
    skills: ['eq.quad.formula', 'eq.quad.discriminant', 'eq.quad.word'],
  }),
  defineTopic({
    id: 'eq.inequalities',
    icon: 'approx',
    area: 'numbers',
    years: [10, 10],
    names: localized(
      'Ungleichungen',
      'Inéquations',
      'Disequazioni',
      'Inequalities',
      'Inegualitads',
    ),
    skills: ['eq.ineq.linear', 'eq.ineq.quadratic'],
  }),
  defineTopic({
    id: 'eq.exp-log',
    icon: 'equal',
    area: 'numbers',
    years: [11, 11],
    names: localized(
      'Exponential- und Logarithmusgleichungen',
      'Équations exponentielles et logarithmiques',
      'Equazioni esponenziali e logaritmiche',
      'Exponential and logarithmic equations',
      'Equaziuns exponenzialas e logaritmicas',
    ),
    skills: ['eq.exp.same-base', 'eq.exp.log', 'eq.log'],
  }),
  defineTopic({
    id: 'seq.series',
    icon: 'sigma',
    area: 'numbers',
    years: [11, 11],
    names: localized(
      'Folgen und Reihen',
      'Suites et séries',
      'Successioni e serie',
      'Sequences and series',
      'Successiuns e seria',
    ),
    skills: ['seq.arith', 'seq.geom', 'seq.sum', 'seq.geom.infinite'],
  }),
  defineTopic({
    id: 'fn.concept',
    icon: 'variable',
    area: 'quantities',
    years: [10, 10],
    names: localized(
      'Der Funktionsbegriff',
      'La notion de fonction',
      'Il concetto di funzione',
      'What a function is',
      'La noziun da funcziun',
    ),
    skills: ['fn.notation', 'fn.domain', 'fn.inverse', 'fn.compose'],
  }),
  defineTopic({
    id: 'fn.quadratic',
    icon: 'curve',
    area: 'quantities',
    years: [10, 10],
    names: localized(
      'Quadratische Funktionen',
      'Fonctions du second degré',
      'Funzioni quadratiche',
      'Quadratic functions',
      'Funcziuns quadraticas',
    ),
    skills: ['fn.quad.vertex', 'fn.quad.zeros', 'fn.quad.forms'],
  }),
  defineTopic({
    id: 'fn.exp-log',
    icon: 'line-chart',
    area: 'quantities',
    years: [11, 11],
    names: localized(
      'Exponential- und Logarithmusfunktionen',
      'Fonctions exponentielles et logarithmes',
      'Funzioni esponenziali e logaritmiche',
      'Exponential and logarithmic functions',
      'Funcziuns exponenzialas e logaritmicas',
    ),
    skills: ['fn.exp.growth', 'fn.exp.halflife', 'fn.log.graph'],
  }),
  defineTopic({
    id: 'stoch.combinatorics',
    icon: 'shuffle',
    area: 'quantities',
    years: [10, 11],
    names: localized(
      'Kombinatorik',
      'Combinatoire',
      'Calcolo combinatorio',
      'Counting and combinatorics',
      'Combinatorica',
    ),
    skills: ['comb.product', 'comb.permutation', 'comb.binomial', 'comb.mixed'],
  }),
  defineTopic({
    id: 'geo.trig-right',
    icon: 'triangle',
    area: 'shape',
    years: [10, 10],
    names: localized(
      'Trigonometrie im rechtwinkligen Dreieck',
      'Trigonométrie du triangle rectangle',
      'Trigonometria del triangolo rettangolo',
      'Right-angled triangle trigonometry',
      'Trigonometria en il triangul rectangular',
    ),
    skills: ['trig.ratios', 'trig.solve-right', 'trig.apply'],
  }),
  defineTopic({
    id: 'geo.trig-general',
    icon: 'compass',
    area: 'shape',
    years: [10, 11],
    names: localized(
      'Trigonometrie im allgemeinen Dreieck',
      'Trigonométrie du triangle quelconque',
      'Trigonometria del triangolo qualsiasi',
      'Trigonometry in any triangle',
      'Trigonometria en in triangul qualunque',
    ),
    skills: ['trig.unit-circle', 'trig.sine-rule', 'trig.cosine-rule', 'trig.area'],
  }),
  defineTopic({
    id: 'calc.limits',
    icon: 'infinity',
    area: 'quantities',
    years: [11, 12],
    names: localized(
      'Grenzwerte und Stetigkeit',
      'Limites et continuité',
      'Limiti e continuità',
      'Limits and continuity',
      'Limits e cuntinuitad',
    ),
    skills: ['calc.limit.point', 'calc.limit.infinity', 'calc.continuity'],
  }),
  defineTopic({
    id: 'calc.derivative',
    icon: 'curve',
    area: 'quantities',
    years: [12, 12],
    names: localized(
      'Die Ableitung',
      'La dérivée',
      'La derivata',
      'The derivative',
      'La derivaziun',
    ),
    skills: [
      'calc.diff.rate',
      'calc.diff.power',
      'calc.diff.tangent',
      'calc.diff.functions',
      'calc.diff.rules',
    ],
  }),
  defineTopic({
    id: 'calc.curves',
    icon: 'target',
    area: 'quantities',
    years: [12, 12],
    names: localized(
      'Kurvendiskussion und Optimierung',
      'Étude de fonctions et optimisation',
      'Studio di funzione e ottimizzazione',
      'Curve sketching and optimisation',
      'Studi da curvas ed optimaziun',
    ),
    skills: ['calc.curve.monotony', 'calc.curve.extrema', 'calc.curve.inflection', 'calc.optimize'],
  }),
  defineTopic({
    id: 'calc.integral',
    icon: 'layers',
    area: 'quantities',
    years: [12, 13],
    names: localized(
      'Integralrechnung',
      'Calcul intégral',
      'Calcolo integrale',
      'Integration',
      'Calcul integral',
    ),
    skills: ['calc.int.antiderivative', 'calc.int.definite', 'calc.int.area', 'calc.int.apply'],
  }),
  defineTopic({
    id: 'fn.trig',
    icon: 'rotate',
    area: 'quantities',
    years: [11, 11],
    names: localized(
      'Trigonometrische Funktionen',
      'Fonctions trigonométriques',
      'Funzioni goniometriche',
      'Trigonometric functions',
      'Funcziuns trigonometricas',
    ),
    skills: ['fn.trig.radian', 'fn.trig.graph', 'fn.trig.equation'],
  }),
  defineTopic({
    id: 'fn.poly',
    icon: 'curve',
    area: 'quantities',
    years: [10, 11],
    names: localized(
      'Potenz- und Polynomfunktionen',
      'Fonctions puissances et polynomiales',
      'Funzioni potenza e polinomiali',
      'Power and polynomial functions',
      'Funcziuns da potenza e polinomialas',
    ),
    skills: ['fn.power', 'fn.transform', 'fn.poly.zeros', 'fn.poly.division'],
  }),
  defineTopic({
    id: 'vec.basics',
    icon: 'axes',
    area: 'shape',
    years: [11, 12],
    names: localized('Vektoren', 'Vecteurs', 'Vettori', 'Vectors', 'Vecturs'),
    skills: ['vec.coords', 'vec.length', 'vec.dot', 'vec.cross'],
  }),
  defineTopic({
    id: 'vec.lines',
    icon: 'cube',
    area: 'shape',
    years: [12, 13],
    names: localized(
      'Geraden und Ebenen im Raum',
      'Droites et plans dans l’espace',
      'Rette e piani nello spazio',
      'Lines and planes in space',
      'Lingias e plauns en il spazi',
    ),
    skills: ['vec.line', 'vec.line.position', 'vec.plane', 'vec.plane.intersect'],
  }),
]

type Row = readonly [
  index: number,
  id: string,
  year: number,
  tier: Tier,
  kind: SkillKind,
  prerequisites: readonly string[],
  names: LocalizedText,
]

/* prettier-ignore */
const ROWS: Readonly<Record<string, readonly Row[]>> = {
  'alg.powers-logs': [
    [1001, 'alg.pow.rational', 10.2, 'basic', 'procedure', ['pow.laws', 'pow.negative', 'root.square'], localized('Potenzen mit rationalen Exponenten', 'Puissances à exposant rationnel', 'Potenze con esponente razionale', 'Rational exponents', 'Potenzas cun exponent raziunal')],
    [1002, 'alg.log.def', 10.8, 'basic', 'concept', ['alg.pow.rational'], localized('Was ein Logarithmus ist', 'Ce qu’est un logarithme', 'Che cos’è un logaritmo', 'What a logarithm is', 'Tge ch’in logaritmus è')],
    [1003, 'alg.log.laws', 11.0, 'basic', 'procedure', ['alg.log.def'], localized('Logarithmengesetze', 'Règles des logarithmes', 'Proprietà dei logaritmi', 'Laws of logarithms', 'Leschas dals logaritmus')],
  ],
  'eq.quadratic-formula': [
    [1004, 'eq.quad.formula', 10.2, 'basic', 'procedure', ['eq.quadratic.factored', 'root.square'], localized('Die Lösungsformel', 'La formule de résolution', 'La formula risolutiva', 'The quadratic formula', 'La furmla da soluziun')],
    [1005, 'eq.quad.discriminant', 10.4, 'basic', 'concept', ['eq.quad.formula'], localized('Wie viele Lösungen?', 'Combien de solutions ?', 'Quante soluzioni?', 'How many solutions?', 'Quantas soluziuns?')],
    [1006, 'eq.quad.word', 10.6, 'basic', 'procedure', ['eq.quad.formula', 'eq.word'], localized('Textaufgaben mit quadratischen Gleichungen', 'Problèmes du second degré', 'Problemi di secondo grado', 'Word problems with quadratics', 'Problems cun equaziuns quadraticas')],
  ],
  'eq.inequalities': [
    [1007, 'eq.ineq.linear', 10.1, 'basic', 'procedure', ['eq.brackets'], localized('Lineare Ungleichungen', 'Inéquations du premier degré', 'Disequazioni di primo grado', 'Linear inequalities', 'Inegualitads linearas')],
    [1008, 'eq.ineq.quadratic', 10.7, 'extended', 'procedure', ['eq.ineq.linear', 'eq.quad.formula', 'fn.quad.zeros'], localized('Quadratische Ungleichungen', 'Inéquations du second degré', 'Disequazioni di secondo grado', 'Quadratic inequalities', 'Inegualitads quadraticas')],
  ],
  'eq.exp-log': [
    [1009, 'eq.exp.same-base', 11.1, 'basic', 'procedure', ['alg.pow.rational', 'eq.linear'], localized('Exponentialgleichungen mit gleicher Basis', 'Équations exponentielles de même base', 'Equazioni esponenziali con la stessa base', 'Exponential equations with one base', 'Equaziuns exponenzialas cun la medema basa')],
    [1010, 'eq.exp.log', 11.3, 'basic', 'procedure', ['eq.exp.same-base', 'alg.log.laws'], localized('Exponentialgleichungen mit dem Logarithmus lösen', 'Résoudre avec le logarithme', 'Risolvere con il logaritmo', 'Solving with logarithms', 'Schliar cun il logaritmus')],
    [1011, 'eq.log', 11.5, 'extended', 'procedure', ['alg.log.laws', 'eq.quad.formula'], localized('Logarithmusgleichungen', 'Équations logarithmiques', 'Equazioni logaritmiche', 'Logarithmic equations', 'Equaziuns logaritmicas')],
  ],
  'seq.series': [
    [1012, 'seq.arith', 11.4, 'basic', 'procedure', ['term.evaluate', 'eq.linear'], localized('Arithmetische Folgen', 'Suites arithmétiques', 'Successioni aritmetiche', 'Arithmetic sequences', 'Successiuns aritmeticas')],
    [1013, 'seq.geom', 11.5, 'basic', 'procedure', ['seq.arith', 'alg.pow.rational', 'eq.exp.log'], localized('Geometrische Folgen', 'Suites géométriques', 'Successioni geometriche', 'Geometric sequences', 'Successiuns geometricas')],
    [1014, 'seq.sum', 11.7, 'basic', 'procedure', ['seq.geom'], localized('Summen von Folgen', 'Sommes de suites', 'Somme di successioni', 'Sums of sequences', 'Summas da successiuns')],
    [1015, 'seq.geom.infinite', 11.9, 'extended', 'concept', ['seq.sum'], localized('Unendliche geometrische Reihen', 'Séries géométriques infinies', 'Serie geometriche infinite', 'Infinite geometric series', 'Serias geometricas infinitas')],
  ],
  'fn.concept': [
    [1016, 'fn.notation', 10.0, 'basic', 'procedure', ['fn.equation', 'term.evaluate'], localized('Funktionswerte f(x)', 'Images f(x)', 'Valori f(x)', 'Function values f(x)', 'Valurs da funcziun f(x)')],
    [1017, 'fn.domain', 10.3, 'basic', 'concept', ['fn.notation', 'root.square'], localized('Definitions- und Wertebereich', 'Ensemble de définition et image', 'Dominio e immagine', 'Domain and range', 'Champ da definiziun e da valurs')],
    [1018, 'fn.inverse', 10.8, 'basic', 'procedure', ['fn.notation', 'eq.linear'], localized('Umkehrfunktionen', 'Fonctions réciproques', 'Funzioni inverse', 'Inverse functions', 'Funcziuns inversas')],
    [1019, 'fn.compose', 10.9, 'extended', 'procedure', ['fn.notation', 'term.expand'], localized('Funktionen verketten', 'Composer des fonctions', 'Comporre funzioni', 'Composing functions', 'Concatenar funcziuns')],
  ],
  'fn.quadratic': [
    [1020, 'fn.quad.vertex', 10.3, 'basic', 'procedure', ['fn.notation', 'term.binomial'], localized('Der Scheitelpunkt', 'Le sommet', 'Il vertice', 'The vertex', 'Il piz')],
    [1021, 'fn.quad.zeros', 10.5, 'basic', 'procedure', ['fn.quad.vertex', 'eq.quad.formula'], localized('Nullstellen', 'Zéros', 'Zeri', 'Zeros', 'Puncts zero')],
    [1022, 'fn.quad.forms', 10.6, 'basic', 'procedure', ['fn.quad.zeros', 'term.factor.binomial'], localized('Normalform, Scheitelform, Nullstellenform', 'Forme développée, canonique, factorisée', 'Forma normale, canonica, fattorizzata', 'Standard, vertex and factored form', 'Furma normala, furma dal piz, furma da puncts zero')],
  ],
  'fn.exp-log': [
    [1023, 'fn.exp.growth', 11.1, 'basic', 'procedure', ['alg.pow.rational', 'pct.change'], localized('Exponentielles Wachstum und Zerfall', 'Croissance et décroissance exponentielles', 'Crescita e decadimento esponenziali', 'Exponential growth and decay', 'Creschientscha e diminuziun exponenziala')],
    [1024, 'fn.exp.halflife', 11.4, 'basic', 'procedure', ['fn.exp.growth', 'eq.exp.log'], localized('Verdoppelungs- und Halbwertszeit', 'Temps de doublement et demi-vie', 'Tempo di raddoppio e dimezzamento', 'Doubling time and half-life', 'Temp da dublar e da mesadad')],
    [1025, 'fn.log.graph', 11.6, 'extended', 'concept', ['fn.inverse', 'alg.log.def'], localized('Die Logarithmusfunktion', 'La fonction logarithme', 'La funzione logaritmo', 'The logarithm function', 'La funcziun logaritmus')],
  ],
  'stoch.combinatorics': [
    [1026, 'comb.product', 10.9, 'basic', 'procedure', ['prob.count'], localized('Die Produktregel', 'Le principe multiplicatif', 'Il principio di moltiplicazione', 'The counting principle', 'La regla dal product')],
    [1027, 'comb.permutation', 11.0, 'basic', 'procedure', ['comb.product'], localized('Fakultät und Anordnungen', 'Factorielle et arrangements', 'Fattoriale e disposizioni', 'Factorials and arrangements', 'Facultad ed ordinaziuns')],
    [1028, 'comb.binomial', 11.2, 'basic', 'procedure', ['comb.permutation', 'frac.reduce'], localized('Auswahlen und Binomialkoeffizient', 'Combinaisons et coefficient binomial', 'Combinazioni e coefficiente binomiale', 'Combinations and binomial coefficients', 'Cumbinaziuns e coefficient binomial')],
    [1029, 'comb.mixed', 11.4, 'extended', 'procedure', ['comb.binomial'], localized('Abzählen in Schritten', 'Dénombrer par étapes', 'Contare per passi', 'Counting in steps', 'Dumbrar en pass')],
  ],
  'geo.trig-right': [
    [1030, 'trig.ratios', 10.1, 'basic', 'concept', ['geo.pyth.apply', 'geo.similar'], localized('Sinus, Kosinus und Tangens', 'Sinus, cosinus et tangente', 'Seno, coseno e tangente', 'Sine, cosine and tangent', 'Sinus, cosinus e tangens')],
    [1031, 'trig.solve-right', 10.3, 'basic', 'procedure', ['trig.ratios'], localized('Seiten und Winkel berechnen', 'Calculer côtés et angles', 'Calcolare lati e angoli', 'Finding sides and angles', 'Calcular varts ed anguls')],
    [1032, 'trig.apply', 10.5, 'basic', 'procedure', ['trig.solve-right'], localized('Steigungen, Höhen und Distanzen', 'Pentes, hauteurs et distances', 'Pendenze, altezze e distanze', 'Slopes, heights and distances', 'Pendenzas, autezzas e distanzas')],
  ],
  'geo.trig-general': [
    [1033, 'trig.unit-circle', 10.7, 'basic', 'concept', ['trig.ratios', 'geo.coord.read4'], localized('Der Einheitskreis', 'Le cercle trigonométrique', 'La circonferenza goniometrica', 'The unit circle', 'Il circul unitar')],
    [1034, 'trig.sine-rule', 10.8, 'basic', 'procedure', ['trig.solve-right'], localized('Der Sinussatz', 'La loi des sinus', 'Il teorema dei seni', 'The sine rule', 'La regla dal sinus')],
    [1035, 'trig.cosine-rule', 11.0, 'basic', 'procedure', ['trig.sine-rule', 'geo.pyth.apply'], localized('Der Kosinussatz', 'La loi des cosinus', 'Il teorema del coseno', 'The cosine rule', 'La regla dal cosinus')],
    [1036, 'trig.area', 11.1, 'basic', 'procedure', ['trig.sine-rule', 'geo.triangle.area'], localized('Dreiecksfläche mit dem Sinus', 'Aire d’un triangle avec le sinus', 'Area del triangolo con il seno', 'Triangle area with sine', 'Surfatscha dal triangul cun il sinus')],
  ],
  'calc.limits': [
    [1037, 'calc.limit.point', 11.8, 'basic', 'concept', ['fn.notation', 'term.factor.binomial'], localized('Grenzwert an einer Stelle', 'Limite en un point', 'Limite in un punto', 'The limit at a point', 'Il limit en in punct')],
    [1038, 'calc.limit.infinity', 11.9, 'basic', 'procedure', ['calc.limit.point'], localized('Verhalten im Unendlichen', 'Comportement à l’infini', 'Comportamento all’infinito', 'Behaviour at infinity', 'Cumportament a l’infinit')],
    [1039, 'calc.continuity', 12.0, 'extended', 'concept', ['calc.limit.point'], localized('Stetigkeit', 'Continuité', 'Continuità', 'Continuity', 'Cuntinuitad')],
  ],
  'calc.derivative': [
    [1040, 'calc.diff.rate', 12.0, 'basic', 'concept', ['calc.limit.point', 'fn.slope'], localized('Änderungsrate und Ableitung', 'Taux de variation et dérivée', 'Tasso di variazione e derivata', 'Rate of change and derivative', 'Rata da midada e derivaziun')],
    [1041, 'calc.diff.power', 12.1, 'basic', 'procedure', ['calc.diff.rate', 'alg.pow.rational'], localized('Potenzregel und Summenregel', 'Dérivée des puissances et des sommes', 'Derivata di potenze e somme', 'Power and sum rules', 'Regla da la potenza e da la summa')],
    [1042, 'calc.diff.tangent', 12.2, 'basic', 'procedure', ['calc.diff.power', 'fn.equation'], localized('Die Tangente', 'La tangente', 'La retta tangente', 'The tangent line', 'La tangenta')],
    [1043, 'calc.diff.functions', 12.3, 'basic', 'procedure', ['calc.diff.power', 'fn.exp.growth', 'trig.unit-circle'], localized('Ableitung von sin, cos, eˣ und ln', 'Dérivées de sin, cos, eˣ et ln', 'Derivate di sin, cos, eˣ e ln', 'Derivatives of sin, cos, eˣ and ln', 'Derivaziun da sin, cos, eˣ e ln')],
    [1044, 'calc.diff.rules', 12.4, 'basic', 'procedure', ['calc.diff.functions', 'fn.compose'], localized('Produkt-, Quotienten- und Kettenregel', 'Règles du produit, du quotient et de la chaîne', 'Regole del prodotto, del quoziente e della catena', 'Product, quotient and chain rules', 'Regla dal product, dal quozient e da la chadaina')],
  ],
  'calc.curves': [
    [1045, 'calc.curve.monotony', 12.4, 'basic', 'concept', ['calc.diff.power', 'fn.quad.zeros'], localized('Steigen und Fallen', 'Croissance et décroissance', 'Crescenza e decrescenza', 'Increasing and decreasing', 'Crescher e sbassar')],
    [1046, 'calc.curve.extrema', 12.5, 'basic', 'procedure', ['calc.curve.monotony'], localized('Hoch- und Tiefpunkte', 'Maximums et minimums', 'Massimi e minimi', 'Maxima and minima', 'Puncts maximals e minimals')],
    [1047, 'calc.curve.inflection', 12.6, 'basic', 'procedure', ['calc.curve.extrema'], localized('Wendepunkte', 'Points d’inflexion', 'Punti di flesso', 'Points of inflection', 'Puncts da volta')],
    [1048, 'calc.optimize', 12.7, 'basic', 'procedure', ['calc.curve.extrema', 'eq.word', 'geo.cylinder'], localized('Extremalaufgaben', 'Problèmes d’optimisation', 'Problemi di ottimizzazione', 'Optimisation problems', 'Problems d’optimaziun')],
  ],
  'calc.integral': [
    [1049, 'calc.int.antiderivative', 12.6, 'basic', 'procedure', ['calc.diff.functions', 'alg.pow.rational'], localized('Stammfunktionen', 'Primitives', 'Primitive', 'Antiderivatives', 'Funcziuns primitivas')],
    [1050, 'calc.int.definite', 12.8, 'basic', 'procedure', ['calc.int.antiderivative'], localized('Das bestimmte Integral', 'L’intégrale définie', 'L’integrale definito', 'The definite integral', 'L’integral determinà')],
    [1051, 'calc.int.area', 12.9, 'basic', 'procedure', ['calc.int.definite', 'fn.quad.zeros', 'term.factor'], localized('Flächen mit Integralen', 'Aires avec des intégrales', 'Aree con gli integrali', 'Areas with integrals', 'Surfatschas cun integrals')],
    [1052, 'calc.int.apply', 13.1, 'extended', 'procedure', ['calc.int.area', 'geo.cylinder'], localized('Anwendungen des Integrals', 'Applications de l’intégrale', 'Applicazioni dell’integrale', 'Applications of the integral', 'Applicaziuns da l’integral')],
  ],
  'fn.trig': [
    [1053, 'fn.trig.radian', 11.0, 'basic', 'procedure', ['trig.unit-circle', 'geo.circle.circumference'], localized('Das Bogenmass', 'La mesure en radians', 'La misura in radianti', 'Radians', 'La mesira en radiants')],
    [1054, 'fn.trig.graph', 11.2, 'basic', 'concept', ['fn.trig.radian', 'fn.transform'], localized('Graphen von Sinus und Kosinus', 'Graphes de sinus et cosinus', 'Grafici di seno e coseno', 'Graphs of sine and cosine', 'Grafics da sinus e cosinus')],
    [1055, 'fn.trig.equation', 11.4, 'basic', 'procedure', ['fn.trig.graph', 'trig.unit-circle', 'eq.linear'], localized('Trigonometrische Gleichungen', 'Équations trigonométriques', 'Equazioni goniometriche', 'Trigonometric equations', 'Equaziuns trigonometricas')],
  ],
  'fn.poly': [
    [1056, 'fn.power', 10.4, 'basic', 'concept', ['fn.notation', 'alg.pow.rational'], localized('Potenzfunktionen', 'Fonctions puissances', 'Funzioni potenza', 'Power functions', 'Funcziuns da potenza')],
    [1057, 'fn.transform', 10.6, 'basic', 'concept', ['fn.quad.vertex', 'fn.power'], localized('Graphen verschieben und strecken', 'Translater et étirer des graphes', 'Traslare e dilatare grafici', 'Shifting and stretching graphs', 'Spustar e stender grafics')],
    [1058, 'fn.poly.zeros', 11.0, 'basic', 'procedure', ['fn.quad.zeros', 'term.factor', 'fn.power'], localized('Nullstellen von Polynomen', 'Zéros des polynômes', 'Zeri dei polinomi', 'Zeros of polynomials', 'Puncts zero da polinoms')],
    [1059, 'fn.poly.division', 11.2, 'extended', 'procedure', ['fn.poly.zeros'], localized('Polynomdivision', 'Division de polynômes', 'Divisione tra polinomi', 'Polynomial division', 'Divisiun da polinoms')],
  ],
  'vec.basics': [
    [1060, 'vec.coords', 11.8, 'basic', 'procedure', ['geo.coord.read4'], localized('Vektoren in Koordinaten', 'Vecteurs en coordonnées', 'Vettori in coordinate', 'Vectors in coordinates', 'Vecturs en coordinatas')],
    [1061, 'vec.length', 12.0, 'basic', 'procedure', ['vec.coords', 'geo.pyth.apply'], localized('Länge und Abstand', 'Norme et distance', 'Modulo e distanza', 'Length and distance', 'Lunghezza e distanza')],
    [1062, 'vec.dot', 12.2, 'basic', 'procedure', ['vec.length', 'trig.cosine-rule', 'trig.solve-right'], localized('Skalarprodukt und Winkel', 'Produit scalaire et angle', 'Prodotto scalare e angolo', 'Dot product and angle', 'Product scalar ed angul')],
    [1063, 'vec.cross', 12.4, 'basic', 'procedure', ['vec.dot'], localized('Vektorprodukt', 'Produit vectoriel', 'Prodotto vettoriale', 'Cross product', 'Product vectorial')],
  ],
  'vec.lines': [
    [1064, 'vec.line', 12.4, 'basic', 'procedure', ['vec.coords', 'eq.linear'], localized('Geraden in Parameterform', 'Droites sous forme paramétrique', 'Rette in forma parametrica', 'Lines in parametric form', 'Lingias en furma parametrica')],
    [1065, 'vec.line.position', 12.6, 'basic', 'concept', ['vec.line', 'eq.system'], localized('Lage zweier Geraden', 'Position relative de deux droites', 'Posizione reciproca di due rette', 'How two lines lie', 'Posiziun da duas lingias')],
    [1066, 'vec.plane', 12.8, 'basic', 'procedure', ['vec.dot', 'vec.line', 'vec.cross'], localized('Ebenen in Koordinatenform', 'Plans sous forme cartésienne', 'Piani in forma cartesiana', 'Planes in coordinate form', 'Plauns en furma da coordinatas')],
    [1067, 'vec.plane.intersect', 13.0, 'extended', 'procedure', ['vec.plane', 'trig.solve-right'], localized('Schnittpunkte und Abstände', 'Intersections et distances', 'Intersezioni e distanze', 'Intersections and distances', 'Puncts da cruschada e distanzas')],
  ],
}

export const SKILLS: readonly SkillDef[] = Object.entries(ROWS).flatMap(([topic, rows]) =>
  rows.map(([index, id, year, tier, kind, prerequisites, skillNames]) =>
    defineSkill({ id, index, topic, year, tier, kind, prerequisites, names: skillNames }),
  ),
)

/** The next free skill index. */
export const NEXT_SKILL_INDEX = 1068
