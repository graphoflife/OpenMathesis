/**
 * `omp scaffold`: the files of a new topic folder as a skeleton that already
 * loads and validates, so a content author (human or agent) only fills in the
 * content (docs/authoring/content-pipeline.md). The topic and its skills must
 * be in the pack's curriculum, and the theory note must exist (theory first).
 * Every placeholder text starts with "TODO" so nothing unfinished slips through.
 */
import type { PackDef, SkillDef, TopicDef } from '@openmathesis/pack-sdk'

/** Folder of a topic: its id with dots as dashes (`num.add-sub-20` → `num-add-sub-20`). */
export const topicFolder = (topic: string): string => topic.replace(/\./g, '-')

const camel = (id: string): string =>
  id.replace(/[.-](\w)/g, (_, c: string) => c.toUpperCase()).replace(/^\w/, (c) => c.toLowerCase())

const LOCALES = ['de-CH', 'fr-CH', 'it-CH', 'en', 'rm'] as const

function generatorFile(topic: TopicDef, skills: readonly SkillDef[]): string {
  const blocks = skills.map((s) => {
    const name = camel(s.id)
    const type = name[0]!.toUpperCase() + name.slice(1) + 'Data'
    return `/** ${s.id}: TODO describe the item forms of theory.md section 4. */
export interface ${type} {
  readonly a: number
  readonly b: number
}

export const ${name}Generator = defineGenerator<${type}>({
  id: '${s.id}.basic',
  skill: '${s.id}',
  // TODO 3–6 levels from theory.md section 4, b from about -1.2 to about 1.3.
  levels: [
    { b: -1.2, names: localized('TODO Stufe 1', 'TODO niveau 1', 'TODO livello 1', 'TODO level 1', 'TODO nivel 1') },
    { b: 0, names: localized('TODO Stufe 2', 'TODO niveau 2', 'TODO livello 2', 'TODO level 2', 'TODO nivel 2') },
    { b: 1.2, names: localized('TODO Stufe 3', 'TODO niveau 3', 'TODO livello 3', 'TODO level 3', 'TODO nivel 3') },
  ],
  generate(level, rng) {
    // TODO build the level's constraints in; this placeholder is a sum.
    const top = 10 * (1 + Math.round(level.b + 1.2))
    return { a: rng.int(1, top), b: rng.int(1, top) }
  },
  answer: (d) => ({ kind: 'number', value: rat(d.a + d.b) }),
  // TODO every mistake of theory.md section 6 that applies, by its exact rule.
  bugs: (d) =>
    distinctBugs(numberValue(d.a + d.b), [
      { tag: '${s.id}.todo-mistake', answer: numberValue(d.a - d.b) },
    ]),
  render: (d, t) => ({
    ...t.say('${s.id}.prompt', { a: d.a, b: d.b }),
    input: { kind: 'number' },
  }),
  explain: (d, t) => [t.say('${s.id}.step', { a: d.a, b: d.b, sum: d.a + d.b })],
  hints: (_d, t) => [t.say('${s.id}.hint1'), t.say('${s.id}.hint2')],
  feedback: () => undefined,
  check: (d) => (d.a > 0 && d.b > 0 ? [] : ['TODO the level constraints']),
})
`
  })
  return `/**
 * Generators of ${topic.id} (theory.md). TODO one line per generator: what it asks, level by level.
 */
import { rat } from '@openmathesis/core'
import { defineGenerator, localized } from '@openmathesis/pack-sdk'
import { distinctBugs, numberValue } from '../../src/lib.ts'

${blocks.join('\n')}
export const generators = [${skills.map((s) => `${camel(s.id)}Generator`).join(', ')}]
`
}

