/**
 * The curriculum as the engine sees it: skills with their prerequisite graph,
 * topics, areas and the difficulty ladder of every generator. Built once from
 * the packs.
 */
import {
  createToolkit,
  generateInstance,
  type LevelDef,
  type PackDef,
  type SkillDef,
  type TopicDef,
} from '@openmathesis/pack-sdk'
import type {
  AreaInfo,
  Curriculum,
  GeneratorInfo,
  LevelInfo,
  SkillInfo,
  TopicInfo,
} from './types.ts'

export interface CurriculumInput {
  readonly areas: readonly { readonly id: string }[]
  readonly topics: readonly TopicDef[]
  readonly skills: readonly SkillDef[]
  readonly generators: readonly GeneratorInfo[]
}

/** Index of the top core level: the hardest level not marked extended (or the hardest of all). */
export function topCoreIndex(levels: readonly LevelInfo[]): number {
  for (let i = levels.length - 1; i >= 0; i--) if (!levels[i]!.extended) return i
  return levels.length - 1
}

/** Levels that count as "top" for mastery: the top core level, the one below it, and extended ones. */
export function isTopLevel(levels: readonly LevelInfo[], level: number): boolean {
  return level >= topCoreIndex(levels) - 1
}

export function buildCurriculum(input: CurriculumInput): Curriculum {
  const topicOf = new Map(input.topics.map((t) => [t.id, t]))
  const generatorsBySkill = new Map<string, GeneratorInfo[]>()
  for (const g of input.generators) {
    const list = generatorsBySkill.get(g.skill) ?? []
    list.push(g)
    generatorsBySkill.set(g.skill, list)
  }
  const dependents = new Map<string, string[]>()
  for (const s of input.skills) {
    for (const p of s.prerequisites) {
      const list = dependents.get(p) ?? []
      list.push(s.id)
      dependents.set(p, list)
    }
  }

  // Curriculum order: topics by first year, then skills by year inside the topic.
  const topicsSorted = [...input.topics].sort(
    (a, b) => a.years[0] - b.years[0] || a.years[1] - b.years[1],
  )
  const topicRank = new Map(topicsSorted.map((t, i) => [t.id, i]))
  const skillsSorted = [...input.skills].sort(
    (a, b) => a.year - b.year || (topicRank.get(a.topic) ?? 0) - (topicRank.get(b.topic) ?? 0),
  )

  const skills = new Map<string, SkillInfo>()
  skillsSorted.forEach((s, order) => {
    const gens = generatorsBySkill.get(s.id) ?? []
    const bTop = gens.length ? Math.max(...gens.map((g) => g.levels[topCoreIndex(g.levels)]!.b)) : 0
    skills.set(s.id, {
      id: s.id,
      topic: s.topic,
      area: topicOf.get(s.topic)?.area ?? '',
      year: s.year,
      tier: s.tier,
      kind: s.kind,
      prerequisites: s.prerequisites.filter((p) => input.skills.some((x) => x.id === p)),
      dependents: dependents.get(s.id) ?? [],
      generators: gens.map((g) => g.id),
      bTop,
      order,
      puzzle: s.puzzle === true,
    })
  })

  const topics = new Map<string, TopicInfo>()
  topicsSorted.forEach((t, order) => {
    topics.set(t.id, {
      id: t.id,
      area: t.area,
      years: t.years,
      skills: t.skills.filter((id) => skills.has(id)),
      order,
    })
  })

  const areas = new Map<string, AreaInfo>()
  for (const a of input.areas) {
    areas.set(a.id, {
      id: a.id,
      topics: topicsSorted.filter((t) => t.area === a.id).map((t) => t.id),
    })
  }

  return {
    areas,
    topics,
    skills,
    generators: new Map(input.generators.map((g) => [g.id, g])),
    skillOrder: skillsSorted.map((s) => s.id),
  }
}

/**
 * The curriculum of one or more packs. The input format of each generator is
 * read from a sample problem at its first level (the format rule of 8.3 only
 * needs a typical value).
 */
export function curriculumFromPacks(packs: readonly PackDef[]): Curriculum {
  const generators: GeneratorInfo[] = []
  for (const pack of packs) {
    const t = createToolkit('en', pack.messages)
    for (const gen of pack.generators) {
      const sample = generateInstance(gen, 0, `format:${gen.id}`)
      const input = gen.render(sample.data, t).input
      generators.push({
        id: gen.id,
        skill: gen.skill,
        levels: (gen.levels as readonly LevelDef[]).map((l) => ({
          b: l.b,
          extended: l.extended === true,
        })),
        format: input.kind,
        ...(input.kind === 'choice' ? { choices: input.options.length } : {}),
        facts: typeof gen.fact === 'function',
      })
    }
  }
  return buildCurriculum({
    areas: packs.flatMap((p) => p.areas),
    topics: packs.flatMap((p) => p.topics),
    skills: packs.flatMap((p) => p.skills),
    generators,
  })
}

/** All prerequisites of a skill, transitively (not the skill itself). */
export function ancestors(curriculum: Curriculum, skill: string): Set<string> {
  const seen = new Set<string>()
  const stack = [...(curriculum.skills.get(skill)?.prerequisites ?? [])]
  while (stack.length) {
    const id = stack.pop()!
    if (seen.has(id)) continue
    seen.add(id)
    stack.push(...(curriculum.skills.get(id)?.prerequisites ?? []))
  }
  return seen
}

/** All skills that depend on a skill, transitively. */
export function descendants(curriculum: Curriculum, skill: string): Set<string> {
  const seen = new Set<string>()
  const stack = [...(curriculum.skills.get(skill)?.dependents ?? [])]
  while (stack.length) {
    const id = stack.pop()!
    if (seen.has(id)) continue
    seen.add(id)
    stack.push(...(curriculum.skills.get(id)?.dependents ?? []))
  }
  return seen
}

/**
 * The skill a misconception tag belongs to: tags are `<skill id>.<kebab>`, so
 * the longest skill id that prefixes the tag.
 */
export function skillOfTag(curriculum: Curriculum, tag: string): string | undefined {
  let best: string | undefined
  for (const id of curriculum.skills.keys()) {
    if (tag.startsWith(`${id}.`) && (!best || id.length > best.length)) best = id
  }
  return best
}

export function isPracticable(curriculum: Curriculum, skill: string): boolean {
  return (curriculum.skills.get(skill)?.generators.length ?? 0) > 0
}
