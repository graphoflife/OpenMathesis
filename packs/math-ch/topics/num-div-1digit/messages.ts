/**
 * Messages of the topic num.div-1digit (vocabulary: theory.md section 9).
 * Romansh is AI-written and unreviewed (gate G4).
 */
import type { Messages } from '@openmathesis/pack-sdk'
import { NBSP, NNBSP } from '../../src/lib.ts'

export const messages: Messages = {
  'de-CH': {
    'num.div1.semi.step.split': 'Zerlege {a} in Teile, die du gut durch {d} teilen kannst: {eq}',
    'num.div1.semi.step.part-hundreds': '{n} Hunderter durch {d} sind {k} Hunderter: {eq}',
    'num.div1.semi.step.part-tens': '{n} Zehner durch {d} sind {k} Zehner: {eq}',
    'num.div1.semi.step.part': 'Zuletzt: {eq}',
    'num.div1.semi.step.sum': 'Zähle die Teilergebnisse zusammen: {eq}',
    'num.div1.semi.step.result': 'Ergebnis: {result}. Probe: {check}',
    'num.div1.semi.hint.split': 'Zerlege {a} in Teile, die du leicht durch {d} teilen kannst.',
    'num.div1.semi.hint.first': 'Beginne mit {eq}. Dann bleiben noch {rest} übrig.',
    'num.div1.semi.hint.tens': '{a} sind {n} Zehner.',
    'num.div1.semi.hint.hundreds': '{a} sind {n} Hunderter.',
    'num.div1.semi.hint.fact': 'Welche Zahl mal {d} gibt {n}?',
    'num.div1.semi.feedback.dropped-part':
      'Beim Zerlegen nach Stellen bleibt etwas übrig. Zerlege in Teile, die durch {d} teilbar sind: {split}',
    'num.div1.semi.feedback.check': 'Mache die Probe: Dein Ergebnis mal {d} muss {a} geben.',
    'num.div1.semi.feedback.tens-as-ones':
      'Achte auf die Zehner: {n} Zehner durch {d} sind {k} Zehner, also {eq}.',
    'num.div1.semi.feedback.zero-dropped':
      'Überschlage: {eq}. Das Ergebnis ist also mindestens {lead}.',
    'num.div1.semi.lesson.explain':
      'Drei Kinder teilen 456 Franken. Zuerst bekommt jedes Kind 100 Franken: {first}. Dann bekommt jedes 50 Franken: {second}. Zum Schluss bekommt jedes 2 Franken: {third}. Jedes Kind hat {sum} Franken.',
  },
  'fr-CH': {
    'num.div1.semi.step.split': `Décompose {a} en parties faciles à diviser par {d}${NBSP}: {eq}`,
    'num.div1.semi.step.part-hundreds': `{n} centaines divisées par {d}, cela fait {k, plural, one {une centaine} other {# centaines}}${NBSP}: {eq}`,
    'num.div1.semi.step.part-tens': `{n} dizaines divisées par {d}, cela fait {k, plural, one {une dizaine} other {# dizaines}}${NBSP}: {eq}`,
    'num.div1.semi.step.part': `Enfin${NBSP}: {eq}`,
    'num.div1.semi.step.sum': `Additionne les résultats partiels${NBSP}: {eq}`,
    'num.div1.semi.step.result': `Résultat${NBSP}: {result}. Preuve${NBSP}: {check}`,
    'num.div1.semi.hint.split': 'Décompose {a} en parties faciles à diviser par {d}.',
    'num.div1.semi.hint.first': 'Commence par {eq}. Il reste alors {rest}.',
    'num.div1.semi.hint.tens': '{a}, ce sont {n} dizaines.',
    'num.div1.semi.hint.hundreds': '{a}, ce sont {n} centaines.',
    'num.div1.semi.hint.fact': `Quel nombre fois {d} donne {n}${NNBSP}?`,
    'num.div1.semi.feedback.dropped-part': `En décomposant selon les positions, il reste quelque chose. Décompose en parties divisibles par {d}${NBSP}: {split}`,
    'num.div1.semi.feedback.check': `Fais la preuve${NBSP}: ton résultat fois {d} doit donner {a}.`,
    'num.div1.semi.feedback.tens-as-ones': `Attention aux dizaines${NBSP}: {n} dizaines divisées par {d}, cela fait {k, plural, one {une dizaine} other {# dizaines}}, donc {eq}.`,
    'num.div1.semi.feedback.zero-dropped': `Estime${NBSP}: {eq}. Le résultat vaut donc au moins {lead}.`,
    'num.div1.semi.lesson.explain': `Trois enfants se partagent 456 francs. D’abord, chaque enfant reçoit 100 francs${NBSP}: {first}. Ensuite, chacun reçoit 50 francs${NBSP}: {second}. Enfin, chacun reçoit 2 francs${NBSP}: {third}. Chaque enfant a {sum} francs.`,
  },
  'it-CH': {
    'num.div1.semi.step.split': 'Scomponi {a} in parti facili da dividere per {d}: {eq}',
    'num.div1.semi.step.part-hundreds':
      '{n} centinaia diviso {d} fa {k, plural, one {un centinaio} other {# centinaia}}: {eq}',
    'num.div1.semi.step.part-tens':
      '{n} decine diviso {d} fa {k, plural, one {una decina} other {# decine}}: {eq}',
    'num.div1.semi.step.part': 'Infine: {eq}',
    'num.div1.semi.step.sum': 'Addiziona i risultati parziali: {eq}',
    'num.div1.semi.step.result': 'Risultato: {result}. Prova: {check}',
    'num.div1.semi.hint.split': 'Scomponi {a} in parti facili da dividere per {d}.',
    'num.div1.semi.hint.first': 'Comincia con {eq}. Poi restano ancora {rest}.',
    'num.div1.semi.hint.tens': '{a} sono {n} decine.',
    'num.div1.semi.hint.hundreds': '{a} sono {n} centinaia.',
    'num.div1.semi.hint.fact': 'Quale numero per {d} fa {n}?',
    'num.div1.semi.feedback.dropped-part':
      'Scomponendo per posizioni resta qualcosa. Scomponi in parti divisibili per {d}: {split}',
    'num.div1.semi.feedback.check': 'Fai la prova: il tuo risultato per {d} deve fare {a}.',
    'num.div1.semi.feedback.tens-as-ones':
      'Attenzione alle decine: {n} decine diviso {d} fa {k, plural, one {una decina} other {# decine}}, quindi {eq}.',
    'num.div1.semi.feedback.zero-dropped': 'Stima: {eq}. Il risultato è quindi almeno {lead}.',
    'num.div1.semi.lesson.explain':
      'Tre bambini si dividono 456 franchi. Prima ogni bambino riceve 100 franchi: {first}. Poi ognuno riceve 50 franchi: {second}. Infine ognuno riceve 2 franchi: {third}. Ogni bambino ha {sum} franchi.',
  },
  en: {
    'num.div1.semi.step.split': 'Split {a} into parts that are easy to divide by {d}: {eq}',
    'num.div1.semi.step.part-hundreds':
      '{n} hundreds divided by {d} is {k, plural, one {one hundred} other {# hundreds}}: {eq}',
    'num.div1.semi.step.part-tens':
      '{n} tens divided by {d} is {k, plural, one {one ten} other {# tens}}: {eq}',
    'num.div1.semi.step.part': 'Last: {eq}',
    'num.div1.semi.step.sum': 'Add the partial results: {eq}',
    'num.div1.semi.step.result': 'Result: {result}. Check: {check}',
    'num.div1.semi.hint.split': 'Split {a} into parts that are easy to divide by {d}.',
    'num.div1.semi.hint.first': 'Start with {eq}. Then {rest} are left.',
    'num.div1.semi.hint.tens': '{a} is {n} tens.',
    'num.div1.semi.hint.hundreds': '{a} is {n} hundreds.',
    'num.div1.semi.hint.fact': 'What times {d} makes {n}?',
    'num.div1.semi.feedback.dropped-part':
      'Splitting by place leaves something over. Split into parts that can be divided by {d}: {split}',
    'num.div1.semi.feedback.check': 'Check: your answer times {d} must make {a}.',
    'num.div1.semi.feedback.tens-as-ones':
      'Watch the tens: {n} tens divided by {d} is {k, plural, one {one ten} other {# tens}}, so {eq}.',
    'num.div1.semi.feedback.zero-dropped': 'Estimate: {eq}. So the answer is at least {lead}.',
    'num.div1.semi.lesson.explain':
      'Three children share 456 francs. First each child gets 100 francs: {first}. Then each gets 50 francs: {second}. Last, each gets 2 francs: {third}. Each child has {sum} francs.',
  },
  rm: {
    'num.div1.semi.step.split': 'Decumpona {a} en parts che ti pos divider bain tras {d}: {eq}',
    'num.div1.semi.step.part-hundreds':
      '{n} tschientaners dividì tras {d} fan {k, plural, one {in tschientaner} other {# tschientaners}}: {eq}',
    'num.div1.semi.step.part-tens':
      '{n} dieschers dividì tras {d} fan {k, plural, one {in diescher} other {# dieschers}}: {eq}',
    'num.div1.semi.step.part': 'Finalmain: {eq}',
    'num.div1.semi.step.sum': 'Adda ils resultats parzials: {eq}',
    'num.div1.semi.step.result': 'Resultat: {result}. Cumprova: {check}',
    'num.div1.semi.hint.split': 'Decumpona {a} en parts che ti pos divider facilmain tras {d}.',
    'num.div1.semi.hint.first': 'Cumenza cun {eq}. Lura restan anc {rest}.',
    'num.div1.semi.hint.tens': '{a} èn {n} dieschers.',
    'num.div1.semi.hint.hundreds': '{a} èn {n} tschientaners.',
    'num.div1.semi.hint.fact': 'Tge dumber giadas {d} dat {n}?',
    'num.div1.semi.feedback.dropped-part':
      'Sche ti decumponas tenor las posiziuns, resta insatge. Decumpona en parts che èn divisiblas tras {d}: {split}',
    'num.div1.semi.feedback.check': 'Fa la cumprova: tes resultat giadas {d} sto dar {a}.',
    'num.div1.semi.feedback.tens-as-ones':
      'Fa attenziun als dieschers: {n} dieschers dividì tras {d} fan {k, plural, one {in diescher} other {# dieschers}}, pia {eq}.',
    'num.div1.semi.feedback.zero-dropped': 'Stima: {eq}. Il resultat è pia almain {lead}.',
    'num.div1.semi.lesson.explain':
      'Trais uffants partan 456 francs. L’emprim survegn mintga uffant 100 francs: {first}. Lura survegn mintgin 50 francs: {second}. La finala survegn mintgin 2 francs: {third}. Mintga uffant ha {sum} francs.',
  },
}
