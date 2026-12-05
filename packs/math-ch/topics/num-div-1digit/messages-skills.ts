/**
 * Messages of num.div.place and num.div1.remainder (theory.md sections 6, 8 D
 * and E, vocabulary: section 9). Romansh is AI-written and unreviewed (G4).
 */
import type { Messages } from '@openmathesis/pack-sdk'
import { NBSP, NNBSP } from '../../src/lib.ts'

const DE = '{place, select, tens {Zehner} hundreds {Hunderter} other {Tausender}}'
const DE_DAT = '{place, select, tens {Zehnern} hundreds {Hundertern} other {Tausendern}}'
const FR = '{place, select, tens {dizaines} hundreds {centaines} other {milliers}}'
const IT = '{place, select, tens {decine} hundreds {centinaia} other {migliaia}}'
const EN = '{place, select, tens {tens} hundreds {hundreds} other {thousands}}'
const RM = '{place, select, tens {dieschers} hundreds {tschientaners} other {millers}}'

export const skillMessages: Messages = {
  'de-CH': {
    'num.div.place.step.unit': `{a} sind {s} ${DE}.`,
    'num.div.place.step.fact': `{s} ${DE} durch {d} sind {q0} ${DE}, denn {check}.`,
    'num.div.place.step.times': `{q0} ${DE} mal {d} sind {s} ${DE}, denn {fact}.`,
    'num.div.place.step.value': `{k} ${DE} sind {value}.`,
    'num.div.place.step.both': `Denke in ${DE_DAT}: {a} sind {s} ${DE}, {q} sind {q0} ${DE}.`,
    'num.div.place.step.divisor': `In ${DE_DAT} gerechnet: {eq}`,
    'num.div.place.hint.unit': `Wie viele ${DE} sind {a}?`,
    'num.div.place.hint.fact': `Rechne {fact} und denke an die ${DE}.`,
    'num.div.place.hint.divisor': 'Welche Zahl mal {q} gibt {a}?',
    'num.div.place.feedback.zero-dropped': `Sage die Einheit mit: {s} ${DE} durch {d} sind {q0} ${DE}, also {q}.`,
    'num.div.place.feedback.zero-dropped-inverse': `{q} sind {q0} ${DE}. {q0} ${DE} mal {d} sind {s} ${DE}, also {a}.`,
    'num.div.place.feedback.hidden-zero': `{a} sind {s} ${DE}. {s} ${DE} durch {d} sind {q0} ${DE}. Probe: {check}`,

    'num.div1.remainder.notation': '{eq} R {r}',
    'num.div1.remainder.notation.spoken': '{eq} Rest {r}',
    'num.div1.remainder.prompt': 'Berechne {expr} mit Rest.',
    'num.div1.remainder.story':
      '{story, select, cabins {{a} Kinder fahren mit der Gondelbahn. In eine Kabine passen {d} Kinder. Wie viele Kabinen braucht es mindestens?} tables {Im Skilager essen {a} Kinder. An einen Tisch passen {d} Kinder. Wie viele Tische braucht es mindestens?} tickets {{name} hat {a} Franken. Ein Eintritt kostet {d} Franken. Für wie viele Eintritte reicht das Geld?} bags {{name} hat {a} Guetzli und füllt Säckli mit je {d} Guetzli. Wie viele Säckli werden voll?} other {{name} verteilt {a} Murmeln gerecht an {d} Kinder, jedem so viele wie möglich. Wie viele Murmeln bleiben übrig?}}',
    'num.div1.remainder.step.row':
      'Gehe die Reihe mit {d} durch: Die letzte Zahl vor {a} ist {m}, denn {eq}.',
    'num.div1.remainder.step.rest':
      '{r, plural, one {Es bleibt # übrig} other {Es bleiben # übrig}}: {eq}. {r} ist kleiner als {d}, also passt keine {d} mehr.',
    'num.div1.remainder.step.split':
      'Zerlege {a} in Teile, die du gut durch {d} teilen kannst, und den Rest: {eq}',
    'num.div1.remainder.step.left':
      '{r, plural, one {# bleibt übrig} other {# bleiben übrig}}. Das ist der Rest, denn {r} ist kleiner als {d}.',
    'num.div1.remainder.step.story':
      '{result}. {story, select, cabins {{r, plural, one {Das übrige Kind braucht} other {Die # übrigen Kinder brauchen}} auch eine Kabine: Es braucht {answer} Kabinen.} tables {{r, plural, one {Das übrige Kind braucht} other {Die # übrigen Kinder brauchen}} auch einen Platz: Es braucht {answer} Tische.} tickets {Für den Rest reicht es nicht mehr: Das Geld reicht für {answer} Eintritte.} bags {Der Rest füllt kein Säckli mehr: {answer} Säckli werden voll.} other {Gefragt ist der Rest: {answer, plural, one {# Murmel bleibt} other {# Murmeln bleiben}} übrig.}}',
    'num.div1.remainder.hint.row': 'Gehe die Reihe mit {d} durch. Welche Zahl kommt knapp vor {a}?',
    'num.div1.remainder.hint.rest': 'Was übrig bleibt, ist der Rest. Er muss kleiner als {d} sein.',
    'num.div1.remainder.hint.story': 'Rechne zuerst {div} mit Rest.',
    'num.div1.remainder.hint.use':
      '{story, select, cabins {Was ist mit den Kindern, die übrig bleiben? Sie brauchen auch einen Platz.} tables {Was ist mit den Kindern, die übrig bleiben? Sie brauchen auch einen Platz.} tickets {Reicht der Rest für einen weiteren Eintritt zu {d} Franken?} bags {Füllt der Rest noch ein ganzes Säckli mit {d} Guetzli?} other {Gefragt ist, was übrig bleibt.}}',
    'num.div1.remainder.feedback.too-large':
      'Passt {d} nicht noch einmal in {rr}? Der Rest muss kleiner als {d} sein.',
    'num.div1.remainder.feedback.dropped':
      'Mache die Probe: {eq}. Bis {a} fehlen noch {r}. Das ist der Rest.',
    'num.div1.remainder.feedback.round-up':
      '{r, plural, one {Ein Kind hat} other {# Kinder haben}} noch keinen Platz. Es braucht noch {story, select, cabins {eine Kabine} other {einen Tisch}} mehr.',
  },
  'fr-CH': {
    'num.div.place.step.unit': `{a}, ce sont {s} ${FR}.`,
    'num.div.place.step.fact': `Divise {s} ${FR} par {d}${NBSP}: cela fait {q0} ${FR}, car {check}.`,
    'num.div.place.step.times': `{q0} ${FR} fois {d}, cela fait {s} ${FR}, car {fact}.`,
    'num.div.place.step.value': `{k} ${FR}, cela fait {value}.`,
    'num.div.place.step.both': `Pense en ${FR}${NBSP}: {a}, ce sont {s} ${FR}, et {q}, ce sont {q0} ${FR}.`,
    'num.div.place.step.divisor': `En ${FR}${NBSP}: {eq}`,
    'num.div.place.hint.unit': `Combien de ${FR} y a-t-il dans {a}${NNBSP}?`,
    'num.div.place.hint.fact': `Calcule {fact} et pense aux ${FR}.`,
    'num.div.place.hint.divisor': `Quel nombre fois {q} donne {a}${NNBSP}?`,
    'num.div.place.feedback.zero-dropped': `Dis aussi l’unité. Divise {s} ${FR} par {d}${NBSP}: cela fait {q0} ${FR}, donc {q}.`,
    'num.div.place.feedback.zero-dropped-inverse': `{q}, ce sont {q0} ${FR}. {q0} ${FR} fois {d}, cela fait {s} ${FR}, donc {a}.`,
    'num.div.place.feedback.hidden-zero': `{a}, ce sont {s} ${FR}. Divise {s} ${FR} par {d}${NBSP}: cela fait {q0} ${FR}. Preuve${NBSP}: {check}`,

    'num.div1.remainder.notation': '{eq}, reste {r}',
    'num.div1.remainder.notation.spoken': '{eq}, reste {r}',
    'num.div1.remainder.prompt': 'Calcule {expr} avec le reste.',
    'num.div1.remainder.story': `{story, select, cabins {{a} enfants prennent la télécabine. Une cabine peut transporter {d} enfants. Combien de cabines faut-il au minimum${NNBSP}?} tables {Au camp de ski, {a} enfants mangent ensemble. Il y a {d} places à chaque table. Combien de tables faut-il au minimum${NNBSP}?} tickets {{name} a {a} francs. Une entrée coûte {d} francs. Pour combien d’entrées l’argent suffit-il${NNBSP}?} bags {{name} a {a} biscuits et remplit des sachets de {d} biscuits. Combien de sachets sont pleins${NNBSP}?} other {{name} partage {a} billes équitablement entre {d} enfants, le plus possible pour chacun. Combien de billes reste-t-il${NNBSP}?}}`,
    'num.div1.remainder.step.row': `Parcours le livret de {d}${NBSP}: le dernier nombre avant {a} est {m}, car {eq}.`,
    'num.div1.remainder.step.rest': `Il reste {r}${NBSP}: {eq}. {r} est plus petit que {d}, donc {d} n’y va plus.`,
    'num.div1.remainder.step.split': `Décompose {a} en parties faciles à diviser par {d}, plus le reste${NBSP}: {eq}`,
    'num.div1.remainder.step.left': `Il reste {r}. C’est le reste, car {r} est plus petit que {d}.`,
    'num.div1.remainder.step.story': `{result}. {story, select, cabins {{r, plural, one {L’enfant qui reste a} other {Les # enfants qui restent ont}} aussi besoin d’une cabine${NBSP}: il faut {answer} cabines.} tables {{r, plural, one {L’enfant qui reste a} other {Les # enfants qui restent ont}} aussi besoin d’une place${NBSP}: il faut {answer} tables.} tickets {Le reste ne suffit plus${NBSP}: l’argent suffit pour {answer} entrées.} bags {Le reste ne remplit plus de sachet${NBSP}: {answer} sachets sont pleins.} other {On cherche le reste${NBSP}: il reste {answer, plural, one {# bille} other {# billes}}.}}`,
    'num.div1.remainder.hint.row': `Parcours le livret de {d}. Quel nombre vient juste avant {a}${NNBSP}?`,
    'num.div1.remainder.hint.rest': `Ce qui reste, c’est le reste. Il doit être plus petit que {d}.`,
    'num.div1.remainder.hint.story': 'Calcule d’abord {div} avec le reste.',
    'num.div1.remainder.hint.use': `{story, select, cabins {Et les enfants qui restent${NNBSP}? Eux aussi ont besoin d’une place.} tables {Et les enfants qui restent${NNBSP}? Eux aussi ont besoin d’une place.} tickets {Le reste suffit-il pour une autre entrée à {d} francs${NNBSP}?} bags {Le reste remplit-il encore un sachet entier de {d} biscuits${NNBSP}?} other {On cherche ce qui reste.}}`,
    'num.div1.remainder.feedback.too-large': `{d} ne va-t-il pas encore une fois dans {rr}${NNBSP}? Le reste doit être plus petit que {d}.`,
    'num.div1.remainder.feedback.dropped': `Fais la preuve${NBSP}: {eq}. Pour arriver à {a}, il manque encore {r}. C’est le reste.`,
    'num.div1.remainder.feedback.round-up': `{r, plural, one {Un enfant n’a} other {# enfants n’ont}} pas encore de place. Il faut encore {story, select, cabins {une cabine} other {une table}} de plus.`,
  },
  'it-CH': {
    'num.div.place.step.unit': `{a} sono {s} ${IT}.`,
    'num.div.place.step.fact': `{s} ${IT} diviso {d} fa {q0} ${IT}, perché {check}.`,
    'num.div.place.step.times': `{q0} ${IT} per {d} fa {s} ${IT}, perché {fact}.`,
    'num.div.place.step.value': `{k} ${IT} sono {value}.`,
    'num.div.place.step.both': `Pensa in ${IT}: {a} sono {s} ${IT}, {q} sono {q0} ${IT}.`,
    'num.div.place.step.divisor': `In ${IT}: {eq}`,
    'num.div.place.hint.unit': `Quante ${IT} ci sono in {a}?`,
    'num.div.place.hint.fact': `Calcola {fact} e pensa alle ${IT}.`,
    'num.div.place.hint.divisor': 'Quale numero per {q} fa {a}?',
    'num.div.place.feedback.zero-dropped': `Di’ anche l’unità: {s} ${IT} diviso {d} fa {q0} ${IT}, quindi {q}.`,
    'num.div.place.feedback.zero-dropped-inverse': `{q} sono {q0} ${IT}. {q0} ${IT} per {d} fa {s} ${IT}, quindi {a}.`,
    'num.div.place.feedback.hidden-zero': `{a} sono {s} ${IT}. {s} ${IT} diviso {d} fa {q0} ${IT}. Prova: {check}`,

    'num.div1.remainder.notation': '{eq}, resto {r}',
    'num.div1.remainder.notation.spoken': '{eq}, resto {r}',
    'num.div1.remainder.prompt': 'Calcola {expr} con il resto.',
    'num.div1.remainder.story':
      '{story, select, cabins {{a} bambini salgono in cabinovia. In una cabina stanno {d} bambini. Quante cabine servono almeno?} tables {Al campo di sci mangiano {a} bambini. A un tavolo stanno {d} bambini. Quanti tavoli servono almeno?} tickets {{name} ha {a} franchi. Un biglietto d’entrata costa {d} franchi. Per quanti biglietti bastano i soldi?} bags {{name} ha {a} biscotti e riempie sacchetti con {d} biscotti ciascuno. Quanti sacchetti sono pieni?} other {{name} distribuisce {a} biglie in parti uguali a {d} bambini, il più possibile a ognuno. Quante biglie restano?}}',
    'num.div1.remainder.step.row':
      'Percorri la tabellina del {d}: l’ultimo numero prima di {a} è {m}, perché {eq}.',
    'num.div1.remainder.step.rest':
      '{r, plural, one {Resta #} other {Restano #}}: {eq}. {r} è minore di {d}, quindi il {d} non ci sta più.',
    'num.div1.remainder.step.split':
      'Scomponi {a} in parti facili da dividere per {d}, più il resto: {eq}',
    'num.div1.remainder.step.left':
      '{r, plural, one {Resta #} other {Restano #}}. È il resto, perché {r} è minore di {d}.',
    'num.div1.remainder.step.story':
      '{result}. {story, select, cabins {{r, plural, one {Anche il bambino che resta ha} other {Anche i # bambini che restano hanno}} bisogno di una cabina: servono {answer} cabine.} tables {{r, plural, one {Anche il bambino che resta ha} other {Anche i # bambini che restano hanno}} bisogno di un posto: servono {answer} tavoli.} tickets {Il resto non basta più: i soldi bastano per {answer} biglietti.} bags {Il resto non riempie più un sacchetto: {answer} sacchetti sono pieni.} other {Si cerca il resto: {answer, plural, one {resta # biglia} other {restano # biglie}}.}}',
    'num.div1.remainder.hint.row':
      'Percorri la tabellina del {d}. Quale numero viene subito prima di {a}?',
    'num.div1.remainder.hint.rest': 'Quello che avanza è il resto. Deve essere minore di {d}.',
    'num.div1.remainder.hint.story': 'Calcola prima {div} con il resto.',
    'num.div1.remainder.hint.use':
      '{story, select, cabins {E i bambini che restano? Anche loro hanno bisogno di un posto.} tables {E i bambini che restano? Anche loro hanno bisogno di un posto.} tickets {Il resto basta per un altro biglietto da {d} franchi?} bags {Il resto riempie ancora un sacchetto intero da {d} biscotti?} other {Si cerca quello che avanza.}}',
    'num.div1.remainder.feedback.too-large':
      'Il {d} non ci sta ancora una volta in {rr}? Il resto deve essere minore di {d}.',
    'num.div1.remainder.feedback.dropped':
      'Fai la prova: {eq}. Per arrivare a {a} mancano ancora {r}. Questo è il resto.',
    'num.div1.remainder.feedback.round-up':
      '{r, plural, one {Un bambino non ha} other {# bambini non hanno}} ancora un posto. Serve ancora {story, select, cabins {una cabina} other {un tavolo}} in più.',
  },
  en: {
    'num.div.place.step.unit': `{a} is {s} ${EN}.`,
    'num.div.place.step.fact': `{s} ${EN} divided by {d} is {q0} ${EN}, because {check}.`,
    'num.div.place.step.times': `{q0} ${EN} times {d} is {s} ${EN}, because {fact}.`,
    'num.div.place.step.value': `{k} ${EN} is {value}.`,
    'num.div.place.step.both': `Think in ${EN}: {a} is {s} ${EN}, {q} is {q0} ${EN}.`,
    'num.div.place.step.divisor': `In ${EN}: {eq}`,
    'num.div.place.hint.unit': `How many ${EN} are in {a}?`,
    'num.div.place.hint.fact': `Work out {fact} and think of the ${EN}.`,
    'num.div.place.hint.divisor': 'What times {q} makes {a}?',
    'num.div.place.feedback.zero-dropped': `Say the unit too: {s} ${EN} divided by {d} is {q0} ${EN}, so {q}.`,
    'num.div.place.feedback.zero-dropped-inverse': `{q} is {q0} ${EN}. {q0} ${EN} times {d} is {s} ${EN}, so {a}.`,
    'num.div.place.feedback.hidden-zero': `{a} is {s} ${EN}. {s} ${EN} divided by {d} is {q0} ${EN}. Check: {check}`,

    'num.div1.remainder.notation': '{eq} R {r}',
    'num.div1.remainder.notation.spoken': '{eq} remainder {r}',
    'num.div1.remainder.prompt': 'Work out {expr} with a remainder.',
    'num.div1.remainder.story':
      '{story, select, cabins {{a} children ride the cable car. {d} children fit into one cabin. How many cabins are needed at least?} tables {At ski camp, {a} children eat together. {d} children fit at one table. How many tables are needed at least?} tickets {{name} has {a} francs. One entry costs {d} francs. How many entries can {name} pay for?} bags {{name} has {a} biscuits and fills bags with {d} biscuits each. How many bags are full?} other {{name} shares {a} marbles fairly among {d} children, as many as possible for each. How many marbles are left over?}}',
    'num.div1.remainder.step.row':
      'Go along the {d} times table: the last number before {a} is {m}, because {eq}.',
    'num.div1.remainder.step.rest':
      '{r, plural, one {# is left} other {# are left}}: {eq}. {r} is less than {d}, so no more {d} fits.',
    'num.div1.remainder.step.split':
      'Split {a} into parts that are easy to divide by {d}, plus the remainder: {eq}',
    'num.div1.remainder.step.left':
      '{r, plural, one {# is left} other {# are left}}. That is the remainder, because {r} is less than {d}.',
    'num.div1.remainder.step.story':
      '{result}. {story, select, cabins {{r, plural, one {The child that is left also needs} other {The # children that are left also need}} a cabin: {answer} cabins are needed.} tables {{r, plural, one {The child that is left also needs} other {The # children that are left also need}} a seat: {answer} tables are needed.} tickets {The rest is not enough for another one: the money pays for {answer} entries.} bags {The rest does not fill another bag: {answer} bags are full.} other {The question asks for the remainder: {answer, plural, one {# marble is} other {# marbles are}} left over.}}',
    'num.div1.remainder.hint.row':
      'Go along the {d} times table. Which number comes just before {a}?',
    'num.div1.remainder.hint.rest': 'What is left over is the remainder. It must be less than {d}.',
    'num.div1.remainder.hint.story': 'First work out {div} with a remainder.',
    'num.div1.remainder.hint.use':
      '{story, select, cabins {What about the children who are left? They need a seat too.} tables {What about the children who are left? They need a seat too.} tickets {Is the rest enough for another entry at {d} francs?} bags {Does the rest fill another whole bag of {d} biscuits?} other {The question asks what is left over.}}',
    'num.div1.remainder.feedback.too-large':
      'Does {d} not fit into {rr} once more? The remainder must be less than {d}.',
    'num.div1.remainder.feedback.dropped':
      'Check: {eq}. To get to {a}, {r} are still missing. That is the remainder.',
    'num.div1.remainder.feedback.round-up':
      '{r, plural, one {One child has} other {# children have}} no seat yet. One more {story, select, cabins {cabin} other {table}} is needed.',
  },
  rm: {
    'num.div.place.step.unit': `{a} èn {s} ${RM}.`,
    'num.div.place.step.fact': `{s} ${RM} dividì tras {d} èn {q0} ${RM}, perquai che {check}.`,
    'num.div.place.step.times': `{q0} ${RM} giadas {d} èn {s} ${RM}, perquai che {fact}.`,
    'num.div.place.step.value': `{k} ${RM} èn {value}.`,
    'num.div.place.step.both': `Pensa en ${RM}: {a} èn {s} ${RM}, {q} èn {q0} ${RM}.`,
    'num.div.place.step.divisor': `En ${RM}: {eq}`,
    'num.div.place.hint.unit': `Quants ${RM} èn {a}?`,
    'num.div.place.hint.fact': `Quinta {fact} e pensa als ${RM}.`,
    'num.div.place.hint.divisor': 'Tge dumber giadas {q} dat {a}?',
    'num.div.place.feedback.zero-dropped': `Di era l’unitad: {s} ${RM} dividì tras {d} èn {q0} ${RM}, pia {q}.`,
    'num.div.place.feedback.zero-dropped-inverse': `{q} èn {q0} ${RM}. {q0} ${RM} giadas {d} èn {s} ${RM}, pia {a}.`,
    'num.div.place.feedback.hidden-zero': `{a} èn {s} ${RM}. {s} ${RM} dividì tras {d} èn {q0} ${RM}. Cumprova: {check}`,

    'num.div1.remainder.notation': '{eq} R {r}',
    'num.div1.remainder.notation.spoken': '{eq} rest {r}',
    'num.div1.remainder.prompt': 'Quinta {expr} cun rest.',
    'num.div1.remainder.story':
      '{story, select, cabins {{a} uffants van cun la pendiculara. En ina cabina han {d} uffants plaz. Quantas cabinas dovri almain?} tables {En il lager da skis mangian {a} uffants. Ad ina maisa han {d} uffants plaz. Quantas maisas dovri almain?} tickets {{name} ha {a} francs. Ina entrada custa {d} francs. Per quantas entradas tanschan ils daners?} bags {{name} ha {a} biscuits ed emplenescha satgets cun mintgamai {d} biscuits. Quants satgets vegnan plains?} other {{name} parta {a} marmels gist sin {d} uffants, uschè blers sco pussaivel a mintgin. Quants marmels restan?}}',
    'num.div1.remainder.step.row':
      'Va tras la retscha dal {d}: L’ultim dumber avant {a} è {m}, perquai che {eq}.',
    'num.div1.remainder.step.rest':
      '{r, plural, one {I resta #} other {I restan #}}: {eq}. {r} è pli pitschen che {d}, pia na va {d} betg pli en.',
    'num.div1.remainder.step.split':
      'Decumpona {a} en parts che ti pos divider bain tras {d}, ed il rest: {eq}',
    'num.div1.remainder.step.left':
      '{r, plural, one {I resta #} other {I restan #}}. Quai è il rest, perquai che {r} è pli pitschen che {d}.',
    'num.div1.remainder.step.story':
      '{result}. {story, select, cabins {{r, plural, one {L’uffant che resta dovra} other {Ils # uffants che restan dovran}} era ina cabina: I dovra {answer} cabinas.} tables {{r, plural, one {L’uffant che resta dovra} other {Ils # uffants che restan dovran}} era ina plazza: I dovra {answer} maisas.} tickets {Per il rest na tanschi betg pli: Ils daners tanschan per {answer} entradas.} bags {Il rest n’emplenescha nagin satget pli: {answer} satgets vegnan plains.} other {Ins tschertga il rest: {answer, plural, one {I resta # marmel} other {I restan # marmels}}.}}',
    'num.div1.remainder.hint.row': 'Va tras la retscha dal {d}. Tge dumber vegn just avant {a}?',
    'num.div1.remainder.hint.rest': 'Quai che resta è il rest. El sto esser pli pitschen che {d}.',
    'num.div1.remainder.hint.story': 'Quinta l’emprim {div} cun rest.',
    'num.div1.remainder.hint.use':
      '{story, select, cabins {E tge capita cun ils uffants che restan? Er els dovran ina plazza.} tables {E tge capita cun ils uffants che restan? Er els dovran ina plazza.} tickets {Tanscha il rest per anc ina entrada da {d} francs?} bags {Emplenescha il rest anc in entir satget cun {d} biscuits?} other {Ins tschertga quai che resta.}}',
    'num.div1.remainder.feedback.too-large':
      'Na va {d} betg anc ina giada en {rr}? Il rest sto esser pli pitschen che {d}.',
    'num.div1.remainder.feedback.dropped':
      'Fa la cumprova: {eq}. Fin {a} mancan anc {r}. Quai è il rest.',
    'num.div1.remainder.feedback.round-up':
      '{r, plural, one {In uffant n’ha} other {# uffants n’han}} anc nagina plazza. I dovra anc {story, select, cabins {ina cabina} other {ina maisa}} dapli.',
  },
}
