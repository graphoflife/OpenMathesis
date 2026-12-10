/**
 * Messages of the lessons, the summary and the "Wozu?" cards of
 * num.written-mul-div (theory.md sections 8, 9 and 11). Romansh is
 * AI-written and unreviewed (gate G4).
 */
import type { Messages } from '@openmathesis/pack-sdk'
import { NBSP, NNBSP } from '@openmathesis/pack-sdk'

const M = 'num.mul.written.lesson'
const D = 'num.div.written.lesson'
const T = 'num.div2.lesson'
const K = 'num.written-mul-div.summary'
const U = 'num.written-mul-div.use'

export const pageMessages: Messages = {
  'de-CH': {
    [`${M}.cross`]:
      'Das Malkreuz zerlegt 26 in 20 und 6: {split}. So entstehen zwei Teilprodukte, 6940 und 2082. Die schriftliche Multiplikation rechnet dieselben Teilprodukte, sie schreibt sie nur kürzer auf.',
    [`${M}.tens-row`]:
      'Schriftlich beginnst du mit der Zehnerziffer 2: {eq}. Die 2 steht für 2 Zehner, also bedeutet die Zeile 694 Zehner, das sind 6940. Darum rückt sie eine Stelle nach links: Ihre letzte Ziffer 4 steht unter der 2. Die 0 am Ende musst du nicht schreiben.',
    [`${M}.ones-row`]:
      'Dann die Zeile für die Einerziffer 6, von rechts nach links: {f1}, schreibe 2, der Übertrag 4 kommt klein zur nächsten Stelle. {f2}, schreibe 8, Übertrag 2. {f3}, schreibe 20. Die Zeile 2082 endet ganz rechts, unter der 6.',
    [`${M}.add`]:
      'Zum Schluss addierst du die beiden Zeilen stellengerecht: {sum}. Überschlag: {est}. Das Resultat passt dazu.',
    [`${D}.thousands`]:
      'Sechs Personen teilen 7452 Franken: 7 Tausendernoten, 4 Hunderternoten, 5 Zehnernoten und 2 Einfränkler. Zuerst die Tausendernoten: Jede Person bekommt 1. Verteilt sind 6, eine Tausendernote bleibt übrig.',
    [`${D}.hundreds`]:
      'Die übrige Tausendernote wechselst du in 10 Hunderternoten. Mit den 4 Hunderternoten sind das 14. Jede Person bekommt 2, verteilt sind 12. Es bleiben 2 Hunderternoten.',
    [`${D}.tens`]:
      'Die 2 Hunderternoten wechselst du in 20 Zehnernoten. Mit den 5 sind das 25. Jede Person bekommt 4, verteilt sind 24, eine bleibt übrig. Sie wird zu 10 Einfränklern, mit den 2 sind das 12. Jede Person bekommt 2. Jetzt hat jede Person 1242 Franken.',
    [`${D}.written`]:
      'Schriftlich schreibst du dasselbe kurz auf. Jede Stufe ist eine Runde: teilen, malrechnen, subtrahieren. Was übrig bleibt, wird in die nächste Stelle gewechselt: Du holst die nächste Ziffer herunter. Probe: {check}.',
    [`${D}.estimate`]:
      'Bevor du rechnest, überschlägst du: {div} ist etwas mehr als {low}. Das Resultat hat also 4 Stellen und beginnt mit 1.',
    [`${D}.start`]:
      'Wo beginnt das Resultat? Bei {div} geht {first} nicht: 6 passt nicht in 1. Du beginnst mit {part}, also bei den Hundertern. Das Resultat hat 3 Stellen.',
    [`${D}.zero`]:
      'Ab dem Anfang gibt jede Ziffer eine Stelle im Resultat, auch wenn der Divisor nicht hineinpasst. {eq}: 6 passt nicht in 3, darum steht eine 0 im Resultat. Ohne die 0 käme 153 heraus: Es fehlte eine Stelle.',
    [`${D}.check`]:
      'Am Schluss machst du die Probe: {check}. Bleibt ein Rest, zählst du ihn dazu: {rest}, denn {back}.',
    [`${T}.multiples`]:
      'Bei {div} beginnst du mit {part}. Wie oft passt 29 in 165? Schreibe die Vielfachen von 29 auf: 29, 58, 87, 116, 145, 174 … Die grösste Zahl, die nicht über 165 liegt, ist 145: {fit}. Es bleiben 20.',
    [`${T}.down`]:
      'Hole die 3 herunter: 203. Die Liste geht weiter: 174, 203. Also {fit}, und es bleibt nichts übrig. {res}.',
    [`${T}.round`]:
      'Ohne Liste schätzt du mit dem gerundeten Divisor: 29 ist fast 30. {g1} ergibt etwa 5. {g2} ergibt etwa 6. Aber {wrong}, und es bleiben 29. Das ist nicht kleiner als 29: 29 passt noch einmal hinein, die Ziffer ist 7. Prüfe darum jede Ziffer: Was übrig bleibt, muss kleiner als der Divisor sein.',

    [`${K}.h-mul`]: 'Schriftlich multiplizieren',
    [`${K}.mul`]:
      'Für jede Ziffer des zweiten Faktors rechnest du eine Zeile, von rechts nach links mit Überträgen. Jede Zeile endet unter ihrer Ziffer. Am Schluss addierst du die Zeilen.',
    [`${K}.mul-picture`]:
      'Die Zeile für die Zehnerziffer 2 bedeutet 694 Zehner: Sie rückt eine Stelle nach links.',
    [`${K}.h-div`]: 'Schriftlich dividieren',
    [`${K}.div`]:
      'Beginne mit dem ersten Teil, in den der Divisor passt. In jedem Schritt: teilen, malrechnen, subtrahieren, die nächste Ziffer herunterholen. Was übrig bleibt, muss kleiner als der Divisor sein.',
    [`${K}.div-picture`]: 'Jede Stufe ist ein Schritt. Die Zahl ganz unten ist der Rest, hier 0.',
    [`${K}.zero-rest`]:
      'Passt der Divisor nicht, gehört eine 0 ins Resultat: {zero}. Was am Schluss übrig bleibt, ist der Rest: {rest}.',
    [`${K}.h-div2`]: 'Zweistellige Divisoren',
    [`${K}.div2`]:
      'Runde den Divisor auf Zehner und schätze damit jede Ziffer. Prüfe sie dann mit dem genauen Divisor: {guess} ergibt etwa 6, aber {wrong} lässt von 203 noch 29 übrig. Die Ziffer ist also 7.',
    [`${K}.h-check`]: 'Kontrollieren',
    [`${K}.check`]:
      'Überschlag: {est}. Er zeigt auch, wie viele Stellen das Resultat hat. Probe bei der Division: Resultat mal Divisor, plus Rest, gibt die Zahl, die du geteilt hast: {back}.',
    [`${K}.word.row`]: 'Zeile (Teilprodukt)',
    [`${K}.meaning.row`]:
      'Der erste Faktor mal eine Ziffer des zweiten. Die Zeile endet unter dieser Ziffer.',
    [`${K}.word.down`]: 'herunterholen',
    [`${K}.meaning.down`]:
      'Die nächste Ziffer neben das schreiben, was übrig bleibt. So wechselst du den Rest in die nächste Stelle.',
    [`${K}.word.rest`]: 'Rest',
    [`${K}.meaning.rest`]: 'Was am Schluss übrig bleibt. Er ist immer kleiner als der Divisor.',
    [`${K}.word.digits`]: 'Stellenzahl',
    [`${K}.meaning.digits`]:
      'Wie viele Ziffern das Resultat hat. 7452 geteilt durch 6 hat 4 Stellen, weil 6 schon in die 7 passt.',
    [`${K}.word.check`]: 'Probe',
    [`${K}.meaning.check`]:
      'Die Umkehrrechnung: Resultat mal Divisor gibt wieder die Zahl, die du geteilt hast.',

    [`${U}.instalments.who`]: 'Eine Familie',
    [`${U}.instalments.said`]:
      'Der Musikunterricht kostet im Jahr 1476 Franken. Die Familie zahlt in 12 gleichen Monatsraten: {eq}. Jeden Monat sind es 123 Franken. Probe: {check}.',
    [`${U}.bus.who`]: 'Eine Schulklasse',
    [`${U}.bus.said`]:
      'Der Car für das Klassenlager kostet 1080 Franken. Die 24 Kinder teilen sich die Kosten: {eq}. Jedes Kind bezahlt 45 Franken.',
    [`${U}.licence.who`]: 'Kauffrau EFZ',
    [`${U}.licence.said`]:
      'Eine Softwarelizenz kostet die Firma 4260 Franken im Jahr. Für das Budget verteilt sie den Betrag auf 12 Monate: {eq}. Das rechnet die Tabellenkalkulation. Mit dem Überschlag {est} sieht sie aber sofort, ob die Zahl stimmen kann: Das Resultat hat 3 Stellen und liegt etwas über 300.',
    [`${U}.cable.who`]: 'Elektroinstallateur EFZ',
    [`${U}.cable.said`]:
      'Auf einer Kabelrolle sind 500 m Kabel. Für jede Leitung braucht er 24 m. Wie viele Leitungen gibt die Rolle? {eq}: Das Kabel reicht für 20 Leitungen, und 20 m bleiben übrig.',
    [`${U}.rafters.who`]: 'Zimmerin EFZ',
    [`${U}.rafters.said`]:
      'Für ein Dach braucht sie 24 Sparren, jeder ist 4350 mm lang. Für die Materialliste rechnet sie die ganze Länge aus: {eq}. Das sind gut 104 m Holz.',
    [`${U}.rafters.count`]: 'Anzahl Sparren',
    [`${U}.rafters.total`]: 'Ganze Länge',
    [`${U}.rafters.metres`]: 'In Metern',
  },
  'fr-CH': {
    [`${M}.cross`]: `Le tableau en croix décompose 26 en 20 et 6${NBSP}: {split}. Cela donne deux produits partiels, 6940 et 2082. La multiplication en colonnes calcule les mêmes produits partiels, elle les écrit seulement de façon plus courte.`,
    [`${M}.tens-row`]: `En colonnes, tu commences par le chiffre des dizaines 2${NBSP}: {eq}. Le 2 vaut 2 dizaines, donc la ligne vaut 694 dizaines, c’est-à-dire 6940. C’est pourquoi elle est décalée d’un rang vers la gauche${NBSP}: son dernier chiffre 4 est sous le 2. Tu n’as pas besoin d’écrire le 0 à la fin.`,
    [`${M}.ones-row`]: `Puis la ligne du chiffre des unités 6, de droite à gauche${NBSP}: {f1}, écris 2, la retenue 4 va en petit au rang suivant. {f2}, écris 8, retenue 2. {f3}, écris 20. La ligne 2082 se termine tout à droite, sous le 6.`,
    [`${M}.add`]: `Pour finir, additionne les deux lignes en colonnes${NBSP}: {sum}. Estimation${NBSP}: {est}. Le résultat correspond.`,
    [`${D}.thousands`]: `Six personnes se partagent 7452 francs${NBSP}: 7 billets de mille, 4 billets de cent, 5 billets de dix et 2 pièces d’un franc. D’abord les billets de mille${NBSP}: chaque personne en reçoit 1. 6 sont distribués, il reste un billet de mille.`,
    [`${D}.hundreds`]: `Tu échanges le billet de mille qui reste contre 10 billets de cent. Avec les 4 billets de cent, cela fait 14. Chaque personne en reçoit 2, 12 sont distribués. Il reste 2 billets de cent.`,
    [`${D}.tens`]: `Tu échanges les 2 billets de cent contre 20 billets de dix. Avec les 5, cela fait 25. Chaque personne en reçoit 4, 24 sont distribués, il en reste un. Il devient 10 pièces d’un franc, avec les 2, cela fait 12. Chaque personne en reçoit 2. Maintenant, chaque personne a 1242 francs.`,
    [`${D}.written`]: `En colonnes, tu écris la même chose en bref. Chaque marche est un tour${NBSP}: diviser, multiplier, soustraire. Ce qui reste est échangé au rang suivant${NBSP}: tu abaisses le chiffre suivant. Preuve${NBSP}: {check}.`,
    [`${D}.estimate`]: `Avant de calculer, tu estimes${NBSP}: {div}, c’est un peu plus que {low}. Le résultat a donc 4 chiffres et commence par 1.`,
    [`${D}.start`]: `Où commence le résultat${NNBSP}? Pour {div}, {first} n’est pas possible${NBSP}: 6 ne va pas dans 1. Tu commences avec {part}, donc au rang des centaines. Le résultat a 3 chiffres.`,
    [`${D}.zero`]: `À partir du début, chaque chiffre donne un chiffre du résultat, même si le diviseur n’y va pas. {eq}${NBSP}: 6 ne va pas dans 3, c’est pourquoi le résultat contient un 0. Sans ce 0, on obtiendrait 153${NBSP}: il manquerait un chiffre.`,
    [`${D}.check`]: `Pour finir, fais la preuve${NBSP}: {check}. S’il y a un reste, ajoute-le${NBSP}: {rest}, car {back}.`,
    [`${T}.multiples`]: `Pour {div}, tu commences avec {part}. Combien de fois 29 va-t-il dans 165${NNBSP}? Écris les multiples de 29${NBSP}: 29, 58, 87, 116, 145, 174… Le plus grand qui ne dépasse pas 165 est 145${NBSP}: {fit}. Il reste 20.`,
    [`${T}.down`]: `Abaisse le 3${NBSP}: 203. La liste continue${NBSP}: 174, 203. Donc {fit}, et il ne reste rien. {res}.`,
    [`${T}.round`]: `Sans liste, tu estimes avec le diviseur arrondi${NBSP}: 29, c’est presque 30. {g1} donne environ 5. {g2} donne environ 6. Mais {wrong}, et il reste 29. Ce n’est pas plus petit que 29${NBSP}: 29 y va encore une fois, le chiffre est 7. Vérifie donc chaque chiffre${NBSP}: ce qui reste doit être plus petit que le diviseur.`,

    [`${K}.h-mul`]: 'La multiplication en colonnes',
    [`${K}.mul`]:
      'Pour chaque chiffre du deuxième facteur, tu calcules une ligne, de droite à gauche avec les retenues. Chaque ligne se termine sous son chiffre. À la fin, tu additionnes les lignes.',
    [`${K}.mul-picture`]: `La ligne du chiffre des dizaines 2 vaut 694 dizaines${NBSP}: elle est décalée d’un rang vers la gauche.`,
    [`${K}.h-div`]: 'La division en colonnes',
    [`${K}.div`]: `Commence par la première partie dans laquelle le diviseur va. À chaque étape${NBSP}: diviser, multiplier, soustraire, abaisser le chiffre suivant. Ce qui reste doit être plus petit que le diviseur.`,
    [`${K}.div-picture`]: 'Chaque marche est une étape. Le nombre tout en bas est le reste, ici 0.',
    [`${K}.zero-rest`]: `Si le diviseur n’y va pas, un 0 fait partie du résultat${NBSP}: {zero}. Ce qui reste à la fin est le reste${NBSP}: {rest}.`,
    [`${K}.h-div2`]: 'Diviseurs à deux chiffres',
    [`${K}.div2`]: `Arrondis le diviseur à la dizaine et estime chaque chiffre avec ce nombre. Vérifie-le ensuite avec le vrai diviseur${NBSP}: {guess} donne environ 6, mais {wrong} laisse encore 29 de 203. Le chiffre est donc 7.`,
    [`${K}.h-check`]: 'Contrôler',
    [`${K}.check`]: `Estimation${NBSP}: {est}. Elle montre aussi combien de chiffres a le résultat. Preuve d’une division${NBSP}: résultat fois diviseur, plus le reste, donne le nombre divisé${NBSP}: {back}.`,
    [`${K}.word.row`]: 'ligne (produit partiel)',
    [`${K}.meaning.row`]:
      'Le premier facteur fois un chiffre du deuxième. La ligne se termine sous ce chiffre.',
    [`${K}.word.down`]: 'abaisser',
    [`${K}.meaning.down`]:
      'Écrire le chiffre suivant à côté de ce qui reste. Ainsi, tu échanges le reste au rang suivant.',
    [`${K}.word.rest`]: 'reste',
    [`${K}.meaning.rest`]: 'Ce qui reste à la fin. Il est toujours plus petit que le diviseur.',
    [`${K}.word.digits`]: 'nombre de chiffres',
    [`${K}.meaning.digits`]:
      'Combien de chiffres a le résultat. 7452 divisé par 6 en a 4, car 6 va déjà dans 7.',
    [`${K}.word.check`]: 'preuve',
    [`${K}.meaning.check`]: `Le calcul inverse${NBSP}: résultat fois diviseur redonne le nombre divisé.`,

    [`${U}.instalments.who`]: 'Une famille',
    [`${U}.instalments.said`]: `Les cours de musique coûtent 1476 francs par an. La famille paie en 12 mensualités égales${NBSP}: {eq}. Chaque mois, cela fait 123 francs. Preuve${NBSP}: {check}.`,
    [`${U}.bus.who`]: 'Une classe',
    [`${U}.bus.said`]: `Le car pour le camp de classe coûte 1080 francs. Les 24 élèves se partagent les frais${NBSP}: {eq}. Chaque élève paie 45 francs.`,
    [`${U}.licence.who`]: 'Employée de commerce CFC',
    [`${U}.licence.said`]: `Une licence de logiciel coûte 4260 francs par an à l’entreprise. Pour le budget, elle répartit le montant sur 12 mois${NBSP}: {eq}. C’est le tableur qui calcule. Mais avec l’estimation {est}, elle voit tout de suite si le nombre est plausible${NBSP}: le résultat a 3 chiffres et dépasse un peu 300.`,
    [`${U}.cable.who`]: 'Installateur-électricien CFC',
    [`${U}.cable.said`]: `Un touret contient 500 m de câble. Pour chaque ligne, il lui faut 24 m. Combien de lignes le touret donne-t-il${NNBSP}? {eq}${NBSP}: le câble suffit pour 20 lignes, et il reste 20 m.`,
    [`${U}.rafters.who`]: 'Charpentière CFC',
    [`${U}.rafters.said`]: `Pour un toit, il lui faut 24 chevrons de 4350 mm chacun. Pour la liste du matériel, elle calcule la longueur totale${NBSP}: {eq}. Cela fait un peu plus de 104 m de bois.`,
    [`${U}.rafters.count`]: 'Nombre de chevrons',
    [`${U}.rafters.total`]: 'Longueur totale',
    [`${U}.rafters.metres`]: 'En mètres',
  },
  'it-CH': {
    [`${M}.cross`]:
      'La tabella a croce scompone 26 in 20 e 6: {split}. Si ottengono due prodotti parziali, 6940 e 2082. La moltiplicazione in colonna calcola gli stessi prodotti parziali, li scrive solo in modo più breve.',
    [`${M}.tens-row`]:
      'In colonna cominci con la cifra delle decine 2: {eq}. Il 2 vale 2 decine, quindi la riga vale 694 decine, cioè 6940. Per questo si sposta di un posto a sinistra: la sua ultima cifra 4 sta sotto il 2. Lo 0 alla fine non serve scriverlo.',
    [`${M}.ones-row`]:
      'Poi la riga della cifra delle unità 6, da destra a sinistra: {f1}, scrivi 2, il riporto 4 va piccolo al posto successivo. {f2}, scrivi 8, riporto 2. {f3}, scrivi 20. La riga 2082 finisce tutta a destra, sotto il 6.',
    [`${M}.add`]:
      'Alla fine addiziona le due righe in colonna: {sum}. Stima: {est}. Il risultato corrisponde.',
    [`${D}.thousands`]:
      'Sei persone si dividono 7452 franchi: 7 banconote da mille, 4 da cento, 5 da dieci e 2 monete da un franco. Prima le banconote da mille: ogni persona ne riceve 1. Ne sono distribuite 6, ne resta una.',
    [`${D}.hundreds`]:
      'Cambi la banconota da mille che resta in 10 banconote da cento. Con le 4 da cento sono 14. Ogni persona ne riceve 2, ne sono distribuite 12. Restano 2 banconote da cento.',
    [`${D}.tens`]:
      'Cambi le 2 banconote da cento in 20 banconote da dieci. Con le 5 sono 25. Ogni persona ne riceve 4, ne sono distribuite 24, ne resta una. Diventa 10 monete da un franco, con le 2 sono 12. Ogni persona ne riceve 2. Ora ogni persona ha 1242 franchi.',
    [`${D}.written`]:
      'In colonna scrivi la stessa cosa in breve. Ogni gradino è un giro: dividere, moltiplicare, sottrarre. Quello che resta viene cambiato nel posto successivo: abbassi la cifra seguente. Prova: {check}.',
    [`${D}.estimate`]:
      'Prima di calcolare fai una stima: {div} è un po’ più di {low}. Il risultato ha quindi 4 cifre e comincia con 1.',
    [`${D}.start`]:
      'Dove comincia il risultato? Per {div}, {first} non si può: 6 non ci sta in 1. Cominci con {part}, quindi dalle centinaia. Il risultato ha 3 cifre.',
    [`${D}.zero`]:
      'Dall’inizio in poi, ogni cifra dà una cifra del risultato, anche se il divisore non ci sta. {eq}: 6 non ci sta in 3, per questo nel risultato c’è uno 0. Senza lo 0 verrebbe 153: mancherebbe una cifra.',
    [`${D}.check`]:
      'Alla fine fai la prova: {check}. Se c’è un resto, aggiungilo: {rest}, perché {back}.',
    [`${T}.multiples`]:
      'Per {div} cominci con {part}. Quante volte ci sta 29 in 165? Scrivi i multipli di 29: 29, 58, 87, 116, 145, 174 … Il più grande che non supera 165 è 145: {fit}. Restano 20.',
    [`${T}.down`]:
      'Abbassa il 3: 203. La lista continua: 174, 203. Quindi {fit}, e non resta niente. {res}.',
    [`${T}.round`]:
      'Senza lista stimi con il divisore arrotondato: 29 è quasi 30. {g1} dà circa 5. {g2} dà circa 6. Ma {wrong}, e restano 29. Non è più piccolo di 29: 29 ci sta ancora una volta, la cifra è 7. Controlla quindi ogni cifra: quello che resta deve essere più piccolo del divisore.',

    [`${K}.h-mul`]: 'Moltiplicazione in colonna',
    [`${K}.mul`]:
      'Per ogni cifra del secondo fattore calcoli una riga, da destra a sinistra con i riporti. Ogni riga finisce sotto la sua cifra. Alla fine addizioni le righe.',
    [`${K}.mul-picture`]:
      'La riga della cifra delle decine 2 vale 694 decine: si sposta di un posto a sinistra.',
    [`${K}.h-div`]: 'Divisione in colonna',
    [`${K}.div`]:
      'Comincia con la prima parte in cui ci sta il divisore. A ogni passo: dividere, moltiplicare, sottrarre, abbassare la cifra seguente. Quello che resta deve essere più piccolo del divisore.',
    [`${K}.div-picture`]: 'Ogni gradino è un passo. Il numero in fondo è il resto, qui 0.',
    [`${K}.zero-rest`]:
      'Se il divisore non ci sta, nel risultato va uno 0: {zero}. Quello che resta alla fine è il resto: {rest}.',
    [`${K}.h-div2`]: 'Divisori di due cifre',
    [`${K}.div2`]:
      'Arrotonda il divisore alla decina e stima ogni cifra con questo numero. Poi controllala con il divisore vero: {guess} dà circa 6, ma {wrong} lascia ancora 29 di 203. La cifra quindi è 7.',
    [`${K}.h-check`]: 'Controllare',
    [`${K}.check`]:
      'Stima: {est}. Mostra anche quante cifre ha il risultato. Prova di una divisione: risultato per divisore, più il resto, dà il numero diviso: {back}.',
    [`${K}.word.row`]: 'riga (prodotto parziale)',
    [`${K}.meaning.row`]:
      'Il primo fattore per una cifra del secondo. La riga finisce sotto quella cifra.',
    [`${K}.word.down`]: 'abbassare',
    [`${K}.meaning.down`]:
      'Scrivere la cifra seguente accanto a quello che resta. Così cambi il resto nel posto successivo.',
    [`${K}.word.rest`]: 'resto',
    [`${K}.meaning.rest`]: 'Quello che resta alla fine. È sempre più piccolo del divisore.',
    [`${K}.word.digits`]: 'numero di cifre',
    [`${K}.meaning.digits`]:
      'Quante cifre ha il risultato. 7452 diviso 6 ne ha 4, perché il 6 ci sta già nel 7.',
    [`${K}.word.check`]: 'prova',
    [`${K}.meaning.check`]: 'Il calcolo inverso: risultato per divisore ridà il numero diviso.',

    [`${U}.instalments.who`]: 'Una famiglia',
    [`${U}.instalments.said`]:
      'Le lezioni di musica costano 1476 franchi all’anno. La famiglia paga in 12 rate mensili uguali: {eq}. Ogni mese sono 123 franchi. Prova: {check}.',
    [`${U}.bus.who`]: 'Una classe',
    [`${U}.bus.said`]:
      'Il pullman per il campo scolastico costa 1080 franchi. I 24 allievi si dividono le spese: {eq}. Ogni allievo paga 45 franchi.',
    [`${U}.licence.who`]: 'Impiegata di commercio AFC',
    [`${U}.licence.said`]:
      'Una licenza software costa all’azienda 4260 franchi all’anno. Per il budget lei suddivide l’importo su 12 mesi: {eq}. Il calcolo lo fa il foglio elettronico. Ma con la stima {est} vede subito se il numero è plausibile: il risultato ha 3 cifre ed è un po’ sopra 300.',
    [`${U}.cable.who`]: 'Installatore elettricista AFC',
    [`${U}.cable.said`]:
      'Su una bobina ci sono 500 m di cavo. Per ogni linea gli servono 24 m. Quante linee ne ricava? {eq}: il cavo basta per 20 linee, e restano 20 m.',
    [`${U}.rafters.who`]: 'Carpentiera AFC',
    [`${U}.rafters.said`]:
      'Per un tetto le servono 24 puntoni, ognuno lungo 4350 mm. Per la lista del materiale calcola la lunghezza totale: {eq}. Sono poco più di 104 m di legno.',
    [`${U}.rafters.count`]: 'Numero di puntoni',
    [`${U}.rafters.total`]: 'Lunghezza totale',
    [`${U}.rafters.metres`]: 'In metri',
  },
  en: {
    [`${M}.cross`]:
      'The multiplication grid splits 26 into 20 and 6: {split}. That gives two partial products, 6940 and 2082. Long multiplication works out the same partial products, it just writes them more briefly.',
    [`${M}.tens-row`]:
      'In columns, you start with the tens digit 2: {eq}. The 2 stands for 2 tens, so the row means 694 tens, which is 6940. That is why it moves one place to the left: its last digit 4 stands under the 2. You do not need to write the 0 at the end.',
    [`${M}.ones-row`]:
      'Then the row for the ones digit 6, from right to left: {f1}, write 2, the carry 4 goes small to the next place. {f2}, write 8, carry 2. {f3}, write 20. The row 2082 ends at the far right, under the 6.',
    [`${M}.add`]: 'Finally, add the two rows in columns: {sum}. Estimate: {est}. The result fits.',
    [`${D}.thousands`]:
      'Six people share 7452 francs: 7 thousand-franc notes, 4 hundred-franc notes, 5 ten-franc notes and 2 one-franc coins. First the thousand-franc notes: each person gets 1. 6 are handed out, one thousand-franc note is left.',
    [`${D}.hundreds`]:
      'Change the thousand-franc note that is left into 10 hundred-franc notes. With the 4 hundred-franc notes, that makes 14. Each person gets 2, 12 are handed out. 2 hundred-franc notes are left.',
    [`${D}.tens`]:
      'Change the 2 hundred-franc notes into 20 ten-franc notes. With the 5, that makes 25. Each person gets 4, 24 are handed out, one is left. It becomes 10 one-franc coins, with the 2 that makes 12. Each person gets 2. Now each person has 1242 francs.',
    [`${D}.written`]:
      'In columns, you write the same thing briefly. Each step of the staircase is one round: divide, multiply, subtract. What is left is changed into the next place: you bring down the next digit. Check: {check}.',
    [`${D}.estimate`]:
      'Before you calculate, estimate: {div} is a bit more than {low}. So the result has 4 digits and starts with 1.',
    [`${D}.start`]:
      'Where does the result start? In {div}, {first} does not work: 6 does not go into 1. You start with {part}, so with the hundreds. The result has 3 digits.',
    [`${D}.zero`]:
      'From the start on, every digit gives a digit of the result, even if the divisor does not go in. {eq}: 6 does not go into 3, so the result has a 0. Without the 0 you would get 153: one digit would be missing.',
    [`${D}.check`]:
      'Finally, check: {check}. If there is a remainder, add it: {rest}, because {back}.',
    [`${T}.multiples`]:
      'For {div}, you start with {part}. How often does 29 go into 165? Write down the multiples of 29: 29, 58, 87, 116, 145, 174 … The largest one that is not more than 165 is 145: {fit}. 20 is left.',
    [`${T}.down`]:
      'Bring down the 3: 203. The list goes on: 174, 203. So {fit}, and nothing is left. {res}.',
    [`${T}.round`]:
      'Without a list, estimate with the rounded divisor: 29 is almost 30. {g1} gives about 5. {g2} gives about 6. But {wrong}, and that leaves 29. That is not smaller than 29: 29 goes in once more, the digit is 7. So check every digit: what is left must be smaller than the divisor.',

    [`${K}.h-mul`]: 'Long multiplication',
    [`${K}.mul`]:
      'For each digit of the second factor, work out one row, from right to left with carries. Each row ends under its digit. At the end, add the rows.',
    [`${K}.mul-picture`]:
      'The row for the tens digit 2 means 694 tens: it moves one place to the left.',
    [`${K}.h-div`]: 'Long division',
    [`${K}.div`]:
      'Start with the first part the divisor goes into. In each step: divide, multiply, subtract, bring down the next digit. What is left must be smaller than the divisor.',
    [`${K}.div-picture`]:
      'Each step of the staircase is one step of the calculation. The number at the very bottom is the remainder, here 0.',
    [`${K}.zero-rest`]:
      'If the divisor does not go in, a 0 belongs in the result: {zero}. What is left at the end is the remainder: {rest}.',
    [`${K}.h-div2`]: 'Two-digit divisors',
    [`${K}.div2`]:
      'Round the divisor to tens and estimate each digit with it. Then check the digit with the exact divisor: {guess} gives about 6, but {wrong} still leaves 29 of 203. So the digit is 7.',
    [`${K}.h-check`]: 'Checking',
    [`${K}.check`]:
      'Estimate: {est}. It also shows how many digits the result has. Checking a division: result times divisor, plus the remainder, gives the number you divided: {back}.',
    [`${K}.word.row`]: 'row (partial product)',
    [`${K}.meaning.row`]:
      'The first factor times one digit of the second. The row ends under that digit.',
    [`${K}.word.down`]: 'bring down',
    [`${K}.meaning.down`]:
      'Write the next digit next to what is left. This changes the remainder into the next place.',
    [`${K}.word.rest`]: 'remainder',
    [`${K}.meaning.rest`]: 'What is left at the end. It is always smaller than the divisor.',
    [`${K}.word.digits`]: 'number of digits',
    [`${K}.meaning.digits`]:
      'How many digits the result has. 7452 divided by 6 has 4, because 6 already goes into 7.',
    [`${K}.word.check`]: 'check',
    [`${K}.meaning.check`]:
      'The inverse calculation: result times divisor gives back the number you divided.',

    [`${U}.instalments.who`]: 'A family',
    [`${U}.instalments.said`]:
      'Music lessons cost 1476 francs a year. The family pays in 12 equal monthly instalments: {eq}. That is 123 francs each month. Check: {check}.',
    [`${U}.bus.who`]: 'A school class',
    [`${U}.bus.said`]:
      'The coach for the class camp costs 1080 francs. The 24 pupils share the cost: {eq}. Each pupil pays 45 francs.',
    [`${U}.licence.who`]: 'Commercial employee (Kauffrau EFZ)',
    [`${U}.licence.said`]:
      'A software licence costs the company 4260 francs a year. For the budget, she spreads the amount over 12 months: {eq}. The spreadsheet does the calculation. But with the estimate {est}, she sees at once whether the number makes sense: the result has 3 digits and is a bit more than 300.',
    [`${U}.cable.who`]: 'Electrician (Elektroinstallateur EFZ)',
    [`${U}.cable.said`]:
      'A cable drum holds 500 m of cable. For each run he needs 24 m. How many runs does the drum give? {eq}: the cable is enough for 20 runs, and 20 m are left.',
    [`${U}.rafters.who`]: 'Carpenter (Zimmerin EFZ)',
    [`${U}.rafters.said`]:
      'For a roof she needs 24 rafters, each 4350 mm long. For the material list she works out the total length: {eq}. That is just over 104 m of timber.',
    [`${U}.rafters.count`]: 'Number of rafters',
    [`${U}.rafters.total`]: 'Total length',
    [`${U}.rafters.metres`]: 'In metres',
  },
  rm: {
    [`${M}.cross`]:
      'La crusch da multiplitgar decumpona 26 en 20 e 6: {split}. Uschia dat quai dus products parzials, 6940 e 2082. La multiplicaziun en scrit quinta ils medems products parzials, ella als scriva mo pli curt.',
    [`${M}.tens-row`]:
      'En scrit cumenzas ti cun la cifra dals dieschers 2: {eq}. Il 2 stat per 2 dieschers, pia munta la lingia 694 dieschers, quai è 6940. Perquai sa spusta ella per ina posiziun a sanestra: sia ultima cifra 4 stat sut la cifra 2. La 0 a la fin na stos ti betg scriver.',
    [`${M}.ones-row`]:
      'Lura la lingia per la cifra da las unitads 6, da dretga a sanestra: {f1}, scriva 2, il transport 4 va pitschen a la proxima posiziun. {f2}, scriva 8, transport 2. {f3}, scriva 20. La lingia 2082 finescha dal tuttafatg a dretga, sut la cifra 6.',
    [`${M}.add`]:
      'A la fin addiziunescha las duas lingias en colonnas: {sum}. Stima: {est}. Il resultat correspunda.',
    [`${D}.thousands`]:
      'Sis persunas partan 7452 francs: 7 bancnotas da milli, 4 bancnotas da tschient, 5 bancnotas da diesch e 2 munaidas d’in franc. L’emprim las bancnotas da milli: mintga persuna survegn 1. 6 èn repartidas, ina bancnota da milli resta.',
    [`${D}.hundreds`]:
      'La bancnota da milli che resta barattas ti en 10 bancnotas da tschient. Cun las 4 bancnotas da tschient èn quai 14. Mintga persuna survegn 2, 12 èn repartidas. I restan 2 bancnotas da tschient.',
    [`${D}.tens`]:
      'Las 2 bancnotas da tschient barattas ti en 20 bancnotas da diesch. Cun las 5 èn quai 25. Mintga persuna survegn 4, 24 èn repartidas, ina resta. Quella daventa 10 munaidas d’in franc, cun las 2 èn quai 12. Mintga persuna survegn 2. Uss ha mintga persuna 1242 francs.',
    [`${D}.written`]:
      'En scrit scrivas ti il medem curt. Mintga stgalim è in ravugl: divider, multiplitgar, subtrahar. Quai che resta vegn barattà en la proxima posiziun: ti prendas giu la proxima cifra. Cumprova: {check}.',
    [`${D}.estimate`]:
      'Avant che quintar stimas ti: {div} è in pau dapli che {low}. Il resultat ha pia 4 cifras e cumenza cun 1.',
    [`${D}.start`]:
      'Nua cumenza il resultat? Tar {div} na va {first} betg: 6 na va betg en 1. Ti cumenzas cun {part}, pia tar ils tschientaners. Il resultat ha 3 cifras.',
    [`${D}.zero`]:
      'Davent dal cumenzament dat mintga cifra ina cifra dal resultat, era sch’il divisur na va betg en quai. {eq}: 6 na va betg en 3, perquai stat ina 0 en il resultat. Senza la 0 dess quai 153: i mancass ina cifra.',
    [`${D}.check`]:
      'A la fin fas ti la cumprova: {check}. Sch’i dat in rest, al dumbra latiers: {rest}, perquai che {back}.',
    [`${T}.multiples`]:
      'Tar {div} cumenzas ti cun {part}. Quantas giadas va 29 en 165? Scriva ils multipels da 29: 29, 58, 87, 116, 145, 174 … Il pli grond che n’è betg sur 165 è 145: {fit}. I restan 20.',
    [`${T}.down`]:
      'Prenda giu la cifra 3: 203. La glista va vinavant: 174, 203. Pia {fit}, e nagut na resta. {res}.',
    [`${T}.round`]:
      'Senza glista stimas ti cun il divisur arrundà: 29 è quasi 30. {g1} dat circa 5. {g2} dat circa 6. Ma {wrong}, ed i restan 29. Quai n’è betg pli pitschen che 29: 29 va anc ina giada en quai, la cifra è 7. Controllescha pia mintga cifra: quai che resta sto esser pli pitschen ch’il divisur.',

    [`${K}.h-mul`]: 'Multiplitgar en scrit',
    [`${K}.mul`]:
      'Per mintga cifra dal segund factur quintas ti ina lingia, da dretga a sanestra cun transports. Mintga lingia finescha sut sia cifra. A la fin addiziuneschas ti las lingias.',
    [`${K}.mul-picture`]:
      'La lingia per la cifra dals dieschers 2 munta 694 dieschers: ella sa spusta per ina posiziun a sanestra.',
    [`${K}.h-div`]: 'Divider en scrit',
    [`${K}.div`]:
      'Cumenza cun l’emprima part, en la quala il divisur va. En mintga pass: divider, multiplitgar, subtrahar, prender giu la proxima cifra. Quai che resta sto esser pli pitschen ch’il divisur.',
    [`${K}.div-picture`]:
      'Mintga stgalim è in pass. Il dumber dal tuttafatg giusut è il rest, qua 0.',
    [`${K}.zero-rest`]:
      'Sch’il divisur na va betg en quai, tutga ina 0 en il resultat: {zero}. Quai che resta a la fin è il rest: {rest}.',
    [`${K}.h-div2`]: 'Divisurs da duas cifras',
    [`${K}.div2`]:
      'Arrunda il divisur a dieschers e stima cun quai mintga cifra. Controllescha ella lura cun il divisur exact: {guess} dat circa 6, ma {wrong} lascha anc 29 da 203. La cifra è pia 7.',
    [`${K}.h-check`]: 'Controllar',
    [`${K}.check`]:
      'Stima: {est}. Ella mussa era, quantas cifras ch’il resultat ha. Cumprova d’ina divisiun: resultat giadas divisur, plus il rest, dat il dumber che ti has dividì: {back}.',
    [`${K}.word.row`]: 'lingia (product parzial)',
    [`${K}.meaning.row`]:
      'L’emprim factur giadas ina cifra dal segund. La lingia finescha sut questa cifra.',
    [`${K}.word.down`]: 'prender giu',
    [`${K}.meaning.down`]:
      'Scriver la proxima cifra sper quai che resta. Uschia barattas ti il rest en la proxima posiziun.',
    [`${K}.word.rest`]: 'rest',
    [`${K}.meaning.rest`]: 'Quai che resta a la fin. El è adina pli pitschen ch’il divisur.',
    [`${K}.word.digits`]: 'dumber da cifras',
    [`${K}.meaning.digits`]:
      'Quantas cifras ch’il resultat ha. 7452 dividì tras 6 ha 4, perquai che 6 va gia en 7.',
    [`${K}.word.check`]: 'cumprova',
    [`${K}.meaning.check`]:
      'Il quint invers: resultat giadas divisur dat puspè il dumber che ti has dividì.',

    [`${U}.instalments.who`]: 'Ina famiglia',
    [`${U}.instalments.said`]:
      'L’instrucziun da musica custa 1476 francs per onn. La famiglia paja en 12 ratas mensilas tuttina grondas: {eq}. Mintga mais èn quai 123 francs. Cumprova: {check}.',
    [`${U}.bus.who`]: 'Ina classa',
    [`${U}.bus.said`]:
      'Il car per il lager da classa custa 1080 francs. Ils 24 scolars partan ils custs: {eq}. Mintga scolar paja 45 francs.',
    [`${U}.licence.who`]: 'Kauffrau EFZ',
    [`${U}.licence.said`]:
      'Ina licenza da software custa a la firma 4260 francs per onn. Per il budget reparta ella la summa sin 12 mais: {eq}. Quai quinta il program da calculaziun. Ma cun la stima {est} vesa ella immediat, sch’il dumber po esser endretg: il resultat ha 3 cifras ed è in pau sur 300.',
    [`${U}.cable.who`]: 'Elektroinstallateur EFZ',
    [`${U}.cable.said`]:
      'Sin ina bobina èn 500 m cabel. Per mintga conducziun dovra el 24 m. Quantas conducziuns dat la bobina? {eq}: il cabel tanscha per 20 conducziuns, ed i restan 20 m.',
    [`${U}.rafters.who`]: 'Zimmerin EFZ',
    [`${U}.rafters.said`]:
      'Per in tetg dovra ella 24 travs dal tetg, mintga 4350 mm lunga. Per la glista dal material quinta ella la lunghezza totala: {eq}. Quai èn in pau pli che 104 m lain.',
    [`${U}.rafters.count`]: 'Dumber da travs',
    [`${U}.rafters.total`]: 'Lunghezza totala',
    [`${U}.rafters.metres`]: 'En meters',
  },
}
