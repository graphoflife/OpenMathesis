/** Messages of the lessons of num.patterns. Romansh is AI-written and unreviewed (G4). */
import type { Messages } from '@openmathesis/pack-sdk'
import { NBSP } from '@openmathesis/pack-sdk'

export const lessonMessages: Messages = {
  'de-CH': {
    'num.walls.lesson.up':
      'Jeder Stein liegt auf zwei Steinen und ist so gross wie beide zusammen: {eq}. Nach oben addierst du.',
    'num.walls.lesson.down':
      'Fehlt ein Stein, rechnest du nach unten: Der oberste Stein 17 liegt auf 8 und wie viel? {eq}. Nach unten subtrahierst du.',
    'num.walls.lesson.knobel':
      'Bei einer Knobelmauer kennst du nur den obersten Stein und die zwei Steine unten aussen. Probiere für den mittleren Stein eine Zahl, rechne nach oben und verbessere sie.',
    'num.walls.lesson.twice':
      'Der mittlere Stein steckt in beiden Steinen der Mitte. Darum zählt er für den obersten Stein doppelt: {eq}. Ist oben 2 zu viel, machst du ihn um 1 kleiner.',
    'num.sequence.lesson.jumps':
      'Schreibe unter jede Lücke den Sprung: Von 3 zu 8 ist es +5, von 8 zu 13 auch. Sind alle Sprünge gleich, ist auch der nächste Sprung gleich.',
    'num.sequence.lesson.jumps.spoken':
      'Schreibe unter jede Lücke den Sprung: Von 3 zu 8 ist es plus 5, von 8 zu 13 auch. Sind alle Sprünge gleich, ist auch der nächste Sprung gleich.',
    'num.sequence.lesson.growing':
      'Prüfe jeden Sprung. Werden die Sprünge immer grösser, lass sie weiter wachsen: +1, +2, +3, +4, dann +5.',
    'num.sequence.lesson.growing.spoken':
      'Prüfe jeden Sprung. Werden die Sprünge immer grösser, lass sie weiter wachsen: plus 1, plus 2, plus 3, plus 4, dann plus 5.',
    'num.triangles.lesson.sides':
      'Jedes Aussenfeld zählt die Punkte der zwei Innenfelder an seiner Seite: 5 und 3 Punkte ergeben 8. Jedes Innenfeld liegt an zwei Seiten.',
    'num.triangles.lesson.missing':
      'Fehlt ein Innenfeld, subtrahierst du: Rechts aussen steht 9, oben innen 5. Unten rechts fehlen: {eq}',
    'num.operative.lesson.grow':
      'Schau von Zeile zu Zeile: {first}, {second}. Die 7 bleibt, die zweite Zahl wird um 1 grösser. Also wird auch das Ergebnis um 1 grösser. Das nächste Ergebnis findest du, ohne neu zu rechnen.',
    'num.operative.lesson.keep':
      '{first}, {second}, {third}: Die erste Zahl wird um 1 kleiner, die zweite um 1 grösser. Das Ergebnis bleibt gleich.',
  },
  'fr-CH': {
    'num.walls.lesson.up': `Chaque brique repose sur deux briques et vaut les deux ensemble${NBSP}: {eq}. Vers le haut, tu additionnes.`,
    'num.walls.lesson.down': `S’il manque une brique, tu calcules vers le bas${NBSP}: la brique du haut, 17, repose sur 8 et sur combien${NBSP}? {eq}. Vers le bas, tu soustrais.`,
    'num.walls.lesson.knobel':
      'Dans un mur casse-tête, tu ne connais que la brique du haut et les deux briques des bords en bas. Essaie un nombre pour la brique du milieu, calcule vers le haut et ajuste-le.',
    'num.walls.lesson.twice': `La brique du milieu se trouve sous les deux briques de la rangée du milieu. C’est pourquoi elle compte deux fois pour la brique du haut${NBSP}: {eq}. Si le haut est trop grand de 2, rends-la plus petite de 1.`,
    'num.sequence.lesson.jumps': `Écris le saut sous chaque trou${NBSP}: de 3 à 8, c’est +5, de 8 à 13 aussi. Si tous les sauts sont pareils, le saut suivant est pareil aussi.`,
    'num.sequence.lesson.jumps.spoken': `Écris le saut sous chaque trou${NBSP}: de 3 à 8, c’est plus 5, de 8 à 13 aussi. Si tous les sauts sont pareils, le saut suivant est pareil aussi.`,
    'num.sequence.lesson.growing': `Vérifie chaque saut. Si les sauts grandissent, laisse-les continuer à grandir${NBSP}: +1, +2, +3, +4, puis +5.`,
    'num.sequence.lesson.growing.spoken': `Vérifie chaque saut. Si les sauts grandissent, laisse-les continuer à grandir${NBSP}: plus 1, plus 2, plus 3, plus 4, puis plus 5.`,
    'num.triangles.lesson.sides': `Chaque case extérieure compte les points des deux cases intérieures de son côté${NBSP}: 5 et 3 points donnent 8. Chaque case intérieure touche deux côtés.`,
    'num.triangles.lesson.missing': `S’il manque une case intérieure, tu soustrais${NBSP}: à droite dehors, il y a 9, en haut dedans 5. En bas à droite, il manque${NBSP}: {eq}`,
    'num.operative.lesson.grow': `Regarde d’une ligne à l’autre${NBSP}: {first}, {second}. Le 7 reste, le deuxième nombre augmente de 1. Donc le résultat augmente aussi de 1. Tu trouves le résultat suivant sans recalculer.`,
    'num.operative.lesson.keep': `{first}, {second}, {third}${NBSP}: le premier nombre diminue de 1, le deuxième augmente de 1. Le résultat reste le même.`,
  },
  'it-CH': {
    'num.walls.lesson.up':
      'Ogni mattone poggia su due mattoni e vale quanto tutti e due insieme: {eq}. Verso l’alto addizioni.',
    'num.walls.lesson.down':
      'Se manca un mattone, calcoli verso il basso: il mattone in cima, 17, poggia su 8 e su quanto? {eq}. Verso il basso sottrai.',
    'num.walls.lesson.knobel':
      'In un muro rompicapo conosci solo il mattone in cima e i due mattoni ai lati in basso. Prova un numero per il mattone di mezzo, calcola verso l’alto e correggilo.',
    'num.walls.lesson.twice':
      'Il mattone di mezzo sta sotto i due mattoni della fila di mezzo. Per questo conta due volte per il mattone in cima: {eq}. Se in cima hai 2 di troppo, rendilo più piccolo di 1.',
    'num.sequence.lesson.jumps':
      'Scrivi il salto sotto ogni buco: da 3 a 8 è +5, da 8 a 13 anche. Se tutti i salti sono uguali, anche il salto successivo è uguale.',
    'num.sequence.lesson.jumps.spoken':
      'Scrivi il salto sotto ogni buco: da 3 a 8 è più 5, da 8 a 13 anche. Se tutti i salti sono uguali, anche il salto successivo è uguale.',
    'num.sequence.lesson.growing':
      'Controlla ogni salto. Se i salti crescono, lasciali crescere ancora: +1, +2, +3, +4, poi +5.',
    'num.sequence.lesson.growing.spoken':
      'Controlla ogni salto. Se i salti crescono, lasciali crescere ancora: più 1, più 2, più 3, più 4, poi più 5.',
    'num.triangles.lesson.sides':
      'Ogni casella esterna conta i punti delle due caselle interne del suo lato: 5 e 3 punti danno 8. Ogni casella interna sta su due lati.',
    'num.triangles.lesson.missing':
      'Se manca una casella interna, sottrai: fuori a destra c’è 9, dentro in alto 5. In basso a destra mancano: {eq}',
    'num.operative.lesson.grow':
      'Guarda da una riga all’altra: {first}, {second}. Il 7 resta, il secondo numero aumenta di 1. Quindi anche il risultato aumenta di 1. Trovi il risultato successivo senza ricalcolare.',
    'num.operative.lesson.keep':
      '{first}, {second}, {third}: il primo numero diminuisce di 1, il secondo aumenta di 1. Il risultato resta uguale.',
  },
  en: {
    'num.walls.lesson.up':
      'Every brick rests on two bricks and is as big as both together: {eq}. Going up, you add.',
    'num.walls.lesson.down':
      'If a brick is missing, you work downwards: the top brick, 17, rests on 8 and on how many? {eq}. Going down, you subtract.',
    'num.walls.lesson.knobel':
      'In a puzzle wall you only know the top brick and the two outer bricks at the bottom. Try a number for the middle brick, work upwards and improve it.',
    'num.walls.lesson.twice':
      'The middle brick is under both bricks of the middle row. That is why it counts twice for the top brick: {eq}. If the top is 2 too big, make it 1 smaller.',
    'num.sequence.lesson.jumps':
      'Write the jump under each gap: from 3 to 8 is +5, from 8 to 13 as well. If all jumps are the same, the next jump is the same too.',
    'num.sequence.lesson.jumps.spoken':
      'Write the jump under each gap: from 3 to 8 is plus 5, from 8 to 13 as well. If all jumps are the same, the next jump is the same too.',
    'num.sequence.lesson.growing':
      'Check every jump. If the jumps keep growing, let them grow on: +1, +2, +3, +4, then +5.',
    'num.sequence.lesson.growing.spoken':
      'Check every jump. If the jumps keep growing, let them grow on: plus 1, plus 2, plus 3, plus 4, then plus 5.',
    'num.triangles.lesson.sides':
      'Each outer box counts the dots of the two inner fields on its side: 5 and 3 dots make 8. Each inner field lies on two sides.',
    'num.triangles.lesson.missing':
      'If an inner field is missing, you subtract: outside on the right is 9, inside at the top 5. Bottom right is missing: {eq}',
    'num.operative.lesson.grow':
      'Look from line to line: {first}, {second}. The 7 stays, the second number grows by 1. So the result grows by 1 too. You find the next result without working it out again.',
    'num.operative.lesson.keep':
      '{first}, {second}, {third}: the first number shrinks by 1, the second grows by 1. The result stays the same.',
  },
  rm: {
    'num.walls.lesson.up':
      'Mintga crap stat sin dus craps ed è uschè grond sco omadus ensemen: {eq}. Ensi fas ti plus.',
    'num.walls.lesson.down':
      'Sch’i manca in crap, quintas ti engiu: Il crap sisum, 17, stat sin 8 e sin quant? {eq}. Engiu fas ti minus.',
    'num.walls.lesson.knobel':
      'Tar in mir da pensar enconuschas ti mo il crap sisum ed ils dus craps a l’ur giusut. Emprova in dumber per il crap dal mez, quinta ensi e meglieresch’el.',
    'num.walls.lesson.twice':
      'Il crap dal mez è sut omadus craps da la retscha dal mez. Perquai dumbra el dubel per il crap sisum: {eq}. Sch’i dat sisum 2 memia bler, fa el 1 pli pitschen.',
    'num.sequence.lesson.jumps':
      'Scriva il sigl sut mintga mancanza: Da 3 a 8 èsi +5, da 8 a 13 era. Sche tut ils sigls èn tuttina, è er il proxim sigl tuttina.',
    'num.sequence.lesson.jumps.spoken':
      'Scriva il sigl sut mintga mancanza: Da 3 a 8 èsi plus 5, da 8 a 13 era. Sche tut ils sigls èn tuttina, è er il proxim sigl tuttina.',
    'num.sequence.lesson.growing':
      'Controllescha mintga sigl. Sche ils sigls creschan, lascha els crescher vinavant: +1, +2, +3, +4, lura +5.',
    'num.sequence.lesson.growing.spoken':
      'Controllescha mintga sigl. Sche ils sigls creschan, lascha els crescher vinavant: plus 1, plus 2, plus 3, plus 4, lura plus 5.',
    'num.triangles.lesson.sides':
      'Mintga champ extern dumbra ils puncts dals dus champs interns da sia vart: 5 e 3 puncts dattan 8. Mintga champ intern è a duas varts.',
    'num.triangles.lesson.missing':
      'Sch’i manca in champ intern, fas ti minus: Ordadora a dretga stat 9, endadens sisum 5. Giusut a dretga mancan: {eq}',
    'num.operative.lesson.grow':
      'Guarda da lingia a lingia: {first}, {second}. Il 7 resta, il segund dumber daventa 1 pli grond. Pia daventa er il resultat 1 pli grond. Il proxim resultat chattas ti senza quintar da nov.',
    'num.operative.lesson.keep':
      '{first}, {second}, {third}: L’emprim dumber daventa 1 pli pitschen, il segund 1 pli grond. Il resultat resta tuttina.',
  },
}
