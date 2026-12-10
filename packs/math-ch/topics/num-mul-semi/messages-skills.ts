/**
 * Messages of the num.mul-semi generators (theory.md sections 5, 6 and 8;
 * vocabulary: section 9). Romansh is AI-written and unreviewed (G4); the
 * French and Italian name of the Malkreuz is marked check in theory.md.
 */
import type { Messages } from '@openmathesis/pack-sdk'
import { NBSP, NNBSP } from '@openmathesis/pack-sdk'

/** The unit word of a select argument: tens, hundreds, thousands. */
const unit = (tens: string, hundreds: string, thousands: string) => (arg: string) =>
  `{${arg}, select, tens {${tens}} hundreds {${hundreds}} other {${thousands}}}`

const DE = unit('Zehner', 'Hunderter', 'Tausender')
const FR = unit('dizaines', 'centaines', 'milliers')
const IT = unit('decine', 'centinaia', 'migliaia')
const EN = unit('tens', 'hundreds', 'thousands')
const RM = unit('dieschers', 'tschientaners', 'millers')

export const skillMessages: Messages = {
  'de-CH': {
    'num.mul.place.prompt.missing': 'Welche Zahl fehlt? {eq}',
    'num.mul.place.prompt.missing.spoken':
      '{missing, select, a {Welche Zahl mal {b} gibt {p}?} other {{a} mal welche Zahl gibt {p}?}}',
    'num.mul.place.step.unit': `{m} sind {m0} ${DE('place')}.`,
    'num.mul.place.step.times': `{k} mal {m0} ${DE('place')} sind {s} ${DE('place')}, denn {fact}.`,
    'num.mul.place.step.value': `{s} ${DE('place')} sind {p}.{hidden, select, yes { Die Null von {s} gehört auch zum Ergebnis.} other {}}`,
    'num.mul.place.step.units': `{a} sind {a0} ${DE('ua')}, {b} sind {b0} ${DE('ub')}.`,
    'num.mul.place.step.small': 'Multipliziere zuerst die Zahlen ohne die Nullen: {fact}',
    'num.mul.place.step.unit-product':
      'Dann die Einheiten: {pow}. Zusammen: {eq}.{hidden, select, yes { Die Null von {s} zählt mit.} other {}}',
    'num.mul.place.step.missing-fact': 'Welche Einmaleins-Rechnung mit {k0} passt zu {p}? {fact}',
    'num.mul.place.step.missing-scale':
      '{try} ist zu wenig: {p} ist {f}-mal so viel. Also ist die fehlende Zahl {x}.',
    'num.mul.place.step.found': 'Probe: {eq}. Die fehlende Zahl ist {x}.',
    'num.mul.place.hint.missing': 'Welche Einmaleins-Rechnung mit {k0} passt zu {p}?',
    'num.mul.place.hint.try': 'Probiere deine Zahl aus: Rechne sie mal {k} und vergleiche mit {p}.',
    'num.mul.place.hint.small': 'Rechne zuerst ohne die Nullen: {fact}.',
    'num.mul.place.hint.zeros':
      'Hänge dann alle Nullen von {a} und {b} an: {z, plural, one {eine Null} other {# Nullen}}.{hidden, select, yes { Achtung: {s} endet schon auf 0.} other {}}',
    'num.mul.place.feedback.missing':
      'Mache die Probe: {check}, nicht {p}. {dir, select, fewer {Deiner Zahl fehlt eine Null.} other {Deine Zahl hat eine Null zu viel.}}',
    'num.mul.place.feedback.zeros':
      '{dir, select, fewer {Da fehlt eine Null.} other {Das ist eine Null zu viel.}} {fact}, und {a} und {b} haben zusammen {z, plural, one {eine Null} other {# Nullen}}{hidden, select, yes {; die Null von {s} kommt dazu} other {}}. Also {eq}.',

    'num.mul1.semi.prompt.part': 'Welches Teilprodukt fehlt? {eq}',
    'num.mul1.semi.prompt.part.spoken':
      'Welches Teilprodukt fehlt? {task} ist {known} plus wie viel?',
    'num.mul1.semi.step.split':
      'Zerlege {n} nach Stellenwerten: {split}. Jeder Teil wird mit {d} multipliziert.',
    'num.mul1.semi.step.part': 'Teilprodukt: {eq}',
    'num.mul1.semi.step.part-unit': `{eq}, denn {d} mal {k} ${DE('place')} sind {m} ${DE('place')}.`,
    'num.mul1.semi.step.sum': 'Zähle die Teilprodukte zusammen: {eq}',
    'num.mul1.semi.step.result': 'Ergebnis: {result}. Überschlag: {estimate}. Das passt.',
    'num.mul1.semi.step.near': '{n} ist fast {r}: {eq}',
    'num.mul1.semi.step.round': 'Rechne zuerst mit {r}: {eq}',
    'num.mul1.semi.step.too-much':
      '{r} ist {c} mehr als {n}. Mit {d} multipliziert sind das {eq} zu viel.',
    'num.mul1.semi.step.take-away': 'Nimm das wieder weg: {eq}',
    'num.mul1.semi.step.missing-line': 'Es fehlt die Zeile für {part}: Rechne {mul}.',
    'num.mul1.semi.hint.near': '{n} ist fast {r}. Rechne zuerst {mul}.',
    'num.mul1.semi.hint.back': '{n} ist {c} weniger als {r}. Nimm darum {d}-mal {c} wieder weg.',
    'num.mul1.semi.hint.split':
      'Zerlege {n} in {size, select, two {Zehner und Einer} three {Hunderter, Zehner und Einer} other {Tausender, Hunderter, Zehner und Einer}}.',
    'num.mul1.semi.hint.missing-line': 'Es fehlt das Teilprodukt {mul}.',
    'num.mul1.semi.hint.each':
      'Multipliziere jeden Teil mit {d} und schreibe jedes Ergebnis auf eine eigene Zeile. Beginne mit {first}.',
    'num.mul1.semi.hint.add': 'Zähle jetzt zusammen: {sum}.',
    'num.mul1.semi.feedback.only-first':
      'Jeder Teil von {n} wird mit {d} multipliziert, nicht nur {lead}: {split}. Überschlag: {estimate}.',
    'num.mul1.semi.feedback.ones-dropped':
      'Hast du auch die Einerziffer {u} multipliziert? {eq} gehört noch dazu.',
    'num.mul1.semi.feedback.tens-as-ones': '{d} mal {k} Zehner sind {m} Zehner, also {eq}.',

    'num.mul2.semi.prompt.grid': 'Berechne {expr}. Das Malkreuz hilft dir.',
    'num.mul2.semi.step.cross':
      'Zerlege beide Faktoren: {splitA} und {splitB}. Im Malkreuz gibt jedes Paar von Teilen ein Feld.',
    'num.mul2.semi.step.cross-one':
      'Zerlege {split}; {whole} bleibt ganz. Im Malkreuz gibt jeder Teil ein Feld.',
    'num.mul2.semi.step.cell': 'Teilprodukt: {eq}',
    'num.mul2.semi.step.rows': 'Zähle jede Zeile zusammen: {first} und {second}.',
    'num.mul2.semi.step.total': 'Zusammen: {eq}',
    'num.mul2.semi.step.round': 'Rechne zuerst mit {r}: {eq}, denn {small}.',
    'num.mul2.semi.step.halve':
      'Verdopple {five} und halbiere {even}, bis es einfach ist. Das Produkt bleibt gleich: {chain}',
    'num.mul2.semi.step.easy': 'Das ist leicht: {eq}',
    'num.mul2.semi.hint.halve': 'Verdopple {five} und halbiere {even}.',
    'num.mul2.semi.hint.easy': 'Am Schluss bleibt {mul}.',
    'num.mul2.semi.hint.cross':
      'Zerlege {a} und {b} nach Stellenwerten und trage die Teile in ein Malkreuz ein.',
    'num.mul2.semi.hint.cells':
      'Multipliziere jeden Teil mit jedem Teil: {count} Felder. Beginne mit {first}.',
    'num.mul2.semi.hint.add': 'Zähle alle Felder zusammen: {sum}.',
    'num.mul2.semi.feedback.all-cells':
      'Jeder Teil von {a} wird mit jedem Teil von {b} multipliziert: Das gibt {count} Teilprodukte. Überschlag: {estimate}.',
    'num.mul2.semi.feedback.ones-dropped':
      'Hast du alle Felder zusammengezählt? Auch {eq} gehört dazu. Darum endet das Ergebnis auf {digit}.',
    'num.mul2.semi.feedback.zero-missing': '{k} Zehner mal {m} Zehner sind {s} Hunderter: {eq}.',
  },
  'fr-CH': {
    'num.mul.place.prompt.missing': `Quel nombre manque${NNBSP}? {eq}`,
    'num.mul.place.prompt.missing.spoken': `{missing, select, a {Quel nombre fois {b} donne {p}${NNBSP}?} other {{a} fois quel nombre donne {p}${NNBSP}?}}`,
    'num.mul.place.step.unit': `{m}, ce sont {m0} ${FR('place')}.`,
    'num.mul.place.step.times': `{k} fois {m0} ${FR('place')}, cela fait {s} ${FR('place')}, car {fact}.`,
    'num.mul.place.step.value': `{s} ${FR('place')}, cela fait {p}.{hidden, select, yes { Le zéro de {s} fait aussi partie du résultat.} other {}}`,
    'num.mul.place.step.units': `{a}, ce sont {a0} ${FR('ua')}, et {b}, ce sont {b0} ${FR('ub')}.`,
    'num.mul.place.step.small': `Multiplie d’abord les nombres sans les zéros${NBSP}: {fact}`,
    'num.mul.place.step.unit-product': `Puis les unités${NBSP}: {pow}. Ensemble${NBSP}: {eq}.{hidden, select, yes { Le zéro de {s} compte aussi.} other {}}`,
    'num.mul.place.step.missing-fact': `Quel calcul du livret avec {k0} va avec {p}${NNBSP}? {fact}`,
    'num.mul.place.step.missing-scale': `{try}, c’est trop peu${NBSP}: {p} est {f} fois plus grand. Le nombre qui manque est donc {x}.`,
    'num.mul.place.step.found': `Preuve${NBSP}: {eq}. Le nombre qui manque est {x}.`,
    'num.mul.place.hint.missing': `Quel calcul du livret avec {k0} va avec {p}${NNBSP}?`,
    'num.mul.place.hint.try': `Essaie ton nombre${NBSP}: multiplie-le par {k} et compare avec {p}.`,
    'num.mul.place.hint.small': `Calcule d’abord sans les zéros${NBSP}: {fact}.`,
    'num.mul.place.hint.zeros': `Ajoute ensuite tous les zéros de {a} et de {b}${NBSP}: {z, plural, one {un zéro} other {# zéros}}.{hidden, select, yes { Attention${NBSP}: {s} se termine déjà par 0.} other {}}`,
    'num.mul.place.feedback.missing': `Fais la preuve${NBSP}: {check}, et non {p}. {dir, select, fewer {Il manque un zéro à ton nombre.} other {Ton nombre a un zéro de trop.}}`,
    'num.mul.place.feedback.zeros': `{dir, select, fewer {Il manque un zéro.} other {Il y a un zéro de trop.}} {fact}, et {a} et {b} ont ensemble {z, plural, one {un zéro} other {# zéros}}{hidden, select, yes {${NNBSP}; le zéro de {s} s’y ajoute} other {}}. Donc {eq}.`,

    'num.mul1.semi.prompt.part': `Quel produit partiel manque${NNBSP}? {eq}`,
    'num.mul1.semi.prompt.part.spoken': `Quel produit partiel manque${NNBSP}? {task} égale {known} plus combien${NNBSP}?`,
    'num.mul1.semi.step.split': `Décompose {n} selon les positions${NBSP}: {split}. Chaque partie est multipliée par {d}.`,
    'num.mul1.semi.step.part': `Produit partiel${NBSP}: {eq}`,
    'num.mul1.semi.step.part-unit': `{eq}, car {d} fois {k} ${FR('place')}, cela fait {m} ${FR('place')}.`,
    'num.mul1.semi.step.sum': `Additionne les produits partiels${NBSP}: {eq}`,
    'num.mul1.semi.step.result': `Résultat${NBSP}: {result}. Estimation${NBSP}: {estimate}. C’est proche.`,
    'num.mul1.semi.step.near': `{n}, c’est presque {r}${NBSP}: {eq}`,
    'num.mul1.semi.step.round': `Calcule d’abord avec {r}${NBSP}: {eq}`,
    'num.mul1.semi.step.too-much': `{r}, c’est {c} de plus que {n}. Multiplié par {d}, cela fait {eq} de trop.`,
    'num.mul1.semi.step.take-away': `Enlève-le${NBSP}: {eq}`,
    'num.mul1.semi.step.missing-line': `Il manque la ligne pour {part}${NBSP}: calcule {mul}.`,
    'num.mul1.semi.hint.near': `{n}, c’est presque {r}. Calcule d’abord {mul}.`,
    'num.mul1.semi.hint.back': `{n}, c’est {c} de moins que {r}. Enlève donc {d} fois {c}.`,
    'num.mul1.semi.hint.split':
      'Décompose {n} en {size, select, two {dizaines et unités} three {centaines, dizaines et unités} other {milliers, centaines, dizaines et unités}}.',
    'num.mul1.semi.hint.missing-line': 'Il manque le produit partiel {mul}.',
    'num.mul1.semi.hint.each':
      'Multiplie chaque partie par {d} et écris chaque résultat sur sa propre ligne. Commence par {first}.',
    'num.mul1.semi.hint.add': `Additionne maintenant${NBSP}: {sum}.`,
    'num.mul1.semi.feedback.only-first': `Chaque partie de {n} est multipliée par {d}, pas seulement {lead}${NBSP}: {split}. Estimation${NBSP}: {estimate}.`,
    'num.mul1.semi.feedback.ones-dropped': `As-tu aussi multiplié le chiffre des unités {u}${NNBSP}? {eq} fait encore partie du calcul.`,
    'num.mul1.semi.feedback.tens-as-ones':
      '{d} fois {k, plural, one {# dizaine} other {# dizaines}}, cela fait {m, plural, one {# dizaine} other {# dizaines}}, donc {eq}.',

    'num.mul2.semi.prompt.grid': 'Calcule {expr}. Le tableau en croix t’aide.',
    'num.mul2.semi.step.cross': `Décompose les deux facteurs${NBSP}: {splitA} et {splitB}. Dans le tableau en croix, chaque paire de parties donne une case.`,
    'num.mul2.semi.step.cross-one': `Décompose {split}${NNBSP}; {whole} reste entier. Dans le tableau en croix, chaque partie donne une case.`,
    'num.mul2.semi.step.cell': `Produit partiel${NBSP}: {eq}`,
    'num.mul2.semi.step.rows': `Additionne chaque ligne${NBSP}: {first} et {second}.`,
    'num.mul2.semi.step.total': `Ensemble${NBSP}: {eq}`,
    'num.mul2.semi.step.round': `Calcule d’abord avec {r}${NBSP}: {eq}, car {small}.`,
    'num.mul2.semi.step.halve': `Double {five} et divise {even} par deux, jusqu’à ce que ce soit facile. Le produit reste le même${NBSP}: {chain}`,
    'num.mul2.semi.step.easy': `C’est facile${NBSP}: {eq}`,
    'num.mul2.semi.hint.halve': 'Double {five} et divise {even} par deux.',
    'num.mul2.semi.hint.easy': 'À la fin, il reste {mul}.',
    'num.mul2.semi.hint.cross':
      'Décompose {a} et {b} selon les positions et écris les parties dans un tableau en croix.',
    'num.mul2.semi.hint.cells': `Multiplie chaque partie par chaque partie${NBSP}: {count} cases. Commence par {first}.`,
    'num.mul2.semi.hint.add': `Additionne toutes les cases${NBSP}: {sum}.`,
    'num.mul2.semi.feedback.all-cells': `Chaque partie de {a} est multipliée par chaque partie de {b}${NBSP}: cela donne {count} produits partiels. Estimation${NBSP}: {estimate}.`,
    'num.mul2.semi.feedback.ones-dropped': `As-tu additionné toutes les cases${NNBSP}? {eq} en fait aussi partie. C’est pourquoi le résultat se termine par {digit}.`,
    'num.mul2.semi.feedback.zero-missing': `{k, plural, one {# dizaine} other {# dizaines}} fois {m, plural, one {# dizaine} other {# dizaines}}, cela fait {s, plural, one {# centaine} other {# centaines}}${NBSP}: {eq}.`,
  },
  'it-CH': {
    'num.mul.place.prompt.missing': 'Quale numero manca? {eq}',
    'num.mul.place.prompt.missing.spoken':
      '{missing, select, a {Quale numero per {b} fa {p}?} other {{a} per quale numero fa {p}?}}',
    'num.mul.place.step.unit': `{m} sono {m0} ${IT('place')}.`,
    'num.mul.place.step.times': `{k} per {m0} ${IT('place')} fa {s} ${IT('place')}, perché {fact}.`,
    'num.mul.place.step.value': `{s} ${IT('place')} sono {p}.{hidden, select, yes { Anche lo zero di {s} fa parte del risultato.} other {}}`,
    'num.mul.place.step.units': `{a} sono {a0} ${IT('ua')}, {b} sono {b0} ${IT('ub')}.`,
    'num.mul.place.step.small': 'Moltiplica prima i numeri senza gli zeri: {fact}',
    'num.mul.place.step.unit-product':
      'Poi le unità: {pow}. Insieme: {eq}.{hidden, select, yes { Anche lo zero di {s} conta.} other {}}',
    'num.mul.place.step.missing-fact':
      'Quale calcolo della tabellina con {k0} va bene per {p}? {fact}',
    'num.mul.place.step.missing-scale':
      '{try} è troppo poco: {p} è {f} volte tanto. Quindi il numero mancante è {x}.',
    'num.mul.place.step.found': 'Prova: {eq}. Il numero mancante è {x}.',
    'num.mul.place.hint.missing': 'Quale calcolo della tabellina con {k0} va bene per {p}?',
    'num.mul.place.hint.try': 'Prova il tuo numero: moltiplicalo per {k} e confronta con {p}.',
    'num.mul.place.hint.small': 'Calcola prima senza gli zeri: {fact}.',
    'num.mul.place.hint.zeros':
      'Poi aggiungi tutti gli zeri di {a} e di {b}: {z, plural, one {uno zero} other {# zeri}}.{hidden, select, yes { Attenzione: {s} finisce già con 0.} other {}}',
    'num.mul.place.feedback.missing':
      'Fai la prova: {check}, non {p}. {dir, select, fewer {Al tuo numero manca uno zero.} other {Il tuo numero ha uno zero di troppo.}}',
    'num.mul.place.feedback.zeros':
      '{dir, select, fewer {Manca uno zero.} other {C’è uno zero di troppo.}} {fact}, e {a} e {b} hanno insieme {z, plural, one {uno zero} other {# zeri}}{hidden, select, yes {; in più c’è lo zero di {s}} other {}}. Quindi {eq}.',

    'num.mul1.semi.prompt.part': 'Quale prodotto parziale manca? {eq}',
    'num.mul1.semi.prompt.part.spoken':
      'Quale prodotto parziale manca? {task} è uguale a {known} più quanto?',
    'num.mul1.semi.step.split':
      'Scomponi {n} secondo il valore posizionale: {split}. Ogni parte va moltiplicata per {d}.',
    'num.mul1.semi.step.part': 'Prodotto parziale: {eq}',
    'num.mul1.semi.step.part-unit': `{eq}, perché {d} per {k} ${IT('place')} fa {m} ${IT('place')}.`,
    'num.mul1.semi.step.sum': 'Addiziona i prodotti parziali: {eq}',
    'num.mul1.semi.step.result': 'Risultato: {result}. Stima: {estimate}. È vicino.',
    'num.mul1.semi.step.near': '{n} è quasi {r}: {eq}',
    'num.mul1.semi.step.round': 'Calcola prima con {r}: {eq}',
    'num.mul1.semi.step.too-much':
      '{r} è {c} in più di {n}. Moltiplicato per {d}, fa {eq} di troppo.',
    'num.mul1.semi.step.take-away': 'Toglilo di nuovo: {eq}',
    'num.mul1.semi.step.missing-line': 'Manca la riga per {part}: calcola {mul}.',
    'num.mul1.semi.hint.near': '{n} è quasi {r}. Calcola prima {mul}.',
    'num.mul1.semi.hint.back': '{n} è {c} in meno di {r}. Togli quindi {d} volte {c}.',
    'num.mul1.semi.hint.split':
      'Scomponi {n} in {size, select, two {decine e unità} three {centinaia, decine e unità} other {migliaia, centinaia, decine e unità}}.',
    'num.mul1.semi.hint.missing-line': 'Manca il prodotto parziale {mul}.',
    'num.mul1.semi.hint.each':
      'Moltiplica ogni parte per {d} e scrivi ogni risultato su una riga a sé. Comincia con {first}.',
    'num.mul1.semi.hint.add': 'Ora addiziona: {sum}.',
    'num.mul1.semi.feedback.only-first':
      'Ogni parte di {n} va moltiplicata per {d}, non solo {lead}: {split}. Stima: {estimate}.',
    'num.mul1.semi.feedback.ones-dropped':
      'Hai moltiplicato anche la cifra delle unità {u}? Anche {eq} fa parte del calcolo.',
    'num.mul1.semi.feedback.tens-as-ones':
      '{d} per {k, plural, one {# decina} other {# decine}} fa {m, plural, one {# decina} other {# decine}}, quindi {eq}.',

    'num.mul2.semi.prompt.grid': 'Calcola {expr}. La tabella a croce ti aiuta.',
    'num.mul2.semi.step.cross':
      'Scomponi i due fattori: {splitA} e {splitB}. Nella tabella a croce ogni coppia di parti dà una casella.',
    'num.mul2.semi.step.cross-one':
      'Scomponi {split}; {whole} resta intero. Nella tabella a croce ogni parte dà una casella.',
    'num.mul2.semi.step.cell': 'Prodotto parziale: {eq}',
    'num.mul2.semi.step.rows': 'Addiziona ogni riga: {first} e {second}.',
    'num.mul2.semi.step.total': 'Insieme: {eq}',
    'num.mul2.semi.step.round': 'Calcola prima con {r}: {eq}, perché {small}.',
    'num.mul2.semi.step.halve':
      'Raddoppia {five} e dimezza {even}, finché diventa facile. Il prodotto resta uguale: {chain}',
    'num.mul2.semi.step.easy': 'Questo è facile: {eq}',
    'num.mul2.semi.hint.halve': 'Raddoppia {five} e dimezza {even}.',
    'num.mul2.semi.hint.easy': 'Alla fine resta {mul}.',
    'num.mul2.semi.hint.cross':
      'Scomponi {a} e {b} secondo il valore posizionale e scrivi le parti in una tabella a croce.',
    'num.mul2.semi.hint.cells':
      'Moltiplica ogni parte per ogni parte: {count} caselle. Comincia con {first}.',
    'num.mul2.semi.hint.add': 'Addiziona tutte le caselle: {sum}.',
    'num.mul2.semi.feedback.all-cells':
      'Ogni parte di {a} va moltiplicata per ogni parte di {b}: sono {count} prodotti parziali. Stima: {estimate}.',
    'num.mul2.semi.feedback.ones-dropped':
      'Hai addizionato tutte le caselle? Anche {eq} ne fa parte. Per questo il risultato finisce con {digit}.',
    'num.mul2.semi.feedback.zero-missing':
      '{k, plural, one {# decina} other {# decine}} per {m, plural, one {# decina} other {# decine}} fa {s, plural, one {# centinaio} other {# centinaia}}: {eq}.',
  },
  en: {
    'num.mul.place.prompt.missing': 'Which number is missing? {eq}',
    'num.mul.place.prompt.missing.spoken':
      '{missing, select, a {What times {b} makes {p}?} other {{a} times what makes {p}?}}',
    'num.mul.place.step.unit': `{m} is {m0} ${EN('place')}.`,
    'num.mul.place.step.times': `{k} times {m0} ${EN('place')} is {s} ${EN('place')}, because {fact}.`,
    'num.mul.place.step.value': `{s} ${EN('place')} is {p}.{hidden, select, yes { The zero of {s} belongs to the result too.} other {}}`,
    'num.mul.place.step.units': `{a} is {a0} ${EN('ua')}, {b} is {b0} ${EN('ub')}.`,
    'num.mul.place.step.small': 'First multiply the numbers without the zeros: {fact}',
    'num.mul.place.step.unit-product':
      'Then the units: {pow}. Together: {eq}.{hidden, select, yes { The zero of {s} counts too.} other {}}',
    'num.mul.place.step.missing-fact': 'Which times-table fact with {k0} fits {p}? {fact}',
    'num.mul.place.step.missing-scale':
      '{try} is too little: {p} is {f} times as much. So the missing number is {x}.',
    'num.mul.place.step.found': 'Check: {eq}. The missing number is {x}.',
    'num.mul.place.hint.missing': 'Which times-table fact with {k0} fits {p}?',
    'num.mul.place.hint.try': 'Try your number: multiply it by {k} and compare with {p}.',
    'num.mul.place.hint.small': 'First work it out without the zeros: {fact}.',
    'num.mul.place.hint.zeros':
      'Then attach all the zeros of {a} and {b}: {z, plural, one {one zero} other {# zeros}}.{hidden, select, yes { Careful: {s} already ends in 0.} other {}}',
    'num.mul.place.feedback.missing':
      'Check: {check}, not {p}. {dir, select, fewer {Your number needs one more zero.} other {Your number has one zero too many.}}',
    'num.mul.place.feedback.zeros':
      '{dir, select, fewer {A zero is missing.} other {That is one zero too many.}} {fact}, and {a} and {b} have {z, plural, one {one zero} other {# zeros}} together{hidden, select, yes {; the zero of {s} comes on top} other {}}. So {eq}.',

    'num.mul1.semi.prompt.part': 'Which partial product is missing? {eq}',
    'num.mul1.semi.prompt.part.spoken':
      'Which partial product is missing? {task} equals {known} plus how much?',
    'num.mul1.semi.step.split':
      'Split {n} by place value: {split}. Every part is multiplied by {d}.',
    'num.mul1.semi.step.part': 'Partial product: {eq}',
    'num.mul1.semi.step.part-unit': `{eq}, because {d} times {k} ${EN('place')} is {m} ${EN('place')}.`,
    'num.mul1.semi.step.sum': 'Add the partial products: {eq}',
    'num.mul1.semi.step.result': 'Result: {result}. Estimate: {estimate}. That is close.',
    'num.mul1.semi.step.near': '{n} is almost {r}: {eq}',
    'num.mul1.semi.step.round': 'First work it out with {r}: {eq}',
    'num.mul1.semi.step.too-much':
      '{r} is {c} more than {n}. Multiplied by {d}, that is {eq} too much.',
    'num.mul1.semi.step.take-away': 'Take it away again: {eq}',
    'num.mul1.semi.step.missing-line': 'The line for {part} is missing: work out {mul}.',
    'num.mul1.semi.hint.near': '{n} is almost {r}. First work out {mul}.',
    'num.mul1.semi.hint.back': '{n} is {c} less than {r}. So take away {d} times {c}.',
    'num.mul1.semi.hint.split':
      'Split {n} into {size, select, two {tens and ones} three {hundreds, tens and ones} other {thousands, hundreds, tens and ones}}.',
    'num.mul1.semi.hint.missing-line': 'The partial product {mul} is missing.',
    'num.mul1.semi.hint.each':
      'Multiply each part by {d} and write each result on its own line. Start with {first}.',
    'num.mul1.semi.hint.add': 'Now add: {sum}.',
    'num.mul1.semi.feedback.only-first':
      'Every part of {n} is multiplied by {d}, not just {lead}: {split}. Estimate: {estimate}.',
    'num.mul1.semi.feedback.ones-dropped':
      'Did you multiply the ones digit {u} too? {eq} still belongs to the sum.',
    'num.mul1.semi.feedback.tens-as-ones':
      '{d} times {k, plural, one {# ten} other {# tens}} is {m, plural, one {# ten} other {# tens}}, so {eq}.',

    'num.mul2.semi.prompt.grid': 'Work out {expr}. The multiplication grid helps you.',
    'num.mul2.semi.step.cross':
      'Split both factors: {splitA} and {splitB}. In the grid, every pair of parts gives one cell.',
    'num.mul2.semi.step.cross-one':
      'Split {split}; {whole} stays whole. In the grid, every part gives one cell.',
    'num.mul2.semi.step.cell': 'Partial product: {eq}',
    'num.mul2.semi.step.rows': 'Add each row: {first} and {second}.',
    'num.mul2.semi.step.total': 'Together: {eq}',
    'num.mul2.semi.step.round': 'First work it out with {r}: {eq}, because {small}.',
    'num.mul2.semi.step.halve':
      'Double {five} and halve {even} until it is easy. The product stays the same: {chain}',
    'num.mul2.semi.step.easy': 'That is easy: {eq}',
    'num.mul2.semi.hint.halve': 'Double {five} and halve {even}.',
    'num.mul2.semi.hint.easy': 'In the end you have {mul}.',
    'num.mul2.semi.hint.cross':
      'Split {a} and {b} by place value and write the parts into a multiplication grid.',
    'num.mul2.semi.hint.cells':
      'Multiply every part by every part: {count} cells. Start with {first}.',
    'num.mul2.semi.hint.add': 'Add all the cells: {sum}.',
    'num.mul2.semi.feedback.all-cells':
      'Every part of {a} is multiplied by every part of {b}: that makes {count} partial products. Estimate: {estimate}.',
    'num.mul2.semi.feedback.ones-dropped':
      'Did you add all the cells? {eq} belongs to it too. That is why the result ends in {digit}.',
    'num.mul2.semi.feedback.zero-missing':
      '{k, plural, one {# ten} other {# tens}} times {m, plural, one {# ten} other {# tens}} is {s, plural, one {# hundred} other {# hundreds}}: {eq}.',
  },
  rm: {
    'num.mul.place.prompt.missing': 'Tge dumber manca? {eq}',
    'num.mul.place.prompt.missing.spoken':
      '{missing, select, a {Tge dumber giadas {b} dat {p}?} other {{a} giadas tge dumber dat {p}?}}',
    'num.mul.place.step.unit': `{m} èn {m0} ${RM('place')}.`,
    'num.mul.place.step.times': `{k} giadas {m0} ${RM('place')} èn {s} ${RM('place')}, perquai che {fact}.`,
    'num.mul.place.step.value': `{s} ${RM('place')} èn {p}.{hidden, select, yes { Er la nulla da {s} tutga tar il resultat.} other {}}`,
    'num.mul.place.step.units': `{a} èn {a0} ${RM('ua')}, {b} èn {b0} ${RM('ub')}.`,
    'num.mul.place.step.small': 'Multiplitgescha l’emprim ils dumbers senza las nullas: {fact}',
    'num.mul.place.step.unit-product':
      'Lura las unitads: {pow}. Ensemen: {eq}.{hidden, select, yes { Er la nulla da {s} quinta.} other {}}',
    'num.mul.place.step.missing-fact': 'Tge quint da la tabellina cun {k0} va cun {p}? {fact}',
    'num.mul.place.step.missing-scale':
      '{try} è memia pauc: {p} è {f} giadas uschè bler. Pia è il dumber che manca {x}.',
    'num.mul.place.step.found': 'Cumprova: {eq}. Il dumber che manca è {x}.',
    'num.mul.place.hint.missing': 'Tge quint da la tabellina cun {k0} va cun {p}?',
    'num.mul.place.hint.try':
      'Emprova tes dumber: Multiplitgescha el cun {k} e cumpareglia cun {p}.',
    'num.mul.place.hint.small': 'Quinta l’emprim senza las nullas: {fact}.',
    'num.mul.place.hint.zeros':
      'Agiunta lura tut las nullas da {a} e {b}: {z, plural, one {ina nulla} other {# nullas}}.{hidden, select, yes { Attenziun: {s} finescha gia cun 0.} other {}}',
    'num.mul.place.feedback.missing':
      'Fa la cumprova: {check}, betg {p}. {dir, select, fewer {A tes dumber manca ina nulla.} other {Tes dumber ha ina nulla memia bler.}}',
    'num.mul.place.feedback.zeros':
      '{dir, select, fewer {I manca ina nulla.} other {Quai è ina nulla memia bler.}} {fact}, e {a} e {b} han ensemen {z, plural, one {ina nulla} other {# nullas}}{hidden, select, yes {; la nulla da {s} vegn anc tiers} other {}}. Pia {eq}.',

    'num.mul1.semi.prompt.part': 'Tge product parzial manca? {eq}',
    'num.mul1.semi.prompt.part.spoken': 'Tge product parzial manca? {task} è {known} plus quant?',
    'num.mul1.semi.step.split':
      'Decumpona {n} tenor las posiziuns: {split}. Mintga part vegn multiplitgada cun {d}.',
    'num.mul1.semi.step.part': 'Product parzial: {eq}',
    'num.mul1.semi.step.part-unit': `{eq}, perquai che {d} giadas {k} ${RM('place')} èn {m} ${RM('place')}.`,
    'num.mul1.semi.step.sum': 'Adda ils products parzials: {eq}',
    'num.mul1.semi.step.result': 'Resultat: {result}. Stima: {estimate}. Quai è datiers.',
    'num.mul1.semi.step.near': '{n} è quasi {r}: {eq}',
    'num.mul1.semi.step.round': 'Quinta l’emprim cun {r}: {eq}',
    'num.mul1.semi.step.too-much':
      '{r} è {c} dapli che {n}. Multiplitgà cun {d} èn quai {eq} memia bler.',
    'num.mul1.semi.step.take-away': 'Prenda quai puspè davent: {eq}',
    'num.mul1.semi.step.missing-line': 'I manca la lingia per {part}: Quinta {mul}.',
    'num.mul1.semi.hint.near': '{n} è quasi {r}. Quinta l’emprim {mul}.',
    'num.mul1.semi.hint.back': '{n} è {c} pli pauc che {r}. Prenda pia davent {d} giadas {c}.',
    'num.mul1.semi.hint.split':
      'Decumpona {n} en {size, select, two {dieschers ed unitads} three {tschientaners, dieschers ed unitads} other {millers, tschientaners, dieschers ed unitads}}.',
    'num.mul1.semi.hint.missing-line': 'I manca il product parzial {mul}.',
    'num.mul1.semi.hint.each':
      'Multiplitgescha mintga part cun {d} e scriva mintga resultat sin in’atgna lingia. Cumenza cun {first}.',
    'num.mul1.semi.hint.add': 'Adda ussa: {sum}.',
    'num.mul1.semi.feedback.only-first':
      'Mintga part da {n} vegn multiplitgada cun {d}, betg mo {lead}: {split}. Stima: {estimate}.',
    'num.mul1.semi.feedback.ones-dropped':
      'Has ti era multiplitgà la cifra da las unitads {u}? {eq} tutga anc tiers.',
    'num.mul1.semi.feedback.tens-as-ones':
      '{d} giadas {k, plural, one {# diescher} other {# dieschers}} èn {m, plural, one {# diescher} other {# dieschers}}, pia {eq}.',

    'num.mul2.semi.prompt.grid': 'Quinta {expr}. La crusch da multiplitgar ta gida.',
    'num.mul2.semi.step.cross':
      'Decumpona omadus facturs: {splitA} e {splitB}. En la crusch da multiplitgar dat mintga pèr da parts in champ.',
    'num.mul2.semi.step.cross-one':
      'Decumpona {split}; {whole} resta entir. En la crusch da multiplitgar dat mintga part in champ.',
    'num.mul2.semi.step.cell': 'Product parzial: {eq}',
    'num.mul2.semi.step.rows': 'Adda mintga lingia: {first} e {second}.',
    'num.mul2.semi.step.total': 'Ensemen: {eq}',
    'num.mul2.semi.step.round': 'Quinta l’emprim cun {r}: {eq}, perquai che {small}.',
    'num.mul2.semi.step.halve':
      'Dubla {five} e mesa {even}, fin che quai è simpel. Il product resta il medem: {chain}',
    'num.mul2.semi.step.easy': 'Quai è simpel: {eq}',
    'num.mul2.semi.hint.halve': 'Dubla {five} e mesa {even}.',
    'num.mul2.semi.hint.easy': 'A la fin resta {mul}.',
    'num.mul2.semi.hint.cross':
      'Decumpona {a} e {b} tenor las posiziuns e scriva las parts en ina crusch da multiplitgar.',
    'num.mul2.semi.hint.cells':
      'Multiplitgescha mintga part cun mintga part: {count} champs. Cumenza cun {first}.',
    'num.mul2.semi.hint.add': 'Adda tut ils champs: {sum}.',
    'num.mul2.semi.feedback.all-cells':
      'Mintga part da {a} vegn multiplitgada cun mintga part da {b}: quai dat {count} products parzials. Stima: {estimate}.',
    'num.mul2.semi.feedback.ones-dropped':
      'Has ti addà tut ils champs? Er {eq} tutga tiers. Perquai finescha il resultat cun {digit}.',
    'num.mul2.semi.feedback.zero-missing':
      '{k, plural, one {# diescher} other {# dieschers}} giadas {m, plural, one {# diescher} other {# dieschers}} èn {s, plural, one {# tschientaner} other {# tschientaners}}: {eq}.',
  },
}
