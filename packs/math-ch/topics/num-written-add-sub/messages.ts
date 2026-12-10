/**
 * Messages of the generators of num.written-add-sub (vocabulary: theory.md
 * section 9). Romansh is AI-written and unreviewed (gate G4); the French and
 * Italian terms marked *(check)* in the note go to the native review too.
 */
import type { Messages } from '@openmathesis/pack-sdk'
import { NBSP, NNBSP } from '@openmathesis/pack-sdk'

// Column names: "Einer: 8 + 5 = 13" and "bei den Einern".
const DE_COL =
  '{place, select, ones {Einer} tens {Zehner} hundreds {Hunderter} thousands {Tausender} tenthousands {Zehntausender} hundredthousands {Hunderttausender} other {Millionen}}'
const DE_DAT =
  '{place, select, ones {Einern} tens {Zehnern} hundreds {Hundertern} thousands {Tausendern} tenthousands {Zehntausendern} hundredthousands {Hunderttausendern} other {Millionen}}'
const FR_COL =
  '{place, select, ones {Unités} tens {Dizaines} hundreds {Centaines} thousands {Milliers} tenthousands {Dizaines de mille} hundredthousands {Centaines de mille} other {Millions}}'
const FR_OF =
  '{place, select, ones {des unités} tens {des dizaines} hundreds {des centaines} thousands {des milliers} tenthousands {des dizaines de mille} hundredthousands {des centaines de mille} other {des millions}}'
const IT_COL =
  '{place, select, ones {Unità} tens {Decine} hundreds {Centinaia} thousands {Migliaia} tenthousands {Decine di migliaia} hundredthousands {Centinaia di migliaia} other {Milioni}}'
const IT_OF =
  '{place, select, ones {delle unità} tens {delle decine} hundreds {delle centinaia} thousands {delle migliaia} tenthousands {delle decine di migliaia} hundredthousands {delle centinaia di migliaia} other {dei milioni}}'
const EN_COL =
  '{place, select, ones {Ones} tens {Tens} hundreds {Hundreds} thousands {Thousands} tenthousands {Ten thousands} hundredthousands {Hundred thousands} other {Millions}}'
const EN_OF =
  '{place, select, ones {ones} tens {tens} hundreds {hundreds} thousands {thousands} tenthousands {ten thousands} hundredthousands {hundred thousands} other {millions}}'
const RM_COL =
  '{place, select, ones {Unitads} tens {Dieschers} hundreds {Tschientaners} thousands {Millers} tenthousands {Dieschmillers} hundredthousands {Tschientmillers} other {Milliuns}}'
const RM_OF =
  '{place, select, ones {da las unitads} tens {dals dieschers} hundreds {dals tschientaners} thousands {dals millers} tenthousands {dals dieschmillers} hundredthousands {dals tschientmillers} other {dals milliuns}}'

const A = 'num.add.written'
const S = 'num.sub.written'

