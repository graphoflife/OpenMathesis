/**
 * Messages of the generators of num.written-mul-div (vocabulary: theory.md
 * section 9). Romansh is AI-written and unreviewed (gate G4); the French and
 * Italian terms marked *(check)* in the note go to the native review too.
 */
import type { Messages } from '@openmathesis/pack-sdk'
import { NBSP, NNBSP } from '@openmathesis/pack-sdk'

// Places: "Einer: 7 · 6 = 42", "bei den Tausendern", "die Zehnerziffer", "694 Zehner".
const DE_COL =
  '{place, select, ones {Einer} tens {Zehner} hundreds {Hunderter} thousands {Tausender} other {Zehntausender}}'
const DE_DAT =
  '{place, select, ones {Einern} tens {Zehnern} hundreds {Hundertern} thousands {Tausendern} other {Zehntausendern}}'
const DE_DIGIT = '{place, select, ones {Einerziffer} tens {Zehnerziffer} other {Hunderterziffer}}'
const DE_PL = '{place, select, tens {Zehner} other {Hunderter}}'
const FR_COL =
  '{place, select, ones {Unités} tens {Dizaines} hundreds {Centaines} thousands {Milliers} other {Dizaines de mille}}'
const FR_OF =
  '{place, select, ones {des unités} tens {des dizaines} hundreds {des centaines} thousands {des milliers} other {des dizaines de mille}}'
const FR_PL = '{place, select, tens {dizaines} other {centaines}}'
const IT_COL =
  '{place, select, ones {Unità} tens {Decine} hundreds {Centinaia} thousands {Migliaia} other {Decine di migliaia}}'
const IT_OF =
  '{place, select, ones {delle unità} tens {delle decine} hundreds {delle centinaia} thousands {delle migliaia} other {delle decine di migliaia}}'
const IT_FROM =
  '{place, select, ones {dalle unità} tens {dalle decine} hundreds {dalle centinaia} thousands {dalle migliaia} other {dalle decine di migliaia}}'
const IT_PL = '{place, select, tens {decine} other {centinaia}}'
const EN_COL =
  '{place, select, ones {Ones} tens {Tens} hundreds {Hundreds} thousands {Thousands} other {Ten thousands}}'
const EN_OF =
  '{place, select, ones {ones} tens {tens} hundreds {hundreds} thousands {thousands} other {ten thousands}}'
const EN_PL = '{place, select, tens {tens} other {hundreds}}'
const RM_COL =
  '{place, select, ones {Unitads} tens {Dieschers} hundreds {Tschientaners} thousands {Millers} other {Dieschmillers}}'
const RM_OF =
  '{place, select, ones {da las unitads} tens {dals dieschers} hundreds {dals tschientaners} thousands {dals millers} other {dals dieschmillers}}'
const RM_AT =
  '{place, select, ones {tar las unitads} tens {tar ils dieschers} hundreds {tar ils tschientaners} thousands {tar ils millers} other {tar ils dieschmillers}}'
const RM_PL = '{place, select, tens {dieschers} other {tschientaners}}'

const M = 'num.mul.written'
const D = 'num.div.written'
const T = 'num.div2'

