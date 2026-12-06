/**
 * Items of nl.er.pronominal (theory.md sections 1.2 and 7): a thing after a
 * verb-bound preposition becomes er + preposition (erover, ermee); a person
 * keeps the preposition and a pronoun (met haar). Netherlands Dutch;
 * unreviewed by a native speaker (gate in PLAN.md phase 15).
 */

/** The preposition as it stands behind er: met → mee, tot → toe. */
export const particle = (prep: string) => (prep === 'met' ? 'mee' : prep === 'tot' ? 'toe' : prep)
export const erForm = (prep: string) => `er${particle(prep)}`

/** The fused forms of the table in theory.md section 1.2 (wrong-prep answers). */
export const ER_FORMS = [
  'ermee',
  'erover',
  'ervoor',
  'erop',
  'erin',
  'eraan',
  'erbij',
  'ervan',
  'eruit',
  'erom',
  'ertegen',
  'ernaar',
  'eronder',
]

/** The fused form a German speaker reaches for by default (wrong-prep). */
const NEAR: Record<string, string> = {
  over: 'ervan',
  met: 'erbij',
  op: 'eraan',
  aan: 'erop',
  om: 'erover',
  van: 'erover',
  naar: 'erop',
  in: 'eraan',
  voor: 'erover',
  tegen: 'ervoor',
  uit: 'ervan',
  onder: 'erop',
}

export interface ThingItem {
  readonly id: string
  /** Everything before the preposition. */
  readonly subject: string
  readonly prep: string
  readonly object: string
  /** The pronoun a German speaker might use for the thing (hem, ze); none for het-words. */
  readonly pronoun?: string
  /** The wrong fused form from German (lernen aus → eruit). */
  readonly wrong: string
  /** The fused sentence in German. */
  readonly german: string
}

const thing = (
  id: string,
  subject: string,
  prep: string,
  object: string,
  german: string,
  options: { pronoun?: string; wrong?: string } = {},
): ThingItem => {
  const art = object.split(' ')[0]
  const pronoun = options.pronoun ?? (art === 'de' ? 'hem' : art === 'het' ? 'het' : undefined)
  return {
    id,
    subject,
    prep,
    object,
    ...(pronoun ? { pronoun } : {}),
    wrong: options.wrong ?? NEAR[prep]!,
    german,
  }
}

export const THING: readonly ThingItem[] = [
  thing('examen', 'Ik praat', 'over', 'het examen', 'Ich spreche darüber.'),
  thing('computer', 'Ik werk', 'met', 'de computer', 'Ich arbeite damit.'),
  thing('bus', 'Wij wachten', 'op', 'de bus', 'Wir warten darauf.'),
  thing('vakantie', 'Zij denkt', 'aan', 'de vakantie', 'Sie denkt daran.'),
  thing('grap', 'Hij lacht', 'om', 'de grap', 'Er lacht darüber.'),
  thing('muziek', 'Ik hou', 'van', 'muziek', 'Ich liebe sie.'),
  thing('sleutels', 'Ik zoek', 'naar', 'mijn sleutels', 'Ich suche danach.', { pronoun: 'ze' }),
  thing('pinpas', 'Hij betaalt', 'met', 'zijn pinpas', 'Er bezahlt damit.', { pronoun: 'hem' }),
  thing('pen', 'Ik schrijf', 'met', 'de pen', 'Ich schreibe damit.'),
  thing('bal', 'Wij spelen', 'met', 'de bal', 'Wir spielen damit.'),
  thing('plan', 'Ik geloof', 'in', 'het plan', 'Ich glaube daran.'),
  thing('stoel', 'Hij zit', 'op', 'de stoel', 'Er sitzt darauf.'),
  thing('tafel', 'De kat ligt', 'onder', 'de tafel', 'Die Katze liegt darunter.'),
  thing('les', 'Zij begint', 'met', 'de les', 'Sie beginnt damit.'),
  thing('tuin', 'Hij zorgt', 'voor', 'de tuin', 'Er kümmert sich darum.'),
  thing('voor-plan', 'Ik stem', 'voor', 'het plan', 'Ich stimme dafür.'),
  thing('tegen-plan', 'Ik stem', 'tegen', 'het plan', 'Ich stimme dagegen.'),
  thing('weer', 'Wij praten', 'over', 'het weer', 'Wir sprechen darüber.'),
  thing('tas', 'Hij haalt het', 'uit', 'de tas', 'Er holt es heraus.'),
  thing('hulp', 'Zij vraagt', 'om', 'hulp', 'Sie bittet darum.', { wrong: 'ernaar' }),
  thing('fout', 'Ik leer', 'van', 'de fout', 'Ich lerne daraus.', { wrong: 'eruit' }),
  thing('reis', 'Ik droom', 'van', 'een reis', 'Ich träume davon.'),
  thing('project', 'Zij werkt', 'aan', 'het project', 'Sie arbeitet daran.'),
  thing('antwoord', 'Ik wacht', 'op', 'het antwoord', 'Ich warte darauf.'),
  thing('werk', 'Hij denkt', 'aan', 'zijn werk', 'Er denkt daran.'),
  thing('boek', 'Zij praat', 'over', 'het boek', 'Sie spricht darüber.'),
  thing('koffie', 'Ik betaal', 'voor', 'de koffie', 'Ich bezahle dafür.'),
  thing('hulp-reken', 'Ik reken', 'op', 'je hulp', 'Ich zähle darauf.'),
  thing('verkeer', 'Ik let', 'op', 'het verkeer', 'Ich achte darauf.'),
  thing('geluid', 'Hij schrikt', 'van', 'het geluid', 'Er erschrickt darüber.'),
  thing('eten', 'Wij genieten', 'van', 'het eten', 'Wir geniessen es.'),
  thing('twijfel', 'Ik twijfel', 'aan', 'het plan', 'Ich zweifle daran.'),
]

