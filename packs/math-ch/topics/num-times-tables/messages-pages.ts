/**
 * Messages of the new lessons, the summary and the "Wozu?" cards of
 * num.times-tables (theory.md sections 8, 9 and 11). Romansh is AI-written and
 * unreviewed (gate G4).
 */
import type { Messages } from '@openmathesis/pack-sdk'
import { NBSP, NNBSP } from '@openmathesis/pack-sdk'

export const pageMessages: Messages = {
  'de-CH': {
    'num.mul.idea.lesson.explain':
      'Auf {groups} Tellern liegen je {each} Erdbeeren. Zähle zusammen: {sum}. Kürzer geschrieben: {fact}. Man sagt «{groups} mal {each}»: {groups} Gruppen mit je {each}.',
    'num.div.idea.lesson.share':
      '{a} Erdbeeren für {d} Kinder: Gib jedem Kind eine, dann wieder eine, bis keine mehr übrig ist. Jedes Kind hat {q}. Das ist Verteilen: {eq}.',
    'num.div.idea.lesson.group':
      'Oder lege immer {d} Erdbeeren auf einen Teller: Du füllst {q} Teller. Das ist Aufteilen. Auch hier gilt {eq}.',
    'num.div.facts.lesson.explain':
      '{div} fragt: Wie oft passt {d} in {a}? Denke an die Malrechnung: {think}. Du weisst {fact}, also {eq}. Die Malrechnung ist auch die Probe.',
    'num.mul.tens.lesson.explain':
      '{T} sind {m} Zehner. {k} mal {m} Zehner sind {s} Zehner, denn {small}. {s} Zehner sind {p}. Also {eq}.',
    'num.mul.facts.lesson.dot-field':
      '{fact} heisst: {rows} Reihen mit je {cols} Punkten. Die ersten {anchor} Reihen sind leicht: {first}. Dazu kommen {rest} Reihen: {second}. Zusammen: {sum}.',
    'num.mul.facts.lesson.dot-field-minus':
      'Bei {fact} hilft die Zehnerreihe: 10 Reihen mit je {cols} Punkten sind {ten}. Eine Reihe ist zu viel: {eq}.',

    'num.times-tables.summary.h-idea': 'Malnehmen heisst: gleich grosse Gruppen',
    'num.times-tables.summary.idea':
      '{fact} heisst: {groups} Gruppen mit je {each}. Als Plusrechnung: {sum}.',
    'num.times-tables.summary.idea-caption': '{groups} Teller mit je {each}: {eq}',
    'num.times-tables.summary.h-facts': 'Das Einmaleins',
    'num.times-tables.summary.swap':
      'Tauschaufgabe: Vertauschst du die Faktoren, bleibt das Ergebnis gleich.',
    'num.times-tables.summary.core':
      'Kernaufgaben weisst du schnell: mal 1, mal 2 (verdoppeln), mal 10 (Zehner), mal 5 (die Hälfte von mal 10) und Quadratzahlen wie {square}.',
    'num.times-tables.summary.derive':
      'Schwierige Aufgaben leitest du aus Kernaufgaben ab. {fact}: {first} und {second}, zusammen {sum}.',
    'num.times-tables.summary.h-div': 'Teilen',
    'num.times-tables.summary.share-group':
      'Verteilen: {a} Erdbeeren für {d} Kinder, jedes bekommt {q}. Aufteilen: immer {d} auf einen Teller, das gibt {q} Teller. Beides ist Teilen: {div}.',
    'num.times-tables.summary.inverse':
      'Teilen ist die Umkehrung von Malnehmen. Denke bei {div} an die Malrechnung: {mul}.',
    'num.times-tables.summary.h-tens': 'Zehnereinmaleins',
    'num.times-tables.summary.tens':
      'Rechne in Zehnern: {T} sind {m} Zehner. {k} mal {m} Zehner sind {s} Zehner, also {p}. Auch bei {hidden} hilft das: {hs} Zehner sind {hp}.',
    'num.times-tables.summary.word.factor': 'Faktor, Produkt',
    'num.times-tables.summary.meaning.factor':
      'In {eq} sind {a} und {b} die Faktoren, {p} ist das Produkt.',
    'num.times-tables.summary.word.core': 'Kernaufgabe',
    'num.times-tables.summary.meaning.core':
      'Eine Malrechnung, die du schnell weisst: mal 1, 2, 5, 10 und die Quadratzahlen.',
    'num.times-tables.summary.word.swap': 'Tauschaufgabe',
    'num.times-tables.summary.meaning.swap':
      'Die gleichen Faktoren, vertauscht: {a} und {b}. Das Ergebnis ist gleich.',
    'num.times-tables.summary.word.inverse': 'Umkehraufgabe',
    'num.times-tables.summary.meaning.inverse':
      'Die Malrechnung zu einer Geteiltrechnung: {div} gehört zu {mul}.',
    'num.times-tables.summary.word.share': 'verteilen',
    'num.times-tables.summary.meaning.share':
      'Gerecht verteilen. Gefragt ist, wie viel jedes bekommt.',
    'num.times-tables.summary.word.group': 'aufteilen',
    'num.times-tables.summary.meaning.group':
      'Gleich grosse Gruppen bilden. Gefragt ist, wie viele Gruppen es gibt.',

    'num.times-tables.use.eggs.who': 'Beim Einkaufen',
    'num.times-tables.use.eggs.said':
      'Für einen Brunch kauft eine Familie 4 Schachteln mit je 6 Eiern. Das sind {eq} Eier.',
    'num.times-tables.use.eggs.boxes': 'Schachteln',
    'num.times-tables.use.eggs.eggs': 'Eier',
    'num.times-tables.use.party.who': 'Am Geburtstagsfest',
    'num.times-tables.use.party.said':
      '24 Guetzli werden gerecht an 6 Kinder verteilt. Jedes Kind bekommt {eq} Guetzli.',
    'num.times-tables.use.tiles.who': 'Plattenlegerin EFZ',
    'num.times-tables.use.tiles.said':
      'Ein Boden ist mit 7 Reihen zu je 8 Platten belegt. Die Plattenlegerin zählt nicht jede Platte einzeln, sie rechnet {eq} Platten.',
    'num.times-tables.use.tiles.rows': 'Reihen',
    'num.times-tables.use.tiles.tiles': 'Platten',
    'num.times-tables.use.gardener.who': 'Gärtner EFZ',
    'num.times-tables.use.gardener.said':
      'Ein Gärtner setzt Salatsetzlinge in ein Beet mit 6 Reihen zu je 9 Pflanzen. Er braucht {eq} Setzlinge.',
    'num.times-tables.use.cook.who': 'Koch EFZ',
    'num.times-tables.use.cook.said':
      'Ein Koch verteilt 48 Ravioli gleichmässig auf 6 Teller. Auf jeden Teller kommen {eq} Ravioli.',
  },
  'fr-CH': {
    'num.mul.idea.lesson.explain': `Sur {groups} assiettes, il y a chaque fois {each} fraises. Additionne${NBSP}: {sum}. En plus court${NBSP}: {fact}. On dit «${NNBSP}{groups} fois {each}${NNBSP}»${NBSP}: {groups} groupes de {each}.`,
    'num.div.idea.lesson.share': `{a} fraises pour {d} enfants${NBSP}: donne une fraise à chaque enfant, puis encore une, jusqu’à ce qu’il n’en reste plus. Chaque enfant en a {q}. C’est partager${NBSP}: {eq}.`,
    'num.div.idea.lesson.group': `Ou bien mets toujours {d} fraises sur une assiette${NBSP}: tu remplis {q} assiettes. C’est faire des groupes. Ici aussi, {eq}.`,
    'num.div.facts.lesson.explain': `{div} demande${NBSP}: combien de fois {d} va-t-il dans {a}${NNBSP}? Pense à la multiplication${NBSP}: {think}. Tu sais que {fact}, donc {eq}. La multiplication sert aussi de preuve.`,
    'num.mul.tens.lesson.explain':
      '{T}, ce sont {m} dizaines. {k} fois {m} dizaines, cela fait {s} dizaines, car {small}. {s} dizaines, cela fait {p}. Donc {eq}.',
    'num.mul.facts.lesson.dot-field': `{fact}, c’est {rows} rangées de {cols} points. Les {anchor} premières rangées sont faciles${NBSP}: {first}. Il reste {rest} rangées${NBSP}: {second}. Ensemble${NBSP}: {sum}.`,
    'num.mul.facts.lesson.dot-field-minus': `Pour {fact}, le livret de 10 aide${NBSP}: 10 rangées de {cols} points, c’est {ten}. Il y a une rangée de trop${NBSP}: {eq}.`,

    'num.times-tables.summary.h-idea': 'Multiplier, c’est faire des groupes égaux',
    'num.times-tables.summary.idea': `{fact}, c’est {groups} groupes de {each}. En addition${NBSP}: {sum}.`,
    'num.times-tables.summary.idea-caption': `{groups} assiettes de {each}${NBSP}: {eq}`,
    'num.times-tables.summary.h-facts': 'Les livrets',
    'num.times-tables.summary.swap': `Calcul permuté${NBSP}: si tu échanges les facteurs, le résultat reste le même.`,
    'num.times-tables.summary.core': `Les calculs de base, tu les sais vite${NBSP}: fois 1, fois 2 (doubler), fois 10 (dizaines), fois 5 (la moitié de fois 10) et les nombres carrés comme {square}.`,
    'num.times-tables.summary.derive': `Les calculs difficiles se déduisent des calculs de base. {fact}${NBSP}: {first} et {second}, ensemble {sum}.`,
    'num.times-tables.summary.h-div': 'Diviser',
    'num.times-tables.summary.share-group': `Partager${NBSP}: {a} fraises pour {d} enfants, chacun en reçoit {q}. Faire des groupes${NBSP}: toujours {d} sur une assiette, cela fait {q} assiettes. Dans les deux cas, on divise${NBSP}: {div}.`,
    'num.times-tables.summary.inverse': `Diviser, c’est l’inverse de multiplier. Pour {div}, pense à la multiplication${NBSP}: {mul}.`,
    'num.times-tables.summary.h-tens': 'Le livret des dizaines',
    'num.times-tables.summary.tens': `Calcule en dizaines${NBSP}: {T}, ce sont {m} dizaines. {k} fois {m} dizaines, cela fait {s} dizaines, donc {p}. Cela aide aussi pour {hidden}${NBSP}: {hs} dizaines, cela fait {hp}.`,
    'num.times-tables.summary.word.factor': 'facteur, produit',
    'num.times-tables.summary.meaning.factor':
      'Dans {eq}, {a} et {b} sont les facteurs, {p} est le produit.',
    'num.times-tables.summary.word.core': 'calcul de base',
    'num.times-tables.summary.meaning.core': `Une multiplication que tu sais vite${NBSP}: fois 1, 2, 5, 10 et les nombres carrés.`,
    'num.times-tables.summary.word.swap': 'calcul permuté',
    'num.times-tables.summary.meaning.swap': `Les mêmes facteurs, échangés${NBSP}: {a} et {b}. Le résultat est le même.`,
    'num.times-tables.summary.word.inverse': 'calcul inverse',
    'num.times-tables.summary.meaning.inverse': `La multiplication qui va avec une division${NBSP}: {div} va avec {mul}.`,
    'num.times-tables.summary.word.share': 'partager',
    'num.times-tables.summary.meaning.share':
      'Partager équitablement. On cherche combien chacun reçoit.',
    'num.times-tables.summary.word.group': 'faire des groupes',
    'num.times-tables.summary.meaning.group':
      'Faire des groupes égaux. On cherche combien il y a de groupes.',

    'num.times-tables.use.eggs.who': 'En faisant les courses',
    'num.times-tables.use.eggs.said':
      'Pour un brunch, une famille achète 4 boîtes de 6 œufs. Cela fait {eq} œufs.',
    'num.times-tables.use.eggs.boxes': 'Boîtes',
    'num.times-tables.use.eggs.eggs': 'Œufs',
    'num.times-tables.use.party.who': 'À une fête d’anniversaire',
    'num.times-tables.use.party.said':
      '24 biscuits sont partagés équitablement entre 6 enfants. Chaque enfant reçoit {eq} biscuits.',
    'num.times-tables.use.tiles.who': 'Carreleuse CFC',
    'num.times-tables.use.tiles.said': `Un sol est couvert de 7 rangées de 8 carreaux. La carreleuse ne compte pas chaque carreau un par un${NBSP}: elle calcule {eq} carreaux.`,
    'num.times-tables.use.tiles.rows': 'Rangées',
    'num.times-tables.use.tiles.tiles': 'Carreaux',
    'num.times-tables.use.gardener.who': 'Horticulteur CFC',
    'num.times-tables.use.gardener.said':
      'Un horticulteur plante des plantons de salade dans une plate-bande de 6 rangées de 9 plantes. Il lui faut {eq} plantons.',
    'num.times-tables.use.cook.who': 'Cuisinier CFC',
    'num.times-tables.use.cook.said':
      'Un cuisinier répartit 48 raviolis de manière égale sur 6 assiettes. Chaque assiette reçoit {eq} raviolis.',
  },
  'it-CH': {
    'num.mul.idea.lesson.explain':
      'Su {groups} piatti ci sono {each} fragole ciascuno. Addiziona: {sum}. Più corto: {fact}. Si dice «{groups} per {each}»: {groups} gruppi da {each}.',
    'num.div.idea.lesson.share':
      '{a} fragole per {d} bambini: dai una fragola a ogni bambino, poi ancora una, finché non ne resta più nessuna. Ogni bambino ne ha {q}. Questo è distribuire: {eq}.',
    'num.div.idea.lesson.group':
      'Oppure metti sempre {d} fragole su un piatto: riempi {q} piatti. Questo è raggruppare. Anche qui vale {eq}.',
    'num.div.facts.lesson.explain':
      '{div} chiede: quante volte sta {d} in {a}? Pensa alla moltiplicazione: {think}. Sai che {fact}, quindi {eq}. La moltiplicazione serve anche come prova.',
    'num.mul.tens.lesson.explain':
      '{T} sono {m} decine. {k} per {m} decine fa {s} decine, perché {small}. {s} decine sono {p}. Quindi {eq}.',
    'num.mul.facts.lesson.dot-field':
      '{fact} vuol dire {rows} righe da {cols} punti. Le prime {anchor} righe sono facili: {first}. Poi vengono altre {rest} righe: {second}. Insieme: {sum}.',
    'num.mul.facts.lesson.dot-field-minus':
      'Per {fact} aiuta la tabellina del 10: 10 righe da {cols} punti sono {ten}. C’è una riga di troppo: {eq}.',

    'num.times-tables.summary.h-idea': 'Moltiplicare vuol dire: gruppi uguali',
    'num.times-tables.summary.idea':
      '{fact} vuol dire: {groups} gruppi da {each}. Come addizione: {sum}.',
    'num.times-tables.summary.idea-caption': '{groups} piatti da {each}: {eq}',
    'num.times-tables.summary.h-facts': 'Le tabelline',
    'num.times-tables.summary.swap':
      'Calcolo scambiato: se scambi i fattori, il risultato non cambia.',
    'num.times-tables.summary.core':
      'I calcoli di base li sai in fretta: per 1, per 2 (raddoppiare), per 10 (decine), per 5 (la metà di per 10) e i numeri quadrati come {square}.',
    'num.times-tables.summary.derive':
      'I calcoli difficili si ricavano dai calcoli di base. {fact}: {first} e {second}, insieme {sum}.',
    'num.times-tables.summary.h-div': 'Dividere',
    'num.times-tables.summary.share-group':
      'Distribuire: {a} fragole per {d} bambini, ognuno ne riceve {q}. Raggruppare: sempre {d} su un piatto, sono {q} piatti. In tutti e due i casi si divide: {div}.',
    'num.times-tables.summary.inverse':
      'Dividere è l’operazione inversa del moltiplicare. Per {div} pensa alla moltiplicazione: {mul}.',
    'num.times-tables.summary.h-tens': 'La tabellina delle decine',
    'num.times-tables.summary.tens':
      'Calcola in decine: {T} sono {m} decine. {k} per {m} decine fa {s} decine, quindi {p}. Aiuta anche per {hidden}: {hs} decine sono {hp}.',
    'num.times-tables.summary.word.factor': 'fattore, prodotto',
    'num.times-tables.summary.meaning.factor':
      'In {eq}, {a} e {b} sono i fattori, {p} è il prodotto.',
    'num.times-tables.summary.word.core': 'calcolo di base',
    'num.times-tables.summary.meaning.core':
      'Una moltiplicazione che sai in fretta: per 1, 2, 5, 10 e i numeri quadrati.',
    'num.times-tables.summary.word.swap': 'calcolo scambiato',
    'num.times-tables.summary.meaning.swap':
      'Gli stessi fattori, scambiati: {a} e {b}. Il risultato è lo stesso.',
    'num.times-tables.summary.word.inverse': 'operazione inversa',
    'num.times-tables.summary.meaning.inverse':
      'La moltiplicazione che va con una divisione: {div} va con {mul}.',
    'num.times-tables.summary.word.share': 'distribuire',
    'num.times-tables.summary.meaning.share':
      'Distribuire in parti uguali. Si cerca quanto riceve ognuno.',
    'num.times-tables.summary.word.group': 'raggruppare',
    'num.times-tables.summary.meaning.group':
      'Formare gruppi uguali. Si cerca quanti gruppi ci sono.',

    'num.times-tables.use.eggs.who': 'Facendo la spesa',
    'num.times-tables.use.eggs.said':
      'Per un brunch una famiglia compra 4 scatole da 6 uova. Sono {eq} uova.',
    'num.times-tables.use.eggs.boxes': 'Scatole',
    'num.times-tables.use.eggs.eggs': 'Uova',
    'num.times-tables.use.party.who': 'A una festa di compleanno',
    'num.times-tables.use.party.said':
      '24 biscotti vengono distribuiti in parti uguali a 6 bambini. Ogni bambino riceve {eq} biscotti.',
    'num.times-tables.use.tiles.who': 'Piastrellista AFC',
    'num.times-tables.use.tiles.said':
      'Un pavimento è coperto da 7 file di 8 piastrelle. La piastrellista non conta le piastrelle una per una: calcola {eq} piastrelle.',
    'num.times-tables.use.tiles.rows': 'File',
    'num.times-tables.use.tiles.tiles': 'Piastrelle',
    'num.times-tables.use.gardener.who': 'Giardiniere AFC',
    'num.times-tables.use.gardener.said':
      'Un giardiniere pianta piantine di insalata in un’aiuola con 6 file da 9 piante. Gli servono {eq} piantine.',
    'num.times-tables.use.cook.who': 'Cuoco AFC',
    'num.times-tables.use.cook.said':
      'Un cuoco distribuisce 48 ravioli in parti uguali su 6 piatti. Su ogni piatto vanno {eq} ravioli.',
  },
  en: {
    'num.mul.idea.lesson.explain':
      'There are {each} strawberries on each of {groups} plates. Add them up: {sum}. Shorter: {fact}. We say "{groups} times {each}": {groups} groups of {each}.',
    'num.div.idea.lesson.share':
      '{a} strawberries for {d} children: give each child one, then one more, until none are left. Each child has {q}. That is sharing: {eq}.',
    'num.div.idea.lesson.group':
      'Or put {d} strawberries on each plate: you fill {q} plates. That is grouping. Again {eq}.',
    'num.div.facts.lesson.explain':
      '{div} asks: how many times does {d} go into {a}? Think of the multiplication: {think}. You know {fact}, so {eq}. The multiplication is also the check.',
    'num.mul.tens.lesson.explain':
      '{T} is {m} tens. {k} times {m} tens is {s} tens, because {small}. {s} tens are {p}. So {eq}.',
    'num.mul.facts.lesson.dot-field':
      '{fact} means {rows} rows of {cols} dots. The first {anchor} rows are easy: {first}. Then {rest} more rows: {second}. Together: {sum}.',
    'num.mul.facts.lesson.dot-field-minus':
      'For {fact}, the ten times table helps: 10 rows of {cols} dots are {ten}. That is one row too many: {eq}.',

    'num.times-tables.summary.h-idea': 'Multiplying means equal groups',
    'num.times-tables.summary.idea':
      '{fact} means {groups} groups of {each}. As an addition: {sum}.',
    'num.times-tables.summary.idea-caption': '{groups} plates of {each}: {eq}',
    'num.times-tables.summary.h-facts': 'The times tables',
    'num.times-tables.summary.swap':
      'Swap rule: if you swap the factors, the result stays the same.',
    'num.times-tables.summary.core':
      'You know the core facts quickly: times 1, times 2 (doubling), times 10 (tens), times 5 (half of times 10) and square numbers like {square}.',
    'num.times-tables.summary.derive':
      'Hard facts come from core facts. {fact}: {first} and {second}, together {sum}.',
    'num.times-tables.summary.h-div': 'Dividing',
    'num.times-tables.summary.share-group':
      'Sharing: {a} strawberries for {d} children, each gets {q}. Grouping: always {d} on a plate, that makes {q} plates. Both are division: {div}.',
    'num.times-tables.summary.inverse':
      'Dividing is the inverse of multiplying. For {div}, think of the multiplication: {mul}.',
    'num.times-tables.summary.h-tens': 'Tens facts',
    'num.times-tables.summary.tens':
      'Work in tens: {T} is {m} tens. {k} times {m} tens is {s} tens, so {p}. It also helps with {hidden}: {hs} tens are {hp}.',
    'num.times-tables.summary.word.factor': 'factor, product',
    'num.times-tables.summary.meaning.factor':
      'In {eq}, {a} and {b} are the factors and {p} is the product.',
    'num.times-tables.summary.word.core': 'core fact',
    'num.times-tables.summary.meaning.core':
      'A product you know quickly: times 1, 2, 5, 10 and the square numbers.',
    'num.times-tables.summary.word.swap': 'swap fact',
    'num.times-tables.summary.meaning.swap':
      'The same factors, swapped: {a} and {b}. The result is the same.',
    'num.times-tables.summary.word.inverse': 'inverse fact',
    'num.times-tables.summary.meaning.inverse':
      'The multiplication that belongs to a division: {div} goes with {mul}.',
    'num.times-tables.summary.word.share': 'share',
    'num.times-tables.summary.meaning.share':
      'Share out fairly. The question is how many each one gets.',
    'num.times-tables.summary.word.group': 'group',
    'num.times-tables.summary.meaning.group':
      'Make equal groups. The question is how many groups there are.',

    'num.times-tables.use.eggs.who': 'Shopping',
    'num.times-tables.use.eggs.said':
      'For a brunch, a family buys 4 boxes of 6 eggs. That is {eq} eggs.',
    'num.times-tables.use.eggs.boxes': 'Boxes',
    'num.times-tables.use.eggs.eggs': 'Eggs',
    'num.times-tables.use.party.who': 'At a birthday party',
    'num.times-tables.use.party.said':
      '24 biscuits are shared fairly among 6 children. Each child gets {eq} biscuits.',
    'num.times-tables.use.tiles.who': 'A tiler (EFZ)',
    'num.times-tables.use.tiles.said':
      'A floor is laid with 7 rows of 8 tiles. The tiler does not count each tile: she works out {eq} tiles.',
    'num.times-tables.use.tiles.rows': 'Rows',
    'num.times-tables.use.tiles.tiles': 'Tiles',
    'num.times-tables.use.gardener.who': 'A gardener (EFZ)',
    'num.times-tables.use.gardener.said':
      'A gardener plants lettuce seedlings in a bed with 6 rows of 9 plants. He needs {eq} seedlings.',
    'num.times-tables.use.cook.who': 'A cook (EFZ)',
    'num.times-tables.use.cook.said':
      'A cook shares 48 ravioli equally among 6 plates. Each plate gets {eq} ravioli.',
  },
  rm: {
    'num.mul.idea.lesson.explain':
      'Sin {groups} tagliers èn mintgamai {each} frajas. Fa la summa: {sum}. Pli curt: {fact}. Ins di «{groups} giadas {each}»: {groups} gruppas da {each}.',
    'num.div.idea.lesson.share':
      '{a} frajas per {d} uffants: Dà a mintga uffant ina, lura anc ina, fin ch’i na resta nagina pli. Mintga uffant ha {q}. Quai è distribuir: {eq}.',
    'num.div.idea.lesson.group':
      'U metta adina {d} frajas sin in taglier: Ti emplenas {q} tagliers. Quai è gruppar. Era qua vala {eq}.',
    'num.div.facts.lesson.explain':
      '{div} dumonda: quantas giadas va {d} en {a}? Pensa a la multiplicaziun: {think}. Ti sas {fact}, pia {eq}. La multiplicaziun è era la cumprova.',
    'num.mul.tens.lesson.explain':
      '{T} èn {m} dieschers. {k} giadas {m} dieschers èn {s} dieschers, perquai che {small}. {s} dieschers èn {p}. Pia {eq}.',
    'num.mul.facts.lesson.dot-field':
      '{fact} munta {rows} retschas da {cols} puncts. Las emprimas {anchor} retschas èn simplas: {first}. Lura vegnan anc {rest} retschas: {second}. Ensemen: {sum}.',
    'num.mul.facts.lesson.dot-field-minus':
      'Tar {fact} gida la tabella dal 10: 10 retschas da {cols} puncts èn {ten}. Ina retscha è memia bler: {eq}.',

    'num.times-tables.summary.h-idea': 'Multiplitgar munta: gruppas tuttina grondas',
    'num.times-tables.summary.idea':
      '{fact} munta: {groups} gruppas da {each}. Sco adiziun: {sum}.',
    'num.times-tables.summary.idea-caption': '{groups} tagliers da {each}: {eq}',
    'num.times-tables.summary.h-facts': 'La tabella da multiplicar',
    'num.times-tables.summary.swap':
      'Quint barattà: Sche ti baratas ils facturs, resta il resultat il medem.',
    'num.times-tables.summary.core':
      'Ils quints da basa sas ti svelt: giadas 1, giadas 2 (dublar), giadas 10 (dieschers), giadas 5 (la mesadad da giadas 10) ed ils dumbers quadrats sco {square}.',
    'num.times-tables.summary.derive':
      'Quints difficils deduceschas ti da quints da basa. {fact}: {first} e {second}, ensemen {sum}.',
    'num.times-tables.summary.h-div': 'Divider',
    'num.times-tables.summary.share-group':
      'Distribuir: {a} frajas per {d} uffants, mintgin survegn {q}. Gruppar: adina {d} sin in taglier, quai dat {q} tagliers. Omadus è divider: {div}.',
    'num.times-tables.summary.inverse':
      'Divider è l’invers da multiplitgar. Pensa tar {div} a la multiplicaziun: {mul}.',
    'num.times-tables.summary.h-tens': 'La tabella dals diesch',
    'num.times-tables.summary.tens':
      'Quinta en dieschers: {T} èn {m} dieschers. {k} giadas {m} dieschers èn {s} dieschers, pia {p}. Quai gida era tar {hidden}: {hs} dieschers èn {hp}.',
    'num.times-tables.summary.word.factor': 'factur, product',
    'num.times-tables.summary.meaning.factor':
      'En {eq} èn {a} e {b} ils facturs, {p} è il product.',
    'num.times-tables.summary.word.core': 'quint da basa',
    'num.times-tables.summary.meaning.core':
      'Ina multiplicaziun che ti sas svelt: giadas 1, 2, 5, 10 ed ils dumbers quadrats.',
    'num.times-tables.summary.word.swap': 'quint barattà',
    'num.times-tables.summary.meaning.swap':
      'Ils medems facturs, barattads: {a} e {b}. Il resultat è il medem.',
    'num.times-tables.summary.word.inverse': 'quint invers',
    'num.times-tables.summary.meaning.inverse':
      'La multiplicaziun che tutga tar ina divisiun: {div} tutga tar {mul}.',
    'num.times-tables.summary.word.share': 'distribuir',
    'num.times-tables.summary.meaning.share':
      'Partir gist. Ins tschertga quant che mintgin survegn.',
    'num.times-tables.summary.word.group': 'gruppar',
    'num.times-tables.summary.meaning.group':
      'Furmar gruppas tuttina grondas. Ins tschertga quantas gruppas ch’i dat.',

    'num.times-tables.use.eggs.who': 'Cun far cumpras',
    'num.times-tables.use.eggs.said':
      'Per in brunch cumpra ina famiglia 4 scatlas cun mintgamai 6 ovs. Quai èn {eq} ovs.',
    'num.times-tables.use.eggs.boxes': 'Scatlas',
    'num.times-tables.use.eggs.eggs': 'Ovs',
    'num.times-tables.use.party.who': 'A la festa da naschientscha',
    'num.times-tables.use.party.said':
      '24 biscuits vegnan partids gist sin 6 uffants. Mintga uffant survegn {eq} biscuits.',
    'num.times-tables.use.tiles.who': 'Plattista EFZ',
    'num.times-tables.use.tiles.said':
      'In plaun è cuvert cun 7 retschas da 8 plattas. La plattista na dumbra betg mintga platta per sai, ella quinta {eq} plattas.',
    'num.times-tables.use.tiles.rows': 'Retschas',
    'num.times-tables.use.tiles.tiles': 'Plattas',
    'num.times-tables.use.gardener.who': 'Giardinier EFZ',
    'num.times-tables.use.gardener.said':
      'In giardinier planta plantinas da salata en in èr cun 6 retschas da 9 plantas. El dovra {eq} plantinas.',
    'num.times-tables.use.cook.who': 'Cuschinier EFZ',
    'num.times-tables.use.cook.said':
      'In cuschinier parta 48 ravioli gist sin 6 tagliers. Sin mintga taglier van {eq} ravioli.',
  },
}