function messagesFile(topic: TopicDef, skills: readonly SkillDef[]): string {
  const keys: [string, string][] = []
  for (const s of skills) {
    keys.push(
      [`${s.id}.prompt`, 'Rechne {a} + {b}.'],
      [`${s.id}.step`, '{a} + {b} = {sum}'],
      [`${s.id}.hint1`, 'erster Tipp'],
      [`${s.id}.hint2`, 'zweiter Tipp'],
      [`${s.id}.lesson`, 'Lektion'],
      [`${s.id}.lesson.explain`, 'Erklärung'],
      [`${s.id}.lesson.practice`, 'Jetzt du.'],
    )
  }
  keys.push([`${topic.id}.summary.h-main`, 'Überschrift'], [`${topic.id}.summary.main`, 'Kern'])
  const perLocale = LOCALES.map(
    (l) => `  '${l}': {\n${keys.map(([k, v]) => `    '${k}': 'TODO ${v}',`).join('\n')}\n  },`,
  )
  return `/**
 * Messages of ${topic.id}. TODO every text in de-CH, fr-CH, it-CH, en and rm (CLAUDE.md, never ß;
 * French NNBSP before ? ! ; and NBSP before :). Years 1–2: docs/authoring/young-learners.md.
 */
import type { Messages } from '@openmathesis/pack-sdk'

export const messages: Messages = {
${perLocale.join('\n')}
}
`
}

function lessonsFile(skills: readonly SkillDef[]): string {
  const lessons = skills.map(
    (s) => `  defineLesson({
    id: '${s.id}.main',
    skill: '${s.id}',
    names: localized('TODO Lektion', 'TODO leçon', 'TODO lezione', 'TODO lesson', 'TODO lecziun'),
    cards: (t) => [
      { kind: 'explain', said: t.say('${s.id}.lesson.explain') },
      { kind: 'example', generator: '${s.id}.basic', level: 0, seed: 'lesson' },
      { kind: 'practice', generator: '${s.id}.basic', level: 0, said: t.say('${s.id}.lesson.practice') },
    ],
  }),`,
  )
  return `/** Lessons (theory.md section 8). TODO at least one per skill, two variants for the key skill. */
import { defineLesson, localized } from '@openmathesis/pack-sdk'

export const lessons = [
${lessons.join('\n')}
]
`
}

function summaryFile(topic: TopicDef): string {
  return `/** Theory to look at for ${topic.id} (PLAN.md section 12). TODO 8–14 blocks, every skill. */
import { defineSummary } from '@openmathesis/pack-sdk'

const K = '${topic.id}.summary'

export const summary = defineSummary({
  topic: '${topic.id}',
  blocks: (t) => [
    { kind: 'heading', said: t.say(\`\${K}.h-main\`) },
    { kind: 'text', said: t.say(\`\${K}.main\`) },
  ],
})
`
}

function usesFile(topic: TopicDef): string {
  return `/** "Wozu?" cards of ${topic.id} (theory.md section 11). TODO an everyday and a trade card at least. */
import type { UseDef } from '@openmathesis/pack-sdk'

export const uses: UseDef[] = []
`
}

const CONTENT_FILE = `import { type TopicContent } from '../../src/lib.ts'
import { generators } from './generators.ts'
import { lessons } from './lessons.ts'
import { messages } from './messages.ts'
import { summary } from './summary.ts'
import { uses } from './uses.ts'

export const content: TopicContent = { generators, lessons, summary, uses, messages }
`

/** The skeleton files of a topic folder, by file name. */
export function scaffoldTopic(pack: PackDef, topicId: string): Record<string, string> {
  const topic = pack.topics.find((t) => t.id === topicId)
  if (!topic) throw new Error(`topic ${topicId} is not in the curriculum (add it there first)`)
  const skills = topic.skills.map((id) => {
    const skill = pack.skills.find((s) => s.id === id)
    if (!skill) throw new Error(`skill ${id} of ${topicId} is not in the curriculum`)
    return skill
  })
  if (pack.generators.some((g) => skills.some((s) => s.id === g.skill))) {
    throw new Error(`${topicId} already has generators`)
  }
  return {
    'generators.ts': generatorFile(topic, skills),
    'messages.ts': messagesFile(topic, skills),
    'lessons.ts': lessonsFile(skills),
    'summary.ts': summaryFile(topic),
    'uses.ts': usesFile(topic),
    'content.ts': CONTENT_FILE,
  }
}

/** Generator ids of a topic (for `validate --topic`). */
export function topicGenerators(pack: PackDef, topicId: string): string[] {
  const topic = pack.topics.find((t) => t.id === topicId || topicFolder(t.id) === topicId)
  if (!topic) throw new Error(`unknown topic ${topicId}`)
  return pack.generators.filter((g) => topic.skills.includes(g.skill)).map((g) => g.id)
}