export const messages: Messages = {
  'de-CH': {
    [`${A}.prompt.bare`]: 'Rechne schriftlich: {expr}',
    [`${A}.prompt.column`]: 'Rechne schriftlich, Kolonne für Kolonne: {expr}',
    [`${A}.prompt.puzzle`]:
      'In dieser Rechnung fehlt eine Ziffer. Welche Ziffer gehört an die Stelle mit dem Fragezeichen?',
    [`${A}.prompt.mistake`]:
      '{name} hat {expr} schriftlich gerechnet und {wrong} erhalten. Was ist passiert?',
    [`${A}.option.carry`]: 'Den Übertrag vergessen',
    [`${A}.option.column`]: 'Die ganze Kolonnensumme hingeschrieben',
    [`${A}.option.aligned`]: 'Die Zahlen nicht stellengerecht untereinandergeschrieben',
    [`${A}.step.layout`]:
      'Schreibe die Zahlen stellengerecht untereinander: Einer unter Einer, Zehner unter Zehner. Gerechnet wird von rechts, bei den Einern beginnend.',
    [`${A}.step.copy`]: `${DE_COL}: Hier steht nur eine Ziffer. Schreibe {d}.`,
    [`${A}.step.column`]: `${DE_COL}: {eq}. Schreibe {d}.`,
    [`${A}.step.carry`]: `${DE_COL}: {eq}. Schreibe {d}, der Übertrag {c} kommt klein in die nächste Kolonne.`,
    [`${A}.step.last`]: `${DE_COL}: {eq}. Das ist die letzte Kolonne: Schreibe {sum}.`,
    [`${A}.step.check`]: 'Resultat: {eq}. Überschlag: {est}. Das Resultat passt dazu.',
    [`${A}.step.puzzle`]:
      'Rechne wie immer von den Einern her. Die fehlende Ziffer findest du in ihrer Kolonne.',
    [`${A}.step.find`]: `Bei den ${DE_DAT} muss {known} plus die fehlende Ziffer auf {r} enden: {eq}.`,
    [`${A}.step.found`]: 'Die fehlende Ziffer ist {x}. Probe: {eq}',
    [`${A}.step.mistake`]:
      '{name} hat {wrong} erhalten. {mistake, select, carry {Der Übertrag fehlt: In jeder Kolonne steht nur die Endziffer der Summe.} column {In den Kolonnen steht die ganze Summe statt nur einer Ziffer.} other {Die Zahlen stehen nicht Einer unter Einer: Die kürzere Zahl ist nach links gerutscht.}} Richtig ist {right}.',
    [`${A}.hint.layout`]: 'Schreibe die Zahlen stellengerecht untereinander: Einer unter Einer.',
    [`${A}.hint.ones`]: 'Beginne bei den Einern: {eq}. Ist das 10 oder mehr?',
    [`${A}.hint.carry`]: 'Schreibe {d} und trage den Übertrag {c} klein in die Zehnerkolonne ein.',
    [`${A}.hint.no-carry`]: 'Schreibe {d}. Dann geht es bei den Zehnern weiter.',
    [`${A}.hint.puzzle`]:
      'Rechne von den Einern her, Kolonne für Kolonne, bis zur Kolonne mit dem Fragezeichen. Denke an die Überträge.',
    [`${A}.hint.find`]: `Bei den ${DE_DAT}: {known} plus die fehlende Ziffer muss auf {r} enden.`,
    [`${A}.hint.compare`]:
      'Rechne die Aufgabe selbst und vergleiche Kolonne für Kolonne mit dem Resultat von {name}.',
    [`${A}.hint.mistake-carry`]: 'Schau die Kolonnen an, in denen die Summe 10 oder mehr ist.',
    [`${A}.hint.mistake-column`]:
      'Zähle die Ziffern im Resultat von {name}. Wie viele sollten es etwa sein?',
    [`${A}.hint.mistake-aligned`]: 'Schau, wo bei {name} die Einer der kürzeren Zahl stehen.',
    [`${A}.feedback.carry-dropped`]: `Achtung, Übertrag: Bei den ${DE_DAT} gibt es {sum}. Schreibe {d} und trage {c} klein in die nächste Kolonne ein. Dort zählst du ihn dazu.`,
    [`${A}.feedback.column-sum`]:
      'In jede Kolonne gehört nur eine Ziffer. Von {sum} schreibst du {d} hin, die {c} ist der Übertrag für die nächste Kolonne.',
    [`${A}.feedback.misaligned`]:
      'Schreibe die Zahlen stellengerecht untereinander: Die Einer von {short} gehören unter die Einer der anderen Zahl.',
    [`${A}.feedback.puzzle-carry`]: `Bei den ${DE_DAT} kommt noch der Übertrag {c} dazu.`,

    [`${S}.prompt.bare`]: 'Rechne schriftlich: {expr}',
    [`${S}.prompt.column`]: 'Rechne schriftlich, Kolonne für Kolonne: {expr}',
    [`${S}.prompt.missing`]: 'Welche Zahl gehört ins Kästchen? {eq}',
    [`${S}.prompt.missing.spoken`]: 'Welche Zahl minus {s} gibt {d}?',
    [`${S}.prompt.mistake`]:
      '{name} hat {expr} schriftlich gerechnet und {wrong} erhalten. Was ist passiert?',
    [`${S}.option.larger`]: 'Immer die kleinere Ziffer von der grösseren abgezogen',
    [`${S}.option.carry`]: 'Die kleine 1 vergessen',
    [`${S}.option.past`]: 'Vorne die kleine 1 vergessen, wo unten keine Ziffer mehr steht',
    [`${S}.step.layout`]:
      'Schreibe die Zahlen stellengerecht untereinander, die grössere oben. Du ergänzt in jeder Kolonne von unten nach oben, bei den Einern beginnend.',
    [`${S}.step.copy`]: `${DE_COL}: Unten steht keine Ziffer mehr. Schreibe {d}.`,
    [`${S}.step.column`]: `${DE_COL}: {main} {write}`,
    [`${S}.step.column-carried`]: `${DE_COL}: {pre} {main} {write}`,
    [`${S}.step.carried`]: '{low} und die kleine 1 sind {base}.',
    [`${S}.step.only-carry`]: 'Unten steht nur die kleine 1.',
    [`${S}.step.add-on`]: '{base} plus wie viel gibt {top}? {eq}.',
    [`${S}.step.add-on-ten`]:
      '{base} plus wie viel gibt {top}? Das geht nicht, also ergänzt du bis {target}: {eq}.',
    [`${S}.step.write`]: 'Schreibe {d}.',
    [`${S}.step.write-carry`]: 'Schreibe {d} und notiere eine kleine 1 in der nächsten Kolonne.',
    [`${S}.step.write-zero`]: 'Eine 0 ganz vorne schreibt man nicht.',
    [`${S}.step.check`]: 'Resultat: {eq}. Probe: {check}.',
    [`${S}.step.inverse`]:
      'Gesucht ist die Zahl, von der man {s} wegnimmt und {d} erhält. Rechne umgekehrt: {d} plus {s}.',
    [`${S}.step.inverse-add`]: 'Rechne schriftlich: {eq}',
    [`${S}.step.inverse-check`]: 'Die gesuchte Zahl ist {m}. Probe: {eq}',
    [`${S}.step.mistake`]:
      '{name} hat {wrong} erhalten. {mistake, select, larger {In einer Kolonne hat {name} die obere Ziffer von der unteren abgezogen, statt bis zur nächsten Zehnerzahl zu ergänzen.} carry {{name} hat die kleine 1 nicht zur nächsten Ziffer unten gezählt.} other {Vorne steht unten keine Ziffer mehr, aber noch die kleine 1 von vorher: {name} hat sie vergessen.}} Richtig ist {right}.',
    [`${S}.hint.layout`]:
      'Schreibe die Zahlen stellengerecht untereinander: Einer unter Einer, die grössere Zahl oben.',
    [`${S}.hint.ones`]: 'Beginne bei den Einern: {low} plus wie viel gibt {top}? Geht das?',
    [`${S}.hint.ones-ten`]:
      'Das geht nicht, also ergänze bis zur nächsten Zehnerzahl: {eq}. Schreibe {d} und notiere eine kleine 1 bei den Zehnern.',
    [`${S}.hint.ones-fits`]: 'Das geht: Schreibe {d}. Dann weiter mit den Zehnern.',
    [`${S}.hint.missing`]: 'Welche Zahl minus {s} gibt {d}? Rechne umgekehrt.',
    [`${S}.hint.missing-add`]: 'Rechne {add} schriftlich.',
    [`${S}.hint.compare`]:
      'Rechne die Aufgabe selbst und vergleiche Kolonne für Kolonne mit dem Resultat von {name}.',
    [`${S}.hint.mistake-larger`]: 'Schau eine Kolonne an, in der oben die kleinere Ziffer steht.',
    [`${S}.hint.mistake-carry`]: 'Schau, ob {name} die kleinen 1 mitgezählt hat.',
    [`${S}.hint.mistake-past`]: 'Schau die Kolonnen vorne an, wo unten keine Ziffer mehr steht.',
    [`${S}.feedback.larger`]: `Bei den ${DE_DAT} steht oben nur {top}. Ziehe nicht die obere Ziffer von der unteren ab, sondern ergänze: {base} plus wie viel gibt {target}?`,
    [`${S}.feedback.carry`]: `Bei den ${DE_DAT} kommt die kleine 1 dazu. Notiere sie sofort, wenn du bis über 10 ergänzt hast.`,
    [`${S}.feedback.past`]: `Bei den ${DE_DAT} steht unten keine Ziffer mehr, aber die kleine 1 von vorher. Zähle sie dazu. Ein Überschlag zeigt, ob das Resultat passt.`,
  },
  'fr-CH': {
    [`${A}.prompt.bare`]: `Calcule en colonnes${NBSP}: {expr}`,
    [`${A}.prompt.column`]: `Calcule en colonnes, colonne par colonne${NBSP}: {expr}`,
    [`${A}.prompt.puzzle`]: `Il manque un chiffre dans ce calcul. Quel chiffre va à la place du point d’interrogation${NNBSP}?`,
    [`${A}.prompt.mistake`]: `{name} a calculé {expr} en colonnes et a obtenu {wrong}. Que s’est-il passé${NNBSP}?`,
    [`${A}.option.carry`]: 'La retenue a été oubliée',
    [`${A}.option.column`]: 'La somme entière de la colonne a été écrite',
    [`${A}.option.aligned`]: 'Les nombres n’ont pas été alignés unités sous unités',
    [`${A}.step.layout`]: `Écris les nombres les uns sous les autres${NBSP}: unités sous unités, dizaines sous dizaines. On calcule de droite à gauche, en commençant par les unités.`,
    [`${A}.step.copy`]: `${FR_COL}${NBSP}: il n’y a qu’un chiffre. Écris {d}.`,
    [`${A}.step.column`]: `${FR_COL}${NBSP}: {eq}. Écris {d}.`,
    [`${A}.step.carry`]: `${FR_COL}${NBSP}: {eq}. Écris {d}, la retenue {c} va en petit dans la colonne suivante.`,
    [`${A}.step.last`]: `${FR_COL}${NBSP}: {eq}. C’est la dernière colonne${NBSP}: écris {sum}.`,
    [`${A}.step.check`]: `Résultat${NBSP}: {eq}. Estimation${NBSP}: {est}. Le résultat correspond.`,
    [`${A}.step.puzzle`]:
      'Calcule comme d’habitude à partir des unités. Tu trouves le chiffre manquant dans sa colonne.',
    [`${A}.step.find`]: `Dans la colonne ${FR_OF}, {known} plus le chiffre manquant doit finir par {r}${NBSP}: {eq}.`,
    [`${A}.step.found`]: `Le chiffre manquant est {x}. Preuve${NBSP}: {eq}`,
    [`${A}.step.mistake`]: `{name} a obtenu {wrong}. {mistake, select, carry {La retenue manque${NBSP}: dans chaque colonne, il n’y a que le dernier chiffre de la somme.} column {Dans les colonnes, il y a la somme entière au lieu d’un seul chiffre.} other {Les nombres ne sont pas alignés unités sous unités${NBSP}: le plus court a glissé vers la gauche.}} Le bon résultat est {right}.`,
    [`${A}.hint.layout`]: `Écris les nombres les uns sous les autres${NBSP}: unités sous unités.`,
    [`${A}.hint.ones`]: `Commence par les unités${NBSP}: {eq}. Est-ce 10 ou plus${NNBSP}?`,
    [`${A}.hint.carry`]: 'Écris {d} et note la retenue {c} en petit dans la colonne des dizaines.',
    [`${A}.hint.no-carry`]: 'Écris {d}. Ensuite, passe aux dizaines.',
    [`${A}.hint.puzzle`]:
      'Calcule à partir des unités, colonne par colonne, jusqu’à la colonne du point d’interrogation. Pense aux retenues.',
    [`${A}.hint.find`]: `Dans la colonne ${FR_OF}${NBSP}: {known} plus le chiffre manquant doit finir par {r}.`,
    [`${A}.hint.compare`]:
      'Fais le calcul toi-même et compare colonne par colonne avec le résultat obtenu par {name}.',
    [`${A}.hint.mistake-carry`]: 'Regarde les colonnes où la somme fait 10 ou plus.',
    [`${A}.hint.mistake-column`]: `Compte les chiffres du résultat obtenu par {name}. Combien devrait-il y en avoir environ${NNBSP}?`,
    [`${A}.hint.mistake-aligned`]: 'Regarde où {name} a écrit les unités du nombre le plus court.',
    [`${A}.feedback.carry-dropped`]: `Attention à la retenue${NBSP}: dans la colonne ${FR_OF}, on obtient {sum}. Écris {d} et note {c} en petit dans la colonne suivante. Là, tu l’ajoutes.`,
    [`${A}.feedback.column-sum`]:
      'Dans chaque colonne, il n’y a qu’un chiffre. De {sum}, tu écris {d}, et {c} est la retenue pour la colonne suivante.',
    [`${A}.feedback.misaligned`]: `Écris les nombres les uns sous les autres${NBSP}: les unités de {short} vont sous les unités de l’autre nombre.`,
    [`${A}.feedback.puzzle-carry`]: `Dans la colonne ${FR_OF}, il faut encore ajouter la retenue {c}.`,

    [`${S}.prompt.bare`]: `Calcule en colonnes${NBSP}: {expr}`,
    [`${S}.prompt.column`]: `Calcule en colonnes, colonne par colonne${NBSP}: {expr}`,
    [`${S}.prompt.missing`]: `Quel nombre va dans la case${NNBSP}? {eq}`,
    [`${S}.prompt.missing.spoken`]: `Quel nombre moins {s} donne {d}${NNBSP}?`,
    [`${S}.prompt.mistake`]: `{name} a calculé {expr} en colonnes et a obtenu {wrong}. Que s’est-il passé${NNBSP}?`,
    [`${S}.option.larger`]: 'Toujours le plus petit chiffre soustrait du plus grand',
    [`${S}.option.carry`]: 'Le petit 1 a été oublié',
    [`${S}.option.past`]:
      'Le petit 1 a été oublié devant, là où il n’y a plus de chiffre en dessous',
    [`${S}.step.layout`]: `Écris les nombres les uns sous les autres, le plus grand en haut. Dans chaque colonne, tu complètes du bas vers le haut, en commençant par les unités.`,
    [`${S}.step.copy`]: `${FR_COL}${NBSP}: il n’y a plus de chiffre en dessous. Écris {d}.`,
    [`${S}.step.column`]: `${FR_COL}${NBSP}: {main} {write}`,
    [`${S}.step.column-carried`]: `${FR_COL}${NBSP}: {pre} {main} {write}`,
    [`${S}.step.carried`]: '{low} et le petit 1 font {base}.',
    [`${S}.step.only-carry`]: 'en dessous, il n’y a que le petit 1.',
    [`${S}.step.add-on`]: `{base} plus combien donne {top}${NNBSP}? {eq}.`,
    [`${S}.step.add-on-ten`]: `{base} plus combien donne {top}${NNBSP}? Ce n’est pas possible, alors tu complètes jusqu’à {target}${NBSP}: {eq}.`,
    [`${S}.step.write`]: 'Écris {d}.',
    [`${S}.step.write-carry`]: 'Écris {d} et note un petit 1 dans la colonne suivante.',
    [`${S}.step.write-zero`]: 'Un 0 tout devant ne s’écrit pas.',
    [`${S}.step.check`]: `Résultat${NBSP}: {eq}. Preuve${NBSP}: {check}.`,
    [`${S}.step.inverse`]: `On cherche le nombre dont on enlève {s} pour obtenir {d}. Calcule à l’envers${NBSP}: {d} plus {s}.`,
    [`${S}.step.inverse-add`]: `Calcule en colonnes${NBSP}: {eq}`,
    [`${S}.step.inverse-check`]: `Le nombre cherché est {m}. Preuve${NBSP}: {eq}`,
    [`${S}.step.mistake`]: `{name} a obtenu {wrong}. {mistake, select, larger {Dans une colonne, {name} a soustrait le chiffre du haut de celui du bas, au lieu de compléter jusqu’à la dizaine suivante.} carry {{name} n’a pas ajouté le petit 1 au chiffre suivant du bas.} other {Devant, il n’y a plus de chiffre en dessous, mais encore le petit 1 d’avant${NBSP}: {name} l’a oublié.}} Le bon résultat est {right}.`,
    [`${S}.hint.layout`]: `Écris les nombres les uns sous les autres${NBSP}: unités sous unités, le plus grand en haut.`,
    [`${S}.hint.ones`]: `Commence par les unités${NBSP}: {low} plus combien donne {top}${NNBSP}? Est-ce possible${NNBSP}?`,
    [`${S}.hint.ones-ten`]: `Ce n’est pas possible, alors complète jusqu’à la dizaine suivante${NBSP}: {eq}. Écris {d} et note un petit 1 chez les dizaines.`,
    [`${S}.hint.ones-fits`]: `C’est possible${NBSP}: écris {d}. Ensuite, passe aux dizaines.`,
    [`${S}.hint.missing`]: `Quel nombre moins {s} donne {d}${NNBSP}? Calcule à l’envers.`,
    [`${S}.hint.missing-add`]: 'Calcule {add} en colonnes.',
    [`${S}.hint.compare`]:
      'Fais le calcul toi-même et compare colonne par colonne avec le résultat obtenu par {name}.',
    [`${S}.hint.mistake-larger`]: 'Regarde une colonne où le plus petit chiffre est en haut.',
    [`${S}.hint.mistake-carry`]: 'Regarde si {name} a compté les petits 1.',
    [`${S}.hint.mistake-past`]:
      'Regarde les colonnes de devant, là où il n’y a plus de chiffre en dessous.',
    [`${S}.feedback.larger`]: `Dans la colonne ${FR_OF}, il n’y a que {top} en haut. Ne soustrais pas le chiffre du haut de celui du bas, mais complète${NBSP}: {base} plus combien donne {target}${NNBSP}?`,
    [`${S}.feedback.carry`]: `Dans la colonne ${FR_OF}, il faut ajouter le petit 1. Note-le tout de suite quand tu as complété au-delà de 10.`,
    [`${S}.feedback.past`]: `Dans la colonne ${FR_OF}, il n’y a plus de chiffre en dessous, mais le petit 1 d’avant. Ajoute-le. Une estimation montre si le résultat convient.`,
  },
  'it-CH': {
    [`${A}.prompt.bare`]: 'Calcola in colonna: {expr}',
    [`${A}.prompt.column`]: 'Calcola in colonna, una colonna alla volta: {expr}',
    [`${A}.prompt.puzzle`]:
      'In questo calcolo manca una cifra. Quale cifra va al posto del punto interrogativo?',
    [`${A}.prompt.mistake`]:
      '{name} ha calcolato {expr} in colonna e ha ottenuto {wrong}. Che cosa è successo?',
    [`${A}.option.carry`]: 'Ha dimenticato il riporto',
    [`${A}.option.column`]: 'Ha scritto la somma intera della colonna',
    [`${A}.option.aligned`]: 'Non ha incolonnato i numeri unità sotto unità',
    [`${A}.step.layout`]:
      'Incolonna i numeri: unità sotto unità, decine sotto decine. Si calcola da destra, cominciando dalle unità.',
    [`${A}.step.copy`]: `${IT_COL}: c’è una sola cifra. Scrivi {d}.`,
    [`${A}.step.column`]: `${IT_COL}: {eq}. Scrivi {d}.`,
    [`${A}.step.carry`]: `${IT_COL}: {eq}. Scrivi {d}, il riporto {c} va in piccolo nella colonna successiva.`,
    [`${A}.step.last`]: `${IT_COL}: {eq}. È l’ultima colonna: scrivi {sum}.`,
    [`${A}.step.check`]: 'Risultato: {eq}. Stima: {est}. Il risultato va bene.',
    [`${A}.step.puzzle`]:
      'Calcola come sempre partendo dalle unità. La cifra mancante la trovi nella sua colonna.',
    [`${A}.step.find`]: `Nella colonna ${IT_OF}, {known} più la cifra mancante deve finire con {r}: {eq}.`,
    [`${A}.step.found`]: 'La cifra mancante è {x}. Prova: {eq}',
    [`${A}.step.mistake`]:
      '{name} ha ottenuto {wrong}. {mistake, select, carry {Manca il riporto: in ogni colonna c’è solo l’ultima cifra della somma.} column {Nelle colonne c’è la somma intera invece di una sola cifra.} other {I numeri non sono incolonnati unità sotto unità: il numero più corto è scivolato a sinistra.}} Il risultato giusto è {right}.',
    [`${A}.hint.layout`]: 'Incolonna i numeri: unità sotto unità.',
    [`${A}.hint.ones`]: 'Comincia dalle unità: {eq}. Fa 10 o più?',
    [`${A}.hint.carry`]:
      'Scrivi {d} e annota il riporto {c} in piccolo nella colonna delle decine.',
    [`${A}.hint.no-carry`]: 'Scrivi {d}. Poi si continua con le decine.',
    [`${A}.hint.puzzle`]:
      'Calcola partendo dalle unità, una colonna alla volta, fino alla colonna con il punto interrogativo. Pensa ai riporti.',
    [`${A}.hint.find`]: `Nella colonna ${IT_OF}: {known} più la cifra mancante deve finire con {r}.`,
    [`${A}.hint.compare`]:
      'Fai il calcolo da solo e confronta colonna per colonna con il risultato di {name}.',
    [`${A}.hint.mistake-carry`]: 'Guarda le colonne in cui la somma è 10 o più.',
    [`${A}.hint.mistake-column`]:
      'Conta le cifre del risultato di {name}. Più o meno quante dovrebbero essere?',
    [`${A}.hint.mistake-aligned`]: 'Guarda dove {name} ha scritto le unità del numero più corto.',
    [`${A}.feedback.carry-dropped`]: `Attenzione al riporto: nella colonna ${IT_OF} si ottiene {sum}. Scrivi {d} e annota {c} in piccolo nella colonna successiva. Lì lo aggiungi.`,
    [`${A}.feedback.column-sum`]:
      'In ogni colonna va una sola cifra. Di {sum} scrivi {d}, e {c} è il riporto per la colonna successiva.',
    [`${A}.feedback.misaligned`]:
      'Incolonna i numeri: le unità di {short} vanno sotto le unità dell’altro numero.',
    [`${A}.feedback.puzzle-carry`]: `Nella colonna ${IT_OF} bisogna aggiungere anche il riporto {c}.`,

    [`${S}.prompt.bare`]: 'Calcola in colonna: {expr}',
    [`${S}.prompt.column`]: 'Calcola in colonna, una colonna alla volta: {expr}',
    [`${S}.prompt.missing`]: 'Quale numero va nella casella? {eq}',
    [`${S}.prompt.missing.spoken`]: 'Quale numero meno {s} dà {d}?',
    [`${S}.prompt.mistake`]:
      '{name} ha calcolato {expr} in colonna e ha ottenuto {wrong}. Che cosa è successo?',
    [`${S}.option.larger`]: 'Ha sempre tolto la cifra più piccola da quella più grande',
    [`${S}.option.carry`]: 'Ha dimenticato il piccolo 1',
    [`${S}.option.past`]: 'Ha dimenticato il piccolo 1 davanti, dove sotto non c’è più una cifra',
    [`${S}.step.layout`]:
      'Incolonna i numeri, il più grande sopra. In ogni colonna completi dal basso verso l’alto, cominciando dalle unità.',
    [`${S}.step.copy`]: `${IT_COL}: sotto non c’è più nessuna cifra. Scrivi {d}.`,
    [`${S}.step.column`]: `${IT_COL}: {main} {write}`,
    [`${S}.step.column-carried`]: `${IT_COL}: {pre} {main} {write}`,
    [`${S}.step.carried`]: '{low} e il piccolo 1 fanno {base}.',
    [`${S}.step.only-carry`]: 'sotto c’è solo il piccolo 1.',
    [`${S}.step.add-on`]: '{base} più quanto fa {top}? {eq}.',
    [`${S}.step.add-on-ten`]:
      '{base} più quanto fa {top}? Non si può, quindi completi fino a {target}: {eq}.',
    [`${S}.step.write`]: 'Scrivi {d}.',
    [`${S}.step.write-carry`]: 'Scrivi {d} e annota un piccolo 1 nella colonna successiva.',
    [`${S}.step.write-zero`]: 'Uno 0 proprio davanti non si scrive.',
    [`${S}.step.check`]: 'Risultato: {eq}. Prova: {check}.',
    [`${S}.step.inverse`]:
      'Si cerca il numero da cui si toglie {s} e si ottiene {d}. Calcola al contrario: {d} più {s}.',
    [`${S}.step.inverse-add`]: 'Calcola in colonna: {eq}',
    [`${S}.step.inverse-check`]: 'Il numero cercato è {m}. Prova: {eq}',
    [`${S}.step.mistake`]:
      '{name} ha ottenuto {wrong}. {mistake, select, larger {In una colonna {name} ha tolto la cifra di sopra da quella di sotto, invece di completare fino alla decina successiva.} carry {{name} non ha aggiunto il piccolo 1 alla cifra successiva di sotto.} other {Davanti sotto non c’è più nessuna cifra, ma c’è ancora il piccolo 1 di prima: {name} l’ha dimenticato.}} Il risultato giusto è {right}.',
    [`${S}.hint.layout`]: 'Incolonna i numeri: unità sotto unità, il numero più grande sopra.',
    [`${S}.hint.ones`]: 'Comincia dalle unità: {low} più quanto fa {top}? Si può?',
    [`${S}.hint.ones-ten`]:
      'Non si può, quindi completa fino alla decina successiva: {eq}. Scrivi {d} e annota un piccolo 1 nelle decine.',
    [`${S}.hint.ones-fits`]: 'Si può: scrivi {d}. Poi continua con le decine.',
    [`${S}.hint.missing`]: 'Quale numero meno {s} dà {d}? Calcola al contrario.',
    [`${S}.hint.missing-add`]: 'Calcola {add} in colonna.',
    [`${S}.hint.compare`]:
      'Fai il calcolo da solo e confronta colonna per colonna con il risultato di {name}.',
    [`${S}.hint.mistake-larger`]: 'Guarda una colonna in cui sopra c’è la cifra più piccola.',
    [`${S}.hint.mistake-carry`]: 'Guarda se {name} ha contato i piccoli 1.',
    [`${S}.hint.mistake-past`]: 'Guarda le colonne davanti, dove sotto non c’è più nessuna cifra.',
    [`${S}.feedback.larger`]: `Nella colonna ${IT_OF} sopra c’è solo {top}. Non togliere la cifra di sopra da quella di sotto, ma completa: {base} più quanto fa {target}?`,
    [`${S}.feedback.carry`]: `Nella colonna ${IT_OF} si aggiunge il piccolo 1. Annotalo subito quando hai completato oltre il 10.`,
    [`${S}.feedback.past`]: `Nella colonna ${IT_OF} sotto non c’è più nessuna cifra, ma il piccolo 1 di prima. Aggiungilo. Una stima mostra se il risultato va bene.`,
  },
  en: {
    [`${A}.prompt.bare`]: 'Work it out in columns: {expr}',
    [`${A}.prompt.column`]: 'Work it out in columns, one column at a time: {expr}',
    [`${A}.prompt.puzzle`]:
      'One digit is missing in this calculation. Which digit belongs where the question mark is?',
    [`${A}.prompt.mistake`]:
      '{name} worked out {expr} in columns and got {wrong}. What went wrong?',
    [`${A}.option.carry`]: 'Forgot the carry',
    [`${A}.option.column`]: 'Wrote down the whole column sum',
    [`${A}.option.aligned`]: 'Did not line up the numbers ones under ones',
    [`${A}.step.layout`]:
      'Write the numbers in columns: ones under ones, tens under tens. You work from the right, starting with the ones.',
    [`${A}.step.copy`]: `${EN_COL}: there is only one digit. Write {d}.`,
    [`${A}.step.column`]: `${EN_COL}: {eq}. Write {d}.`,
    [`${A}.step.carry`]: `${EN_COL}: {eq}. Write {d}; the carry {c} goes small into the next column.`,
    [`${A}.step.last`]: `${EN_COL}: {eq}. This is the last column: write {sum}.`,
    [`${A}.step.check`]: 'Result: {eq}. Estimate: {est}. The result fits.',
    [`${A}.step.puzzle`]: 'Work as usual from the ones. You find the missing digit in its column.',
    [`${A}.step.find`]: `In the ${EN_OF} column, {known} plus the missing digit must end in {r}: {eq}.`,
    [`${A}.step.found`]: 'The missing digit is {x}. Check: {eq}',
    [`${A}.step.mistake`]:
      '{name} got {wrong}. {mistake, select, carry {The carry is missing: each column only has the last digit of its sum.} column {The columns have the whole sum instead of one digit.} other {The numbers are not lined up ones under ones: the shorter number slipped to the left.}} The right result is {right}.',
    [`${A}.hint.layout`]: 'Write the numbers in columns: ones under ones.',
    [`${A}.hint.ones`]: 'Start with the ones: {eq}. Is that 10 or more?',
    [`${A}.hint.carry`]: 'Write {d} and put the carry {c} small into the tens column.',
    [`${A}.hint.no-carry`]: 'Write {d}. Then go on with the tens.',
    [`${A}.hint.puzzle`]:
      'Work from the ones, column by column, up to the column with the question mark. Remember the carries.',
    [`${A}.hint.find`]: `In the ${EN_OF} column: {known} plus the missing digit must end in {r}.`,
    [`${A}.hint.compare`]:
      'Work it out yourself and compare column by column with the result {name} got.',
    [`${A}.hint.mistake-carry`]: 'Look at the columns where the sum is 10 or more.',
    [`${A}.hint.mistake-column`]:
      'Count the digits in the result of {name}. About how many should there be?',
    [`${A}.hint.mistake-aligned`]: 'Look where {name} wrote the ones of the shorter number.',
    [`${A}.feedback.carry-dropped`]: `Watch the carry: in the ${EN_OF} column you get {sum}. Write {d} and put {c} small into the next column. Add it there.`,
    [`${A}.feedback.column-sum`]:
      'Each column holds only one digit. Of {sum} you write {d}; the {c} is the carry for the next column.',
    [`${A}.feedback.misaligned`]:
      'Write the numbers in columns: the ones of {short} go under the ones of the other number.',
    [`${A}.feedback.puzzle-carry`]: `In the ${EN_OF} column the carry {c} is added too.`,

    [`${S}.prompt.bare`]: 'Work it out in columns: {expr}',
    [`${S}.prompt.column`]: 'Work it out in columns, one column at a time: {expr}',
    [`${S}.prompt.missing`]: 'Which number goes in the box? {eq}',
    [`${S}.prompt.missing.spoken`]: 'Which number minus {s} gives {d}?',
    [`${S}.prompt.mistake`]:
      '{name} worked out {expr} in columns and got {wrong}. What went wrong?',
    [`${S}.option.larger`]: 'Always took the smaller digit from the larger one',
    [`${S}.option.carry`]: 'Forgot the small 1',
    [`${S}.option.past`]: 'Forgot the small 1 at the front, where there is no digit below',
    [`${S}.step.layout`]:
      'Write the numbers in columns, the larger one on top. In each column you add on from the bottom to the top, starting with the ones.',
    [`${S}.step.copy`]: `${EN_COL}: there is no digit below any more. Write {d}.`,
    [`${S}.step.column`]: `${EN_COL}: {main} {write}`,
    [`${S}.step.column-carried`]: `${EN_COL}: {pre} {main} {write}`,
    [`${S}.step.carried`]: '{low} and the small 1 make {base}.',
    [`${S}.step.only-carry`]: 'below there is only the small 1.',
    [`${S}.step.add-on`]: '{base} plus what makes {top}? {eq}.',
    [`${S}.step.add-on-ten`]:
      '{base} plus what makes {top}? That does not work, so you add on up to {target}: {eq}.',
    [`${S}.step.write`]: 'Write {d}.',
    [`${S}.step.write-carry`]: 'Write {d} and note a small 1 in the next column.',
    [`${S}.step.write-zero`]: 'A 0 at the very front is not written.',
    [`${S}.step.check`]: 'Result: {eq}. Check: {check}.',
    [`${S}.step.inverse`]:
      'We are looking for the number that gives {d} when you take away {s}. Work backwards: {d} plus {s}.',
    [`${S}.step.inverse-add`]: 'Work it out in columns: {eq}',
    [`${S}.step.inverse-check`]: 'The number is {m}. Check: {eq}',
    [`${S}.step.mistake`]:
      '{name} got {wrong}. {mistake, select, larger {In one column {name} took the top digit from the bottom one instead of adding on to the next ten.} carry {{name} did not add the small 1 to the next digit below.} other {At the front there is no digit below, but still the small 1 from before: {name} forgot it.}} The right result is {right}.',
    [`${S}.hint.layout`]:
      'Write the numbers in columns: ones under ones, the larger number on top.',
    [`${S}.hint.ones`]: 'Start with the ones: {low} plus what makes {top}? Does that work?',
    [`${S}.hint.ones-ten`]:
      'That does not work, so add on up to the next ten: {eq}. Write {d} and note a small 1 in the tens.',
    [`${S}.hint.ones-fits`]: 'That works: write {d}. Then go on with the tens.',
    [`${S}.hint.missing`]: 'Which number minus {s} gives {d}? Work backwards.',
    [`${S}.hint.missing-add`]: 'Work out {add} in columns.',
    [`${S}.hint.compare`]:
      'Work it out yourself and compare column by column with the result {name} got.',
    [`${S}.hint.mistake-larger`]: 'Look at a column where the smaller digit is on top.',
    [`${S}.hint.mistake-carry`]: 'Check whether {name} counted the small 1s.',
    [`${S}.hint.mistake-past`]: 'Look at the front columns, where there is no digit below.',
    [`${S}.feedback.larger`]: `In the ${EN_OF} column there is only {top} on top. Do not take the top digit from the bottom one; add on: {base} plus what makes {target}?`,
    [`${S}.feedback.carry`]: `In the ${EN_OF} column you have to add the small 1. Note it at once when you have added on past 10.`,
    [`${S}.feedback.past`]: `In the ${EN_OF} column there is no digit below, but the small 1 from before. Add it. An estimate shows whether the result fits.`,
  },
  rm: {
    [`${A}.prompt.bare`]: 'Quinta en scrit: {expr}',
    [`${A}.prompt.column`]: 'Quinta en scrit, colonna per colonna: {expr}',
    [`${A}.prompt.puzzle`]:
      'En quest quint manca ina cifra. Tge cifra tutga al lieu cun il segn da dumonda?',
    [`${A}.prompt.mistake`]:
      '{name} ha quintà {expr} en scrit ed ha survegnì {wrong}. Tge è capità?',
    [`${A}.option.carry`]: 'Emblidà il transport',
    [`${A}.option.column`]: 'Scrit la summa entira da la colonna',
    [`${A}.option.aligned`]: 'Betg scrit ils dumbers unitad sut unitad',
    [`${A}.step.layout`]:
      'Scriva ils dumbers in sut l’auter: unitad sut unitad, diesch sut diesch. Ins quinta da dretga, cumenzond cun las unitads.',
    [`${A}.step.copy`]: `${RM_COL}: Qua stat mo ina cifra. Scriva {d}.`,
    [`${A}.step.column`]: `${RM_COL}: {eq}. Scriva {d}.`,
    [`${A}.step.carry`]: `${RM_COL}: {eq}. Scriva {d}, il transport {c} va pitschen en la proxima colonna.`,
    [`${A}.step.last`]: `${RM_COL}: {eq}. Quai è l’ultima colonna: scriva {sum}.`,
    [`${A}.step.check`]: 'Resultat: {eq}. Stima: {est}. Il resultat va bain.',
    [`${A}.step.puzzle`]:
      'Quinta sco adina a partir da las unitads. La cifra che manca chattas ti en sia colonna.',
    [`${A}.step.find`]: `En la colonna ${RM_OF} sto {known} plus la cifra che manca finir cun {r}: {eq}.`,
    [`${A}.step.found`]: 'La cifra che manca è {x}. Cumprova: {eq}',
    [`${A}.step.mistake`]:
      '{name} ha survegnì {wrong}. {mistake, select, carry {Il transport manca: En mintga colonna stat mo l’ultima cifra da la summa.} column {En las colonnas stat la summa entira empè d’ina suletta cifra.} other {Ils dumbers na stattan betg unitad sut unitad: il dumber pli curt è sglischà a sanestra.}} Endretg è {right}.',
    [`${A}.hint.layout`]: 'Scriva ils dumbers in sut l’auter: unitad sut unitad.',
    [`${A}.hint.ones`]: 'Cumenza cun las unitads: {eq}. È quai 10 u dapli?',
    [`${A}.hint.carry`]:
      'Scriva {d} e nota il transport {c} pitschen en la colonna dals dieschers.',
    [`${A}.hint.no-carry`]: 'Scriva {d}. Lura vai vinavant cun ils dieschers.',
    [`${A}.hint.puzzle`]:
      'Quinta a partir da las unitads, colonna per colonna, fin a la colonna cun il segn da dumonda. Pensa als transports.',
    [`${A}.hint.find`]: `En la colonna ${RM_OF}: {known} plus la cifra che manca sto finir cun {r}.`,
    [`${A}.hint.compare`]:
      'Quinta l’incumbensa sez e cumpareglia colonna per colonna cun il resultat da {name}.',
    [`${A}.hint.mistake-carry`]: 'Guarda las colonnas, nua che la summa è 10 u dapli.',
    [`${A}.hint.mistake-column`]:
      'Dumbra las cifras en il resultat da {name}. Circa quantas duessan quai esser?',
    [`${A}.hint.mistake-aligned`]:
      'Guarda, nua che {name} ha scrit las unitads dal dumber pli curt.',
    [`${A}.feedback.carry-dropped`]: `Attenziun, transport: En la colonna ${RM_OF} dat quai {sum}. Scriva {d} e nota {c} pitschen en la proxima colonna. Là al dumbras ti tiers.`,
    [`${A}.feedback.column-sum`]:
      'En mintga colonna tutga mo ina cifra. Da {sum} scrivas ti {d}, il {c} è il transport per la proxima colonna.',
    [`${A}.feedback.misaligned`]:
      'Scriva ils dumbers in sut l’auter: las unitads da {short} tutgan sut las unitads da l’auter dumber.',
    [`${A}.feedback.puzzle-carry`]: `En la colonna ${RM_OF} vegn anc il transport {c} tiers.`,

    [`${S}.prompt.bare`]: 'Quinta en scrit: {expr}',
    [`${S}.prompt.column`]: 'Quinta en scrit, colonna per colonna: {expr}',
    [`${S}.prompt.missing`]: 'Tge dumber tutga en la chascheta? {eq}',
    [`${S}.prompt.missing.spoken`]: 'Tge dumber minus {s} dat {d}?',
    [`${S}.prompt.mistake`]:
      '{name} ha quintà {expr} en scrit ed ha survegnì {wrong}. Tge è capità?',
    [`${S}.option.larger`]: 'Adina subtrahà la cifra pli pitschna da la pli gronda',
    [`${S}.option.carry`]: 'Emblidà il pitschen 1',
    [`${S}.option.past`]: 'Emblidà il pitschen 1 davant, nua che sut na stat nagina cifra pli',
    [`${S}.step.layout`]:
      'Scriva ils dumbers in sut l’auter, il pli grond survart. En mintga colonna cumplettas ti da sut ensi, cumenzond cun las unitads.',
    [`${S}.step.copy`]: `${RM_COL}: Sut na stat nagina cifra pli. Scriva {d}.`,
    [`${S}.step.column`]: `${RM_COL}: {main} {write}`,
    [`${S}.step.column-carried`]: `${RM_COL}: {pre} {main} {write}`,
    [`${S}.step.carried`]: '{low} ed il pitschen 1 fan {base}.',
    [`${S}.step.only-carry`]: 'sut stat mo il pitschen 1.',
    [`${S}.step.add-on`]: '{base} plus quant dat {top}? {eq}.',
    [`${S}.step.add-on-ten`]:
      '{base} plus quant dat {top}? Quai na va betg, pia cumplettas ti fin {target}: {eq}.',
    [`${S}.step.write`]: 'Scriva {d}.',
    [`${S}.step.write-carry`]: 'Scriva {d} e nota in pitschen 1 en la proxima colonna.',
    [`${S}.step.write-zero`]: 'Ina 0 dal tut davant na scriva ins betg.',
    [`${S}.step.check`]: 'Resultat: {eq}. Cumprova: {check}.',
    [`${S}.step.inverse`]:
      'Ins tschertga il dumber dal qual ins prenda davent {s} e survegn {d}. Quinta enavos: {d} plus {s}.',
    [`${S}.step.inverse-add`]: 'Quinta en scrit: {eq}',
    [`${S}.step.inverse-check`]: 'Il dumber tschertgà è {m}. Cumprova: {eq}',
    [`${S}.step.mistake`]:
      '{name} ha survegnì {wrong}. {mistake, select, larger {En ina colonna ha {name} subtrahà la cifra survart da quella sut, empè da cumplettar fin al proxim diesch.} carry {{name} n’ha betg dumbrà il pitschen 1 tiers a la proxima cifra sut.} other {Davant na stat sut nagina cifra pli, ma anc il pitschen 1 da avant: {name} l’ha emblidà.}} Endretg è {right}.',
    [`${S}.hint.layout`]:
      'Scriva ils dumbers in sut l’auter: unitad sut unitad, il dumber pli grond survart.',
    [`${S}.hint.ones`]: 'Cumenza cun las unitads: {low} plus quant dat {top}? Va quai?',
    [`${S}.hint.ones-ten`]:
      'Quai na va betg, pia cumpletta fin al proxim diesch: {eq}. Scriva {d} e nota in pitschen 1 tar ils dieschers.',
    [`${S}.hint.ones-fits`]: 'Quai va: scriva {d}. Lura vinavant cun ils dieschers.',
    [`${S}.hint.missing`]: 'Tge dumber minus {s} dat {d}? Quinta enavos.',
    [`${S}.hint.missing-add`]: 'Quinta {add} en scrit.',
    [`${S}.hint.compare`]:
      'Quinta l’incumbensa sez e cumpareglia colonna per colonna cun il resultat da {name}.',
    [`${S}.hint.mistake-larger`]: 'Guarda ina colonna, nua che la cifra pli pitschna stat survart.',
    [`${S}.hint.mistake-carry`]: 'Guarda, sche {name} ha dumbrà tiers ils pitschens 1.',
    [`${S}.hint.mistake-past`]: 'Guarda las colonnas davant, nua che sut na stat nagina cifra pli.',
    [`${S}.feedback.larger`]: `En la colonna ${RM_OF} stat survart mo {top}. Na subtraha betg la cifra survart da quella sut, mabain cumpletta: {base} plus quant dat {target}?`,
    [`${S}.feedback.carry`]: `En la colonna ${RM_OF} vegn il pitschen 1 tiers. Nota el immediat, cura che ti has cumplettà sur 10.`,
    [`${S}.feedback.past`]: `En la colonna ${RM_OF} na stat sut nagina cifra pli, ma il pitschen 1 da avant. Dumbra el tiers. Ina stima mussa, sch’il resultat va bain.`,
  },
}