export interface PersonItem {
  readonly id: string
  readonly subject: string
  readonly prep: string
  readonly object: string
  /** hem, haar or hen. */
  readonly pronoun: string
  readonly german: string
}

const person = (
  id: string,
  subject: string,
  prep: string,
  object: string,
  pronoun: string,
  german: string,
): PersonItem => ({ id, subject, prep, object, pronoun, german })

export const PERSON: readonly PersonItem[] = [
  person('zus', 'Ik praat', 'met', 'mijn zus', 'haar', 'Ich spreche mit ihr.'),
  person('moeder', 'Ik denk', 'aan', 'mijn moeder', 'haar', 'Ich denke an sie.'),
  person('buren', 'Wij wachten', 'op', 'de buren', 'hen', 'Wir warten auf sie.'),
  person('tom', 'Ik werk', 'met', 'Tom', 'hem', 'Ich arbeite mit ihm.'),
  person('baas', 'Zij praat', 'over', 'haar baas', 'hem', 'Sie spricht über ihn.'),
  person('kinderen', 'Ik zorg', 'voor', 'de kinderen', 'hen', 'Ich kümmere mich um sie.'),
  person('vriend', 'Ik wacht', 'op', 'mijn vriend', 'hem', 'Ich warte auf ihn.'),
  person('broer', 'Ik lach', 'om', 'mijn broer', 'hem', 'Ich lache über ihn.'),
  person('vrouw', 'Hij houdt', 'van', 'zijn vrouw', 'haar', 'Er liebt sie.'),
  person('spelen', 'Wij spelen', 'met', 'de kinderen', 'hen', 'Wir spielen mit ihnen.'),
  person('opa', 'Ik denk', 'aan', 'mijn opa', 'hem', 'Ich denke an ihn.'),
]

export interface SplitItem {
  readonly id: string
  /** The sentence with the thing. */
  readonly full: string
  /** The split sentence, lowercase (er … particle). */
  readonly words: readonly string[]
  readonly prep: string
  readonly part: string
  readonly german: string
}

const split = (
  id: string,
  full: string,
  sentence: string,
  prep: string,
  german: string,
): SplitItem => ({
  id,
  full,
  words: sentence.split(' '),
  prep,
  part: particle(prep),
  german,
})

/** Fixed phrases with er … preposition split (theory.md 1.2, «split form»). */
export const SPLIT: readonly SplitItem[] = [
  split(
    'blij',
    'Ik ben blij met het cadeau.',
    'ik ben er blij mee',
    'met',
    'Ich freue mich darüber.',
  ),
  split(
    'bang',
    'Ik ben bang voor het onweer.',
    'ik ben er bang voor',
    'voor',
    'Ich habe Angst davor.',
  ),
  split(
    'trots',
    'Wij zijn trots op het resultaat.',
    'wij zijn er trots op',
    'op',
    'Wir sind stolz darauf.',
  ),
  split(
    'weet',
    'Hij weet niets van het probleem.',
    'hij weet er niets van',
    'van',
    'Er weiss nichts davon.',
  ),
  split('zin', 'Ik heb zin in het feest.', 'ik heb er zin in', 'in', 'Ich freue mich darauf.'),
  split(
    'klaar',
    'Ik ben klaar met het werk.',
    'ik ben er klaar mee',
    'met',
    'Ich bin damit fertig.',
  ),
  split(
    'tijd',
    'Ik heb geen tijd voor de cursus.',
    'ik heb er geen tijd voor',
    'voor',
    'Ich habe keine Zeit dafür.',
  ),
  split('gek', 'Zij is gek op chocola.', 'zij is er gek op', 'op', 'Sie ist verrückt danach.'),
  split(
    'tevreden',
    'Ik ben tevreden over de kamer.',
    'ik ben er tevreden over',
    'over',
    'Ich bin zufrieden damit.',
  ),
  split('moe', 'Ik ben moe van het werk.', 'ik ben er moe van', 'van', 'Ich bin müde davon.'),
  split(
    'denk',
    'Ik denk niet aan het examen.',
    'ik denk er niet aan',
    'aan',
    'Ich denke nicht daran.',
  ),
  split(
    'morgen',
    'Wij praten morgen over het plan.',
    'wij praten er morgen over',
    'over',
    'Wir sprechen morgen darüber.',
  ),
]

const byId = <T extends { id: string }>(list: readonly T[], id: string): T => {
  const x = list.find((i) => i.id === id)
  if (!x) throw new Error(`unknown item ${id}`)
  return x
}
export const thingById = (id: string) => byId(THING, id)
export const personById = (id: string) => byId(PERSON, id)
export const splitById = (id: string) => byId(SPLIT, id)