export const messages: Messages = {
  'de-CH': {
    [`${M}.prompt.bare`]: 'Rechne schriftlich: {expr}',
    [`${M}.prompt.column`]: 'Rechne schriftlich, Zeile für Zeile: {expr}',
    [`${M}.prompt.mistake`]:
      '{name} hat {expr} schriftlich gerechnet und {wrong} erhalten. Was ist passiert?',
    [`${M}.option.shift`]: 'Die Zeilen nicht eingerückt',
    [`${M}.option.carry`]: 'Die Überträge vergessen',
    [`${M}.option.zero`]: 'Die Null übersprungen, ohne einzurücken',
    [`${M}.step.estimate`]: 'Zuerst der Überschlag: {est}. Etwa so gross wird das Resultat.',
    [`${M}.step.digit`]: `${DE_COL}: {eq}. Schreibe {d}.`,
    [`${M}.step.digit-carry`]: `${DE_COL}: {eq}. Schreibe {d}, der Übertrag {c} kommt klein zur nächsten Stelle.`,
    [`${M}.step.digit-last`]: `${DE_COL}: {eq}. Das ist die letzte Stelle: Schreibe {sum}.`,
    [`${M}.step.zero-row`]: `Die ${DE_DIGIT} ist 0: Sie gibt keine Zeile. Die nächste Zeile steht trotzdem unter ihrer eigenen Ziffer.`,
    [`${M}.step.row`]: `Zeile für die ${DE_DIGIT} {digit}: {eq}. {place, select, ones {Die Zeile endet ganz rechts, unter der {digit}.} tens {Das sind {row} Zehner: Die Zeile rückt um eine Stelle nach links, ihre letzte Ziffer steht unter der {digit}.} other {Das sind {row} Hunderter: Die Zeile rückt um zwei Stellen nach links, ihre letzte Ziffer steht unter der {digit}.}}`,
    [`${M}.step.add`]: 'Addiere die Zeilen stellengerecht: {eq}.',
    [`${M}.step.result`]: 'Resultat: {eq}. Das passt zum Überschlag {est}.',
    [`${M}.step.mistake`]:
      '{name} hat {wrong} erhalten. {mistake, select, shift {Die Zeilen stehen alle ganz rechts: Die Zeile für die Zehnerziffer ist nicht eingerückt, so zählt sie Einer statt Zehner.} carry {In den Zeilen fehlen die Überträge: Bei jedem Produkt steht nur die Einerziffer.} other {Die 0 gibt keine Zeile, aber die Zeile davor muss trotzdem zwei Stellen nach links: Bei {name} steht sie nur eine Stelle weit links.}} Richtig ist {right}.',
    [`${M}.hint.compare`]:
      'Rechne die Aufgabe selbst und vergleiche Zeile für Zeile mit der Rechnung von {name}.',
    [`${M}.hint.mistake-shift`]: 'Schau, wo bei {name} die Zeile für die Zehnerziffer endet.',
    [`${M}.hint.mistake-carry`]: 'Rechne eine Zeile von {name} nach: Sind die Überträge dabei?',
    [`${M}.hint.mistake-zero`]:
      'Schau, um wie viele Stellen die Zeile für die Hunderterziffer eingerückt ist.',
    [`${M}.hint.estimate`]: 'Überschlage zuerst: {est}.',
    [`${M}.hint.ones`]: 'Beginne bei den Einern: {eq}.',
    [`${M}.hint.ones-carry`]:
      'Beginne bei den Einern: {eq}. Schreibe {d} und merke dir den Übertrag {c}.',
    [`${M}.hint.rows`]:
      'Rechne für jede Ziffer eine Zeile. Beginne mit {eq}, der Zeile für die {digit}.',
    [`${M}.hint.shift`]:
      'Jede Zeile endet unter ihrer Ziffer: Die Zeile für die Zehnerziffer rückt eine Stelle nach links. Am Schluss addierst du die Zeilen.',
    [`${M}.feedback.shift`]: `Die Zeile {eq} steht für {row} ${DE_PL}: Sie rückt nach links, ihre letzte Ziffer gehört unter die {digit}.`,
    [`${M}.feedback.carry`]:
      'Achtung, Übertrag: {eq}. Schreibe {d} und zähle {c} zum nächsten Produkt dazu.',
    [`${M}.feedback.zero`]:
      'Die 0 in {b} gibt keine Zeile, aber ihre Stelle zählt: Die Zeile für die {digit} rückt zwei Stellen nach links.',

    [`${D}.prompt.bare`]: 'Rechne schriftlich: {expr}. Bleibt nichts übrig, ist der Rest 0.',
    [`${D}.prompt.column`]:
      'Rechne schriftlich, Schritt für Schritt: {expr}. Bleibt nichts übrig, ist der Rest 0.',
    [`${D}.step.start`]: `{div} geht, also beginnt das Resultat bei den ${DE_DAT}. Es hat {count} Stellen.`,
    [`${D}.step.start-more`]: `{no} geht nicht. Du beginnst mit {div}, also bei den ${DE_DAT}. Das Resultat hat {count} Stellen.`,
    [`${D}.step.zero`]:
      '{part} ist kleiner als {d}: {d} passt 0-mal hinein. Schreibe 0 ins Resultat.',
    [`${D}.step.digit`]: '{res}, denn {fact} und {sub}. Schreibe {q} ins Resultat.',
    [`${D}.step.down`]: 'Hole die {digit} herunter: {part}. {work}',
    [`${D}.step.result`]: 'Resultat: {res}. Probe: {check}.',
    [`${D}.hint.start`]: 'Beginne mit {div}. Wie viele Stellen hat das Resultat?',
    [`${D}.hint.first`]:
      '{res}, denn {fact}. Was übrig bleibt, geht mit der nächsten Ziffer weiter.',
    [`${D}.hint.down`]:
      'Hole jedes Mal die nächste Ziffer herunter. Passt der Divisor nicht hinein, schreibe 0 ins Resultat.',
    [`${D}.feedback.zero-dropped`]:
      '{d} passt 0-mal in {part}: Diese 0 gehört ins Resultat. Das Resultat hat {count} Stellen.',
    [`${D}.feedback.left-dropped`]:
      'Bei {div} bleibt {left} übrig. Das geht nicht verloren: Hole die {down} dazu herunter und rechne mit {next} weiter.',

    [`${T}.step.guess`]: 'Schätze mit {dr}: {div} ergibt etwa {g}.',
    [`${T}.step.guess-tens`]: 'Wie oft passt {d} in {part}? So oft wie {d10} in {p10}: {g}-mal.',
    [`${T}.step.fits`]: '{fact} und {sub}. Das ist kleiner als {d}: Schreibe {q} ins Resultat.',
    [`${T}.step.up`]:
      'Aber {first}, und es bleiben {left}. Das ist nicht kleiner als {d}: Die Ziffer ist zu klein. Mit {q}: {fact} und {sub}. Schreibe {q} ins Resultat.',
    [`${T}.step.down`]:
      'Aber {first} ist mehr als {part}: Die Ziffer ist zu gross. Mit {q}: {fact} und {sub}. Schreibe {q} ins Resultat.',
    [`${T}.step.digit`]: '{estimate} {check}',
    [`${T}.hint.tens`]:
      'Wie oft passt {d} hinein? Schau nur die Zehner an und denke an die Reihe von {d10}.',
    [`${T}.hint.guess`]:
      'Runde {d} auf {dr} und schätze damit jede Ziffer. Prüfe dann: Was übrig bleibt, muss kleiner als {d} sein.',
    [`${T}.hint.multiples`]: 'Oder schreibe zuerst die Vielfachen von {d} auf: {list} …',
    [`${T}.feedback.too-small`]:
      'Dein Rest ist {r2}. Das ist nicht kleiner als {d}: {d} passt noch einmal hinein. Die letzte Ziffer ist um 1 zu klein.',
    [`${T}.feedback.split`]:
      'Den Divisor darf man nicht zerlegen: {div} ist nicht {wrong}. Zerlegen darf man nur die Zahl, die geteilt wird.',
  },
  'fr-CH': {
    [`${M}.prompt.bare`]: `Calcule en colonnes${NBSP}: {expr}`,
    [`${M}.prompt.column`]: `Calcule en colonnes, ligne par ligne${NBSP}: {expr}`,
    [`${M}.prompt.mistake`]: `{name} a calculé {expr} en colonnes et a obtenu {wrong}. Que s’est-il passé${NNBSP}?`,
    [`${M}.option.shift`]: 'Les lignes n’ont pas été décalées',
    [`${M}.option.carry`]: 'Les retenues ont été oubliées',
    [`${M}.option.zero`]: 'Le zéro a été sauté sans décaler',
    [`${M}.step.estimate`]: `D’abord l’estimation${NBSP}: {est}. Le résultat aura à peu près cette taille.`,
    [`${M}.step.digit`]: `${FR_COL}${NBSP}: {eq}. Écris {d}.`,
    [`${M}.step.digit-carry`]: `${FR_COL}${NBSP}: {eq}. Écris {d}, la retenue {c} va en petit au rang suivant.`,
    [`${M}.step.digit-last`]: `${FR_COL}${NBSP}: {eq}. C’est le dernier rang${NBSP}: écris {sum}.`,
    [`${M}.step.zero-row`]: `Le chiffre ${FR_OF} est 0${NBSP}: il ne donne pas de ligne. La ligne suivante se place quand même sous son propre chiffre.`,
    [`${M}.step.row`]: `Ligne pour le chiffre ${FR_OF} {digit}${NBSP}: {eq}. {place, select, ones {La ligne se termine tout à droite, sous le {digit}.} tens {Ce sont {row} dizaines${NBSP}: la ligne est décalée d’un rang vers la gauche, son dernier chiffre est sous le {digit}.} other {Ce sont {row} centaines${NBSP}: la ligne est décalée de deux rangs vers la gauche, son dernier chiffre est sous le {digit}.}}`,
    [`${M}.step.add`]: `Additionne les lignes en colonnes${NBSP}: {eq}.`,
    [`${M}.step.result`]: `Résultat${NBSP}: {eq}. Cela correspond à l’estimation {est}.`,
    [`${M}.step.mistake`]: `{name} a obtenu {wrong}. {mistake, select, shift {Les lignes sont toutes tout à droite${NBSP}: la ligne du chiffre des dizaines n’est pas décalée, elle compte donc des unités au lieu de dizaines.} carry {Les retenues manquent dans les lignes${NBSP}: pour chaque produit, seul le chiffre des unités est écrit.} other {Le 0 ne donne pas de ligne, mais la ligne d’avant doit quand même être décalée de deux rangs${NBSP}: chez {name}, elle ne l’est que d’un rang.}} Le bon résultat est {right}.`,
    [`${M}.hint.compare`]:
      'Fais le calcul toi-même et compare ligne par ligne avec le calcul fait par {name}.',
    [`${M}.hint.mistake-shift`]: 'Regarde où {name} a terminé la ligne du chiffre des dizaines.',
    [`${M}.hint.mistake-carry`]: `Refais une des lignes calculées par {name}${NBSP}: les retenues y sont-elles${NNBSP}?`,
    [`${M}.hint.mistake-zero`]:
      'Regarde de combien de rangs la ligne du chiffre des centaines est décalée.',
    [`${M}.hint.estimate`]: `Estime d’abord${NBSP}: {est}.`,
    [`${M}.hint.ones`]: `Commence par les unités${NBSP}: {eq}.`,
    [`${M}.hint.ones-carry`]: `Commence par les unités${NBSP}: {eq}. Écris {d} et retiens {c}.`,
    [`${M}.hint.rows`]:
      'Fais une ligne pour chaque chiffre. Commence par {eq}, la ligne du chiffre {digit}.',
    [`${M}.hint.shift`]: `Chaque ligne se termine sous son chiffre${NBSP}: la ligne du chiffre des dizaines est décalée d’un rang vers la gauche. À la fin, additionne les lignes.`,
    [`${M}.feedback.shift`]: `La ligne {eq} représente {row} ${FR_PL}${NBSP}: elle est décalée vers la gauche, son dernier chiffre va sous le {digit}.`,
    [`${M}.feedback.carry`]: `Attention à la retenue${NBSP}: {eq}. Écris {d} et ajoute {c} au produit suivant.`,
    [`${M}.feedback.zero`]: `Le 0 de {b} ne donne pas de ligne, mais son rang compte${NBSP}: la ligne du chiffre {digit} est décalée de deux rangs vers la gauche.`,

    [`${D}.prompt.bare`]: `Calcule en colonnes${NBSP}: {expr}. S’il ne reste rien, le reste est 0.`,
    [`${D}.prompt.column`]: `Calcule en colonnes, étape par étape${NBSP}: {expr}. S’il ne reste rien, le reste est 0.`,
    [`${D}.step.start`]: `{div} est possible, donc le résultat commence au rang ${FR_OF}. Il a {count} chiffres.`,
    [`${D}.step.start-more`]: `{no} n’est pas possible. Tu commences avec {div}, donc au rang ${FR_OF}. Le résultat a {count} chiffres.`,
    [`${D}.step.zero`]: `{part} est plus petit que {d}${NBSP}: {d} y va 0 fois. Écris 0 dans le résultat.`,
    [`${D}.step.digit`]: '{res}, car {fact} et {sub}. Écris {q} dans le résultat.',
    [`${D}.step.down`]: `Abaisse le {digit}${NBSP}: {part}. {work}`,
    [`${D}.step.result`]: `Résultat${NBSP}: {res}. Preuve${NBSP}: {check}.`,
    [`${D}.hint.start`]: `Commence par {div}. Combien de chiffres aura le résultat${NNBSP}?`,
    [`${D}.hint.first`]: '{res}, car {fact}. Ce qui reste continue avec le chiffre suivant.',
    [`${D}.hint.down`]:
      'Abaisse chaque fois le chiffre suivant. Si le diviseur n’y va pas, écris 0 dans le résultat.',
    [`${D}.feedback.zero-dropped`]: `{d} va 0 fois dans {part}${NBSP}: ce 0 fait partie du résultat. Le résultat a {count} chiffres.`,
    [`${D}.feedback.left-dropped`]: `Dans {div}, il reste {left}. Cela ne se perd pas${NBSP}: abaisse le {down} à côté et continue avec {next}.`,

    [`${T}.step.guess`]: `Estime avec {dr}${NBSP}: {div} donne environ {g}.`,
    [`${T}.step.guess-tens`]: `Combien de fois {d} va-t-il dans {part}${NNBSP}? Autant de fois que {d10} dans {p10}${NBSP}: {g} fois.`,
    [`${T}.step.fits`]: `{fact} et {sub}. C’est plus petit que {d}${NBSP}: écris {q} dans le résultat.`,
    [`${T}.step.up`]: `Mais {first}, et il reste {left}. Ce n’est pas plus petit que {d}${NBSP}: le chiffre est trop petit. Avec {q}${NBSP}: {fact} et {sub}. Écris {q} dans le résultat.`,
    [`${T}.step.down`]: `Mais {first}, c’est plus que {part}${NBSP}: le chiffre est trop grand. Avec {q}${NBSP}: {fact} et {sub}. Écris {q} dans le résultat.`,
    [`${T}.step.digit`]: '{estimate} {check}',
    [`${T}.hint.tens`]: `Combien de fois {d} va-t-il dedans${NNBSP}? Regarde seulement les dizaines et pense au livret de {d10}.`,
    [`${T}.hint.guess`]: `Arrondis {d} à {dr} et estime chaque chiffre avec ce nombre. Vérifie ensuite${NBSP}: ce qui reste doit être plus petit que {d}.`,
    [`${T}.hint.multiples`]: `Ou écris d’abord les multiples de {d}${NBSP}: {list}…`,
    [`${T}.feedback.too-small`]: `Ton reste est {r2}. Ce n’est pas plus petit que {d}${NBSP}: {d} y va encore une fois. Le dernier chiffre est trop petit de 1.`,
    [`${T}.feedback.split`]: `On ne peut pas décomposer le diviseur${NBSP}: {div} n’est pas {wrong}. On ne peut décomposer que le nombre que l’on divise.`,
  },
  'it-CH': {
    [`${M}.prompt.bare`]: 'Calcola in colonna: {expr}',
    [`${M}.prompt.column`]: 'Calcola in colonna, una riga alla volta: {expr}',
    [`${M}.prompt.mistake`]:
      '{name} ha calcolato {expr} in colonna e ha ottenuto {wrong}. Che cosa è successo?',
    [`${M}.option.shift`]: 'Non ha spostato le righe',
    [`${M}.option.carry`]: 'Ha dimenticato i riporti',
    [`${M}.option.zero`]: 'Ha saltato lo zero senza spostare',
    [`${M}.step.estimate`]: 'Prima la stima: {est}. Il risultato sarà più o meno così grande.',
    [`${M}.step.digit`]: `${IT_COL}: {eq}. Scrivi {d}.`,
    [`${M}.step.digit-carry`]: `${IT_COL}: {eq}. Scrivi {d}, il riporto {c} va piccolo al posto successivo.`,
    [`${M}.step.digit-last`]: `${IT_COL}: {eq}. È l’ultimo posto: scrivi {sum}.`,
    [`${M}.step.zero-row`]: `La cifra ${IT_OF} è 0: non dà nessuna riga. La riga successiva va comunque sotto la sua cifra.`,
    [`${M}.step.row`]: `Riga per la cifra ${IT_OF} {digit}: {eq}. {place, select, ones {La riga finisce tutta a destra, sotto la cifra {digit}.} tens {Sono {row} decine: la riga si sposta di un posto a sinistra, la sua ultima cifra sta sotto la cifra {digit}.} other {Sono {row} centinaia: la riga si sposta di due posti a sinistra, la sua ultima cifra sta sotto la cifra {digit}.}}`,
    [`${M}.step.add`]: 'Addiziona le righe in colonna: {eq}.',
    [`${M}.step.result`]: 'Risultato: {eq}. Va bene con la stima {est}.',
    [`${M}.step.mistake`]:
      '{name} ha ottenuto {wrong}. {mistake, select, shift {Le righe sono tutte a destra: la riga della cifra delle decine non è spostata, così conta unità invece di decine.} carry {Nelle righe mancano i riporti: per ogni prodotto c’è solo la cifra delle unità.} other {Lo 0 non dà nessuna riga, ma la riga prima va comunque spostata di due posti: da {name} è spostata di un posto solo.}} Il risultato giusto è {right}.',
    [`${M}.hint.compare`]:
      'Fai il calcolo da solo e confronta riga per riga con il calcolo di {name}.',
    [`${M}.hint.mistake-shift`]: 'Guarda dove {name} ha finito la riga della cifra delle decine.',
    [`${M}.hint.mistake-carry`]: 'Rifai una riga di {name}: ci sono i riporti?',
    [`${M}.hint.mistake-zero`]:
      'Guarda di quanti posti è spostata la riga della cifra delle centinaia.',
    [`${M}.hint.estimate`]: 'Fai prima una stima: {est}.',
    [`${M}.hint.ones`]: 'Comincia dalle unità: {eq}.',
    [`${M}.hint.ones-carry`]:
      'Comincia dalle unità: {eq}. Scrivi {d} e tieni a mente il riporto {c}.',
    [`${M}.hint.rows`]:
      'Fai una riga per ogni cifra. Comincia con {eq}, la riga della cifra {digit}.',
    [`${M}.hint.shift`]:
      'Ogni riga finisce sotto la sua cifra: la riga della cifra delle decine si sposta di un posto a sinistra. Alla fine addiziona le righe.',
    [`${M}.feedback.shift`]: `La riga {eq} vale {row} ${IT_PL}: si sposta a sinistra, la sua ultima cifra va sotto la cifra {digit}.`,
    [`${M}.feedback.carry`]:
      'Attenzione al riporto: {eq}. Scrivi {d} e aggiungi {c} al prodotto successivo.',
    [`${M}.feedback.zero`]:
      'Lo 0 di {b} non dà nessuna riga, ma il suo posto conta: la riga della cifra {digit} si sposta di due posti a sinistra.',

    [`${D}.prompt.bare`]: 'Calcola in colonna: {expr}. Se non resta niente, il resto è 0.',
    [`${D}.prompt.column`]:
      'Calcola in colonna, passo dopo passo: {expr}. Se non resta niente, il resto è 0.',
    [`${D}.step.start`]: `{div} si può, quindi il risultato comincia ${IT_FROM}. Ha {count} cifre.`,
    [`${D}.step.start-more`]: `{no} non si può. Cominci con {div}, quindi ${IT_FROM}. Il risultato ha {count} cifre.`,
    [`${D}.step.zero`]: '{part} è più piccolo di {d}: {d} ci sta 0 volte. Scrivi 0 nel risultato.',
    [`${D}.step.digit`]: '{res}, perché {fact} e {sub}. Scrivi {q} nel risultato.',
    [`${D}.step.down`]: 'Abbassa la cifra {digit}: {part}. {work}',
    [`${D}.step.result`]: 'Risultato: {res}. Prova: {check}.',
    [`${D}.hint.start`]: 'Comincia con {div}. Quante cifre avrà il risultato?',
    [`${D}.hint.first`]:
      '{res}, perché {fact}. Quello che resta va avanti con la cifra successiva.',
    [`${D}.hint.down`]:
      'Abbassa ogni volta la cifra successiva. Se il divisore non ci sta, scrivi 0 nel risultato.',
    [`${D}.feedback.zero-dropped`]:
      '{d} ci sta 0 volte in {part}: questo 0 fa parte del risultato. Il risultato ha {count} cifre.',
    [`${D}.feedback.left-dropped`]:
      'In {div} resta {left}. Non va perso: abbassa accanto la cifra {down} e continua con {next}.',

    [`${T}.step.guess`]: 'Stima con {dr}: {div} dà circa {g}.',
    [`${T}.step.guess-tens`]:
      'Quante volte ci sta {d} in {part}? Tante volte quanto {d10} in {p10}: {g} volte.',
    [`${T}.step.fits`]: '{fact} e {sub}. È più piccolo di {d}: scrivi {q} nel risultato.',
    [`${T}.step.up`]:
      'Ma {first}, e restano {left}. Non è più piccolo di {d}: la cifra è troppo piccola. Con {q}: {fact} e {sub}. Scrivi {q} nel risultato.',
    [`${T}.step.down`]:
      'Ma {first} è più di {part}: la cifra è troppo grande. Con {q}: {fact} e {sub}. Scrivi {q} nel risultato.',
    [`${T}.step.digit`]: '{estimate} {check}',
    [`${T}.hint.tens`]:
      'Quante volte ci sta {d}? Guarda solo le decine e pensa alla tabellina del {d10}.',
    [`${T}.hint.guess`]:
      'Arrotonda {d} a {dr} e stima ogni cifra con questo numero. Poi controlla: quello che resta deve essere più piccolo di {d}.',
    [`${T}.hint.multiples`]: 'Oppure scrivi prima i multipli di {d}: {list} …',
    [`${T}.feedback.too-small`]:
      'Il tuo resto è {r2}. Non è più piccolo di {d}: {d} ci sta ancora una volta. L’ultima cifra è troppo piccola di 1.',
    [`${T}.feedback.split`]:
      'Il divisore non si può scomporre: {div} non è {wrong}. Si può scomporre solo il numero che si divide.',
  },
  en: {
    [`${M}.prompt.bare`]: 'Work it out in columns: {expr}',
    [`${M}.prompt.column`]: 'Work it out in columns, one row at a time: {expr}',
    [`${M}.prompt.mistake`]:
      '{name} worked out {expr} in columns and got {wrong}. What went wrong?',
    [`${M}.option.shift`]: 'Did not shift the rows',
    [`${M}.option.carry`]: 'Forgot the carries',
    [`${M}.option.zero`]: 'Skipped the zero without shifting',
    [`${M}.step.estimate`]: 'First the estimate: {est}. The result will be about this size.',
    [`${M}.step.digit`]: `${EN_COL}: {eq}. Write {d}.`,
    [`${M}.step.digit-carry`]: `${EN_COL}: {eq}. Write {d}; the carry {c} goes small to the next place.`,
    [`${M}.step.digit-last`]: `${EN_COL}: {eq}. This is the last place: write {sum}.`,
    [`${M}.step.zero-row`]: `The ${EN_OF} digit is 0: it gives no row. The next row still goes under its own digit.`,
    [`${M}.step.row`]: `Row for the ${EN_OF} digit {digit}: {eq}. {place, select, ones {The row ends at the far right, under the {digit}.} tens {That is {row} tens: the row moves one place to the left, its last digit is under the {digit}.} other {That is {row} hundreds: the row moves two places to the left, its last digit is under the {digit}.}}`,
    [`${M}.step.add`]: 'Add the rows in columns: {eq}.',
    [`${M}.step.result`]: 'Result: {eq}. That fits the estimate {est}.',
    [`${M}.step.mistake`]:
      '{name} got {wrong}. {mistake, select, shift {The rows are all at the far right: the row for the tens digit is not shifted, so it counts ones instead of tens.} carry {The carries are missing in the rows: each product only has its ones digit.} other {The 0 gives no row, but the row before it must still move two places: {name} moved it only one place.}} The right result is {right}.',
    [`${M}.hint.compare`]: 'Work it out yourself and compare row by row with what {name} wrote.',
    [`${M}.hint.mistake-shift`]: 'Look at where {name} ended the row for the tens digit.',
    [`${M}.hint.mistake-carry`]: 'Redo one of the rows {name} wrote: are the carries there?',
    [`${M}.hint.mistake-zero`]: 'Look at how far the row for the hundreds digit is shifted.',
    [`${M}.hint.estimate`]: 'Estimate first: {est}.',
    [`${M}.hint.ones`]: 'Start with the ones: {eq}.',
    [`${M}.hint.ones-carry`]:
      'Start with the ones: {eq}. Write {d} and keep the carry {c} in mind.',
    [`${M}.hint.rows`]: 'Do one row for each digit. Start with {eq}, the row for the {digit}.',
    [`${M}.hint.shift`]:
      'Each row ends under its digit: the row for the tens digit moves one place to the left. At the end, add the rows.',
    [`${M}.feedback.shift`]: `The row {eq} stands for {row} ${EN_PL}: it moves to the left, its last digit goes under the {digit}.`,
    [`${M}.feedback.carry`]: 'Watch the carry: {eq}. Write {d} and add {c} to the next product.',
    [`${M}.feedback.zero`]:
      'The 0 in {b} gives no row, but its place counts: the row for the {digit} moves two places to the left.',

    [`${D}.prompt.bare`]:
      'Work it out in columns: {expr}. If nothing is left over, the remainder is 0.',
    [`${D}.prompt.column`]:
      'Work it out in columns, step by step: {expr}. If nothing is left over, the remainder is 0.',
    [`${D}.step.start`]: `{div} works, so the result starts with the ${EN_OF}. It has {count} digits.`,
    [`${D}.step.start-more`]: `{no} does not work. You start with {div}, so with the ${EN_OF}. The result has {count} digits.`,
    [`${D}.step.zero`]: '{part} is smaller than {d}: {d} goes 0 times. Write 0 in the result.',
    [`${D}.step.digit`]: '{res}, because {fact} and {sub}. Write {q} in the result.',
    [`${D}.step.down`]: 'Bring down the {digit}: {part}. {work}',
    [`${D}.step.result`]: 'Result: {res}. Check: {check}.',
    [`${D}.hint.start`]: 'Start with {div}. How many digits will the result have?',
    [`${D}.hint.first`]: '{res}, because {fact}. What is left goes on with the next digit.',
    [`${D}.hint.down`]:
      'Each time, bring down the next digit. If the divisor does not go in, write 0 in the result.',
    [`${D}.feedback.zero-dropped`]:
      '{d} goes into {part} 0 times: this 0 belongs in the result. The result has {count} digits.',
    [`${D}.feedback.left-dropped`]:
      'In {div}, {left} is left over. It does not get lost: bring down the {down} next to it and go on with {next}.',

    [`${T}.step.guess`]: 'Estimate with {dr}: {div} gives about {g}.',
    [`${T}.step.guess-tens`]:
      'How many times does {d} go into {part}? As many times as {d10} goes into {p10}: {g} times.',
    [`${T}.step.fits`]: '{fact} and {sub}. That is smaller than {d}: write {q} in the result.',
    [`${T}.step.up`]:
      'But {first}, and that leaves {left}. That is not smaller than {d}: the digit is too small. With {q}: {fact} and {sub}. Write {q} in the result.',
    [`${T}.step.down`]:
      'But {first} is more than {part}: the digit is too large. With {q}: {fact} and {sub}. Write {q} in the result.',
    [`${T}.step.digit`]: '{estimate} {check}',
    [`${T}.hint.tens`]:
      'How many times does {d} go in? Look only at the tens and think of the {d10} times table.',
    [`${T}.hint.guess`]:
      'Round {d} to {dr} and estimate each digit with it. Then check: what is left must be smaller than {d}.',
    [`${T}.hint.multiples`]: 'Or first write down the multiples of {d}: {list} …',
    [`${T}.feedback.too-small`]:
      'Your remainder is {r2}. That is not smaller than {d}: {d} goes in once more. The last digit is 1 too small.',
    [`${T}.feedback.split`]:
      'You cannot split the divisor: {div} is not {wrong}. Only the number being divided may be split.',
  },
  rm: {
    [`${M}.prompt.bare`]: 'Quinta en scrit: {expr}',
    [`${M}.prompt.column`]: 'Quinta en scrit, lingia per lingia: {expr}',
    [`${M}.prompt.mistake`]:
      '{name} ha quintà {expr} en scrit ed ha survegnì {wrong}. Tge è capità?',
    [`${M}.option.shift`]: 'Las lingias n’èn betg spustadas',
    [`${M}.option.carry`]: 'Ils transports èn emblidads',
    [`${M}.option.zero`]: 'La nulla è vegnida sursiglida senza spustar',
    [`${M}.step.estimate`]: 'L’emprim la stima: {est}. Circa uschè grond vegn il resultat.',
    [`${M}.step.digit`]: `${RM_COL}: {eq}. Scriva {d}.`,
    [`${M}.step.digit-carry`]: `${RM_COL}: {eq}. Scriva {d}, il transport {c} va pitschen a la proxima posiziun.`,
    [`${M}.step.digit-last`]: `${RM_COL}: {eq}. Quai è l’ultima posiziun: scriva {sum}.`,
    [`${M}.step.zero-row`]: `La cifra ${RM_OF} è 0: ella na dat nagina lingia. La proxima lingia vegn tuttina sut sia atgna cifra.`,
    [`${M}.step.row`]: `Lingia per la cifra ${RM_OF} {digit}: {eq}. {place, select, ones {La lingia finescha dal tuttafatg a dretga, sut la cifra {digit}.} tens {Quai èn {row} dieschers: la lingia sa spusta per ina posiziun a sanestra, sia ultima cifra stat sut la cifra {digit}.} other {Quai èn {row} tschientaners: la lingia sa spusta per duas posiziuns a sanestra, sia ultima cifra stat sut la cifra {digit}.}}`,
    [`${M}.step.add`]: 'Addiziunescha las lingias en colonnas: {eq}.',
    [`${M}.step.result`]: 'Resultat: {eq}. Quai va bain cun la stima {est}.',
    [`${M}.step.mistake`]:
      '{name} ha survegnì {wrong}. {mistake, select, shift {Las lingias stattan tuttas dal tuttafatg a dretga: la lingia per la cifra dals dieschers n’è betg spustada, uschia dumbra ella unitads empè da dieschers.} carry {En las lingias mancan ils transports: tar mintga product stat mo la cifra da las unitads.} other {La 0 na dat nagina lingia, ma la lingia avant sto tuttina sa spustar per duas posiziuns: tar {name} è ella spustada mo per ina.}} Il resultat endretg è {right}.',
    [`${M}.hint.compare`]:
      'Quinta l’incumbensa sez e cumpareglia lingia per lingia cun il quint da {name}.',
    [`${M}.hint.mistake-shift`]:
      'Guarda, nua che {name} ha terminà la lingia per la cifra dals dieschers.',
    [`${M}.hint.mistake-carry`]: 'Quinta danovamain ina lingia da {name}: èn ils transports en?',
    [`${M}.hint.mistake-zero`]:
      'Guarda, per quantas posiziuns che la lingia per la cifra dals tschientaners è spustada.',
    [`${M}.hint.estimate`]: 'Fa l’emprim ina stima: {est}.',
    [`${M}.hint.ones`]: 'Cumenza cun las unitads: {eq}.',
    [`${M}.hint.ones-carry`]:
      'Cumenza cun las unitads: {eq}. Scriva {d} e tegna endament il transport {c}.',
    [`${M}.hint.rows`]:
      'Fa ina lingia per mintga cifra. Cumenza cun {eq}, la lingia per la cifra {digit}.',
    [`${M}.hint.shift`]:
      'Mintga lingia finescha sut sia cifra: la lingia per la cifra dals dieschers sa spusta per ina posiziun a sanestra. A la fin addiziunescha las lingias.',
    [`${M}.feedback.shift`]: `La lingia {eq} stat per {row} ${RM_PL}: ella sa spusta a sanestra, sia ultima cifra tutga sut la cifra {digit}.`,
    [`${M}.feedback.carry`]:
      'Attenziun al transport: {eq}. Scriva {d} e quinta {c} tiers al proxim product.',
    [`${M}.feedback.zero`]:
      'La 0 en {b} na dat nagina lingia, ma sia posiziun quinta: la lingia per la cifra {digit} sa spusta per duas posiziuns a sanestra.',

    [`${D}.prompt.bare`]: 'Quinta en scrit: {expr}. Sch’i na resta nagut, è il rest 0.',
    [`${D}.prompt.column`]:
      'Quinta en scrit, pass per pass: {expr}. Sch’i na resta nagut, è il rest 0.',
    [`${D}.step.start`]: `{div} va, pia cumenza il resultat ${RM_AT}. El ha {count} cifras.`,
    [`${D}.step.start-more`]: `{no} na va betg. Ti cumenzas cun {div}, pia ${RM_AT}. Il resultat ha {count} cifras.`,
    [`${D}.step.zero`]:
      '{part} è pli pitschen che {d}: {d} va 0 giadas en quai. Scriva 0 en il resultat.',
    [`${D}.step.digit`]: '{res}, perquai che {fact} e {sub}. Scriva {q} en il resultat.',
    [`${D}.step.down`]: 'Prenda giu la cifra {digit}: {part}. {work}',
    [`${D}.step.result`]: 'Resultat: {res}. Cumprova: {check}.',
    [`${D}.hint.start`]: 'Cumenza cun {div}. Quantas cifras ha il resultat?',
    [`${D}.hint.first`]:
      '{res}, perquai che {fact}. Quai che resta va vinavant cun la proxima cifra.',
    [`${D}.hint.down`]:
      'Prenda mintga giada giu la proxima cifra. Sch’il divisur na va betg en quai, scriva 0 en il resultat.',
    [`${D}.feedback.zero-dropped`]:
      '{d} va 0 giadas en {part}: questa 0 tutga en il resultat. Il resultat ha {count} cifras.',
    [`${D}.feedback.left-dropped`]:
      'Tar {div} resta {left}. Quai na va betg a perder: prenda giu la cifra {down} sper quai e quinta vinavant cun {next}.',

    [`${T}.step.guess`]: 'Stima cun {dr}: {div} dat circa {g}.',
    [`${T}.step.guess-tens`]:
      'Quantas giadas va {d} en {part}? Tantas giadas sco {d10} en {p10}: {g} giadas.',
    [`${T}.step.fits`]: '{fact} e {sub}. Quai è pli pitschen che {d}: scriva {q} en il resultat.',
    [`${T}.step.up`]:
      'Ma {first}, ed i restan {left}. Quai n’è betg pli pitschen che {d}: la cifra è memia pitschna. Cun {q}: {fact} e {sub}. Scriva {q} en il resultat.',
    [`${T}.step.down`]:
      'Ma {first} è dapli che {part}: la cifra è memia gronda. Cun {q}: {fact} e {sub}. Scriva {q} en il resultat.',
    [`${T}.step.digit`]: '{estimate} {check}',
    [`${T}.hint.tens`]:
      'Quantas giadas va {d} en quai? Guarda mo ils dieschers e pensa a la tabella da {d10}.',
    [`${T}.hint.guess`]:
      'Arrunda {d} a {dr} e stima mintga cifra cun quai. Controllescha lura: quai che resta sto esser pli pitschen che {d}.',
    [`${T}.hint.multiples`]: 'U scriva l’emprim ils multipels da {d}: {list} …',
    [`${T}.feedback.too-small`]:
      'Tes rest è {r2}. Quai n’è betg pli pitschen che {d}: {d} va anc ina giada en quai. L’ultima cifra è 1 memia pitschna.',
    [`${T}.feedback.split`]:
      'Il divisur na dastga ins betg decumponer: {div} n’è betg {wrong}. Decumponer dastga ins mo il dumber che vegn dividì.',
  },
}
