/**
 * Areas, topics and skills of the mathematics pack (PLAN.md 7.1, 7.2).
 * Placement, tiers and prerequisites follow the topics' theory notes
 * (topics/<folder>/theory.md, section 2); entries marked "check" there wait for
 * a teacher's review (gate G3).
 *
 * Skill indexes are stable forever: never renumber or reuse one. New skills
 * take the next free number (see NEXT_SKILL_INDEX).
 *
 * Romansh names are AI-written and unreviewed (gate G4).
 */
import type { LocalizedText } from '@openmathesis/core'
import {
  defineSkill,
  defineTopic,
  type AreaDef,
  type SkillDef,
  type SkillKind,
  type Tier,
  type TopicDef,
} from '@openmathesis/pack-sdk'

const names = (de: string, fr: string, it: string, en: string, rm: string): LocalizedText => ({
  'de-CH': de,
  'fr-CH': fr,
  'it-CH': it,
  en,
  rm,
})

export const AREAS: readonly AreaDef[] = [
  {
    id: 'numbers',
    code: 'MA.1',
    icon: 'area-numbers',
    names: names(
      'Zahl und Variable',
      'Nombres et variables',
      'Numeri e variabili',
      'Numbers and variables',
      'Dumbers e variablas',
    ),
  },
  {
    id: 'shape',
    code: 'MA.2',
    icon: 'area-shape',
    names: names(
      'Form und Raum',
      'Formes et espace',
      'Forme e spazio',
      'Shape and space',
      'Furma e spazi',
    ),
  },
  {
    id: 'quantities',
    code: 'MA.3',
    icon: 'area-quantities',
    names: names(
      'Grössen, Funktionen, Daten und Zufall',
      'Grandeurs, fonctions, données et hasard',
      'Grandezze, funzioni, dati e caso',
      'Quantities, functions, data and chance',
      'Grondezzas, funcziuns, datas e casualitad',
    ),
  },
]

