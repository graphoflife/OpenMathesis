/**
 * Messages of `num.sub20.cross` and `num.missing20` (subtracting across ten, missing numbers).
 * Romansh is AI-written and unreviewed (G4).
 */
import type { Messages } from '@openmathesis/pack-sdk'
import { NBSP, NNBSP } from '../../src/lib.ts'

export const missingMessages: Messages = {
  'de-CH': {
    'num.sub20.cross.prompt.missing-sub': 'Ergänze: {eq}',
    'num.sub20.cross.prompt.missing-sub.spoken': '{m} minus wie viel gibt {d}?',
    'num.sub20.cross.prompt.missing-min': 'Ergänze: {eq}',
    'num.sub20.cross.prompt.missing-min.spoken': 'Wie viel minus {s} gibt {d}?',
    'num.sub20.cross.step.before':
      '{s} sind weg, {d} sind noch da. Vorher waren es beide zusammen.',
    'num.sub20.cross.step.add-back': '{eq}. Also ist {result}.',
    'num.sub20.cross.step.reverse': 'Umkehraufgabe: {eq}. Rechne von {d} bis {m}.',
    'num.sub20.cross.step.reverse.spoken':
      'Umkehraufgabe: {d} plus wie viel gibt {m}? Rechne von {d} bis {m}.',
    'num.sub20.cross.step.close': '{s} und {m} liegen nah beieinander. Rechne von {s} bis {m}.',
    'num.sub20.cross.step.to-ten': 'Nimm zuerst {u} weg. Dann bist du bei 10: {eq}',
    'num.sub20.cross.step.from-ten': 'Dann noch {rest} weg: {eq}. Also ist {result}.',
    'num.sub20.cross.hint.before': 'Welche Zahl war es vorher?',
    'num.sub20.cross.hint.add-back': 'Lege die {s} wieder zu den {d}.',
    'num.sub20.cross.hint.reverse': 'Umkehraufgabe: Wie viel fehlt von {d} bis {m}?',
    'num.sub20.cross.hint.close': 'Die Zahlen liegen nah beieinander. Rechne von {s} bis {m}.',
    'num.sub20.cross.hint.ten': 'Rechne zuerst bis zum Zehner.',
    'num.sub20.cross.hint.to-ten': '{eq}. Wie viele von den {s} musst du noch wegnehmen?',
    'num.sub20.cross.feedback.smaller-from-larger':
      'Die Einer von {m} reichen nicht. Nimm zuerst {u} weg, dann den Rest vom Zehner.',
    'num.sub20.cross.lesson.explain':
      '{task}: Nimm zuerst 3 weg. Dann bist du bei 10. Nimm noch 2 weg: {eq}.',

    'num.missing20.story.need':
      'Du hast {a} Sticker. Du möchtest {c} haben. Wie viele fehlen noch?',
    'num.missing20.story.bus':
      'Im Postauto sitzen {a} Kinder. An der Haltestelle steigen noch Kinder ein. Jetzt sind es {c}. Wie viele sind eingestiegen?',
    'num.missing20.story.more':
      'Im roten Korb liegen {c} Äpfel, im blauen {a}. Wie viele Äpfel liegen im roten Korb mehr?',
    'num.missing20.story.eaten':
      'Auf dem Teller liegen {a} Guetzli. Ein paar werden gegessen. Jetzt sind es noch {c}. Wie viele wurden gegessen?',
    'num.missing20.step.swap': 'Tauschaufgabe: {eq}',
    'num.missing20.step.swap.spoken': 'Tauschaufgabe: {b} plus wie viel gibt {c}?',
    'num.missing20.step.zero': 'Von {known} bis {target} fehlt nichts.',
    'num.missing20.step.count':
      '{x, plural, one {Von {known} bis {target} ist es #} other {Von {known} bis {target} sind es #}}: {eq}',
    'num.missing20.step.ones':
      'Der Zehner bleibt. {x, plural, one {Von {ku} bis {tu} ist es #} other {Von {ku} bis {tu} sind es #}}: {eq}',
    'num.missing20.step.together': 'Zusammen: {eq}',
    'num.missing20.step.check': 'Setze {x} ein: {eq}. Das stimmt.',
    'num.missing20.hint.count': 'Rechne von {known} bis {target}.',
    'num.missing20.hint.try': 'Setze eine Zahl ein und prüfe.',
    'num.missing20.hint.story': 'Schreibe die Geschichte als Aufgabe mit einem Kästchen.',
    'num.missing20.feedback.counts-both-ends':
      'Zähle die Sprünge, nicht die Zahlen. Die Startzahl zählt nicht mit.',
    'num.missing20.feedback.subtrahend-added':
      '{a} minus etwas ist weniger als {a}. Setze deine Zahl ein und lies die Aufgabe nochmals.',
    'num.missing20.feedback.minuend-subtracted':
      'Setze deine Zahl ein und prüfe. Die Zahl vor dem Minus ist die grösste: die {c} und die {b} zusammen.',
    'num.missing20.lesson.explain':
      '{eq}: Von 7 bis 10 sind es 3. Von 10 bis 13 sind es noch 3. Zusammen 6.',
    'num.missing20.lesson.explain.spoken':
      '7 plus wie viel gibt 13? Von 7 bis 10 sind es 3. Von 10 bis 13 sind es noch 3. Zusammen 6.',
  },
  'fr-CH': {
    'num.sub20.cross.prompt.missing-sub': `Complète${NBSP}: {eq}`,
    'num.sub20.cross.prompt.missing-sub.spoken': `{m} moins combien font {d}${NNBSP}?`,
    'num.sub20.cross.prompt.missing-min': `Complète${NBSP}: {eq}`,
    'num.sub20.cross.prompt.missing-min.spoken': `Combien moins {s} font {d}${NNBSP}?`,
    'num.sub20.cross.step.before':
      'On en a enlevé {s}, il en reste {d}. Avant, il y avait les deux ensemble.',
    'num.sub20.cross.step.add-back': '{eq}. Donc {result}.',
    'num.sub20.cross.step.reverse': `Calcul inverse${NBSP}: {eq}. Compte de {d} jusqu’à {m}.`,
    'num.sub20.cross.step.reverse.spoken': `Calcul inverse${NBSP}: {d} plus combien font {m}${NNBSP}? Compte de {d} jusqu’à {m}.`,
    'num.sub20.cross.step.close': '{s} et {m} sont proches. Compte de {s} jusqu’à {m}.',
    'num.sub20.cross.step.to-ten': `Enlève d’abord {u}. Tu arrives à 10${NBSP}: {eq}`,
    'num.sub20.cross.step.from-ten': `Puis enlève encore {rest}${NBSP}: {eq}. Donc {result}.`,
    'num.sub20.cross.hint.before': `Quel nombre y avait-il avant${NNBSP}?`,
    'num.sub20.cross.hint.add-back': 'Remets les {s} avec les {d}.',
    'num.sub20.cross.hint.reverse': `Calcul inverse${NBSP}: combien manque-t-il de {d} à {m}${NNBSP}?`,
    'num.sub20.cross.hint.close': 'Les nombres sont proches. Compte de {s} jusqu’à {m}.',
    'num.sub20.cross.hint.ten': 'Calcule d’abord jusqu’à la dizaine.',
    'num.sub20.cross.hint.to-ten': `{eq}. Combien des {s} dois-tu encore enlever${NNBSP}?`,
    'num.sub20.cross.feedback.smaller-from-larger':
      'Les unités de {m} ne suffisent pas. Enlève d’abord {u}, puis le reste à la dizaine.',
    'num.sub20.cross.lesson.explain': `{task}${NBSP}: enlève d’abord 3. Tu arrives à 10. Enlève encore 2${NBSP}: {eq}.`,

    'num.missing20.story.need': `Tu as {a} autocollants. Tu veux en avoir {c}. Combien t’en manque-t-il${NNBSP}?`,
    'num.missing20.story.bus': `Dans le car postal, il y a {a} enfants. À l’arrêt, d’autres enfants montent. Maintenant, il y en a {c}. Combien d’enfants sont montés${NNBSP}?`,
    'num.missing20.story.more': `Dans le panier rouge, il y a {c} pommes, dans le bleu {a}. Combien de pommes y a-t-il de plus dans le panier rouge${NNBSP}?`,
    'num.missing20.story.eaten': `Sur l’assiette, il y a {a} biscuits. On en mange quelques-uns. Maintenant, il en reste {c}. Combien de biscuits a-t-on mangés${NNBSP}?`,
    'num.missing20.step.swap': `Échange les nombres${NBSP}: {eq}`,
    'num.missing20.step.swap.spoken': `Échange les nombres${NBSP}: {b} plus combien font {c}${NNBSP}?`,
    'num.missing20.step.zero': 'De {known} à {target}, il ne manque rien.',
    'num.missing20.step.count': `De {known} à {target}, il y a {x}${NBSP}: {eq}`,
    'num.missing20.step.ones': `La dizaine reste. De {ku} à {tu}, il y a {x}${NBSP}: {eq}`,
    'num.missing20.step.together': `En tout${NBSP}: {eq}`,
    'num.missing20.step.check': `Écris {x} dans la case${NBSP}: {eq}. C’est juste.`,
    'num.missing20.hint.count': 'Compte de {known} jusqu’à {target}.',
    'num.missing20.hint.try': 'Essaie un nombre et vérifie.',
    'num.missing20.hint.story': 'Écris l’histoire comme un calcul avec une case.',
    'num.missing20.feedback.counts-both-ends':
      'Compte les sauts, pas les nombres. Le nombre de départ ne compte pas.',
    'num.missing20.feedback.subtrahend-added':
      '{a} moins quelque chose, c’est moins que {a}. Mets ton nombre dans la case et relis le calcul.',
    'num.missing20.feedback.minuend-subtracted': `Mets ton nombre dans la case et vérifie. Le nombre devant le moins est le plus grand${NBSP}: les {c} et les {b} ensemble.`,
    'num.missing20.lesson.explain': `{eq}${NBSP}: de 7 à 10, il y a 3. De 10 à 13, il y a encore 3. En tout 6.`,
    'num.missing20.lesson.explain.spoken': `7 plus combien font 13${NNBSP}? De 7 à 10, il y a 3. De 10 à 13, il y a encore 3. En tout 6.`,
  },
  'it-CH': {
    'num.sub20.cross.prompt.missing-sub': 'Completa: {eq}',
    'num.sub20.cross.prompt.missing-sub.spoken': '{m} meno quanto fa {d}?',
    'num.sub20.cross.prompt.missing-min': 'Completa: {eq}',
    'num.sub20.cross.prompt.missing-min.spoken': 'Quanto meno {s} fa {d}?',
    'num.sub20.cross.step.before':
      'Ne sono stati tolti {s}, ne restano {d}. Prima c’erano tutti e due insieme.',
    'num.sub20.cross.step.add-back': '{eq}. Quindi {result}.',
    'num.sub20.cross.step.reverse': 'Operazione inversa: {eq}. Conta da {d} fino a {m}.',
    'num.sub20.cross.step.reverse.spoken':
      'Operazione inversa: {d} più quanto fa {m}? Conta da {d} fino a {m}.',
    'num.sub20.cross.step.close': '{s} e {m} sono vicini. Conta da {s} fino a {m}.',
    'num.sub20.cross.step.to-ten': 'Prima togli {u}. Arrivi a 10: {eq}',
    'num.sub20.cross.step.from-ten': 'Poi togli ancora {rest}: {eq}. Quindi {result}.',
    'num.sub20.cross.hint.before': 'Che numero c’era prima?',
    'num.sub20.cross.hint.add-back': 'Aggiungi di nuovo {s} a {d}.',
    'num.sub20.cross.hint.reverse': 'Operazione inversa: quanto manca da {d} a {m}?',
    'num.sub20.cross.hint.close': 'I numeri sono vicini. Conta da {s} fino a {m}.',
    'num.sub20.cross.hint.ten': 'Prima calcola fino alla decina.',
    'num.sub20.cross.hint.to-ten': '{eq}. Devi togliere {s} in tutto: quanti ne mancano ancora?',
    'num.sub20.cross.feedback.smaller-from-larger':
      'Le unità di {m} non bastano. Prima togli {u}, poi il resto dalla decina.',
    'num.sub20.cross.lesson.explain': '{task}: prima togli 3. Arrivi a 10. Togli ancora 2: {eq}.',

    'num.missing20.story.need': 'Hai {a} adesivi. Ne vuoi {c}. Quanti ne mancano ancora?',
    'num.missing20.story.bus':
      'Sull’autopostale ci sono {a} bambini. Alla fermata salgono altri bambini. Ora sono {c}. Quanti bambini sono saliti?',
    'num.missing20.story.more':
      'Nel cesto rosso ci sono {c} mele, in quello blu {a}. Quante mele in più ci sono nel cesto rosso?',
    'num.missing20.story.eaten':
      'Sul piatto ci sono {a} biscotti. Se ne mangiano alcuni. Ora ne restano {c}. Quanti biscotti sono stati mangiati?',
    'num.missing20.step.swap': 'Scambia i numeri: {eq}',
    'num.missing20.step.swap.spoken': 'Scambia i numeri: {b} più quanto fa {c}?',
    'num.missing20.step.zero': 'Da {known} a {target} non manca niente.',
    'num.missing20.step.count':
      'Da {known} a {target} {x, plural, one {manca #} other {mancano #}}: {eq}',
    'num.missing20.step.ones':
      'La decina resta. Da {ku} a {tu} {x, plural, one {manca #} other {mancano #}}: {eq}',
    'num.missing20.step.together': 'In tutto: {eq}',
    'num.missing20.step.check': 'Metti {x} nella casella: {eq}. È giusto.',
    'num.missing20.hint.count': 'Conta da {known} fino a {target}.',
    'num.missing20.hint.try': 'Prova un numero e controlla.',
    'num.missing20.hint.story': 'Scrivi la storia come calcolo con una casella.',
    'num.missing20.feedback.counts-both-ends':
      'Conta i salti, non i numeri. Il numero di partenza non conta.',
    'num.missing20.feedback.subtrahend-added':
      '{a} meno qualcosa è meno di {a}. Metti il tuo numero nella casella e rileggi il calcolo.',
    'num.missing20.feedback.minuend-subtracted':
      'Metti il tuo numero nella casella e controlla. Il numero prima del meno è il più grande: {c} più {b}.',
    'num.missing20.lesson.explain':
      '{eq}: da 7 a 10 mancano 3. Da 10 a 13 mancano ancora 3. In tutto 6.',
    'num.missing20.lesson.explain.spoken':
      '7 più quanto fa 13? Da 7 a 10 mancano 3. Da 10 a 13 mancano ancora 3. In tutto 6.',
  },
  en: {
    'num.sub20.cross.prompt.missing-sub': 'Find the missing number: {eq}',
    'num.sub20.cross.prompt.missing-sub.spoken': '{m} minus what makes {d}?',
    'num.sub20.cross.prompt.missing-min': 'Find the missing number: {eq}',
    'num.sub20.cross.prompt.missing-min.spoken': 'What minus {s} makes {d}?',
    'num.sub20.cross.step.before':
      '{s} were taken away and {d} are left. Before, there were both together.',
    'num.sub20.cross.step.add-back': '{eq}. So {result}.',
    'num.sub20.cross.step.reverse': 'Inverse task: {eq}. Count up from {d} to {m}.',
    'num.sub20.cross.step.reverse.spoken':
      'Inverse task: {d} plus what makes {m}? Count up from {d} to {m}.',
    'num.sub20.cross.step.close': '{s} and {m} are close together. Count up from {s} to {m}.',
    'num.sub20.cross.step.to-ten': 'First take {u} away. That brings you to 10: {eq}',
    'num.sub20.cross.step.from-ten': 'Then take {rest} more away: {eq}. So {result}.',
    'num.sub20.cross.hint.before': 'Which number was there before?',
    'num.sub20.cross.hint.add-back': 'Put the {s} back with the {d}.',
    'num.sub20.cross.hint.reverse': 'Inverse task: how far is it from {d} to {m}?',
    'num.sub20.cross.hint.close': 'The numbers are close together. Count up from {s} to {m}.',
    'num.sub20.cross.hint.ten': 'Go down to the ten first.',
    'num.sub20.cross.hint.to-ten': '{eq}. How many of the {s} do you still have to take away?',
    'num.sub20.cross.feedback.smaller-from-larger':
      'The ones of {m} are not enough. Take {u} away first, then the rest from the ten.',
    'num.sub20.cross.lesson.explain':
      '{task}: first take 3 away. That brings you to 10. Take 2 more away: {eq}.',

    'num.missing20.story.need': 'You have {a} stickers. You want {c}. How many more do you need?',
    'num.missing20.story.bus':
      'There are {a} children on the post bus. At the stop, more children get on. Now there are {c}. How many children got on?',
    'num.missing20.story.more':
      'The red basket has {c} apples, the blue one {a}. How many more apples are in the red basket?',
    'num.missing20.story.eaten':
      'There are {a} biscuits on the plate. Some are eaten. Now there are {c} left. How many were eaten?',
    'num.missing20.step.swap': 'Swap the numbers: {eq}',
    'num.missing20.step.swap.spoken': 'Swap the numbers: {b} plus what makes {c}?',
    'num.missing20.step.zero': 'From {known} to {target} nothing is missing.',
    'num.missing20.step.count': 'From {known} to {target} is {x}: {eq}',
    'num.missing20.step.ones': 'The ten stays. From {ku} to {tu} is {x}: {eq}',
    'num.missing20.step.together': 'Together: {eq}',
    'num.missing20.step.check': 'Put {x} in the box: {eq}. That is right.',
    'num.missing20.hint.count': 'Count up from {known} to {target}.',
    'num.missing20.hint.try': 'Try a number and check.',
    'num.missing20.hint.story': 'Write the story as a sum with a box.',
    'num.missing20.feedback.counts-both-ends':
      'Count the jumps, not the numbers. The start number does not count.',
    'num.missing20.feedback.subtrahend-added':
      '{a} minus something is less than {a}. Put your number in the box and read the task again.',
    'num.missing20.feedback.minuend-subtracted':
      'Put your number in the box and check. The number before the minus is the largest: the {c} and the {b} together.',
    'num.missing20.lesson.explain': '{eq}: from 7 to 10 is 3. From 10 to 13 is 3 more. Together 6.',
    'num.missing20.lesson.explain.spoken':
      '7 plus what makes 13? From 7 to 10 is 3. From 10 to 13 is 3 more. Together 6.',
  },
  rm: {
    'num.sub20.cross.prompt.missing-sub': 'Cumpletta: {eq}',
    'num.sub20.cross.prompt.missing-sub.spoken': '{m} minus quant dat {d}?',
    'num.sub20.cross.prompt.missing-min': 'Cumpletta: {eq}',
    'num.sub20.cross.prompt.missing-min.spoken': 'Quant minus {s} dat {d}?',
    'num.sub20.cross.step.before': '{s} èn davent, {d} èn anc qua. Avant eran omadus ensemen.',
    'num.sub20.cross.step.add-back': '{eq}. Pia: {result}.',
    'num.sub20.cross.step.reverse': 'Operaziun inversa: {eq}. Dumbra da {d} fin {m}.',
    'num.sub20.cross.step.reverse.spoken':
      'Operaziun inversa: {d} plus quant dat {m}? Dumbra da {d} fin {m}.',
    'num.sub20.cross.step.close': '{s} e {m} èn datiers in da l’auter. Dumbra da {s} fin {m}.',
    'num.sub20.cross.step.to-ten': 'Prenda l’emprim {u} davent. Uss es ti tar 10: {eq}',
    'num.sub20.cross.step.from-ten': 'Lura prenda anc {rest} davent: {eq}. Pia: {result}.',
    'num.sub20.cross.hint.before': 'Tge dumber era quai avant?',
    'num.sub20.cross.hint.add-back': 'Metta ils {s} puspè tar ils {d}.',
    'num.sub20.cross.hint.reverse': 'Operaziun inversa: Quant manca da {d} fin {m}?',
    'num.sub20.cross.hint.close': 'Ils dumbers èn datiers in da l’auter. Dumbra da {s} fin {m}.',
    'num.sub20.cross.hint.ten': 'Quinta l’emprim fin la diesch.',
    'num.sub20.cross.hint.to-ten': '{eq}. Quants dals {s} stos ti anc prender davent?',
    'num.sub20.cross.feedback.smaller-from-larger':
      'Las unitads da {m} na tanschan betg. Prenda l’emprim {u} davent, lura il rest da la diesch.',
    'num.sub20.cross.lesson.explain':
      '{task}: Prenda l’emprim 3 davent. Uss es ti tar 10. Prenda anc 2 davent: {eq}.',

    'num.missing20.story.need': 'Ti has {a} stickers. Ti vuls avair {c}. Quants mancan anc?',
    'num.missing20.story.bus':
      'En l’auto da posta sesan {a} uffants. A la fermada van anc uffants si. Uss èn quai {c}. Quants uffants èn ids si?',
    'num.missing20.story.more':
      'En la chanastra cotschna èn {c} mails, en la blaua {a}. Quants mails èn en la chanastra cotschna dapli?',
    'num.missing20.story.eaten':
      'Sin il taglier èn {a} biscuits. Insaquants vegnan mangiads. Uss restan anc {c}. Quants èn vegnids mangiads?',
    'num.missing20.step.swap': 'Baratta ils dumbers: {eq}',
    'num.missing20.step.swap.spoken': 'Baratta ils dumbers: {b} plus quant dat {c}?',
    'num.missing20.step.zero': 'Da {known} fin {target} na manca nagut.',
    'num.missing20.step.count':
      'Da {known} fin {target} {x, plural, one {manca #} other {mancan #}}: {eq}',
    'num.missing20.step.ones':
      'La diesch resta. Da {ku} fin {tu} {x, plural, one {manca #} other {mancan #}}: {eq}',
    'num.missing20.step.together': 'Ensemen: {eq}',
    'num.missing20.step.check': 'Metta {x} en la chascha: {eq}. Quai è correct.',
    'num.missing20.hint.count': 'Dumbra da {known} fin {target}.',
    'num.missing20.hint.try': 'Emprova in dumber e controllescha.',
    'num.missing20.hint.story': 'Scriva l’istorgia sco quint cun ina chascha.',
    'num.missing20.feedback.counts-both-ends':
      'Dumbra ils sigls, betg ils dumbers. Il dumber da partenza na dumbra betg.',
    'num.missing20.feedback.subtrahend-added':
      '{a} minus insatge è pli pauc che {a}. Metta tes dumber en la chascha e legia il quint anc ina giada.',
    'num.missing20.feedback.minuend-subtracted':
      'Metta tes dumber en la chascha e controllescha. Il dumber avant il minus è il pli grond: ils {c} ed ils {b} ensemen.',
    'num.missing20.lesson.explain':
      '{eq}: Da 7 fin 10 mancan 3. Da 10 fin 13 mancan anc 3. Ensemen 6.',
    'num.missing20.lesson.explain.spoken':
      '7 plus quant dat 13? Da 7 fin 10 mancan 3. Da 10 fin 13 mancan anc 3. Ensemen 6.',
  },
}
