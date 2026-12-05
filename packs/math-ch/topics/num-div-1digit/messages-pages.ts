/**
 * Messages of the new lessons, the summary and the "Wozu?" cards of
 * num.div-1digit (theory.md sections 8, 9 and 11). Romansh is AI-written and
 * unreviewed (gate G4).
 */
import type { Messages } from '@openmathesis/pack-sdk'
import { NBSP } from '../../src/lib.ts'

export const pageMessages: Messages = {
  'de-CH': {
    'num.div.place.lesson.rods':
      '{a} sind {s} Zehner. Verteile sie auf {d} Gruppen: Jede bekommt {q0} Zehner, denn {fact}. {q0} Zehner sind {q}.',
    'num.div.place.lesson.money':
      '{a} Franken in Hunderternoten sind {s} Noten. {d} Personen teilen die {s} Noten: Jede bekommt {q0} Noten. {q0} Noten sind {q} Franken. Also {eq}.',
    'num.div1.semi.lesson.area':
      'Ein Rechteck hat die Fläche {a} und eine Seite {d}. Wie lang ist die andere Seite? Zerlege die Fläche in Stücke, die du leicht teilen kannst: {split}. Ihre Breiten sind {w1}, {w2} und {w3}. Die ganze Breite ist {sum}.',
    'num.div1.remainder.lesson.explain':
      '{a} Punkte in Reihen zu {d}: Das gibt {q} volle Reihen, und {r} bleiben übrig. Der Rest {r} ist kleiner als {d}, sonst gäbe es noch eine Reihe. Man schreibt {result}. Probe: {check}',
    'num.div1.remainder.lesson.story':
      '{a} Kinder fahren mit der Gondelbahn, in jede Kabine passen {d}. {result}: {q} Kabinen sind voll, {r} Kinder warten noch. Sie brauchen auch eine Kabine: Es braucht {k} Kabinen.',

    'num.div-1digit.summary.h-place': 'Ganze Zehner, Hunderter und Tausender teilen',
    'num.div-1digit.summary.place':
      'Sage die Zahl in Hundertern oder Zehnern, dann hilft das Einmaleins: {a} sind {s} Hunderter, {s} Hunderter durch {d} sind {q0} Hunderter.',
    'num.div-1digit.summary.hidden':
      'Achtung, versteckte Null: {a} sind {s} Hunderter, und {fact}. Also {eq}.',
    'num.div-1digit.summary.h-semi': 'Halbschriftlich teilen',
    'num.div-1digit.summary.semi':
      'Zerlege den Dividenden in Teile, die du gut teilen kannst. Teile jeden Teil und zähle die Teilergebnisse zusammen.',
    'num.div-1digit.summary.jumps':
      'Wie viele Dreier passen in 456? Zuerst 100 Dreier, dann 50, dann 2: {sum}.',
    'num.div-1digit.summary.only-dividend':
      'Nur der Dividend wird zerlegt, nie der Divisor. Probe: Rechne das Ergebnis mal den Divisor.',
    'num.div-1digit.summary.h-rest': 'Division mit Rest',
    'num.div-1digit.summary.rest':
      'Geht es nicht auf, bleibt ein Rest. Er ist immer kleiner als der Divisor: {result}.',
    'num.div-1digit.summary.story':
      'In Geschichten entscheidet die Frage, was der Rest bedeutet: {a} Kinder, {d} pro Kabine, {result}. Für die übrigen Kinder braucht es noch eine Kabine, also {k} Kabinen.',
    'num.div-1digit.summary.word.terms': 'Dividend, Divisor, Quotient',
    'num.div-1digit.summary.meaning.terms':
      'In {eq} ist {a} der Dividend, {d} der Divisor und {q} der Quotient.',
    'num.div-1digit.summary.word.rest': 'Rest',
    'num.div-1digit.summary.meaning.rest':
      'Was übrig bleibt, wenn keine ganze Gruppe mehr passt. Er ist kleiner als der Divisor.',
    'num.div-1digit.summary.word.check': 'Probe',
    'num.div-1digit.summary.meaning.check':
      'Rechne zurück mit der Malrechnung: Quotient mal Divisor, plus der Rest, gibt den Dividenden.',
    'num.div-1digit.summary.word.hidden': 'versteckte Null',
    'num.div-1digit.summary.meaning.hidden':
      'Eine Null, die zur Einmaleins-Aufgabe gehört, nicht zur Einheit: 40 durch 8.',

    'num.div-1digit.use.flat.who': 'In den Ferien',
    'num.div-1digit.use.flat.said':
      'Sechs Freundinnen mieten eine Ferienwohnung für 2400 Franken und teilen die Kosten gerecht. Jede zahlt {eq} Franken.',
    'num.div-1digit.use.flat.people': 'Personen',
    'num.div-1digit.use.flat.each': 'Pro Person',
    'num.div-1digit.use.fund.who': 'In der Schule',
    'num.div-1digit.use.fund.said':
      'Die Klassenkasse hat 456 Franken. Das Geld wird gerecht auf 3 Projekte verteilt: {eq} Franken für jedes Projekt.',
    'num.div-1digit.use.cabins.who': 'Auf dem Schulausflug',
    'num.div-1digit.use.cabins.said':
      '27 Kinder fahren mit der Gondelbahn, in jede Kabine passen 4. {result}: 6 Kabinen sind voll, 3 Kinder warten noch. Es braucht also 7 Kabinen.',
    'num.div-1digit.use.baker.who': 'Bäckerin-Konditorin-Confiseurin EFZ',
    'num.div-1digit.use.baker.said':
      'Eine Bäckerin teilt 3000 g Zopfteig in 6 gleich schwere Zöpfe. Jeder Zopf wiegt {eq} g.',
    'num.div-1digit.use.baker.loaves': 'Zöpfe',
    'num.div-1digit.use.baker.weight': 'Teig pro Zopf',
    'num.div-1digit.use.farmer.who': 'Landwirt EFZ',
    'num.div-1digit.use.farmer.said':
      'Ein Landwirt mit Hofladen packt 480 Eier in Schachteln zu 6. Er füllt {eq} Schachteln.',
  },
  'fr-CH': {
    'num.div.place.lesson.rods': `{a}, ce sont {s} dizaines. Répartis-les en {d} groupes${NBSP}: chaque groupe reçoit {q0} dizaines, car {fact}. {q0} dizaines, cela fait {q}.`,
    'num.div.place.lesson.money': `{a} francs en billets de 100, ce sont {s} billets. {d} personnes se partagent les {s} billets${NBSP}: chacune en reçoit {q0}. {q0} billets, cela fait {q} francs. Donc {eq}.`,
    'num.div1.semi.lesson.area': `Un rectangle a une aire de {a} et un côté de {d}. Quelle est la longueur de l’autre côté${NBSP}? Découpe l’aire en morceaux faciles à diviser${NBSP}: {split}. Leurs largeurs sont {w1}, {w2} et {w3}. La largeur totale est {sum}.`,
    'num.div1.remainder.lesson.explain': `{a} points en rangées de {d}${NBSP}: cela fait {q} rangées pleines, et il reste {r} points. Le reste {r} est plus petit que {d}, sinon il y aurait encore une rangée. On écrit {result}. Preuve${NBSP}: {check}`,
    'num.div1.remainder.lesson.story': `{a} enfants prennent la télécabine, {d} par cabine. {result}${NBSP}: {q} cabines sont pleines, {r} enfants attendent encore. Il leur faut aussi une cabine${NBSP}: il faut {k} cabines.`,

    'num.div-1digit.summary.h-place': 'Diviser des dizaines, des centaines et des milliers entiers',
    'num.div-1digit.summary.place': `Dis le nombre en centaines ou en dizaines, et le livret t’aide${NBSP}: {a}, ce sont {s} centaines, et {s} centaines divisées par {d}, cela fait {q0} centaines.`,
    'num.div-1digit.summary.hidden': `Attention au zéro caché${NBSP}: {a}, ce sont {s} centaines, et {fact}. Donc {eq}.`,
    'num.div-1digit.summary.h-semi': 'Diviser avec des étapes écrites',
    'num.div-1digit.summary.semi':
      'Décompose le dividende en parties faciles à diviser. Divise chaque partie et additionne les résultats partiels.',
    'num.div-1digit.summary.jumps': `Combien de fois 3 va-t-il dans 456${NBSP}? D’abord 100 fois, puis 50 fois, puis 2 fois${NBSP}: {sum}.`,
    'num.div-1digit.summary.only-dividend': `On décompose seulement le dividende, jamais le diviseur. Preuve${NBSP}: multiplie le résultat par le diviseur.`,
    'num.div-1digit.summary.h-rest': 'Division avec reste',
    'num.div-1digit.summary.rest': `Si la division ne tombe pas juste, il y a un reste. Il est toujours plus petit que le diviseur${NBSP}: {result}.`,
    'num.div-1digit.summary.story': `Dans une histoire, c’est la question qui dit ce que signifie le reste${NBSP}: {a} enfants, {d} par cabine, {result}. Pour les enfants qui restent, il faut encore une cabine, donc {k} cabines.`,
    'num.div-1digit.summary.word.terms': 'dividende, diviseur, quotient',
    'num.div-1digit.summary.meaning.terms':
      'Dans {eq}, {a} est le dividende, {d} le diviseur et {q} le quotient.',
    'num.div-1digit.summary.word.rest': 'reste',
    'num.div-1digit.summary.meaning.rest':
      'Ce qui reste quand plus aucun groupe entier ne rentre. Il est plus petit que le diviseur.',
    'num.div-1digit.summary.word.check': 'preuve',
    'num.div-1digit.summary.meaning.check': `Vérifie avec la multiplication${NBSP}: quotient fois diviseur, plus le reste, donne le dividende.`,
    'num.div-1digit.summary.word.hidden': 'zéro caché',
    'num.div-1digit.summary.meaning.hidden': `Un zéro qui appartient au calcul du livret, pas à l’unité${NBSP}: 40 divisé par 8.`,

    'num.div-1digit.use.flat.who': 'En vacances',
    'num.div-1digit.use.flat.said':
      'Six amies louent un appartement de vacances pour 2400 francs et partagent les frais équitablement. Chacune paie {eq} francs.',
    'num.div-1digit.use.flat.people': 'Personnes',
    'num.div-1digit.use.flat.each': 'Par personne',
    'num.div-1digit.use.fund.who': 'À l’école',
    'num.div-1digit.use.fund.said': `La caisse de classe contient 456 francs. L’argent est partagé équitablement entre 3 projets${NBSP}: {eq} francs pour chaque projet.`,
    'num.div-1digit.use.cabins.who': 'En course d’école',
    'num.div-1digit.use.cabins.said': `27 enfants prennent la télécabine, 4 par cabine. {result}${NBSP}: 6 cabines sont pleines, 3 enfants attendent encore. Il faut donc 7 cabines.`,
    'num.div-1digit.use.baker.who': 'Boulangère-pâtissière-confiseuse CFC',
    'num.div-1digit.use.baker.said':
      'Une boulangère partage 3000 g de pâte à tresse en 6 tresses de même poids. Chaque tresse pèse {eq} g.',
    'num.div-1digit.use.baker.loaves': 'Tresses',
    'num.div-1digit.use.baker.weight': 'Pâte par tresse',
    'num.div-1digit.use.farmer.who': 'Agriculteur CFC',
    'num.div-1digit.use.farmer.said':
      'Un agriculteur qui a un magasin à la ferme met 480 œufs dans des boîtes de 6. Il remplit {eq} boîtes.',
  },
  'it-CH': {
    'num.div.place.lesson.rods':
      '{a} sono {s} decine. Distribuiscile in {d} gruppi: ogni gruppo riceve {q0} decine, perché {fact}. {q0} decine sono {q}.',
    'num.div.place.lesson.money':
      '{a} franchi in banconote da 100 sono {s} banconote. {d} persone si dividono le {s} banconote: ognuna ne riceve {q0}. {q0} banconote sono {q} franchi. Quindi {eq}.',
    'num.div1.semi.lesson.area':
      'Un rettangolo ha area {a} e un lato {d}. Quanto è lungo l’altro lato? Scomponi l’area in pezzi facili da dividere: {split}. Le loro larghezze sono {w1}, {w2} e {w3}. La larghezza totale è {sum}.',
    'num.div1.remainder.lesson.explain':
      '{a} punti in righe da {d}: sono {q} righe piene e restano {r} punti. Il resto {r} è minore di {d}, altrimenti ci sarebbe ancora una riga. Si scrive {result}. Prova: {check}',
    'num.div1.remainder.lesson.story':
      '{a} bambini salgono in cabinovia, {d} per cabina. {result}: {q} cabine sono piene, {r} bambini aspettano ancora. Anche loro hanno bisogno di una cabina: servono {k} cabine.',

    'num.div-1digit.summary.h-place': 'Dividere decine, centinaia e migliaia intere',
    'num.div-1digit.summary.place':
      'Di’ il numero in centinaia o in decine, e la tabellina ti aiuta: {a} sono {s} centinaia, e {s} centinaia diviso {d} fa {q0} centinaia.',
    'num.div-1digit.summary.hidden':
      'Attenzione allo zero nascosto: {a} sono {s} centinaia, e {fact}. Quindi {eq}.',
    'num.div-1digit.summary.h-semi': 'Dividere in modo semiscritto',
    'num.div-1digit.summary.semi':
      'Scomponi il dividendo in parti facili da dividere. Dividi ogni parte e addiziona i risultati parziali.',
    'num.div-1digit.summary.jumps':
      'Quante volte sta 3 in 456? Prima 100 volte, poi 50, poi 2: {sum}.',
    'num.div-1digit.summary.only-dividend':
      'Si scompone solo il dividendo, mai il divisore. Prova: moltiplica il risultato per il divisore.',
    'num.div-1digit.summary.h-rest': 'Divisione con resto',
    'num.div-1digit.summary.rest':
      'Se la divisione non è esatta, c’è un resto. È sempre minore del divisore: {result}.',
    'num.div-1digit.summary.story':
      'Nelle storie è la domanda a dire che cosa significa il resto: {a} bambini, {d} per cabina, {result}. Per i bambini che restano serve ancora una cabina, quindi {k} cabine.',
    'num.div-1digit.summary.word.terms': 'dividendo, divisore, quoziente',
    'num.div-1digit.summary.meaning.terms':
      'In {eq}, {a} è il dividendo, {d} il divisore e {q} il quoziente.',
    'num.div-1digit.summary.word.rest': 'resto',
    'num.div-1digit.summary.meaning.rest':
      'Quello che avanza quando non ci sta più un gruppo intero. È minore del divisore.',
    'num.div-1digit.summary.word.check': 'prova',
    'num.div-1digit.summary.meaning.check':
      'Controlla con la moltiplicazione: quoziente per divisore, più il resto, dà il dividendo.',
    'num.div-1digit.summary.word.hidden': 'zero nascosto',
    'num.div-1digit.summary.meaning.hidden':
      'Uno zero che appartiene al calcolo della tabellina, non all’unità: 40 diviso 8.',

    'num.div-1digit.use.flat.who': 'In vacanza',
    'num.div-1digit.use.flat.said':
      'Sei amiche affittano un appartamento di vacanza per 2400 franchi e dividono le spese in parti uguali. Ognuna paga {eq} franchi.',
    'num.div-1digit.use.flat.people': 'Persone',
    'num.div-1digit.use.flat.each': 'Per persona',
    'num.div-1digit.use.fund.who': 'A scuola',
    'num.div-1digit.use.fund.said':
      'La cassa della classe ha 456 franchi. I soldi vengono divisi in parti uguali tra 3 progetti: {eq} franchi per ogni progetto.',
    'num.div-1digit.use.cabins.who': 'In gita scolastica',
    'num.div-1digit.use.cabins.said':
      '27 bambini salgono in cabinovia, 4 per cabina. {result}: 6 cabine sono piene, 3 bambini aspettano ancora. Servono quindi 7 cabine.',
    'num.div-1digit.use.baker.who': 'Panettiera-pasticciera-confettiera AFC',
    'num.div-1digit.use.baker.said':
      'Una panettiera divide 3000 g di pasta per treccia in 6 trecce dello stesso peso. Ogni treccia pesa {eq} g.',
    'num.div-1digit.use.baker.loaves': 'Trecce',
    'num.div-1digit.use.baker.weight': 'Pasta per treccia',
    'num.div-1digit.use.farmer.who': 'Agricoltore AFC',
    'num.div-1digit.use.farmer.said':
      'Un agricoltore con un negozio in fattoria mette 480 uova in scatole da 6. Riempie {eq} scatole.',
  },
  en: {
    'num.div.place.lesson.rods':
      '{a} is {s} tens. Share them into {d} groups: each group gets {q0} tens, because {fact}. {q0} tens is {q}.',
    'num.div.place.lesson.money':
      '{a} francs in 100-franc notes are {s} notes. {d} people share the {s} notes: each gets {q0} notes. {q0} notes are {q} francs. So {eq}.',
    'num.div1.semi.lesson.area':
      'A rectangle has area {a} and one side {d}. How long is the other side? Cut the area into pieces that are easy to divide: {split}. Their widths are {w1}, {w2} and {w3}. The whole width is {sum}.',
    'num.div1.remainder.lesson.explain':
      '{a} dots in rows of {d}: that makes {q} full rows, and {r} are left over. The remainder {r} is less than {d}, otherwise there would be another row. We write {result}. Check: {check}',
    'num.div1.remainder.lesson.story':
      '{a} children ride the cable car, {d} in each cabin. {result}: {q} cabins are full, {r} children are still waiting. They need a cabin too: {k} cabins are needed.',

    'num.div-1digit.summary.h-place': 'Dividing whole tens, hundreds and thousands',
    'num.div-1digit.summary.place':
      'Say the number in hundreds or tens, and the times table helps: {a} is {s} hundreds, and {s} hundreds divided by {d} is {q0} hundreds.',
    'num.div-1digit.summary.hidden':
      'Watch the hidden zero: {a} is {s} hundreds, and {fact}. So {eq}.',
    'num.div-1digit.summary.h-semi': 'Semi-written division',
    'num.div-1digit.summary.semi':
      'Split the dividend into parts that are easy to divide. Divide each part and add the partial results.',
    'num.div-1digit.summary.jumps':
      'How many threes fit into 456? First 100 threes, then 50, then 2: {sum}.',
    'num.div-1digit.summary.only-dividend':
      'Only the dividend is split, never the divisor. Check: multiply the result by the divisor.',
    'num.div-1digit.summary.h-rest': 'Division with a remainder',
    'num.div-1digit.summary.rest':
      'If it does not divide exactly, there is a remainder. It is always less than the divisor: {result}.',
    'num.div-1digit.summary.story':
      'In a story, the question tells you what the remainder means: {a} children, {d} per cabin, {result}. The children who are left need one more cabin, so {k} cabins.',
    'num.div-1digit.summary.word.terms': 'dividend, divisor, quotient',
    'num.div-1digit.summary.meaning.terms':
      'In {eq}, {a} is the dividend, {d} the divisor and {q} the quotient.',
    'num.div-1digit.summary.word.rest': 'remainder',
    'num.div-1digit.summary.meaning.rest':
      'What is left when no whole group fits any more. It is less than the divisor.',
    'num.div-1digit.summary.word.check': 'check',
    'num.div-1digit.summary.meaning.check':
      'Work back with multiplication: quotient times divisor, plus the remainder, gives the dividend.',
    'num.div-1digit.summary.word.hidden': 'hidden zero',
    'num.div-1digit.summary.meaning.hidden':
      'A zero that belongs to the times-table fact, not to the unit: 40 divided by 8.',

    'num.div-1digit.use.flat.who': 'On holiday',
    'num.div-1digit.use.flat.said':
      'Six friends rent a holiday flat for 2400 francs and share the cost fairly. Each pays {eq} francs.',
    'num.div-1digit.use.flat.people': 'People',
    'num.div-1digit.use.flat.each': 'Per person',
    'num.div-1digit.use.fund.who': 'At school',
    'num.div-1digit.use.fund.said':
      'The class fund holds 456 francs. The money is shared fairly among 3 projects: {eq} francs for each project.',
    'num.div-1digit.use.cabins.who': 'On a school trip',
    'num.div-1digit.use.cabins.said':
      '27 children ride the cable car, 4 in each cabin. {result}: 6 cabins are full, 3 children are still waiting. So 7 cabins are needed.',
    'num.div-1digit.use.baker.who': 'A baker and confectioner (EFZ)',
    'num.div-1digit.use.baker.said':
      'A baker divides 3000 g of Zopf dough into 6 loaves of equal weight. Each loaf weighs {eq} g.',
    'num.div-1digit.use.baker.loaves': 'Loaves',
    'num.div-1digit.use.baker.weight': 'Dough per loaf',
    'num.div-1digit.use.farmer.who': 'A farmer (EFZ)',
    'num.div-1digit.use.farmer.said':
      'A farmer with a farm shop packs 480 eggs into boxes of 6. He fills {eq} boxes.',
  },
  rm: {
    'num.div.place.lesson.rods':
      '{a} èn {s} dieschers. Parta els sin {d} gruppas: Mintga gruppa survegn {q0} dieschers, perquai che {fact}. {q0} dieschers èn {q}.',
    'num.div.place.lesson.money':
      '{a} francs en bancnotas da 100 èn {s} bancnotas. {d} persunas partan las {s} bancnotas: Mintgina survegn {q0}. {q0} bancnotas èn {q} francs. Pia {eq}.',
    'num.div1.semi.lesson.area':
      'In rectangul ha la surfatscha {a} ed ina vart {d}. Quant lunga è l’autra vart? Decumpona la surfatscha en tocs che ti pos divider facilmain: {split}. Lur largezzas èn {w1}, {w2} e {w3}. L’entira largezza è {sum}.',
    'num.div1.remainder.lesson.explain':
      '{a} puncts en retschas da {d}: Quai dat {q} retschas plainas, ed i restan {r}. Il rest {r} è pli pitschen che {d}, uschiglio dess i anc ina retscha. Ins scriva {result}. Cumprova: {check}',
    'num.div1.remainder.lesson.story':
      '{a} uffants van cun la pendiculara, {d} per cabina. {result}: {q} cabinas èn plainas, {r} uffants spetgan anc. Er els dovran ina cabina: I dovra {k} cabinas.',

    'num.div-1digit.summary.h-place': 'Divider dieschinas, tschientainas e millieras entiras',
    'num.div-1digit.summary.place':
      'Di il dumber en tschientaners u en dieschers, lura gida la tabella: {a} èn {s} tschientaners, e {s} tschientaners dividì tras {d} èn {q0} tschientaners.',
    'num.div-1digit.summary.hidden':
      'Attenziun, nulla zuppada: {a} èn {s} tschientaners, e {fact}. Pia {eq}.',
    'num.div-1digit.summary.h-semi': 'Divider mez en scrit',
    'num.div-1digit.summary.semi':
      'Decumpona il dividend en parts che ti pos divider bain. Divida mintga part ed adda ils resultats parzials.',
    'num.div-1digit.summary.jumps':
      'Quantas giadas va 3 en 456? L’emprim 100 giadas, lura 50, lura 2: {sum}.',
    'num.div-1digit.summary.only-dividend':
      'Ins decumpona mo il dividend, mai il divisur. Cumprova: Quinta il resultat giadas il divisur.',
    'num.div-1digit.summary.h-rest': 'Divisiun cun rest',
    'num.div-1digit.summary.rest':
      'Sch’i na va betg si, resta in rest. El è adina pli pitschen ch’il divisur: {result}.',
    'num.div-1digit.summary.story':
      'En istorgias decida la dumonda, tge ch’il rest munta: {a} uffants, {d} per cabina, {result}. Per ils uffants che restan dovri anc ina cabina, pia {k} cabinas.',
    'num.div-1digit.summary.word.terms': 'dividend, divisur, quozient',
    'num.div-1digit.summary.meaning.terms':
      'En {eq} è {a} il dividend, {d} il divisur e {q} il quozient.',
    'num.div-1digit.summary.word.rest': 'rest',
    'num.div-1digit.summary.meaning.rest':
      'Quai che resta, sche nagina gruppa entira na va pli en. El è pli pitschen ch’il divisur.',
    'num.div-1digit.summary.word.check': 'cumprova',
    'num.div-1digit.summary.meaning.check':
      'Quinta enavos cun la multiplicaziun: quozient giadas divisur, plus il rest, dat il dividend.',
    'num.div-1digit.summary.word.hidden': 'nulla zuppada',
    'num.div-1digit.summary.meaning.hidden':
      'Ina nulla che tutga tar il quint da la tabella, betg tar l’unitad: 40 dividì tras 8.',

    'num.div-1digit.use.flat.who': 'En vacanzas',
    'num.div-1digit.use.flat.said':
      'Sis amias prendan a fit in’abitaziun da vacanzas per 2400 francs e partan ils custs gist. Mintgina paja {eq} francs.',
    'num.div-1digit.use.flat.people': 'Persunas',
    'num.div-1digit.use.flat.each': 'Per persuna',
    'num.div-1digit.use.fund.who': 'En scola',
    'num.div-1digit.use.fund.said':
      'La cassa da classa ha 456 francs. Ils daners vegnan partids gist sin 3 projects: {eq} francs per mintga project.',
    'num.div-1digit.use.cabins.who': 'Sin l’excursiun da scola',
    'num.div-1digit.use.cabins.said':
      '27 uffants van cun la pendiculara, 4 per cabina. {result}: 6 cabinas èn plainas, 3 uffants spetgan anc. I dovra pia 7 cabinas.',
    'num.div-1digit.use.baker.who': 'Pasterna-confiseura EFZ',
    'num.div-1digit.use.baker.said':
      'Ina pasterna parta 3000 g pasta da tschopa en 6 tschopas cun il medem pais. Mintga tschopa paisa {eq} g.',
    'num.div-1digit.use.baker.loaves': 'Tschopas',
    'num.div-1digit.use.baker.weight': 'Pasta per tschopa',
    'num.div-1digit.use.farmer.who': 'Pur EFZ',
    'num.div-1digit.use.farmer.said':
      'In pur cun ina butia sin il bain metta 480 ovs en scatlas da 6. El emplenescha {eq} scatlas.',
  },
}