export const TOPICS: readonly TopicDef[] = [
  defineTopic({
    id: 'num.add-sub-20',
    icon: 'tally',
    area: 'numbers',
    years: [1, 2],
    lp21: ['MA.1.A.3.a'],
    names: names(
      'Addieren und Subtrahieren bis 20',
      'Additions et soustractions jusqu’à 20',
      'Addizioni e sottrazioni fino a 20',
      'Adding and subtracting to 20',
      'Addir e subtrahar fin 20',
    ),
    skills: [
      'num.bonds10',
      'num.doubles20',
      'num.add20.nocross',
      'num.add20.cross',
      'num.sub20.nocross',
      'num.sub20.cross',
    ],
  }),
  defineTopic({
    id: 'num.add-sub-100',
    icon: 'plus-minus',
    area: 'numbers',
    years: [2, 3],
    lp21: ['MA.1.A.3.b', 'MA.1.A.3.c'],
    names: names(
      'Addieren und Subtrahieren bis 100',
      'Additions et soustractions jusqu’à 100',
      'Addizioni e sottrazioni fino a 100',
      'Adding and subtracting to 100',
      'Addir e subtrahar fin 100',
    ),
    skills: [
      'num.addsub100.tens',
      'num.add100.nocross',
      'num.add100.cross',
      'num.sub100.nocross',
      'num.sub100.cross',
    ],
  }),
  defineTopic({
    id: 'num.add-sub-1000',
    icon: 'columns',
    area: 'numbers',
    years: [3, 4],
    lp21: ['MA.1.A.3.d'],
    names: names(
      'Halbschriftlich addieren und subtrahieren bis 1000',
      'Additions et soustractions par étapes jusqu’à 1000',
      'Addizioni e sottrazioni a passi fino a 1000',
      'Semi-written addition and subtraction to 1000',
      'Addir e subtrahar en pass fin 1000',
    ),
    skills: ['num.add1000.semi', 'num.sub1000.semi'],
  }),
  defineTopic({
    id: 'num.times-tables',
    icon: 'grid',
    area: 'numbers',
    years: [2, 3],
    lp21: ['MA.1.A.3.c', 'MA.1.A.3.d', 'MA.1.A.4.d', 'MA.1.A.4.e'],
    names: names('Einmaleins', 'Livrets', 'Tabelline', 'Times tables', 'Tabella da multiplicaziun'),
    skills: ['num.mul.core', 'num.mul.facts', 'num.div.facts', 'num.mul.tens'],
  }),
  defineTopic({
    id: 'num.div-1digit',
    icon: 'divide',
    area: 'numbers',
    years: [3, 4],
    lp21: ['MA.1.A.3.e', 'MA.1.B.2.e'],
    names: names(
      'Dividieren durch einstellige Zahlen',
      'Diviser par un nombre à un chiffre',
      'Dividere per un numero di una cifra',
      'Dividing by a one-digit number',
      'Divider tras in dumber d’ina cifra',
    ),
    skills: ['num.div1.semi', 'num.div1.remainder'],
  }),
  defineTopic({
    id: 'num.multiples-divisors',
    icon: 'hash',
    area: 'numbers',
    years: [5, 6],
    lp21: ['MA.1.A.1.g', 'MA.1.A.1.h', 'MA.1.A.4.g', 'MA.1.A.4.h'],
    names: names(
      'Vielfache und Teiler',
      'Multiples et diviseurs',
      'Multipli e divisori',
      'Multiples and divisors',
      'Multipels e divisurs',
    ),
    skills: [
      'num.multiples',
      'num.divisors',
      'num.divisibility',
      'num.primes',
      'num.gcd',
      'num.lcm',
    ],
  }),
  defineTopic({
    id: 'frac.equivalent',
    icon: 'pie',
    area: 'numbers',
    years: [5, 6],
    lp21: ['MA.1.A.2.g', 'MA.1.A.3.f'],
    names: names(
      'Brüche erweitern und kürzen',
      'Amplifier et simplifier des fractions',
      'Amplificare e semplificare le frazioni',
      'Expanding and reducing fractions',
      'Extender e scursanir fracziuns',
    ),
    skills: ['frac.expand', 'frac.reduce', 'frac.compare'],
  }),
  defineTopic({
    id: 'frac.add-sub',
    icon: 'pizza',
    area: 'numbers',
    years: [5, 6],
    lp21: ['MA.1.A.3.f'],
    names: names(
      'Brüche addieren und subtrahieren',
      'Additionner et soustraire des fractions',
      'Addizionare e sottrarre frazioni',
      'Adding and subtracting fractions',
      'Addir e subtrahar fracziuns',
    ),
    skills: [
      'frac.add.like',
      'frac.sub.like',
      'frac.add.unlike',
      'frac.sub.unlike',
      'frac.addsub.mixed',
    ],
  }),
  defineTopic({
    id: 'dec.add-sub',
    icon: 'coins',
    area: 'numbers',
    years: [5, 6],
    lp21: ['MA.1.A.1.g', 'MA.1.A.2.g', 'MA.1.A.2.h', 'MA.1.A.3.f'],
    names: names(
      'Dezimalzahlen addieren und subtrahieren',
      'Additionner et soustraire des nombres décimaux',
      'Addizionare e sottrarre numeri decimali',
      'Adding and subtracting decimals',
      'Addir e subtrahar dumbers decimals',
    ),
    skills: ['dec.place-value', 'dec.compare', 'dec.addsub'],
  }),
  defineTopic({
    id: 'int.add-sub',
    icon: 'thermometer',
    area: 'numbers',
    years: [7, 8],
    lp21: ['MA.1.A.2.j', 'MA.1.A.3.i'],
    names: names(
      'Ganze Zahlen addieren und subtrahieren',
      'Additionner et soustraire des nombres relatifs',
      'Addizionare e sottrarre numeri relativi',
      'Adding and subtracting negative numbers',
      'Addir e subtrahar dumbers negativs',
    ),
    skills: ['int.order', 'int.addsub'],
  }),
  defineTopic({
    id: 'pow.basics',
    icon: 'superscript',
    area: 'numbers',
    years: [7, 8],
    lp21: ['MA.1.A.1.i', 'MA.1.A.1.j', 'MA.1.A.4.i', 'MA.1.A.3.i'],
    names: names('Potenzen', 'Puissances', 'Potenze', 'Powers', 'Potenzas'),
    skills: ['pow.eval', 'pow.ten'],
  }),
  defineTopic({
    id: 'term.simplify',
    icon: 'variable',
    area: 'numbers',
    years: [7, 8],
    lp21: ['MA.1.A.1.i', 'MA.1.A.4.i', 'MA.1.A.4.k', 'MA.1.A.4.j'],
    names: names(
      'Terme vereinfachen',
      'Simplifier des expressions littérales',
      'Semplificare espressioni letterali',
      'Simplifying terms',
      'Simplifitgar terms',
    ),
    skills: ['term.evaluate', 'term.collect'],
  }),
  defineTopic({
    id: 'eq.linear',
    icon: 'scale',
    area: 'numbers',
    years: [7, 8],
    lp21: ['MA.1.A.4.h', 'MA.1.A.4.j'],
    names: names(
      'Lineare Gleichungen',
      'Équations du premier degré',
      'Equazioni di primo grado',
      'Linear equations',
      'Equaziuns linearas',
    ),
    skills: ['eq.onestep', 'eq.linear'],
  }),
]

