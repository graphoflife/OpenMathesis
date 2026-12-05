/**
 * Messages of num.mul.idea and num.div.idea (theory.md sections 8 E and F,
 * vocabulary: section 9). Romansh is AI-written and unreviewed (gate G4).
 */
import type { Messages } from '@openmathesis/pack-sdk'
import { NBSP, NNBSP } from '../../src/lib.ts'

export const ideaMessages: Messages = {
  'de-CH': {
    'num.mul.idea.option.none': 'Keine Malrechnung passt.',
    'num.mul.idea.prompt.picture':
      '{kind, select, rows {Wie viele Punkte sind es?} other {Wie viele Plättchen liegen auf den Tellern?}}',
    'num.mul.idea.prompt.sum-to-product': 'Schreibe als Malrechnung. Welche Zahl fehlt? {eq}',
    'num.mul.idea.prompt.sum-to-product.spoken':
      'Schreibe {sum} als Malrechnung: Welche Zahl mal {each}?',
    'num.mul.idea.prompt.story':
      '{context, select, socks {Im Schrank liegen {groups} Paar Socken. Wie viele Socken sind das?} chairlift {Auf der Sesselbahn fahren {groups} Sessel hinauf. Auf jedem sitzen {each} Kinder. Wie viele Kinder sind es?} hands {{groups} Kinder strecken je eine Hand hoch. Wie viele Finger sind das?} other {Auf {groups} Tellern liegen je {each} Erdbeeren. Wie viele Erdbeeren sind es?}}',
    'num.mul.idea.prompt.product-to-sum': 'Welche Plusaufgabe passt zu {fact}?',
    'num.mul.idea.prompt.is-product': 'Welche Malrechnung passt zu {sum}?',
    'num.mul.idea.prompt.picture-product': 'Welche Malrechnung passt zum Bild?',
    'num.mul.idea.step.groups':
      '{kind, select, rows {Das sind {groups} Reihen mit je {each} Punkten.} other {Das sind {groups} Gruppen mit je {each}.}}',
    'num.mul.idea.step.add': 'Zähle zusammen: {eq}',
    'num.mul.idea.step.short': 'Kürzer geschrieben: {eq}. Man sagt «{groups} mal {each}».',
    'num.mul.idea.step.count': 'Die {each} kommt {groups}-mal vor.',
    'num.mul.idea.step.missing': 'Also {eq}. Die fehlende Zahl ist {groups}.',
    'num.mul.idea.step.means': '{fact} heisst: {groups} Gruppen mit je {each}.',
    'num.mul.idea.step.as-sum': 'Als Plusaufgabe: {eq}',
    'num.mul.idea.step.all-equal': 'Alle Zahlen sind gleich: Die {each} kommt {groups}-mal vor.',
    'num.mul.idea.step.as-product': 'Also passt: {eq}',
    'num.mul.idea.step.not-equal':
      'Die {other} ist anders als die {each}. Die Gruppen sind nicht gleich gross.',
    'num.mul.idea.step.no-product': 'Darum passt keine Malrechnung.',
    'num.mul.idea.step.product': 'Die erste Zahl sagt, wie viele Gruppen es sind: {fact}.',
    'num.mul.idea.hint.groups': 'Wie viele Gruppen sind es? Wie viele sind in jeder Gruppe?',
    'num.mul.idea.hint.add': 'Rechne {sum}.',
    'num.mul.idea.hint.count': 'Zähle, wie oft die {each} vorkommt.',
    'num.mul.idea.hint.point': 'Zeige auf jede {each} und zähle mit.',
    'num.mul.idea.hint.means': '{fact} heisst: {groups} Gruppen mit je {each}.',
    'num.mul.idea.hint.how-often': 'Wie oft muss die {each} in der Plusaufgabe stehen?',
    'num.mul.idea.hint.equal': 'Eine Malrechnung braucht gleich grosse Gruppen.',
    'num.mul.idea.hint.check': 'Sind alle Zahlen gleich? Wie viele Zahlen sind es?',
    'num.mul.idea.hint.first': 'Die erste Zahl sagt, wie viele Gruppen es sind.',
    'num.mul.idea.feedback.added':
      'Du hast {groups} und {each} zusammengezählt. {fact} heisst: {groups} Gruppen mit je {each}.',
    'num.mul.idea.feedback.miscounted':
      'Zähle die Gruppen nochmals: Es sind {groups} Gruppen mit je {each}. Hake jede Gruppe ab, wenn du sie gezählt hast.',
    'num.mul.idea.feedback.plus-signs':
      'Du hast die Pluszeichen gezählt. Zähle die Zahlen: Zeige auf jede {each}.',

    'num.div.idea.story':
      '{kind, select, share {{context, select, grapes {{a} Trauben werden gerecht an {d} Kinder verteilt. Wie viele Trauben bekommt jedes Kind?} guetzli {{a} Guetzli werden gerecht an {d} Kinder verteilt. Wie viele Guetzli bekommt jedes Kind?} other {{a} Erdbeeren werden gerecht auf {d} Teller verteilt. Wie viele Erdbeeren liegen auf jedem Teller?}}} other {{context, select, teams {{a} Kinder bilden Teams mit je {d} Kindern. Wie viele Teams gibt es?} guetzli {{a} Guetzli kommen in Säckchen, je {d} in ein Säckchen. Wie viele Säckchen gibt es?} other {Du hast {a} Erdbeeren und legst immer {d} auf einen Teller. Wie viele Teller brauchst du?}}}}',
    'num.div.idea.prompt.picture':
      'Die {a} Erdbeeren sind gerecht auf {d} Teller verteilt. Welche Zahl fehlt? {eq}',
    'num.div.idea.prompt.picture.spoken':
      'Die {a} Erdbeeren sind gerecht auf {d} Teller verteilt. {a} durch {d} gibt welche Zahl?',
    'num.div.idea.prompt.which': '{story} Welche Rechnung passt?',
    'num.div.idea.step.share':
      'Verteile reihum: Jede der {d} Gruppen bekommt eins, dann wieder eins, bis nichts mehr übrig ist.',
    'num.div.idea.step.each': 'Jede Gruppe hat {q}.',
    'num.div.idea.step.question': 'Die Frage ist: Wie oft passt {d} in {a}?',
    'num.div.idea.step.group': 'Nimm immer {d} weg, bis nichts mehr übrig ist.',
    'num.div.idea.step.jumps': 'Das sind {q} Sprünge. Es gibt {q} Gruppen mit je {d}.',
    'num.div.idea.step.think': 'Welche Zahl mal {d} gibt {a}? {eq}',
    'num.div.idea.step.result': 'Also {eq}.',
    'num.div.idea.step.which':
      '{kind, select, share {Hier wird gerecht verteilt.} other {Hier werden gleich grosse Gruppen gebildet.}} Verteilen und Gruppen bilden sind beides Teilen: {div}.',
    'num.div.idea.hint.think': 'Welche Zahl mal {d} gibt {a}?',
    'num.div.idea.hint.which': 'Wird hier verteilt oder werden Gruppen gebildet?',
    'num.div.idea.hint.same':
      'Es wird weniger, und jede Gruppe ist gleich gross. Welches Rechenzeichen passt?',
    'num.div.idea.hint.question': 'Wie oft passt {d} in {a}?',
    'num.div.idea.hint.share': 'Verteile eins nach dem anderen.',
    'num.div.idea.hint.group': 'Wie oft kannst du {d} wegnehmen?',
    'num.div.idea.feedback.which-minus':
      'Mit minus nimmst du nur einmal {d} weg. Hier geht es weiter, bis nichts mehr übrig ist.',
    'num.div.idea.feedback.subtracted-once':
      'Du hast nur einmal {d} weggenommen. Nimm weiter {d} weg, bis nichts mehr übrig ist, und zähle, wie oft das geht.',
    'num.div.idea.feedback.gave-divisor':
      'Die {d} steht schon in der Aufgabe. {kind, select, share {Gefragt ist, wie viele jede Gruppe bekommt.} other {Gefragt ist, wie viele Gruppen es gibt.}}',
    'num.div.idea.feedback.which-times':
      'Mit mal gäbe es mehr als {a}. Hier wird {a} geteilt: Jeder Teil ist kleiner.',
    'num.div.idea.feedback.multiplied':
      'Beim Teilen wird es nicht mehr. Frage dich: Welche Zahl mal {d} gibt {a}?',
  },
  'fr-CH': {
    'num.mul.idea.option.none': 'Aucune multiplication ne convient.',
    'num.mul.idea.prompt.picture': `{kind, select, rows {Combien y a-t-il de points${NNBSP}?} other {Combien de jetons y a-t-il sur les assiettes${NNBSP}?}}`,
    'num.mul.idea.prompt.sum-to-product': `Écris sous forme de multiplication. Quel nombre manque${NNBSP}? {eq}`,
    'num.mul.idea.prompt.sum-to-product.spoken': `Écris {sum} sous forme de multiplication${NBSP}: quel nombre fois {each}${NNBSP}?`,
    'num.mul.idea.prompt.story': `{context, select, socks {Dans l’armoire, il y a {groups} paires de chaussettes. Combien de chaussettes est-ce que cela fait${NNBSP}?} chairlift {{groups} sièges d’un télésiège montent. Sur chaque siège, il y a {each} enfants. Combien d’enfants y a-t-il${NNBSP}?} hands {{groups} enfants lèvent chacun une main. Combien de doigts est-ce que cela fait${NNBSP}?} other {Sur chacune des {groups} assiettes, il y a {each} fraises. Combien de fraises y a-t-il${NNBSP}?}}`,
    'num.mul.idea.prompt.product-to-sum': `Quelle addition correspond à {fact}${NNBSP}?`,
    'num.mul.idea.prompt.is-product': `Quelle multiplication correspond à {sum}${NNBSP}?`,
    'num.mul.idea.prompt.picture-product': `Quelle multiplication correspond à l’image${NNBSP}?`,
    'num.mul.idea.step.groups':
      '{kind, select, rows {Ce sont {groups} rangées de {each} points.} other {Ce sont {groups} groupes de {each}.}}',
    'num.mul.idea.step.add': `Additionne${NBSP}: {eq}`,
    'num.mul.idea.step.short': `En plus court${NBSP}: {eq}. On dit «${NNBSP}{groups} fois {each}${NNBSP}».`,
    'num.mul.idea.step.count': 'Le {each} apparaît {groups} fois.',
    'num.mul.idea.step.missing': 'Donc {eq}. Le nombre qui manque est {groups}.',
    'num.mul.idea.step.means': '{fact}, c’est {groups} groupes de {each}.',
    'num.mul.idea.step.as-sum': `En addition${NBSP}: {eq}`,
    'num.mul.idea.step.all-equal': `Tous les nombres sont égaux${NBSP}: le {each} apparaît {groups} fois.`,
    'num.mul.idea.step.as-product': `La bonne réponse est donc${NBSP}: {eq}`,
    'num.mul.idea.step.not-equal':
      'Le {other} n’est pas pareil que le {each}. Les groupes ne sont pas égaux.',
    'num.mul.idea.step.no-product': 'C’est pourquoi aucune multiplication ne convient.',
    'num.mul.idea.step.product': `Le premier nombre dit combien il y a de groupes${NBSP}: {fact}.`,
    'num.mul.idea.hint.groups': `Combien y a-t-il de groupes${NNBSP}? Combien y en a-t-il dans chaque groupe${NNBSP}?`,
    'num.mul.idea.hint.add': 'Calcule {sum}.',
    'num.mul.idea.hint.count': 'Compte combien de fois le {each} apparaît.',
    'num.mul.idea.hint.point': 'Montre chaque {each} du doigt et compte.',
    'num.mul.idea.hint.means': '{fact}, c’est {groups} groupes de {each}.',
    'num.mul.idea.hint.how-often': `Combien de fois le {each} doit-il apparaître dans l’addition${NNBSP}?`,
    'num.mul.idea.hint.equal': 'Une multiplication a besoin de groupes égaux.',
    'num.mul.idea.hint.check': `Est-ce que tous les nombres sont égaux${NNBSP}? Combien y a-t-il de nombres${NNBSP}?`,
    'num.mul.idea.hint.first': 'Le premier nombre dit combien il y a de groupes.',
    'num.mul.idea.feedback.added':
      'Tu as additionné {groups} et {each}. {fact}, c’est {groups} groupes de {each}.',
    'num.mul.idea.feedback.miscounted': `Compte encore une fois les groupes${NBSP}: il y a {groups} groupes de {each}. Coche chaque groupe quand tu l’as compté.`,
    'num.mul.idea.feedback.plus-signs': `Tu as compté les signes plus. Compte les nombres${NBSP}: montre chaque {each}.`,

    'num.div.idea.story': `{kind, select, share {{context, select, grapes {On partage équitablement {a} grains de raisin entre {d} enfants. Combien de grains chaque enfant reçoit-il${NNBSP}?} guetzli {On partage équitablement {a} biscuits entre {d} enfants. Combien de biscuits chaque enfant reçoit-il${NNBSP}?} other {On partage équitablement {a} fraises sur {d} assiettes. Combien de fraises y a-t-il sur chaque assiette${NNBSP}?}}} other {{context, select, teams {{a} enfants forment des équipes de {d}. Combien d’équipes y a-t-il${NNBSP}?} guetzli {On met {a} biscuits dans des sachets, {d} par sachet. Combien de sachets y a-t-il${NNBSP}?} other {Tu as {a} fraises et tu en mets toujours {d} sur une assiette. Combien d’assiettes te faut-il${NNBSP}?}}}}`,
    'num.div.idea.prompt.picture': `Les {a} fraises sont partagées équitablement sur {d} assiettes. Quel nombre manque${NNBSP}? {eq}`,
    'num.div.idea.prompt.picture.spoken': `Les {a} fraises sont partagées équitablement sur {d} assiettes. {a} divisé par {d}, cela fait combien${NNBSP}?`,
    'num.div.idea.prompt.which': `{story} Quel calcul convient${NNBSP}?`,
    'num.div.idea.step.share': `Distribue à tour de rôle${NBSP}: chacun des {d} groupes reçoit un objet, puis encore un, jusqu’à ce qu’il ne reste plus rien.`,
    'num.div.idea.step.each': 'Chaque groupe en a {q}.',
    'num.div.idea.step.question': `La question est${NBSP}: combien de fois {d} va-t-il dans {a}${NNBSP}?`,
    'num.div.idea.step.group': 'Enlève toujours {d}, jusqu’à ce qu’il ne reste plus rien.',
    'num.div.idea.step.jumps': 'Cela fait {q} bonds. Il y a {q} groupes de {d}.',
    'num.div.idea.step.think': `Quel nombre fois {d} donne {a}${NNBSP}? {eq}`,
    'num.div.idea.step.result': 'Donc {eq}.',
    'num.div.idea.step.which': `{kind, select, share {Ici, on partage équitablement.} other {Ici, on fait des groupes égaux.}} Partager et faire des groupes, c’est diviser${NBSP}: {div}.`,
    'num.div.idea.hint.think': `Quel nombre fois {d} donne {a}${NNBSP}?`,
    'num.div.idea.hint.which': `Est-ce qu’on partage ou est-ce qu’on fait des groupes${NNBSP}?`,
    'num.div.idea.hint.same': `Il y en a moins, et chaque groupe est pareil. Quel signe de calcul convient${NNBSP}?`,
    'num.div.idea.hint.question': `Combien de fois {d} va-t-il dans {a}${NNBSP}?`,
    'num.div.idea.hint.share': 'Distribue un objet après l’autre.',
    'num.div.idea.hint.group': `Combien de fois peux-tu enlever {d}${NNBSP}?`,
    'num.div.idea.feedback.which-minus':
      'Avec moins, tu n’enlèves {d} qu’une seule fois. Ici, on continue jusqu’à ce qu’il ne reste plus rien.',
    'num.div.idea.feedback.subtracted-once':
      'Tu n’as enlevé {d} qu’une seule fois. Continue d’enlever {d} jusqu’à ce qu’il ne reste plus rien, et compte combien de fois.',
    'num.div.idea.feedback.gave-divisor':
      'Le {d} est déjà dans la donnée. {kind, select, share {On demande combien reçoit chaque groupe.} other {On demande combien il y a de groupes.}}',
    'num.div.idea.feedback.which-times': `Avec fois, on obtiendrait plus que {a}. Ici, on partage {a}${NBSP}: chaque part est plus petite.`,
    'num.div.idea.feedback.multiplied': `Quand on divise, on n’obtient pas plus. Demande-toi${NBSP}: quel nombre fois {d} donne {a}${NNBSP}?`,
  },
  'it-CH': {
    'num.mul.idea.option.none': 'Nessuna moltiplicazione va bene.',
    'num.mul.idea.prompt.picture':
      '{kind, select, rows {Quanti punti ci sono?} other {Quanti gettoni ci sono sui piatti?}}',
    'num.mul.idea.prompt.sum-to-product': 'Scrivi come moltiplicazione. Quale numero manca? {eq}',
    'num.mul.idea.prompt.sum-to-product.spoken':
      'Scrivi {sum} come moltiplicazione: quale numero per {each}?',
    'num.mul.idea.prompt.story':
      '{context, select, socks {Nell’armadio ci sono {groups} paia di calze. Quante calze sono?} chairlift {Sulla seggiovia salgono {groups} seggiolini. Su ognuno ci sono {each} bambini. Quanti bambini sono?} hands {{groups} bambini alzano una mano ciascuno. Quante dita sono?} other {Su ognuno dei {groups} piatti ci sono {each} fragole. Quante fragole sono?}}',
    'num.mul.idea.prompt.product-to-sum': 'Quale addizione corrisponde a {fact}?',
    'num.mul.idea.prompt.is-product': 'Quale moltiplicazione corrisponde a {sum}?',
    'num.mul.idea.prompt.picture-product': 'Quale moltiplicazione corrisponde all’immagine?',
    'num.mul.idea.step.groups':
      '{kind, select, rows {Sono {groups} file da {each} punti.} other {Sono {groups} gruppi da {each}.}}',
    'num.mul.idea.step.add': 'Addiziona: {eq}',
    'num.mul.idea.step.short': 'Più breve: {eq}. Si dice «{groups} per {each}».',
    'num.mul.idea.step.count': 'Il numero {each} compare {groups} volte.',
    'num.mul.idea.step.missing': 'Quindi {eq}. Il numero mancante è {groups}.',
    'num.mul.idea.step.means': '{fact} vuol dire {groups} gruppi da {each}.',
    'num.mul.idea.step.as-sum': 'Come addizione: {eq}',
    'num.mul.idea.step.all-equal':
      'Tutti i numeri sono uguali: il numero {each} compare {groups} volte.',
    'num.mul.idea.step.as-product': 'Quindi va bene: {eq}',
    'num.mul.idea.step.not-equal':
      'Il numero {other} è diverso dal numero {each}. I gruppi non sono uguali.',
    'num.mul.idea.step.no-product': 'Per questo nessuna moltiplicazione va bene.',
    'num.mul.idea.step.product': 'Il primo numero dice quanti gruppi ci sono: {fact}.',
    'num.mul.idea.hint.groups': 'Quanti gruppi ci sono? Quanti ce ne sono in ogni gruppo?',
    'num.mul.idea.hint.add': 'Calcola {sum}.',
    'num.mul.idea.hint.count': 'Conta quante volte compare il numero {each}.',
    'num.mul.idea.hint.point': 'Indica ogni {each} con il dito e conta.',
    'num.mul.idea.hint.means': '{fact} vuol dire {groups} gruppi da {each}.',
    'num.mul.idea.hint.how-often': 'Quante volte deve comparire il numero {each} nell’addizione?',
    'num.mul.idea.hint.equal': 'Una moltiplicazione ha bisogno di gruppi uguali.',
    'num.mul.idea.hint.check': 'Tutti i numeri sono uguali? Quanti numeri ci sono?',
    'num.mul.idea.hint.first': 'Il primo numero dice quanti gruppi ci sono.',
    'num.mul.idea.feedback.added':
      'Hai addizionato {groups} e {each}. {fact} vuol dire {groups} gruppi da {each}.',
    'num.mul.idea.feedback.miscounted':
      'Conta di nuovo i gruppi: sono {groups} gruppi da {each}. Segna ogni gruppo quando l’hai contato.',
    'num.mul.idea.feedback.plus-signs':
      'Hai contato i segni più. Conta i numeri: indica ogni {each}.',

    'num.div.idea.story':
      '{kind, select, share {{context, select, grapes {{a} acini d’uva vengono distribuiti in parti uguali a {d} bambini. Quanti acini riceve ogni bambino?} guetzli {{a} biscotti vengono distribuiti in parti uguali a {d} bambini. Quanti biscotti riceve ogni bambino?} other {{a} fragole vengono distribuite in parti uguali su {d} piatti. Quante fragole ci sono su ogni piatto?}}} other {{context, select, teams {{a} bambini formano squadre da {d}. Quante squadre ci sono?} guetzli {{a} biscotti vanno in sacchetti, {d} per sacchetto. Quanti sacchetti ci sono?} other {Hai {a} fragole e ne metti sempre {d} su un piatto. Quanti piatti ti servono?}}}}',
    'num.div.idea.prompt.picture':
      'Le {a} fragole sono distribuite in parti uguali su {d} piatti. Quale numero manca? {eq}',
    'num.div.idea.prompt.picture.spoken':
      'Le {a} fragole sono distribuite in parti uguali su {d} piatti. {a} diviso {d} fa quanto?',
    'num.div.idea.prompt.which': '{story} Quale calcolo va bene?',
    'num.div.idea.step.share':
      'Distribuisci a turno: ognuno dei {d} gruppi riceve uno, poi ancora uno, finché non resta più niente.',
    'num.div.idea.step.each': 'Ogni gruppo ne ha {q}.',
    'num.div.idea.step.question': 'La domanda è: quante volte sta {d} in {a}?',
    'num.div.idea.step.group': 'Togli sempre {d}, finché non resta più niente.',
    'num.div.idea.step.jumps': 'Sono {q} salti. Ci sono {q} gruppi da {d}.',
    'num.div.idea.step.think': 'Quale numero per {d} fa {a}? {eq}',
    'num.div.idea.step.result': 'Quindi {eq}.',
    'num.div.idea.step.which':
      '{kind, select, share {Qui si distribuisce in parti uguali.} other {Qui si formano gruppi uguali.}} Distribuire e formare gruppi vuol dire dividere: {div}.',
    'num.div.idea.hint.think': 'Quale numero per {d} fa {a}?',
    'num.div.idea.hint.which': 'Qui si distribuisce o si formano gruppi?',
    'num.div.idea.hint.same':
      'Diventa di meno e ogni gruppo è uguale. Quale segno di calcolo va bene?',
    'num.div.idea.hint.question': 'Quante volte sta {d} in {a}?',
    'num.div.idea.hint.share': 'Distribuisci uno dopo l’altro.',
    'num.div.idea.hint.group': 'Quante volte puoi togliere {d}?',
    'num.div.idea.feedback.which-minus':
      'Con il meno togli {d} solo una volta. Qui si continua finché non resta più niente.',
    'num.div.idea.feedback.subtracted-once':
      'Hai tolto {d} solo una volta. Continua a togliere {d} finché non resta più niente, e conta quante volte.',
    'num.div.idea.feedback.gave-divisor':
      'Il numero {d} c’è già nel problema. {kind, select, share {Si chiede quanto riceve ogni gruppo.} other {Si chiede quanti gruppi ci sono.}}',
    'num.div.idea.feedback.which-times':
      'Con il per verrebbe più di {a}. Qui si divide {a}: ogni parte è più piccola.',
    'num.div.idea.feedback.multiplied':
      'Quando si divide non diventa di più. Chiediti: quale numero per {d} fa {a}?',
  },
  en: {
    'num.mul.idea.option.none': 'No product fits.',
    'num.mul.idea.prompt.picture':
      '{kind, select, rows {How many dots are there?} other {How many counters are on the plates?}}',
    'num.mul.idea.prompt.sum-to-product': 'Write it as a product. Which number is missing? {eq}',
    'num.mul.idea.prompt.sum-to-product.spoken': 'Write {sum} as a product: what times {each}?',
    'num.mul.idea.prompt.story':
      '{context, select, socks {There are {groups} pairs of socks in the cupboard. How many socks is that?} chairlift {{groups} chairs of a chairlift go up. {each} children sit on each chair. How many children are there?} hands {{groups} children each hold up one hand. How many fingers is that?} other {There are {each} strawberries on each of {groups} plates. How many strawberries are there?}}',
    'num.mul.idea.prompt.product-to-sum': 'Which sum matches {fact}?',
    'num.mul.idea.prompt.is-product': 'Which product matches {sum}?',
    'num.mul.idea.prompt.picture-product': 'Which product matches the picture?',
    'num.mul.idea.step.groups':
      '{kind, select, rows {That is {groups} rows of {each} dots.} other {That is {groups} groups of {each}.}}',
    'num.mul.idea.step.add': 'Add: {eq}',
    'num.mul.idea.step.short': 'Shorter: {eq}. You say {groups} times {each}.',
    'num.mul.idea.step.count': 'The {each} appears {groups} times.',
    'num.mul.idea.step.missing': 'So {eq}. The missing number is {groups}.',
    'num.mul.idea.step.means': '{fact} means {groups} groups of {each}.',
    'num.mul.idea.step.as-sum': 'As a sum: {eq}',
    'num.mul.idea.step.all-equal':
      'All the numbers are the same: the {each} appears {groups} times.',
    'num.mul.idea.step.as-product': 'So this one fits: {eq}',
    'num.mul.idea.step.not-equal':
      'The {other} is not the same as the {each}. The groups are not equal.',
    'num.mul.idea.step.no-product': 'So no product fits.',
    'num.mul.idea.step.product': 'The first number says how many groups there are: {fact}.',
    'num.mul.idea.hint.groups': 'How many groups are there? How many are in each group?',
    'num.mul.idea.hint.add': 'Work out {sum}.',
    'num.mul.idea.hint.count': 'Count how often the {each} appears.',
    'num.mul.idea.hint.point': 'Point to each {each} and count.',
    'num.mul.idea.hint.means': '{fact} means {groups} groups of {each}.',
    'num.mul.idea.hint.how-often': 'How often must the {each} appear in the sum?',
    'num.mul.idea.hint.equal': 'A product needs equal groups.',
    'num.mul.idea.hint.check': 'Are all the numbers the same? How many numbers are there?',
    'num.mul.idea.hint.first': 'The first number says how many groups there are.',
    'num.mul.idea.feedback.added':
      'You added {groups} and {each}. {fact} means {groups} groups of {each}.',
    'num.mul.idea.feedback.miscounted':
      'Count the groups again: there are {groups} groups of {each}. Tick off each group once you have counted it.',
    'num.mul.idea.feedback.plus-signs':
      'You counted the plus signs. Count the numbers: point to each {each}.',

    'num.div.idea.story':
      '{kind, select, share {{context, select, grapes {{a} grapes are shared fairly among {d} children. How many grapes does each child get?} guetzli {{a} biscuits are shared fairly among {d} children. How many biscuits does each child get?} other {{a} strawberries are shared fairly onto {d} plates. How many strawberries are on each plate?}}} other {{context, select, teams {{a} children make teams of {d}. How many teams are there?} guetzli {{a} biscuits go into bags, {d} in each bag. How many bags are there?} other {You have {a} strawberries and put {d} on each plate. How many plates do you need?}}}}',
    'num.div.idea.prompt.picture':
      'The {a} strawberries are shared fairly onto {d} plates. Which number is missing? {eq}',
    'num.div.idea.prompt.picture.spoken':
      'The {a} strawberries are shared fairly onto {d} plates. {a} divided by {d} makes what?',
    'num.div.idea.prompt.which': '{story} Which calculation fits?',
    'num.div.idea.step.share':
      'Deal them out in turns: each of the {d} groups gets one, then another one, until none are left.',
    'num.div.idea.step.each': 'Each group has {q}.',
    'num.div.idea.step.question': 'The question is: how many times does {d} go into {a}?',
    'num.div.idea.step.group': 'Keep taking away {d} until none are left.',
    'num.div.idea.step.jumps': 'That is {q} jumps. There are {q} groups of {d}.',
    'num.div.idea.step.think': 'What times {d} makes {a}? {eq}',
    'num.div.idea.step.result': 'So {eq}.',
    'num.div.idea.step.which':
      '{kind, select, share {Here something is shared fairly.} other {Here equal groups are made.}} Sharing and making groups are both division: {div}.',
    'num.div.idea.hint.think': 'What times {d} makes {a}?',
    'num.div.idea.hint.which': 'Is something shared out here, or are groups made?',
    'num.div.idea.hint.same': 'It gets less, and every group is the same size. Which sign fits?',
    'num.div.idea.hint.question': 'How many times does {d} go into {a}?',
    'num.div.idea.hint.share': 'Deal them out one by one.',
    'num.div.idea.hint.group': 'How many times can you take away {d}?',
    'num.div.idea.feedback.which-minus':
      'Minus takes away {d} only once. Here you keep going until none are left.',
    'num.div.idea.feedback.subtracted-once':
      'You took away {d} only once. Keep taking away {d} until none are left, and count how many times.',
    'num.div.idea.feedback.gave-divisor':
      'The {d} is already in the question. {kind, select, share {It asks how many each group gets.} other {It asks how many groups there are.}}',
    'num.div.idea.feedback.which-times':
      'Times would make more than {a}. Here {a} is shared: each part is smaller.',
    'num.div.idea.feedback.multiplied':
      'Dividing does not make more. Ask yourself: what times {d} makes {a}?',
  },
  rm: {
    'num.mul.idea.option.none': 'Nagina multiplicaziun na va.',
    'num.mul.idea.prompt.picture':
      '{kind, select, rows {Quants puncts èn quai?} other {Quantas plattinas èn sin ils tagliers?}}',
    'num.mul.idea.prompt.sum-to-product': 'Scriva sco multiplicaziun. Tge dumber manca? {eq}',
    'num.mul.idea.prompt.sum-to-product.spoken':
      'Scriva {sum} sco multiplicaziun: tge dumber giadas {each}?',
    'num.mul.idea.prompt.story':
      '{context, select, socks {En l’armari èn {groups} pèrs chaltschiels. Quants chaltschiels èn quai?} chairlift {Cun la sutgera van {groups} sutgas ensi. Sin mintga sutga sesan {each} uffants. Quants uffants èn quai?} hands {{groups} uffants auzan mintgin in maun. Quants dets èn quai?} other {Sin mintga taglier da {groups} tagliers èn {each} frajas. Quantas frajas èn quai?}}',
    'num.mul.idea.prompt.product-to-sum': 'Tge adiziun correspunda a {fact}?',
    'num.mul.idea.prompt.is-product': 'Tge multiplicaziun correspunda a {sum}?',
    'num.mul.idea.prompt.picture-product': 'Tge multiplicaziun correspunda al maletg?',
    'num.mul.idea.step.groups':
      '{kind, select, rows {Quai èn {groups} retschas da {each} puncts.} other {Quai èn {groups} gruppas da {each}.}}',
    'num.mul.idea.step.add': 'Adda: {eq}',
    'num.mul.idea.step.short': 'Pli curt: {eq}. Ins di «{groups} giadas {each}».',
    'num.mul.idea.step.count': 'Il {each} cumpara {groups} giadas.',
    'num.mul.idea.step.missing': 'Pia {eq}. Il dumber che manca è {groups}.',
    'num.mul.idea.step.means': '{fact} munta {groups} gruppas da {each}.',
    'num.mul.idea.step.as-sum': 'Sco adiziun: {eq}',
    'num.mul.idea.step.all-equal': 'Tut ils dumbers èn tuttina: il {each} cumpara {groups} giadas.',
    'num.mul.idea.step.as-product': 'Pia va: {eq}',
    'num.mul.idea.step.not-equal':
      'Il {other} è auter ch’il {each}. Las gruppas n’èn betg tuttina grondas.',
    'num.mul.idea.step.no-product': 'Perquai na va nagina multiplicaziun.',
    'num.mul.idea.step.product': 'L’emprim dumber di, quantas gruppas ch’i dat: {fact}.',
    'num.mul.idea.hint.groups': 'Quantas gruppas èn quai? Quants èn en mintga gruppa?',
    'num.mul.idea.hint.add': 'Quinta {sum}.',
    'num.mul.idea.hint.count': 'Dumbra, quantas giadas ch’il {each} cumpara.',
    'num.mul.idea.hint.point': 'Mussa sin mintga {each} e dumbra.',
    'num.mul.idea.hint.means': '{fact} munta {groups} gruppas da {each}.',
    'num.mul.idea.hint.how-often': 'Quantas giadas sto il {each} cumparair en l’adiziun?',
    'num.mul.idea.hint.equal': 'Ina multiplicaziun basegna gruppas tuttina grondas.',
    'num.mul.idea.hint.check': 'Èn tut ils dumbers tuttina? Quants dumbers èn quai?',
    'num.mul.idea.hint.first': 'L’emprim dumber di, quantas gruppas ch’i dat.',
    'num.mul.idea.feedback.added':
      'Ti has addà {groups} e {each}. {fact} munta {groups} gruppas da {each}.',
    'num.mul.idea.feedback.miscounted':
      'Dumbra anc ina giada las gruppas: i dat {groups} gruppas da {each}. Marca mintga gruppa, cur che ti l’has dumbrada.',
    'num.mul.idea.feedback.plus-signs':
      'Ti has dumbrà ils segns plus. Dumbra ils dumbers: mussa sin mintga {each}.',

    'num.div.idea.story':
      '{kind, select, share {{context, select, grapes {{a} ivas vegnan partidas gist sin {d} uffants. Quantas ivas survegn mintga uffant?} guetzli {{a} biscuits vegnan partids gist sin {d} uffants. Quants biscuits survegn mintga uffant?} other {{a} frajas vegnan partidas gist sin {d} tagliers. Quantas frajas èn sin mintga taglier?}}} other {{context, select, teams {{a} uffants furman equipas da {d}. Quantas equipas dat i?} guetzli {{a} biscuits vegnan en satgets, {d} en mintga satget. Quants satgets dat i?} other {Ti has {a} frajas e mettas adina {d} sin in taglier. Quants tagliers dovras ti?}}}}',
    'num.div.idea.prompt.picture':
      'Las {a} frajas èn partidas gist sin {d} tagliers. Tge dumber manca? {eq}',
    'num.div.idea.prompt.picture.spoken':
      'Las {a} frajas èn partidas gist sin {d} tagliers. {a} dividì tras {d} fa quant?',
    'num.div.idea.prompt.which': '{story} Tge quint va?',
    'num.div.idea.step.share':
      'Distribuescha per rundas: mintga da las {d} gruppas survegn in, lura anc in, fin che nagut na resta pli.',
    'num.div.idea.step.each': 'Mintga gruppa ha {q}.',
    'num.div.idea.step.question': 'La dumonda è: quantas giadas va {d} en {a}?',
    'num.div.idea.step.group': 'Prenda adina {d} davent, fin che nagut na resta pli.',
    'num.div.idea.step.jumps': 'Quai èn {q} sigls. I dat {q} gruppas da {d}.',
    'num.div.idea.step.think': 'Tge dumber giadas {d} dat {a}? {eq}',
    'num.div.idea.step.result': 'Pia {eq}.',
    'num.div.idea.step.which':
      '{kind, select, share {Qua vegn partì gist.} other {Qua vegnan furmadas gruppas tuttina grondas.}} Partir e furmar gruppas è omadus divider: {div}.',
    'num.div.idea.hint.think': 'Tge dumber giadas {d} dat {a}?',
    'num.div.idea.hint.which': 'Vegn qua partì u vegnan furmadas gruppas?',
    'num.div.idea.hint.same':
      'I daventa main, e mintga gruppa è tuttina gronda. Tge segn da quint va?',
    'num.div.idea.hint.question': 'Quantas giadas va {d} en {a}?',
    'num.div.idea.hint.share': 'Distribuescha in suenter l’auter.',
    'num.div.idea.hint.group': 'Quantas giadas pos ti prender {d} davent?',
    'num.div.idea.feedback.which-minus':
      'Cun minus prendas ti {d} mo ina giada davent. Qua vai vinavant, fin che nagut na resta pli.',
    'num.div.idea.feedback.subtracted-once':
      'Ti has prendì {d} mo ina giada davent. Prenda vinavant {d} davent, fin che nagut na resta pli, e dumbra quantas giadas.',
    'num.div.idea.feedback.gave-divisor':
      'Il {d} stat gia en il pensum. {kind, select, share {I vegn dumandà, quant che mintga gruppa survegn.} other {I vegn dumandà, quantas gruppas ch’i dat.}}',
    'num.div.idea.feedback.which-times':
      'Cun giadas dess quai dapli che {a}. Qua vegn {a} partì: mintga part è pli pitschna.',
    'num.div.idea.feedback.multiplied':
      'Cun divider na vegn quai betg dapli. Dumonda tai: tge dumber giadas {d} dat {a}?',
  },
}
