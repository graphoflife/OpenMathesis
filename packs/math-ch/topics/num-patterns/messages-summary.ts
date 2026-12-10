/** Messages of the summary and the "Wozu?" cards of num.patterns. Romansh is AI-written and unreviewed (G4). */
import type { Messages } from '@openmathesis/pack-sdk'
import { NBSP, NNBSP } from '@openmathesis/pack-sdk'

export const summaryMessages: Messages = {
  'de-CH': {
    'num.patterns.summary.walls': 'Zahlenmauern',
    'num.patterns.summary.wall-rule':
      'Jeder Stein ist die Summe der zwei Steine darunter: 3 und 5 ergeben 8. Nach oben addierst du, nach unten subtrahierst du.',
    'num.patterns.summary.knobel':
      'Knobelmauer: Der mittlere Stein unten zählt für den obersten Stein doppelt. Probiere eine Zahl und verbessere sie.',
    'num.patterns.summary.sequences': 'Zahlenfolgen',
    'num.patterns.summary.jumps':
      'Schreibe die Sprünge zwischen die Zahlen. Sind sie gleich, geht es gleich weiter. Prüfe jeden Sprung, nicht nur den ersten.',
    'num.patterns.summary.triangles': 'Rechendreiecke',
    'num.patterns.summary.triangle-rule':
      'In jedem Aussenfeld steht die Summe der zwei Innenfelder an dieser Seite. Jedes Innenfeld liegt an zwei Seiten.',
    'num.patterns.summary.operative': 'Schöne Päckchen',
    'num.patterns.summary.line-to-line':
      'Vergleiche von Zeile zu Zeile: Was bleibt, was ändert sich? Wird eine Zahl um 1 grösser, wird bei Plus auch das Ergebnis um 1 grösser.',
    'num.patterns.summary.word.wall': 'Zahlenmauer',
    'num.patterns.summary.meaning.wall':
      'Steine in Reihen. Jeder Stein ist die Summe der zwei darunter.',
    'num.patterns.summary.word.sequence': 'Zahlenfolge',
    'num.patterns.summary.meaning.sequence':
      'Zahlen in einer Reihe, die nach einer Regel weitergehen. Der Sprung ist der Schritt von einer Zahl zur nächsten.',
    'num.patterns.summary.word.triangle': 'Rechendreieck',
    'num.patterns.summary.meaning.triangle':
      'Drei Innenfelder und drei Aussenfelder. Aussen steht die Summe der zwei Innenfelder daneben.',
    'num.patterns.summary.word.operative': 'Schönes Päckchen',
    'num.patterns.summary.meaning.operative':
      'Aufgaben untereinander, deren Zahlen sich nach einer Regel ändern.',
    'num.patterns.summary.word.odd': 'Störenfried',
    'num.patterns.summary.meaning.odd': 'Die Aufgabe, die nicht zum Muster passt.',
    'num.patterns.use.houses.who': 'Auf dem Weg zu einer Freundin',
    'num.patterns.use.houses.said':
      'Auf einer Strassenseite haben die Häuser ungerade Nummern: 1, 3, 5, 7 und so weiter. Wer zur Nummer 17 will, zählt in Zweiersprüngen weiter.',
    'num.patterns.use.bus.who': 'Beim Warten auf den Bus',
    'num.patterns.use.bus.said':
      'Viele Busse und Postautos fahren im Takt, zum Beispiel alle 15 Minuten: um 7.05, 7.20, 7.35 und 7.50 Uhr. Der nächste fährt 15 Minuten später, um 8.05 Uhr.',
    'num.patterns.use.joiner.who': 'Eine Schreinerin EFZ',
    'num.patterns.use.joiner.said':
      'Sie bohrt in eine Schrankwand eine Reihe Löcher für Tablarträger, alle im gleichen Abstand, zum Beispiel alle 32 mm. Jedes Loch liegt einen gleichen Sprung weiter.',
    'num.patterns.use.gardener.who': 'Ein Gärtner EFZ',
    'num.patterns.use.gardener.said':
      'Er pflanzt eine Hecke, zum Beispiel alle 50 cm eine Pflanze: bei 0, 50, 100 cm und so weiter. Für ein Beet von 3 m braucht er 7 Pflanzen, denn auch bei 0 cm steht eine.',
    'num.patterns.use.algebra.who': 'Später in der Oberstufe',
    'num.patterns.use.algebra.said':
      'Zahlenmauern und Päckchen sind vor allem ein Schritt zur späteren Mathematik. Eine Mauer mit 3, x und 5 unten und 20 oben ist eine Gleichung: 3 + x + x + 5 = 20, also ist x = 6.',
  },
  'fr-CH': {
    'num.patterns.summary.walls': 'Murs de nombres',
    'num.patterns.summary.wall-rule': `Chaque brique est la somme des deux briques en dessous${NBSP}: 3 et 5 donnent 8. Vers le haut, tu additionnes${NBSP}; vers le bas, tu soustrais.`,
    'num.patterns.summary.knobel': `Mur casse-tête${NBSP}: la brique du milieu en bas compte deux fois pour la brique du haut. Essaie un nombre et ajuste-le.`,
    'num.patterns.summary.sequences': 'Suites de nombres',
    'num.patterns.summary.jumps':
      'Écris les sauts entre les nombres. S’ils sont pareils, la suite continue pareil. Vérifie chaque saut, pas seulement le premier.',
    'num.patterns.summary.triangles': 'Triangles de calcul',
    'num.patterns.summary.triangle-rule':
      'Chaque case extérieure contient la somme des deux cases intérieures de son côté. Chaque case intérieure touche deux côtés.',
    'num.patterns.summary.operative': 'Séries de calculs',
    'num.patterns.summary.line-to-line': `Compare d’une ligne à l’autre${NBSP}: qu’est-ce qui reste, qu’est-ce qui change${NNBSP}? Avec plus, si un nombre augmente de 1, le résultat augmente aussi de 1.`,
    'num.patterns.summary.word.wall': 'Mur de nombres',
    'num.patterns.summary.meaning.wall':
      'Des briques en rangées. Chaque brique est la somme des deux briques en dessous.',
    'num.patterns.summary.word.sequence': 'Suite de nombres',
    'num.patterns.summary.meaning.sequence':
      'Des nombres à la file qui continuent selon une règle. Le saut est le pas d’un nombre au suivant.',
    'num.patterns.summary.word.triangle': 'Triangle de calcul',
    'num.patterns.summary.meaning.triangle':
      'Trois cases intérieures et trois cases extérieures. Dehors, il y a la somme des deux cases intérieures d’à côté.',
    'num.patterns.summary.word.operative': 'Série de calculs',
    'num.patterns.summary.meaning.operative':
      'Des calculs les uns sous les autres, dont les nombres changent selon une règle.',
    'num.patterns.summary.word.odd': 'Intrus',
    'num.patterns.summary.meaning.odd': 'Le calcul qui ne suit pas la régularité.',
    'num.patterns.use.houses.who': 'En allant chez une amie',
    'num.patterns.use.houses.said': `D’un côté de la rue, les maisons ont des numéros impairs${NBSP}: 1, 3, 5, 7 et ainsi de suite. Pour trouver le numéro 17, on compte par sauts de 2.`,
    'num.patterns.use.bus.who': 'En attendant le bus',
    'num.patterns.use.bus.said': `Beaucoup de bus et de cars postaux roulent à la cadence, par exemple toutes les 15 minutes${NBSP}: à 7 h 05, 7 h 20, 7 h 35 et 7 h 50. Le suivant part 15 minutes plus tard, à 8 h 05.`,
    'num.patterns.use.joiner.who': 'Une ébéniste CFC',
    'num.patterns.use.joiner.said':
      'Elle perce dans une paroi d’armoire une rangée de trous pour les taquets d’étagère, tous à la même distance, par exemple tous les 32 mm. Chaque trou se trouve un même saut plus loin.',
    'num.patterns.use.gardener.who': 'Un horticulteur CFC',
    'num.patterns.use.gardener.said': `Il plante une haie, par exemple une plante tous les 50 cm${NBSP}: à 0, 50, 100 cm et ainsi de suite. Pour une plate-bande de 3 m, il lui faut 7 plantes, car il y en a aussi une à 0 cm.`,
    'num.patterns.use.algebra.who': 'Plus tard, au secondaire',
    'num.patterns.use.algebra.said': `Les murs de nombres et les séries de calculs préparent surtout les mathématiques de plus tard. Un mur avec 3, x et 5 en bas et 20 en haut est une équation${NBSP}: 3 + x + x + 5 = 20, donc x = 6.`,
  },
  'it-CH': {
    'num.patterns.summary.walls': 'Muri di numeri',
    'num.patterns.summary.wall-rule':
      'Ogni mattone è la somma dei due mattoni sotto: 3 e 5 danno 8. Verso l’alto addizioni, verso il basso sottrai.',
    'num.patterns.summary.knobel':
      'Muro rompicapo: il mattone di mezzo in basso conta due volte per il mattone in cima. Prova un numero e correggilo.',
    'num.patterns.summary.sequences': 'Successioni di numeri',
    'num.patterns.summary.jumps':
      'Scrivi i salti tra i numeri. Se sono uguali, si continua allo stesso modo. Controlla ogni salto, non solo il primo.',
    'num.patterns.summary.triangles': 'Triangoli di calcolo',
    'num.patterns.summary.triangle-rule':
      'Ogni casella esterna contiene la somma delle due caselle interne del suo lato. Ogni casella interna sta su due lati.',
    'num.patterns.summary.operative': 'Serie di calcoli',
    'num.patterns.summary.line-to-line':
      'Confronta da una riga all’altra: che cosa resta, che cosa cambia? Con il più, se un numero aumenta di 1, anche il risultato aumenta di 1.',
    'num.patterns.summary.word.wall': 'Muro di numeri',
    'num.patterns.summary.meaning.wall':
      'Mattoni in file. Ogni mattone è la somma dei due mattoni sotto.',
    'num.patterns.summary.word.sequence': 'Successione di numeri',
    'num.patterns.summary.meaning.sequence':
      'Numeri in fila che continuano secondo una regola. Il salto è il passo da un numero al successivo.',
    'num.patterns.summary.word.triangle': 'Triangolo di calcolo',
    'num.patterns.summary.meaning.triangle':
      'Tre caselle interne e tre caselle esterne. Fuori c’è la somma delle due caselle interne accanto.',
    'num.patterns.summary.word.operative': 'Serie di calcoli',
    'num.patterns.summary.meaning.operative':
      'Calcoli uno sotto l’altro, i cui numeri cambiano secondo una regola.',
    'num.patterns.summary.word.odd': 'Intruso',
    'num.patterns.summary.meaning.odd': 'Il calcolo che non segue la regolarità.',
    'num.patterns.use.houses.who': 'Andando da un’amica',
    'num.patterns.use.houses.said':
      'Su un lato della strada le case hanno numeri dispari: 1, 3, 5, 7 e così via. Chi cerca il numero 17 conta a salti di 2.',
    'num.patterns.use.bus.who': 'Aspettando l’autobus',
    'num.patterns.use.bus.said':
      'Molti autobus e autopostali viaggiano con orario cadenzato, per esempio ogni 15 minuti: alle 7.05, 7.20, 7.35 e 7.50. Il prossimo parte 15 minuti dopo, alle 8.05.',
    'num.patterns.use.joiner.who': 'Una falegname AFC',
    'num.patterns.use.joiner.said':
      'Fora nella parete di un armadio una fila di buchi per i reggiripiani, tutti alla stessa distanza, per esempio ogni 32 mm. Ogni buco si trova un salto uguale più in là.',
    'num.patterns.use.gardener.who': 'Un giardiniere AFC',
    'num.patterns.use.gardener.said':
      'Pianta una siepe, per esempio una pianta ogni 50 cm: a 0, 50, 100 cm e così via. Per un’aiuola di 3 m gli servono 7 piante, perché ce n’è una anche a 0 cm.',
    'num.patterns.use.algebra.who': 'Più avanti, alla scuola media',
    'num.patterns.use.algebra.said':
      'I muri di numeri e le serie di calcoli preparano soprattutto la matematica di più avanti. Un muro con 3, x e 5 in basso e 20 in cima è un’equazione: 3 + x + x + 5 = 20, quindi x = 6.',
  },
  en: {
    'num.patterns.summary.walls': 'Number walls',
    'num.patterns.summary.wall-rule':
      'Each brick is the sum of the two bricks below it: 3 and 5 make 8. Going up, you add; going down, you subtract.',
    'num.patterns.summary.knobel':
      'Puzzle wall: the middle brick at the bottom counts twice for the top brick. Try a number and improve it.',
    'num.patterns.summary.sequences': 'Number sequences',
    'num.patterns.summary.jumps':
      'Write the jumps between the numbers. If they are the same, it goes on the same way. Check every jump, not only the first.',
    'num.patterns.summary.triangles': 'Arithmetic triangles',
    'num.patterns.summary.triangle-rule':
      'Each outer box holds the sum of the two inner fields on its side. Each inner field lies on two sides.',
    'num.patterns.summary.operative': 'Pattern columns',
    'num.patterns.summary.line-to-line':
      'Compare from line to line: what stays, what changes? With plus, if one number grows by 1, the result grows by 1 too.',
    'num.patterns.summary.word.wall': 'Number wall',
    'num.patterns.summary.meaning.wall':
      'Bricks in rows. Each brick is the sum of the two bricks below it.',
    'num.patterns.summary.word.sequence': 'Number sequence',
    'num.patterns.summary.meaning.sequence':
      'Numbers in a row that go on by a rule. The jump is the step from one number to the next.',
    'num.patterns.summary.word.triangle': 'Arithmetic triangle',
    'num.patterns.summary.meaning.triangle':
      'Three inner fields and three outer boxes. Outside is the sum of the two inner fields next to it.',
    'num.patterns.summary.word.operative': 'Pattern column',
    'num.patterns.summary.meaning.operative':
      'Tasks written one below the other, whose numbers change by a rule.',
    'num.patterns.summary.word.odd': 'Odd one out',
    'num.patterns.summary.meaning.odd': 'The task that does not fit the pattern.',
    'num.patterns.use.houses.who': 'On the way to a friend',
    'num.patterns.use.houses.said':
      'On one side of a street the houses have odd numbers: 1, 3, 5, 7 and so on. To find number 17, you count on in jumps of 2.',
    'num.patterns.use.bus.who': 'Waiting for the bus',
    'num.patterns.use.bus.said':
      'Many buses and post buses run on a regular timetable, for example every 15 minutes: at 7:05, 7:20, 7:35 and 7:50. The next one leaves 15 minutes later, at 8:05.',
    'num.patterns.use.joiner.who': 'A cabinet maker (Schreinerin EFZ)',
    'num.patterns.use.joiner.said':
      'She drills a row of holes for shelf supports into the side of a cupboard, all the same distance apart, for example every 32 mm. Each hole is one equal jump further on.',
    'num.patterns.use.gardener.who': 'A gardener (Gärtner EFZ)',
    'num.patterns.use.gardener.said':
      'He plants a hedge, for example one plant every 50 cm: at 0, 50, 100 cm and so on. For a bed of 3 m he needs 7 plants, because there is one at 0 cm too.',
    'num.patterns.use.algebra.who': 'Later, in lower secondary school',
    'num.patterns.use.algebra.said':
      'Number walls and pattern columns are mainly a step to later mathematics. A wall with 3, x and 5 at the bottom and 20 at the top is an equation: 3 + x + x + 5 = 20, so x = 6.',
  },
  rm: {
    'num.patterns.summary.walls': 'Mirs da dumbers',
    'num.patterns.summary.wall-rule':
      'Mintga crap è la summa dals dus craps sutvart: 3 e 5 dattan 8. Ensi fas ti plus, engiu fas ti minus.',
    'num.patterns.summary.knobel':
      'Mir da pensar: Il crap dal mez giusut dumbra dubel per il crap sisum. Emprova in dumber e meglieresch’el.',
    'num.patterns.summary.sequences': 'Successiuns da dumbers',
    'num.patterns.summary.jumps':
      'Scriva ils sigls tranter ils dumbers. Sch’els èn tuttina, va quai vinavant tuttina. Controllescha mintga sigl, betg mo l’emprim.',
    'num.patterns.summary.triangles': 'Triangels da quint',
    'num.patterns.summary.triangle-rule':
      'En mintga champ extern stat la summa dals dus champs interns da quella vart. Mintga champ intern è a duas varts.',
    'num.patterns.summary.operative': 'Serias da quints',
    'num.patterns.summary.line-to-line':
      'Cumpara da lingia a lingia: Tge resta, tge sa mida? Cun plus: Sch’in dumber daventa 1 pli grond, daventa er il resultat 1 pli grond.',
    'num.patterns.summary.word.wall': 'Mir da dumbers',
    'num.patterns.summary.meaning.wall':
      'Craps en retschas. Mintga crap è la summa dals dus craps sutvart.',
    'num.patterns.summary.word.sequence': 'Successiun da dumbers',
    'num.patterns.summary.meaning.sequence':
      'Dumbers en ina retscha che van vinavant tenor ina regla. Il sigl è il pass d’in dumber al proxim.',
    'num.patterns.summary.word.triangle': 'Triangel da quint',
    'num.patterns.summary.meaning.triangle':
      'Trais champs interns e trais champs externs. Ordadora stat la summa dals dus champs interns sper quai.',
    'num.patterns.summary.word.operative': 'Seria da quints',
    'num.patterns.summary.meaning.operative':
      'Quints in sut l’auter, dals quals ils dumbers sa midan tenor ina regla.',
    'num.patterns.summary.word.odd': 'Disturbader',
    'num.patterns.summary.meaning.odd': 'Il quint che na correspunda betg al muster.',
    'num.patterns.use.houses.who': 'Sin la via tar ina amia',
    'num.patterns.use.houses.said':
      'Sin ina vart da la via han las chasas numers impars: 1, 3, 5, 7 e uschia vinavant. Tgi che vul tar il numer 17, dumbra vinavant en sigls da 2.',
    'num.patterns.use.bus.who': 'Spetgond il bus',
    'num.patterns.use.bus.said':
      'Blers bus ed autos da posta van en il tact, per exempel mintga 15 minutas: a las 7.05, 7.20, 7.35 e 7.50. Il proxim parta 15 minutas pli tard, a las 8.05.',
    'num.patterns.use.joiner.who': 'Ina scrinera EFZ',
    'num.patterns.use.joiner.said':
      'Ella fora en ina paraid d’armari ina retscha da rutschs per purtaders da curuna, tuts en la medema distanza, per exempel mintga 32 mm. Mintga rutsch è in sigl tuttina grond pli lunsch.',
    'num.patterns.use.gardener.who': 'In giardinier EFZ',
    'num.patterns.use.gardener.said':
      'El planta ina saiv, per exempel mintga 50 cm ina planta: tar 0, 50, 100 cm e uschia vinavant. Per in èr da 3 m dovra el 7 plantas, perquai ch’i stat er ina tar 0 cm.',
    'num.patterns.use.algebra.who': 'Pli tard en il stgalim superiur',
    'num.patterns.use.algebra.said':
      'Mirs da dumbers e serias da quints èn surtut in pass a la matematica da pli tard. In mir cun 3, x e 5 giusut e 20 sisum è ina equaziun: 3 + x + x + 5 = 20, pia è x = 6.',
  },
}