type SkillRow = [
  index: number,
  id: string,
  year: number,
  tier: Tier,
  kind: SkillKind,
  prerequisites: string[],
  names: LocalizedText,
]

/** [index, id, year, tier, kind, prerequisites, names], grouped by topic. */
// prettier-ignore
const ROWS: Record<string, SkillRow[]> = {
  'num.add-sub-20': [
    [1, 'num.bonds10', 1.3, 'basic', 'fact', [], names('Zerlegen bis 10', 'Compléments à 10', 'Amici del 10', 'Number bonds to 10', 'Cumplettar fin 10')],
    [2, 'num.doubles20', 1.4, 'basic', 'fact', [], names('Verdoppeln bis 20', 'Doubles jusqu’à 20', 'Doppi fino a 20', 'Doubles to 20', 'Dublar fin 20')],
    [3, 'num.add20.nocross', 1.4, 'basic', 'fact', [], names('Addieren bis 20 ohne Zehnerübergang', 'Additions jusqu’à 20 sans passage de la dizaine', 'Addizioni fino a 20 senza cambio di decina', 'Adding to 20 without crossing ten', 'Addir fin 20 senza passar il diesch')],
    [4, 'num.add20.cross', 1.7, 'basic', 'fact', ['num.bonds10', 'num.add20.nocross'], names('Addieren bis 20 mit Zehnerübergang', 'Additions jusqu’à 20 avec passage de la dizaine', 'Addizioni fino a 20 con cambio di decina', 'Adding to 20 crossing ten', 'Addir fin 20 cun passar il diesch')],
    [5, 'num.sub20.nocross', 1.5, 'basic', 'fact', [], names('Subtrahieren bis 20 ohne Zehnerübergang', 'Soustractions jusqu’à 20 sans passage de la dizaine', 'Sottrazioni fino a 20 senza cambio di decina', 'Subtracting to 20 without crossing ten', 'Subtrahar fin 20 senza passar il diesch')],
    [6, 'num.sub20.cross', 1.8, 'basic', 'fact', ['num.bonds10', 'num.sub20.nocross', 'num.add20.cross'], names('Subtrahieren bis 20 mit Zehnerübergang', 'Soustractions jusqu’à 20 avec passage de la dizaine', 'Sottrazioni fino a 20 con cambio di decina', 'Subtracting to 20 crossing ten', 'Subtrahar fin 20 cun passar il diesch')],
  ],
  'num.add-sub-100': [
    [7, 'num.addsub100.tens', 2.1, 'basic', 'procedure', ['num.add20.nocross', 'num.sub20.nocross'], names('Mit Zehnern rechnen bis 100', 'Calculer avec des dizaines jusqu’à 100', 'Calcolare con le decine fino a 100', 'Adding and subtracting tens to 100', 'Quintar cun dieschs fin 100')],
    [8, 'num.add100.nocross', 2.2, 'basic', 'procedure', ['num.addsub100.tens'], names('Addieren bis 100 ohne Zehnerübergang', 'Additions jusqu’à 100 sans passage de la dizaine', 'Addizioni fino a 100 senza cambio di decina', 'Adding to 100 without crossing ten', 'Addir fin 100 senza passar il diesch')],
    [9, 'num.add100.cross', 2.4, 'basic', 'procedure', ['num.add100.nocross', 'num.add20.cross'], names('Addieren bis 100 mit Zehnerübergang', 'Additions jusqu’à 100 avec passage de la dizaine', 'Addizioni fino a 100 con cambio di decina', 'Adding to 100 crossing ten', 'Addir fin 100 cun passar il diesch')],
    [10, 'num.sub100.nocross', 2.3, 'basic', 'procedure', ['num.addsub100.tens'], names('Subtrahieren bis 100 ohne Zehnerübergang', 'Soustractions jusqu’à 100 sans passage de la dizaine', 'Sottrazioni fino a 100 senza cambio di decina', 'Subtracting to 100 without crossing ten', 'Subtrahar fin 100 senza passar il diesch')],
    [11, 'num.sub100.cross', 2.6, 'basic', 'procedure', ['num.sub100.nocross', 'num.sub20.cross'], names('Subtrahieren bis 100 mit Zehnerübergang', 'Soustractions jusqu’à 100 avec passage de la dizaine', 'Sottrazioni fino a 100 con cambio di decina', 'Subtracting to 100 crossing ten', 'Subtrahar fin 100 cun passar il diesch')],
  ],
  'num.add-sub-1000': [
    [12, 'num.add1000.semi', 3.3, 'basic', 'procedure', ['num.add100.cross'], names('Halbschriftlich addieren bis 1000', 'Additionner par étapes jusqu’à 1000', 'Addizionare a passi fino a 1000', 'Semi-written addition to 1000', 'Addir en pass fin 1000')],
    [13, 'num.sub1000.semi', 3.5, 'basic', 'procedure', ['num.sub100.cross'], names('Halbschriftlich subtrahieren bis 1000', 'Soustraire par étapes jusqu’à 1000', 'Sottrarre a passi fino a 1000', 'Semi-written subtraction to 1000', 'Subtrahar en pass fin 1000')],
  ],
  'num.times-tables': [
    [14, 'num.mul.core', 2.4, 'basic', 'fact', ['num.doubles20'], names('Kernaufgaben des Einmaleins', 'Livrets de base', 'Tabelline di base', 'Core times tables', 'Pensums da basa da la multiplicaziun')],
    [15, 'num.mul.facts', 3.2, 'basic', 'fact', ['num.mul.core'], names('Einmaleins', 'Livrets', 'Tabelline', 'Times tables', 'Tabella da multiplicaziun')],
    [16, 'num.div.facts', 3.4, 'basic', 'fact', ['num.mul.facts'], names('Einsdurcheins', 'Divisions des livrets', 'Divisioni delle tabelline', 'Division facts', 'Divisiuns da la tabella')],
    [17, 'num.mul.tens', 3.6, 'basic', 'procedure', ['num.mul.facts'], names('Zehnereinmaleins', 'Livrets avec des dizaines', 'Tabelline con le decine', 'Times tables with tens', 'Tabella da multiplicaziun cun dieschs')],
  ],
  'num.div-1digit': [
    [18, 'num.div1.semi', 4.2, 'basic', 'procedure', ['num.div.facts', 'num.mul.tens'], names('Halbschriftlich dividieren', 'Diviser par étapes', 'Dividere a passi', 'Semi-written division', 'Divider en pass')],
    [19, 'num.div1.remainder', 4.4, 'basic', 'procedure', ['num.div1.semi'], names('Dividieren mit Rest', 'Division avec reste', 'Divisione con resto', 'Division with remainder', 'Divider cun rest')],
  ],
  'num.multiples-divisors': [
    [20, 'num.multiples', 5.1, 'basic', 'concept', ['num.mul.facts'], names('Vielfache', 'Multiples', 'Multipli', 'Multiples', 'Multipels')],
    [21, 'num.divisors', 5.3, 'extended', 'concept', ['num.div.facts', 'num.multiples'], names('Teiler', 'Diviseurs', 'Divisori', 'Divisors', 'Divisurs')],
    [22, 'num.divisibility', 5.2, 'basic', 'procedure', ['num.multiples'], names('Teilbarkeitsregeln', 'Critères de divisibilité', 'Criteri di divisibilità', 'Divisibility rules', 'Reglas da divisibilitad')],
    [23, 'num.primes', 6.1, 'basic', 'concept', ['num.multiples', 'num.div.facts'], names('Primzahlen', 'Nombres premiers', 'Numeri primi', 'Prime numbers', 'Dumbers primars')],
    [24, 'num.gcd', 6.2, 'basic', 'procedure', ['num.div.facts', 'num.multiples'], names('Grösster gemeinsamer Teiler (ggT)', 'Plus grand diviseur commun (PGDC)', 'Massimo comune divisore (MCD)', 'Greatest common divisor (gcd)', 'Il pli grond divisur cuminaivel')],
    [25, 'num.lcm', 6.2, 'basic', 'procedure', ['num.multiples'], names('Kleinstes gemeinsames Vielfaches (kgV)', 'Plus petit multiple commun (PPMC)', 'Minimo comune multiplo (mcm)', 'Least common multiple (lcm)', 'Il pli pitschen multipel cuminaivel')],
  ],
  'frac.equivalent': [
    [26, 'frac.expand', 5.4, 'basic', 'procedure', ['num.mul.facts'], names('Brüche erweitern', 'Amplifier des fractions', 'Amplificare le frazioni', 'Expanding fractions', 'Extender fracziuns')],
    [27, 'frac.reduce', 5.5, 'basic', 'procedure', ['frac.expand', 'num.div.facts'], names('Brüche kürzen', 'Simplifier des fractions', 'Semplificare le frazioni', 'Reducing fractions', 'Scursanir fracziuns')],
    [28, 'frac.compare', 5.7, 'basic', 'procedure', ['frac.expand'], names('Brüche vergleichen', 'Comparer des fractions', 'Confrontare le frazioni', 'Comparing fractions', 'Cumparegliar fracziuns')],
  ],
  'frac.add-sub': [
    [29, 'frac.add.like', 5.6, 'basic', 'procedure', ['frac.reduce'], names('Gleichnamige Brüche addieren', 'Additionner des fractions de même dénominateur', 'Addizionare frazioni con lo stesso denominatore', 'Adding like fractions', 'Addir fracziuns cun il medem numnader')],
    [30, 'frac.sub.like', 5.6, 'basic', 'procedure', ['frac.add.like'], names('Gleichnamige Brüche subtrahieren', 'Soustraire des fractions de même dénominateur', 'Sottrarre frazioni con lo stesso denominatore', 'Subtracting like fractions', 'Subtrahar fracziuns cun il medem numnader')],
    [31, 'frac.add.unlike', 6.2, 'basic', 'procedure', ['frac.add.like', 'frac.expand', 'frac.reduce', 'num.lcm'], names('Ungleichnamige Brüche addieren', 'Additionner des fractions de dénominateurs différents', 'Addizionare frazioni con denominatori diversi', 'Adding unlike fractions', 'Addir fracziuns cun numnaders differents')],
    [32, 'frac.sub.unlike', 6.3, 'basic', 'procedure', ['frac.add.unlike', 'frac.sub.like'], names('Ungleichnamige Brüche subtrahieren', 'Soustraire des fractions de dénominateurs différents', 'Sottrarre frazioni con denominatori diversi', 'Subtracting unlike fractions', 'Subtrahar fracziuns cun numnaders differents')],
    [33, 'frac.addsub.mixed', 6.5, 'basic', 'procedure', ['frac.add.unlike', 'frac.sub.unlike'], names('Mit gemischten Zahlen rechnen', 'Calculer avec des nombres mixtes', 'Calcolare con i numeri misti', 'Adding and subtracting mixed numbers', 'Quintar cun dumbers maschadads')],
  ],
  'dec.add-sub': [
    [34, 'dec.place-value', 5.1, 'basic', 'concept', [], names('Dezimalzahlen und Stellenwerte', 'Nombres décimaux et valeur de position', 'Numeri decimali e valore posizionale', 'Decimals and place value', 'Dumbers decimals e valur da posiziun')],
    [35, 'dec.compare', 5.2, 'basic', 'procedure', ['dec.place-value'], names('Dezimalzahlen vergleichen', 'Comparer des nombres décimaux', 'Confrontare numeri decimali', 'Comparing decimals', 'Cumparegliar dumbers decimals')],
    [36, 'dec.addsub', 5.4, 'basic', 'procedure', ['dec.place-value', 'num.add1000.semi', 'num.sub1000.semi'], names('Dezimalzahlen addieren und subtrahieren', 'Additionner et soustraire des nombres décimaux', 'Addizionare e sottrarre numeri decimali', 'Adding and subtracting decimals', 'Addir e subtrahar dumbers decimals')],
  ],
  'int.add-sub': [
    [37, 'int.order', 7.1, 'basic', 'concept', [], names('Ganze Zahlen ordnen', 'Ordonner des nombres relatifs', 'Ordinare numeri relativi', 'Ordering negative numbers', 'Ordinar dumbers negativs')],
    [38, 'int.addsub', 7.2, 'basic', 'procedure', ['int.order', 'num.add1000.semi', 'num.sub1000.semi'], names('Ganze Zahlen addieren und subtrahieren', 'Additionner et soustraire des nombres relatifs', 'Addizionare e sottrarre numeri relativi', 'Adding and subtracting negative numbers', 'Addir e subtrahar dumbers negativs')],
  ],
  'pow.basics': [
    [39, 'pow.eval', 7.4, 'basic', 'procedure', ['num.mul.facts', 'int.order'], names('Potenzen berechnen', 'Calculer des puissances', 'Calcolare potenze', 'Evaluating powers', 'Calcular potenzas')],
    [40, 'pow.ten', 7.5, 'basic', 'procedure', ['pow.eval'], names('Zehnerpotenzen', 'Puissances de dix', 'Potenze di dieci', 'Powers of ten', 'Potenzas da diesch')],
  ],
  'term.simplify': [
    [41, 'term.evaluate', 7.5, 'basic', 'procedure', ['int.addsub'], names('Terme berechnen', 'Calculer la valeur d’une expression', 'Calcolare il valore di un’espressione', 'Evaluating terms', 'Calcular terms')],
    [42, 'term.collect', 7.6, 'basic', 'procedure', ['int.addsub', 'term.evaluate'], names('Gleichartige Terme zusammenfassen', 'Réduire une expression littérale', 'Ridurre i termini simili', 'Collecting like terms', 'Cumprimer terms da la medema sort')],
  ],
  'eq.linear': [
    [43, 'eq.onestep', 7.3, 'basic', 'procedure', ['int.addsub'], names('Gleichungen in einem Schritt lösen', 'Résoudre des équations en une étape', 'Risolvere equazioni in un passo', 'One-step equations', 'Schliar equaziuns en in pass')],
    [44, 'eq.linear', 7.8, 'extended', 'procedure', ['eq.onestep', 'term.collect'], names('Lineare Gleichungen lösen', 'Résoudre des équations du premier degré', 'Risolvere equazioni di primo grado', 'Solving linear equations', 'Schliar equaziuns linearas')],
  ],
}

export const SKILLS: readonly SkillDef[] = Object.entries(ROWS).flatMap(([topic, rows]) =>
  rows.map(([index, id, year, tier, kind, prerequisites, skillNames]) =>
    defineSkill({ id, index, topic, year, tier, kind, prerequisites, names: skillNames }),
  ),
)

/** The next free skill index. */
export const NEXT_SKILL_INDEX = 45
