/**
 * Messages of the items of num.ops.order, num.ops.brackets and num.ops.laws
 * (theory.md sections 5, 6 and 8; vocabulary: section 9). Romansh is
 * AI-written and unreviewed (gate G4).
 */
import type { Messages } from '@openmathesis/pack-sdk'
import { NBSP, NNBSP } from '../../src/lib.ts'

/** French spacing: a narrow no-break space before ? ! ; and a no-break space before :. */
const french = (m: Readonly<Record<string, string>>): Record<string, string> =>
  Object.fromEntries(
    Object.entries(m).map(([k, v]) => [
      k,
      v.replace(/ ([?!;])/g, `${NNBSP}$1`).replace(/ :/g, `${NBSP}:`),
    ]),
  )

export const skillMessages: Messages = {
  'de-CH': {
    'num.ops.step.bracket': 'Zuerst die Klammer: {calc}.',
    'num.ops.step.dot': 'Punkt vor Strich: {calc}.',
    'num.ops.step.ltr': 'Von links nach rechts: {calc}.',
    'num.ops.step.last': 'Zum Schluss: {calc}.',

    'num.ops.order.prompt.calc': 'Berechne {term}.',
    'num.ops.order.prompt.first': 'Was rechnest du bei {term} zuerst?',
    'num.ops.order.prompt.missing': 'Welche Zahl gehört ins Kästchen? {task}',
    'num.ops.order.read-missing':
      '{a} {op, select, plus {plus} other {minus}} Kästchen mal {c} gleich {r}',
    'num.ops.order.story.pool':
      '{p} Kinder und {r} Erwachsene gehen ins Hallenbad. Der Eintritt kostet für ein Kind {q} Fr. und für eine erwachsene Person {s} Fr. Welcher Term gibt den ganzen Preis?',
    'num.ops.order.story.eggs':
      'Im Laden stehen {p} Schachteln mit je {q} Eiern und {r} Schachteln mit je {s} Eiern. Welcher Term gibt die Anzahl Eier?',
    'num.ops.order.story.camp':
      'Im Klassenlager sind {p} Gruppen mit je {q} Kindern und dazu {r} Lehrpersonen. Welcher Term gibt die Anzahl Personen?',
    'num.ops.order.story.bike':
      'Eine Velotour dauert {p} Tage mit je {q} km und einen letzten Tag mit {r} km. Welcher Term gibt die ganze Strecke?',
    'num.ops.order.story.chocolate':
      'Es sind {p} Schoggitafeln mit je {q} Stücken. {r} Stücke sind schon gegessen. Welcher Term gibt die Stücke, die übrig sind?',
    'num.ops.order.step.first': 'Punkt vor Strich: Zuerst kommt {part}.',
    'num.ops.order.step.missing-part':
      '{op, select, plus {{a} plus das Produkt gibt {r}. Das Produkt ist also {eq}.} other {{a} minus das Produkt gibt {r}. Das Produkt ist also {eq}.}}',
    'num.ops.order.step.missing-box': 'Welche Zahl mal {c} gibt {part}? {eq}.',
    'num.ops.order.step.story-plus':
      'Gleiche Gruppen sind Produkte, am Schluss wird addiert: {term}. Wegen Punkt vor Strich braucht es keine Klammer.',
    'num.ops.order.step.story-minus':
      'Zuerst alle Stücke als Produkt, dann die gegessenen weg: {term}. Wegen Punkt vor Strich braucht es keine Klammer.',
    'num.ops.order.hint.mark': 'Unterstreiche zuerst alle Punktrechnungen, also Mal und Geteilt.',
    'num.ops.order.hint.same':
      'Hier haben alle Rechnungen die gleiche Stufe: Rechne von links nach rechts.',
    'num.ops.order.hint.first': 'Rechne zuerst {part} und schreibe den Term neu.',
    'num.ops.order.hint.rule': 'Punkt vor Strich: Mal und Geteilt kommen vor Plus und Minus.',
    'num.ops.order.hint.missing-part':
      'Das Produkt mit dem Kästchen wird zuerst gerechnet. {op, select, plus {Was musst du zu {a} addieren, damit {r} herauskommt?} other {Was musst du von {a} subtrahieren, damit {r} herauskommt?}}',
    'num.ops.order.hint.missing-box': 'Teile dieses Produkt dann durch {c}.',
    'num.ops.order.hint.story':
      'Gleich grosse Gruppen schreibst du als Produkt. Was kommt am Schluss dazu oder weg?',
    'num.ops.order.feedback.ltr':
      'Du hast von links nach rechts gerechnet. Punkt vor Strich: Rechne {part}, bevor du addierst oder subtrahierst.',
    'num.ops.order.feedback.missing-ltr':
      'So wäre es mit einer Klammer gerechnet. Punkt vor Strich: Nur das Kästchen wird mit {c} multipliziert.',
    'num.ops.order.feedback.plus-first':
      'Plus kommt nicht vor Minus. Beide sind Strichrechnungen: Rechne von links nach rechts, also {calc}.',
    'num.ops.order.feedback.times-first':
      'Mal kommt nicht vor Geteilt. Beide sind Punktrechnungen: Rechne von links nach rechts, also {calc}.',

    'num.ops.brackets.prompt.calc': 'Berechne {term}.',
    'num.ops.brackets.prompt.pair': 'Ohne Klammer gilt {plain}. Wie viel ist {term}?',
    'num.ops.brackets.prompt.place': 'Wo müssen die Klammern stehen, damit {target} herauskommt?',
    'num.ops.brackets.step.redundant':
      'Diese Klammer ändert den Wert nicht: {plain} ergibt dasselbe. Sie zeigt nur, was zusammengehört.',
    'num.ops.brackets.step.pair':
      'Ohne Klammer: {plain}. Mit der Klammer rechnest du zuerst {part}.',
    'num.ops.brackets.step.place': 'So ergibt sich {target}: {term}.',
    'num.ops.brackets.hint.first': 'Was steht in der Klammer? Rechne zuerst {part}.',
    'num.ops.brackets.hint.inner': 'Bei Klammern in Klammern beginnst du innen: zuerst {part}.',
    'num.ops.brackets.hint.rewrite':
      'Schreibe den Term nach jedem Schritt neu. Ohne Klammern gilt wieder Punkt vor Strich.',
    'num.ops.brackets.hint.place-try':
      'Rechne jede Möglichkeit aus: zuerst die Klammer, dann Punkt vor Strich.',
    'num.ops.brackets.hint.place-plain':
      'Ohne Klammern gilt {plain}. Welche Klammer macht daraus {target}?',
    'num.ops.brackets.feedback.ignored':
      'Die Klammer kommt zuerst: Rechne {part} vor allem anderen.',
    'num.ops.brackets.feedback.inner':
      'Bei Klammern in Klammern zählt auch die innere: Rechne zuerst {part}.',
    'num.ops.brackets.feedback.then-ltr':
      'Nach der Klammer gilt wieder Punkt vor Strich: {calc} kommt vor Plus und Minus.',

    'num.ops.laws.prompt.clever': 'Rechne geschickt: {term}.',
    'num.ops.laws.prompt.law': 'Welches Gesetz zeigt diese Gleichung? {eq}',
    'num.ops.laws.law.comm': 'Vertauschungsgesetz',
    'num.ops.laws.law.assoc': 'Verbindungsgesetz',
    'num.ops.laws.law.dist': 'Verteilungsgesetz',
    'num.ops.laws.step.add-pair': 'Vertausche so, dass Partner zusammenkommen: {p1}.',
    'num.ops.laws.step.add-pairs': 'Vertausche so, dass Partner zusammenkommen: {p1} und {p2}.',
    'num.ops.laws.step.rest': 'Dann ist es einfach: {calc}.',
    'num.ops.laws.step.mul-pair': 'Vertausche die Faktoren. Zuerst: {pair}.',
    'num.ops.laws.step.assoc':
      'Bei einem Produkt darfst du die Klammer anders setzen. Zuerst: {pair}.',
    'num.ops.laws.step.split': 'Zerlege {m} in {parts}. Multipliziere beide Teile: {eq}.',
    'num.ops.laws.step.part': 'Der kleine Teil: {calc}.',
    'num.ops.laws.step.gather': 'Beide Produkte haben den Faktor {m}. Fasse zusammen: {sum}.',
    'num.ops.laws.step.comp':
      '{op, select, plus {{m} ist {b} mehr als {a}. Rechne {big} und zähle {small} dazu.} other {{m} ist {b} weniger als {a}. Rechne {big} und nimm {small} wieder weg.}}',
    'num.ops.laws.step.law-comm':
      'Auf beiden Seiten stehen dieselben Zahlen, nur in anderer Reihenfolge.',
    'num.ops.laws.step.law-assoc':
      'Die Reihenfolge bleibt gleich, nur die Klammer ist anders gesetzt.',
    'num.ops.laws.step.law-dist': 'Der Faktor {x} wird auf beide Teile der Summe verteilt.',
    'num.ops.laws.step.law-name': 'Das ist das {law}.',
    'num.ops.laws.hint.add':
      'Suche zwei Zahlen, die zusammen einen vollen Hunderter oder Tausender ergeben.',
    'num.ops.laws.hint.first': 'Rechne zuerst {calc}.',
    'num.ops.laws.hint.mul':
      'Suche zwei Faktoren, die zusammen 10, 100 oder 1000 ergeben. Faktoren darfst du vertauschen.',
    'num.ops.laws.hint.assoc': 'Bei einem Produkt darfst du die Klammer verschieben.',
    'num.ops.laws.hint.split': 'Zerlege {m} in {parts}.',
    'num.ops.laws.hint.both': 'Rechne {a} und {b}, dann addiere.',
    'num.ops.laws.hint.gather':
      'Beide Produkte haben den Faktor {m}. Wie oft kommt {m} insgesamt vor?',
    'num.ops.laws.hint.near': '{m} liegt nahe bei {a}.',
    'num.ops.laws.hint.comp':
      '{op, select, plus {Rechne {big} und zähle {small} dazu.} other {Rechne {big} und nimm {small} weg.}}',
    'num.ops.laws.hint.compare': 'Vergleiche die beiden Seiten: Was ist anders?',
    'num.ops.laws.hint.laws':
      'Andere Reihenfolge: vertauschen. Andere Klammern: verbinden. Ein Faktor für beide Teile einer Summe: verteilen.',
    'num.ops.laws.feedback.first-only':
      'Beim Zerlegen musst du beide Teile mit {k} multiplizieren: {eq}.',
    'num.ops.laws.feedback.wrong-way':
      '{op, select, plus {{m} ist mehr als {a}, also ist {big} zu wenig: {small} kommt dazu, nicht weg.} other {{m} ist weniger als {a}, also ist {big} zu viel: {small} muss weg, nicht dazu.}}',
    'num.ops.laws.feedback.over-product':
      'In der Klammer steht ein Produkt, keine Summe: Die {a} gehört nur zu einem Faktor. {eq}.',
  },
  'fr-CH': french({
    'num.ops.step.bracket': 'D’abord la parenthèse : {calc}.',
    'num.ops.step.dot': 'Multiplication et division d’abord : {calc}.',
    'num.ops.step.ltr': 'De gauche à droite : {calc}.',
    'num.ops.step.last': 'Pour finir : {calc}.',

    'num.ops.order.prompt.calc': 'Calcule {term}.',
    'num.ops.order.prompt.first': 'Dans {term}, que calcules-tu en premier ?',
    'num.ops.order.prompt.missing': 'Quel nombre va dans la case ? {task}',
    'num.ops.order.read-missing':
      '{a} {op, select, plus {plus} other {moins}} case fois {c} égale {r}',
    'num.ops.order.story.pool':
      '{p} enfants et {r} adultes vont à la piscine couverte. L’entrée coûte {q} francs pour un enfant et {s} francs pour un adulte. Quelle expression donne le prix total ?',
    'num.ops.order.story.eggs':
      'Au magasin, il y a {p} boîtes de {q} œufs et {r} boîtes de {s} œufs. Quelle expression donne le nombre d’œufs ?',
    'num.ops.order.story.camp':
      'Au camp de classe, il y a {p} groupes de {q} élèves et {r} enseignants. Quelle expression donne le nombre de personnes ?',
    'num.ops.order.story.bike':
      'Une randonnée à vélo dure {p} jours de {q} km chacun et un dernier jour de {r} km. Quelle expression donne la distance totale ?',
    'num.ops.order.story.chocolate':
      'Il y a {p} tablettes de chocolat de {q} carrés chacune. {r} carrés sont déjà mangés. Quelle expression donne le nombre de carrés qui restent ?',
    'num.ops.order.step.first': 'Multiplication et division d’abord : on commence par {part}.',
    'num.ops.order.step.missing-part':
      '{op, select, plus {{a} plus le produit donne {r}. Le produit vaut donc {eq}.} other {{a} moins le produit donne {r}. Le produit vaut donc {eq}.}}',
    'num.ops.order.step.missing-box': 'Quel nombre fois {c} donne {part} ? {eq}.',
    'num.ops.order.step.story-plus':
      'Des groupes égaux sont des produits ; à la fin, on additionne : {term}. Comme la multiplication passe d’abord, il ne faut pas de parenthèses.',
    'num.ops.order.step.story-minus':
      'D’abord tous les carrés en un produit, puis on enlève ceux qui sont mangés : {term}. Comme la multiplication passe d’abord, il ne faut pas de parenthèses.',
    'num.ops.order.hint.mark':
      'Souligne d’abord toutes les multiplications et toutes les divisions.',
    'num.ops.order.hint.same':
      'Ici, toutes les opérations sont du même niveau : calcule de gauche à droite.',
    'num.ops.order.hint.first': 'Calcule d’abord {part} et récris l’expression.',
    'num.ops.order.hint.rule':
      'Les multiplications et les divisions passent avant les additions et les soustractions.',
    'num.ops.order.hint.missing-part':
      'Le produit avec la case se calcule en premier. {op, select, plus {Que dois-tu ajouter à {a} pour obtenir {r} ?} other {Que dois-tu soustraire de {a} pour obtenir {r} ?}}',
    'num.ops.order.hint.missing-box': 'Divise ensuite ce produit par {c}.',
    'num.ops.order.hint.story':
      'Des groupes de même taille s’écrivent comme un produit. Qu’est-ce qui s’ajoute ou s’enlève à la fin ?',
    'num.ops.order.feedback.ltr':
      'Tu as calculé de gauche à droite. La multiplication et la division passent d’abord : calcule {part} avant d’additionner ou de soustraire.',
    'num.ops.order.feedback.missing-ltr':
      'Ce serait le calcul avec des parenthèses. La multiplication passe d’abord : seule la case est multipliée par {c}.',
    'num.ops.order.feedback.plus-first':
      'L’addition ne passe pas avant la soustraction. Les deux sont du même niveau : calcule de gauche à droite, donc {calc}.',
    'num.ops.order.feedback.times-first':
      'La multiplication ne passe pas avant la division. Les deux sont du même niveau : calcule de gauche à droite, donc {calc}.',

    'num.ops.brackets.prompt.calc': 'Calcule {term}.',
    'num.ops.brackets.prompt.pair': 'Sans parenthèses, on a {plain}. Combien vaut {term} ?',
    'num.ops.brackets.prompt.place': 'Où faut-il placer les parenthèses pour obtenir {target} ?',
    'num.ops.brackets.step.redundant':
      'Ces parenthèses ne changent pas la valeur : {plain} donne la même chose. Elles montrent seulement ce qui va ensemble.',
    'num.ops.brackets.step.pair':
      'Sans parenthèses : {plain}. Avec les parenthèses, tu calcules d’abord {part}.',
    'num.ops.brackets.step.place': 'Ainsi, on obtient {target} : {term}.',
    'num.ops.brackets.hint.first': 'Qu’y a-t-il dans la parenthèse ? Calcule d’abord {part}.',
    'num.ops.brackets.hint.inner':
      'Avec des parenthèses dans des parenthèses, commence à l’intérieur : d’abord {part}.',
    'num.ops.brackets.hint.rewrite':
      'Récris l’expression après chaque étape. Sans parenthèses, la multiplication et la division passent de nouveau d’abord.',
    'num.ops.brackets.hint.place-try':
      'Calcule chaque possibilité : d’abord la parenthèse, puis la multiplication et la division.',
    'num.ops.brackets.hint.place-plain':
      'Sans parenthèses, on a {plain}. Quelles parenthèses donnent {target} ?',
    'num.ops.brackets.feedback.ignored':
      'La parenthèse passe d’abord : calcule {part} avant tout le reste.',
    'num.ops.brackets.feedback.inner':
      'Avec des parenthèses imbriquées, la parenthèse intérieure compte aussi : calcule d’abord {part}.',
    'num.ops.brackets.feedback.then-ltr':
      'Après la parenthèse, la multiplication et la division passent de nouveau d’abord : {calc} vient avant l’addition et la soustraction.',

    'num.ops.laws.prompt.clever': 'Calcule astucieusement : {term}.',
    'num.ops.laws.prompt.law': 'Quelle propriété montre cette égalité ? {eq}',
    'num.ops.laws.law.comm': 'Commutativité',
    'num.ops.laws.law.assoc': 'Associativité',
    'num.ops.laws.law.dist': 'Distributivité',
    'num.ops.laws.step.add-pair': 'Change l’ordre pour réunir les partenaires : {p1}.',
    'num.ops.laws.step.add-pairs': 'Change l’ordre pour réunir les partenaires : {p1} et {p2}.',
    'num.ops.laws.step.rest': 'Ensuite, c’est facile : {calc}.',
    'num.ops.laws.step.mul-pair': 'Change l’ordre des facteurs. D’abord : {pair}.',
    'num.ops.laws.step.assoc':
      'Dans un produit, tu peux placer la parenthèse autrement. D’abord : {pair}.',
    'num.ops.laws.step.split': 'Décompose {m} en {parts}. Multiplie les deux parties : {eq}.',
    'num.ops.laws.step.part': 'La petite partie : {calc}.',
    'num.ops.laws.step.gather': 'Les deux produits ont le facteur {m}. Regroupe : {sum}.',
    'num.ops.laws.step.comp':
      '{op, select, plus {{m}, c’est {b} de plus que {a}. Calcule {big} et ajoute {small}.} other {{m}, c’est {b} de moins que {a}. Calcule {big} et enlève {small}.}}',
    'num.ops.laws.step.law-comm': 'Des deux côtés, ce sont les mêmes nombres, dans un autre ordre.',
    'num.ops.laws.step.law-assoc':
      'L’ordre reste le même ; seule la parenthèse est placée autrement.',
    'num.ops.laws.step.law-dist': 'Le facteur {x} est distribué sur les deux termes de la somme.',
    'num.ops.laws.step.law-name': 'Réponse : {law}.',
    'num.ops.laws.hint.add':
      'Cherche deux nombres qui font ensemble une centaine entière ou un millier.',
    'num.ops.laws.hint.first': 'Calcule d’abord {calc}.',
    'num.ops.laws.hint.mul':
      'Cherche deux facteurs qui donnent ensemble 10, 100 ou 1000. Tu peux changer l’ordre des facteurs.',
    'num.ops.laws.hint.assoc': 'Dans un produit, tu peux déplacer la parenthèse.',
    'num.ops.laws.hint.split': 'Décompose {m} en {parts}.',
    'num.ops.laws.hint.both': 'Calcule {a} et {b}, puis additionne.',
    'num.ops.laws.hint.gather':
      'Les deux produits ont le facteur {m}. Combien de fois {m} y a-t-il en tout ?',
    'num.ops.laws.hint.near': '{m} est proche de {a}.',
    'num.ops.laws.hint.comp':
      '{op, select, plus {Calcule {big} et ajoute {small}.} other {Calcule {big} et enlève {small}.}}',
    'num.ops.laws.hint.compare': 'Compare les deux côtés : qu’est-ce qui change ?',
    'num.ops.laws.hint.laws':
      'Autre ordre : commutativité. Autres parenthèses : associativité. Un facteur pour les deux termes d’une somme : distributivité.',
    'num.ops.laws.feedback.first-only':
      'En décomposant, tu dois multiplier les deux parties par {k} : {eq}.',
    'num.ops.laws.feedback.wrong-way':
      '{op, select, plus {{m} est plus grand que {a}, donc {big} est trop petit : il faut ajouter {small}, pas l’enlever.} other {{m} est plus petit que {a}, donc {big} est trop grand : il faut enlever {small}, pas l’ajouter.}}',
    'num.ops.laws.feedback.over-product':
      'Dans la parenthèse, il y a un produit, pas une somme : le {a} ne va qu’avec un seul facteur. {eq}.',
  }),
  'it-CH': {
    'num.ops.step.bracket': 'Prima la parentesi: {calc}.',
    'num.ops.step.dot': 'Prima moltiplicazioni e divisioni: {calc}.',
    'num.ops.step.ltr': 'Da sinistra a destra: {calc}.',
    'num.ops.step.last': 'Infine: {calc}.',

    'num.ops.order.prompt.calc': 'Calcola {term}.',
    'num.ops.order.prompt.first': 'In {term}, che cosa calcoli per primo?',
    'num.ops.order.prompt.missing': 'Quale numero va nella casella? {task}',
    'num.ops.order.read-missing':
      '{a} {op, select, plus {più} other {meno}} casella per {c} uguale {r}',
    'num.ops.order.story.pool':
      '{p} bambini e {r} adulti vanno in piscina coperta. L’entrata costa {q} franchi per un bambino e {s} franchi per un adulto. Quale espressione dà il prezzo totale?',
    'num.ops.order.story.eggs':
      'In negozio ci sono {p} scatole da {q} uova e {r} scatole da {s} uova. Quale espressione dà il numero di uova?',
    'num.ops.order.story.camp':
      'Al campo scolastico ci sono {p} gruppi di {q} allievi e {r} docenti. Quale espressione dà il numero di persone?',
    'num.ops.order.story.bike':
      'Un giro in bicicletta dura {p} giorni da {q} km e un ultimo giorno da {r} km. Quale espressione dà la distanza totale?',
    'num.ops.order.story.chocolate':
      'Ci sono {p} tavolette di cioccolato da {q} quadretti. {r} quadretti sono già stati mangiati. Quale espressione dà il numero di quadretti rimasti?',
    'num.ops.order.step.first': 'Prima moltiplicazioni e divisioni: si comincia con {part}.',
    'num.ops.order.step.missing-part':
      '{op, select, plus {{a} più il prodotto dà {r}. Il prodotto è quindi {eq}.} other {{a} meno il prodotto dà {r}. Il prodotto è quindi {eq}.}}',
    'num.ops.order.step.missing-box': 'Quale numero per {c} dà {part}? {eq}.',
    'num.ops.order.step.story-plus':
      'Gruppi uguali sono prodotti, alla fine si addiziona: {term}. Siccome la moltiplicazione viene prima, non servono parentesi.',
    'num.ops.order.step.story-minus':
      'Prima tutti i quadretti come prodotto, poi si tolgono quelli mangiati: {term}. Siccome la moltiplicazione viene prima, non servono parentesi.',
    'num.ops.order.hint.mark': 'Sottolinea prima tutte le moltiplicazioni e tutte le divisioni.',
    'num.ops.order.hint.same':
      'Qui tutte le operazioni sono dello stesso livello: calcola da sinistra a destra.',
    'num.ops.order.hint.first': 'Calcola prima {part} e riscrivi l’espressione.',
    'num.ops.order.hint.rule':
      'Moltiplicazioni e divisioni vengono prima di addizioni e sottrazioni.',
    'num.ops.order.hint.missing-part':
      'Il prodotto con la casella si calcola per primo. {op, select, plus {Che cosa devi aggiungere a {a} per ottenere {r}?} other {Che cosa devi togliere da {a} per ottenere {r}?}}',
    'num.ops.order.hint.missing-box': 'Poi dividi questo prodotto per {c}.',
    'num.ops.order.hint.story':
      'Gruppi della stessa grandezza si scrivono come prodotto. Che cosa si aggiunge o si toglie alla fine?',
    'num.ops.order.feedback.ltr':
      'Hai calcolato da sinistra a destra. Moltiplicazioni e divisioni vengono prima: calcola {part} prima di addizionare o sottrarre.',
    'num.ops.order.feedback.missing-ltr':
      'Questo sarebbe il calcolo con le parentesi. La moltiplicazione viene prima: solo la casella è moltiplicata per {c}.',
    'num.ops.order.feedback.plus-first':
      'L’addizione non viene prima della sottrazione. Sono dello stesso livello: calcola da sinistra a destra, quindi {calc}.',
    'num.ops.order.feedback.times-first':
      'La moltiplicazione non viene prima della divisione. Sono dello stesso livello: calcola da sinistra a destra, quindi {calc}.',

    'num.ops.brackets.prompt.calc': 'Calcola {term}.',
    'num.ops.brackets.prompt.pair': 'Senza parentesi vale {plain}. Quanto fa {term}?',
    'num.ops.brackets.prompt.place': 'Dove vanno le parentesi per ottenere {target}?',
    'num.ops.brackets.step.redundant':
      'Queste parentesi non cambiano il valore: {plain} dà lo stesso risultato. Mostrano solo che cosa va insieme.',
    'num.ops.brackets.step.pair':
      'Senza parentesi: {plain}. Con le parentesi calcoli prima {part}.',
    'num.ops.brackets.step.place': 'Così si ottiene {target}: {term}.',
    'num.ops.brackets.hint.first': 'Che cosa c’è nella parentesi? Calcola prima {part}.',
    'num.ops.brackets.hint.inner':
      'Con parentesi dentro parentesi cominci dall’interno: prima {part}.',
    'num.ops.brackets.hint.rewrite':
      'Riscrivi l’espressione dopo ogni passo. Senza parentesi, moltiplicazioni e divisioni vengono di nuovo prima.',
    'num.ops.brackets.hint.place-try':
      'Calcola ogni possibilità: prima la parentesi, poi moltiplicazioni e divisioni.',
    'num.ops.brackets.hint.place-plain':
      'Senza parentesi vale {plain}. Quali parentesi danno {target}?',
    'num.ops.brackets.feedback.ignored':
      'La parentesi viene prima: calcola {part} prima di tutto il resto.',
    'num.ops.brackets.feedback.inner':
      'Con parentesi annidate conta anche quella interna: calcola prima {part}.',
    'num.ops.brackets.feedback.then-ltr':
      'Dopo la parentesi, moltiplicazioni e divisioni vengono di nuovo prima: {calc} viene prima di addizioni e sottrazioni.',

    'num.ops.laws.prompt.clever': 'Calcola in modo furbo: {term}.',
    'num.ops.laws.prompt.law': 'Quale proprietà mostra questa uguaglianza? {eq}',
    'num.ops.laws.law.comm': 'Proprietà commutativa',
    'num.ops.laws.law.assoc': 'Proprietà associativa',
    'num.ops.laws.law.dist': 'Proprietà distributiva',
    'num.ops.laws.step.add-pair': 'Cambia l’ordine per mettere insieme le coppie: {p1}.',
    'num.ops.laws.step.add-pairs': 'Cambia l’ordine per mettere insieme le coppie: {p1} e {p2}.',
    'num.ops.laws.step.rest': 'Poi è facile: {calc}.',
    'num.ops.laws.step.mul-pair': 'Cambia l’ordine dei fattori. Prima: {pair}.',
    'num.ops.laws.step.assoc': 'In un prodotto puoi mettere la parentesi altrove. Prima: {pair}.',
    'num.ops.laws.step.split': 'Scomponi {m} in {parts}. Moltiplica entrambe le parti: {eq}.',
    'num.ops.laws.step.part': 'La parte piccola: {calc}.',
    'num.ops.laws.step.gather': 'Entrambi i prodotti hanno il fattore {m}. Raggruppa: {sum}.',
    'num.ops.laws.step.comp':
      '{op, select, plus {{m} è {b} più di {a}. Calcola {big} e aggiungi {small}.} other {{m} è {b} meno di {a}. Calcola {big} e togli {small}.}}',
    'num.ops.laws.step.law-comm':
      'Da entrambe le parti ci sono gli stessi numeri, in un altro ordine.',
    'num.ops.laws.step.law-assoc': 'L’ordine resta uguale, cambia solo la parentesi.',
    'num.ops.laws.step.law-dist':
      'Il fattore {x} viene distribuito su entrambi i termini della somma.',
    'num.ops.laws.step.law-name': 'Risposta: {law}.',
    'num.ops.laws.hint.add':
      'Cerca due numeri che insieme fanno un centinaio intero o un migliaio.',
    'num.ops.laws.hint.first': 'Calcola prima {calc}.',
    'num.ops.laws.hint.mul':
      'Cerca due fattori che insieme danno 10, 100 o 1000. Puoi cambiare l’ordine dei fattori.',
    'num.ops.laws.hint.assoc': 'In un prodotto puoi spostare la parentesi.',
    'num.ops.laws.hint.split': 'Scomponi {m} in {parts}.',
    'num.ops.laws.hint.both': 'Calcola {a} e {b}, poi addiziona.',
    'num.ops.laws.hint.gather':
      'Entrambi i prodotti hanno il fattore {m}. Quante volte c’è {m} in tutto?',
    'num.ops.laws.hint.near': '{m} è vicino a {a}.',
    'num.ops.laws.hint.comp':
      '{op, select, plus {Calcola {big} e aggiungi {small}.} other {Calcola {big} e togli {small}.}}',
    'num.ops.laws.hint.compare': 'Confronta i due lati: che cosa cambia?',
    'num.ops.laws.hint.laws':
      'Altro ordine: commutativa. Altre parentesi: associativa. Un fattore per entrambi i termini di una somma: distributiva.',
    'num.ops.laws.feedback.first-only':
      'Quando scomponi, devi moltiplicare entrambe le parti per {k}: {eq}.',
    'num.ops.laws.feedback.wrong-way':
      '{op, select, plus {{m} è più grande di {a}, quindi {big} è troppo poco: {small} va aggiunto, non tolto.} other {{m} è più piccolo di {a}, quindi {big} è troppo: {small} va tolto, non aggiunto.}}',
    'num.ops.laws.feedback.over-product':
      'Nella parentesi c’è un prodotto, non una somma: il {a} va con un solo fattore. {eq}.',
  },
  en: {
    'num.ops.step.bracket': 'Brackets first: {calc}.',
    'num.ops.step.dot': 'Multiply and divide before you add and subtract: {calc}.',
    'num.ops.step.ltr': 'From left to right: {calc}.',
    'num.ops.step.last': 'Finally: {calc}.',

    'num.ops.order.prompt.calc': 'Work out {term}.',
    'num.ops.order.prompt.first': 'In {term}, what do you work out first?',
    'num.ops.order.prompt.missing': 'Which number goes in the box? {task}',
    'num.ops.order.read-missing':
      '{a} {op, select, plus {plus} other {minus}} box times {c} equals {r}',
    'num.ops.order.story.pool':
      '{p} children and {r} adults go to the indoor pool. Entry costs {q} francs for a child and {s} francs for an adult. Which term gives the total price?',
    'num.ops.order.story.eggs':
      'A shop has {p} boxes of {q} eggs and {r} boxes of {s} eggs. Which term gives the number of eggs?',
    'num.ops.order.story.camp':
      'On the class camp there are {p} groups of {q} pupils and {r} teachers. Which term gives the number of people?',
    'num.ops.order.story.bike':
      'A bike tour lasts {p} days of {q} km each and one last day of {r} km. Which term gives the whole distance?',
    'num.ops.order.story.chocolate':
      'There are {p} chocolate bars with {q} pieces each. {r} pieces have already been eaten. Which term gives the pieces that are left?',
    'num.ops.order.step.first': 'Multiply and divide first: start with {part}.',
    'num.ops.order.step.missing-part':
      '{op, select, plus {{a} plus the product gives {r}. So the product is {eq}.} other {{a} minus the product gives {r}. So the product is {eq}.}}',
    'num.ops.order.step.missing-box': 'Which number times {c} gives {part}? {eq}.',
    'num.ops.order.step.story-plus':
      'Equal groups are products, and at the end you add: {term}. Since multiplication comes first, no brackets are needed.',
    'num.ops.order.step.story-minus':
      'First all the pieces as a product, then take away the eaten ones: {term}. Since multiplication comes first, no brackets are needed.',
    'num.ops.order.hint.mark': 'First underline every multiplication and every division.',
    'num.ops.order.hint.same': 'All operations here have the same rank: work from left to right.',
    'num.ops.order.hint.first': 'Work out {part} first and write the term again.',
    'num.ops.order.hint.rule': 'Multiplication and division come before addition and subtraction.',
    'num.ops.order.hint.missing-part':
      'The product with the box is worked out first. {op, select, plus {What must you add to {a} to get {r}?} other {What must you take away from {a} to get {r}?}}',
    'num.ops.order.hint.missing-box': 'Then divide this product by {c}.',
    'num.ops.order.hint.story':
      'Groups of the same size are written as a product. What is added or taken away at the end?',
    'num.ops.order.feedback.ltr':
      'You worked from left to right. Multiplication and division come first: work out {part} before you add or subtract.',
    'num.ops.order.feedback.missing-ltr':
      'That would be the calculation with brackets. Multiplication comes first: only the box is multiplied by {c}.',
    'num.ops.order.feedback.plus-first':
      'Addition does not come before subtraction. They have the same rank: work from left to right, so {calc}.',
    'num.ops.order.feedback.times-first':
      'Multiplication does not come before division. They have the same rank: work from left to right, so {calc}.',

    'num.ops.brackets.prompt.calc': 'Work out {term}.',
    'num.ops.brackets.prompt.pair': 'Without brackets, {plain}. What is {term}?',
    'num.ops.brackets.prompt.place': 'Where must the brackets go to get {target}?',
    'num.ops.brackets.step.redundant':
      'These brackets do not change the value: {plain} gives the same. They only show what belongs together.',
    'num.ops.brackets.step.pair':
      'Without brackets: {plain}. With the brackets you work out {part} first.',
    'num.ops.brackets.step.place': 'This way you get {target}: {term}.',
    'num.ops.brackets.hint.first': 'What is inside the brackets? Work out {part} first.',
    'num.ops.brackets.hint.inner': 'With brackets inside brackets, start inside: first {part}.',
    'num.ops.brackets.hint.rewrite':
      'Write the term again after each step. Without brackets, multiplication and division come first again.',
    'num.ops.brackets.hint.place-try':
      'Work out every option: brackets first, then multiplication and division.',
    'num.ops.brackets.hint.place-plain':
      'Without brackets, {plain}. Which brackets turn this into {target}?',
    'num.ops.brackets.feedback.ignored':
      'Brackets come first: work out {part} before everything else.',
    'num.ops.brackets.feedback.inner':
      'With brackets inside brackets, the inner ones count too: work out {part} first.',
    'num.ops.brackets.feedback.then-ltr':
      'After the brackets, multiplication and division come first again: {calc} comes before addition and subtraction.',

    'num.ops.laws.prompt.clever': 'Work it out the clever way: {term}.',
    'num.ops.laws.prompt.law': 'Which law does this equation show? {eq}',
    'num.ops.laws.law.comm': 'Commutative law',
    'num.ops.laws.law.assoc': 'Associative law',
    'num.ops.laws.law.dist': 'Distributive law',
    'num.ops.laws.step.add-pair': 'Change the order so that partners come together: {p1}.',
    'num.ops.laws.step.add-pairs':
      'Change the order so that partners come together: {p1} and {p2}.',
    'num.ops.laws.step.rest': 'Then it is easy: {calc}.',
    'num.ops.laws.step.mul-pair': 'Change the order of the factors. First: {pair}.',
    'num.ops.laws.step.assoc': 'In a product you may move the brackets. First: {pair}.',
    'num.ops.laws.step.split': 'Split {m} into {parts}. Multiply both parts: {eq}.',
    'num.ops.laws.step.part': 'The small part: {calc}.',
    'num.ops.laws.step.gather': 'Both products have the factor {m}. Gather them: {sum}.',
    'num.ops.laws.step.comp':
      '{op, select, plus {{m} is {b} more than {a}. Work out {big} and add {small}.} other {{m} is {b} less than {a}. Work out {big} and take away {small}.}}',
    'num.ops.laws.step.law-comm': 'Both sides have the same numbers, in a different order.',
    'num.ops.laws.step.law-assoc': 'The order stays the same; only the brackets move.',
    'num.ops.laws.step.law-dist': 'The factor {x} is shared out over both parts of the sum.',
    'num.ops.laws.step.law-name': 'Answer: {law}.',
    'num.ops.laws.hint.add': 'Look for two numbers that make a full hundred or a thousand.',
    'num.ops.laws.hint.first': 'Work out {calc} first.',
    'num.ops.laws.hint.mul':
      'Look for two factors that make 10, 100 or 1000. You may change the order of the factors.',
    'num.ops.laws.hint.assoc': 'In a product you may move the brackets.',
    'num.ops.laws.hint.split': 'Split {m} into {parts}.',
    'num.ops.laws.hint.both': 'Work out {a} and {b}, then add.',
    'num.ops.laws.hint.gather':
      'Both products have the factor {m}. How many times {m} is that in all?',
    'num.ops.laws.hint.near': '{m} is close to {a}.',
    'num.ops.laws.hint.comp':
      '{op, select, plus {Work out {big} and add {small}.} other {Work out {big} and take away {small}.}}',
    'num.ops.laws.hint.compare': 'Compare both sides: what is different?',
    'num.ops.laws.hint.laws':
      'Different order: commutative. Different brackets: associative. One factor for both parts of a sum: distributive.',
    'num.ops.laws.feedback.first-only': 'When you split, multiply both parts by {k}: {eq}.',
    'num.ops.laws.feedback.wrong-way':
      '{op, select, plus {{m} is more than {a}, so {big} is too little: add {small}, do not take it away.} other {{m} is less than {a}, so {big} is too much: take {small} away, do not add it.}}',
    'num.ops.laws.feedback.over-product':
      'Inside the brackets is a product, not a sum: the {a} goes with one factor only. {eq}.',
  },
  rm: {
    'num.ops.step.bracket': 'L’emprim la parantesa: {calc}.',
    'num.ops.step.dot': 'Punct avant strich: {calc}.',
    'num.ops.step.ltr': 'Da sanestra a dretga: {calc}.',
    'num.ops.step.last': 'A la fin: {calc}.',

    'num.ops.order.prompt.calc': 'Quinta {term}.',
    'num.ops.order.prompt.first': 'Tge quintas ti l’emprim en {term}?',
    'num.ops.order.prompt.missing': 'Tge dumber tutga en il champ? {task}',
    'num.ops.order.read-missing':
      '{a} {op, select, plus {plus} other {minus}} champ giadas {c} fa {r}',
    'num.ops.order.story.pool':
      '{p} uffants e {r} creschids van en la piscina cuverta. L’entrada custa {q} francs per in uffant e {s} francs per in creschì. Tge term dat il pretsch total?',
    'num.ops.order.story.eggs':
      'En la butia hai {p} chaschettas cun mintgamai {q} ovs e {r} chaschettas cun mintgamai {s} ovs. Tge term dat il dumber d’ovs?',
    'num.ops.order.story.camp':
      'En il lager da classa hai {p} gruppas cun mintgamai {q} uffants e {r} persunas d’instrucziun. Tge term dat il dumber da persunas?',
    'num.ops.order.story.bike':
      'Ina tura cun velo dura {p} dis cun mintgamai {q} km ed in ultim di cun {r} km. Tge term dat l’entira distanza?',
    'num.ops.order.story.chocolate':
      'I dat {p} tavlas da tschigulatta cun mintgamai {q} tocs. {r} tocs èn gia mangiads. Tge term dat ils tocs che restan?',
    'num.ops.order.step.first': 'Punct avant strich: L’emprim vegn {part}.',
    'num.ops.order.step.missing-part':
      '{op, select, plus {{a} plus il product dat {r}. Il product è pia {eq}.} other {{a} minus il product dat {r}. Il product è pia {eq}.}}',
    'num.ops.order.step.missing-box': 'Tge dumber giadas {c} dat {part}? {eq}.',
    'num.ops.order.step.story-plus':
      'Gruppas eguals èn products, a la fin vegni addì: {term}. Pervia da punct avant strich na dovri nagina parantesa.',
    'num.ops.order.step.story-minus':
      'L’emprim tut ils tocs sco product, alura davent quels ch’èn mangiads: {term}. Pervia da punct avant strich na dovri nagina parantesa.',
    'num.ops.order.hint.mark':
      'Suttastritgescha l’emprim tut las operaziuns da punct, pia giadas e dividì.',
    'num.ops.order.hint.same':
      'Qua han tut las operaziuns il medem stgalim: Quinta da sanestra a dretga.',
    'num.ops.order.hint.first': 'Quinta l’emprim {part} e scriva da nov il term.',
    'num.ops.order.hint.rule': 'Punct avant strich: Giadas e dividì vegnan avant plus e minus.',
    'num.ops.order.hint.missing-part':
      'Il product cun il champ vegn quintà l’emprim. {op, select, plus {Tge stos ti agiuntar a {a}, per ch’i dettia {r}?} other {Tge stos ti subtrahar da {a}, per ch’i dettia {r}?}}',
    'num.ops.order.hint.missing-box': 'Dividescha alura quest product tras {c}.',
    'num.ops.order.hint.story':
      'Gruppas da la medema grondezza scrivas ti sco product. Tge vegn agiuntà u prendì davent a la fin?',
    'num.ops.order.feedback.ltr':
      'Ti has quintà da sanestra a dretga. Punct avant strich: Quinta {part}, avant che addir u subtrahar.',
    'num.ops.order.feedback.missing-ltr':
      'Uschia fiss quai quintà cun ina parantesa. Punct avant strich: Mo il champ vegn multiplitgà cun {c}.',
    'num.ops.order.feedback.plus-first':
      'Plus na vegn betg avant minus. Omadus èn operaziuns da strich: Quinta da sanestra a dretga, pia {calc}.',
    'num.ops.order.feedback.times-first':
      'Giadas na vegn betg avant dividì. Omadus èn operaziuns da punct: Quinta da sanestra a dretga, pia {calc}.',

    'num.ops.brackets.prompt.calc': 'Quinta {term}.',
    'num.ops.brackets.prompt.pair': 'Senza parantesa vala {plain}. Quant fa {term}?',
    'num.ops.brackets.prompt.place': 'Nua ston las parantesas star, per ch’i dettia {target}?',
    'num.ops.brackets.step.redundant':
      'Questa parantesa na mida betg la valur: {plain} dat il medem. Ella mussa mo tge che tutga ensemen.',
    'num.ops.brackets.step.pair':
      'Senza parantesa: {plain}. Cun la parantesa quintas ti l’emprim {part}.',
    'num.ops.brackets.step.place': 'Uschia dat quai {target}: {term}.',
    'num.ops.brackets.hint.first': 'Tge stat en la parantesa? Quinta l’emprim {part}.',
    'num.ops.brackets.hint.inner':
      'Cun parantesas en parantesas cumenzas ti endadens: l’emprim {part}.',
    'num.ops.brackets.hint.rewrite':
      'Scriva da nov il term suenter mintga pass. Senza parantesas vala puspè punct avant strich.',
    'num.ops.brackets.hint.place-try':
      'Quinta mintga pussaivladad: l’emprim la parantesa, alura punct avant strich.',
    'num.ops.brackets.hint.place-plain':
      'Senza parantesas vala {plain}. Tge parantesas dattan {target}?',
    'num.ops.brackets.feedback.ignored':
      'La parantesa vegn l’emprim: Quinta {part} avant tut il auter.',
    'num.ops.brackets.feedback.inner':
      'Cun parantesas en parantesas quinta er la parantesa interna: Quinta l’emprim {part}.',
    'num.ops.brackets.feedback.then-ltr':
      'Suenter la parantesa vala puspè punct avant strich: {calc} vegn avant plus e minus.',

    'num.ops.laws.prompt.clever': 'Quinta cun giudizi: {term}.',
    'num.ops.laws.prompt.law': 'Tge lescha mussa questa equaziun? {eq}',
    'num.ops.laws.law.comm': 'Lescha commutativa',
    'num.ops.laws.law.assoc': 'Lescha associativa',
    'num.ops.laws.law.dist': 'Lescha distributiva',
    'num.ops.laws.step.add-pair':
      'Mida la successiun, uschia che ils partenaris vegnan ensemen: {p1}.',
    'num.ops.laws.step.add-pairs':
      'Mida la successiun, uschia che ils partenaris vegnan ensemen: {p1} e {p2}.',
    'num.ops.laws.step.rest': 'Alura èsi simpel: {calc}.',
    'num.ops.laws.step.mul-pair': 'Mida la successiun dals facturs. L’emprim: {pair}.',
    'num.ops.laws.step.assoc': 'En in product pos ti metter la parantesa auter. L’emprim: {pair}.',
    'num.ops.laws.step.split': 'Decumpona {m} en {parts}. Multiplitgescha omaduas parts: {eq}.',
    'num.ops.laws.step.part': 'La pitschna part: {calc}.',
    'num.ops.laws.step.gather': 'Omadus products han il factur {m}. Rimna: {sum}.',
    'num.ops.laws.step.comp':
      '{op, select, plus {{m} è {b} dapli che {a}. Quinta {big} ed agiunta {small}.} other {{m} è {b} pli pauc che {a}. Quinta {big} e prenda davent {small}.}}',
    'num.ops.laws.step.law-comm':
      'Sin omaduas varts stattan ils medems dumbers, mo en in’autra successiun.',
    'num.ops.laws.step.law-assoc': 'La successiun resta la medema, mo la parantesa è messa auter.',
    'num.ops.laws.step.law-dist': 'Il factur {x} vegn distribuì sin omaduas parts da la summa.',
    'num.ops.laws.step.law-name': 'Resposta: {law}.',
    'num.ops.laws.hint.add':
      'Tschertga dus dumbers che dattan ensemen in tschientaner entir u in milli.',
    'num.ops.laws.hint.first': 'Quinta l’emprim {calc}.',
    'num.ops.laws.hint.mul':
      'Tschertga dus facturs che dattan ensemen 10, 100 u 1000. Ti pos midar la successiun dals facturs.',
    'num.ops.laws.hint.assoc': 'En in product pos ti spustar la parantesa.',
    'num.ops.laws.hint.split': 'Decumpona {m} en {parts}.',
    'num.ops.laws.hint.both': 'Quinta {a} e {b}, alura addescha.',
    'num.ops.laws.hint.gather': 'Omadus products han il factur {m}. Quantas giadas {m} èsi en tut?',
    'num.ops.laws.hint.near': '{m} è datiers da {a}.',
    'num.ops.laws.hint.comp':
      '{op, select, plus {Quinta {big} ed agiunta {small}.} other {Quinta {big} e prenda davent {small}.}}',
    'num.ops.laws.hint.compare': 'Cumpareglia omaduas varts: Tge è different?',
    'num.ops.laws.hint.laws':
      'Autra successiun: commutativa. Autras parantesas: associativa. In factur per omaduas parts d’ina summa: distributiva.',
    'num.ops.laws.feedback.first-only':
      'Cun decumponer stos ti multiplitgar omaduas parts cun {k}: {eq}.',
    'num.ops.laws.feedback.wrong-way':
      '{op, select, plus {{m} è dapli che {a}, pia è {big} memia pauc: {small} sto vegnir agiuntà, betg prendì davent.} other {{m} è pli pauc che {a}, pia è {big} memia bler: {small} sto vegnir prendì davent, betg agiuntà.}}',
    'num.ops.laws.feedback.over-product':
      'En la parantesa stat in product, betg ina summa: Il {a} tutga mo tar in factur. {eq}.',
  },
}
