/** The pack itself, its areas, skills (with the prerequisite graph), topics and messages. */
import { LOCALES } from '@openmathesis/core'
import {
  AREA_ID,
  checkMessages,
  DOTTED_ID,
  LANG_TAG,
  PACK_ID,
  PACK_VERSION,
  TOPIC_ICONS,
  type CardDef,
  type SkillDef,
} from '@openmathesis/pack-sdk'
import type { Ctx } from './context.ts'
import { checkNames } from './said.ts'

export function checkCurriculum(ctx: Ctx) {
  checkPack(ctx)
  const areas = checkAreas(ctx)
  checkSkills(ctx)
  checkPrerequisiteCycles(ctx)
  checkTopics(ctx, areas)
  for (const problem of checkMessages(ctx.pack.messages, ctx.declared))
    ctx.c.error('messages', problem)
}

function checkPack(ctx: Ctx) {
  const { pack, c } = ctx
  const P = `pack ${pack.id}`
  if (!PACK_ID.test(pack.id)) c.error(P, 'id must be 2–40 lowercase letters, digits and hyphens')
  if (!PACK_VERSION.test(pack.version)) c.error(P, 'version must be x.y.z')
  checkNames(ctx, P, pack.names)
  if (pack.locales !== undefined) {
    const list: unknown = pack.locales
    if (
      !Array.isArray(list) ||
      list.length === 0 ||
      !list.every((l) => (LOCALES as readonly unknown[]).includes(l)) ||
      new Set(list).size !== list.length
    )
      c.error(P, `locales must be distinct app locales (${LOCALES.join(', ')})`)
  }
  if (pack.language !== undefined && !LANG_TAG.test(String(pack.language?.lang)))
    c.error(P, 'language.lang must be a language tag such as nl-NL')
}

/** The area ids a topic may name: the pack's own and its base packs'. */
function checkAreas(ctx: Ctx): ReadonlySet<string> {
  const { c } = ctx
  const areaIds = new Set<string>(ctx.base.flatMap((b) => b.areas.map((a) => a.id)))
  const own = new Set<string>()
  for (const area of ctx.pack.areas) {
    if (own.has(area.id)) c.error(`area ${area.id}`, 'duplicate id')
    if (!AREA_ID.test(area.id))
      c.error(`area ${area.id}`, 'id must be lowercase letters, digits and hyphens')
    own.add(area.id)
    areaIds.add(area.id)
    checkNames(ctx, `area ${area.id}`, area.names)
  }
  return areaIds
}

function checkSkills(ctx: Ctx) {
  const { c, skills, topics } = ctx
  const baseSkillIds = new Set(ctx.base.flatMap((b) => b.skills.map((s) => s.id)))
  const seenIndexes = new Map<number, string>()
  const seenSkills = new Set<string>()
  for (const skill of ctx.pack.skills) {
    const W = `skill ${skill.id}`
    if (seenSkills.has(skill.id)) c.error(W, 'duplicate id')
    if (baseSkillIds.has(skill.id)) c.error(W, 'id is already used by a pack this one builds on')
    seenSkills.add(skill.id)
    if (!DOTTED_ID.test(skill.id)) c.error(W, 'id must be dotted lowercase words')
    if (!Number.isInteger(skill.index) || skill.index < 0)
      c.error(W, 'index must be a natural number')
    const other = seenIndexes.get(skill.index)
    if (other) c.error(W, `index ${skill.index} is also used by ${other}`)
    seenIndexes.set(skill.index, skill.id)
    checkNames(ctx, W, skill.names)
    const topic = topics.get(skill.topic)
    if (!topic) c.error(W, `unknown topic ${skill.topic}`)
    else if (!topic.skills.includes(skill.id)) c.error(W, `not listed in topic ${topic.id}`)
    if (!(skill.year >= 1 && skill.year < 14)) c.error(W, 'year must be between 1.0 and 13.9')
    for (const p of skill.prerequisites) {
      const pre = skills.get(p)
      if (!pre) c.error(W, `unknown prerequisite ${p}`)
      else if (pre.year > skill.year)
        c.warn(W, `prerequisite ${p} is taught later (year ${pre.year})`)
    }
    if (skill.follows) checkFollows(ctx, W, skill)
  }
}

/** Writing follows recognising (`SkillDef.follows`): a fact skill after a prerequisite deck's cards. */
function checkFollows(ctx: Ctx, W: string, skill: SkillDef) {
  const { c, skills } = ctx
  const f = skill.follows!
  if (skill.kind !== 'fact') c.error(W, 'follows: only a fact skill follows the cards of another')
  if (!skill.prerequisites.includes(f.skill))
    c.error(W, `follows ${f.skill}, which is not one of its prerequisites`)
  const followed = skills.get(f.skill)
  if (followed && followed.kind !== 'fact')
    c.error(W, `follows ${f.skill}, which is not a fact skill`)
  const cards = (ctx.pack.decks ?? [])
    .filter((d) => d.skill === f.skill)
    .flatMap((d) => {
      const list: readonly CardDef[] = Array.isArray(d.cards) ? d.cards : []
      return list
    })
  if (!cards.some((card) => card.id.startsWith(f.cardPrefix)))
    c.error(W, `follows ${f.skill}, but none of its cards starts with "${f.cardPrefix}"`)
}

/** The prerequisite graph must be acyclic. */
function checkPrerequisiteCycles(ctx: Ctx) {
  const { c, skills } = ctx
  const state = new Map<string, 'visiting' | 'done'>()
  const visit = (id: string, path: string[]): void => {
    if (state.get(id) === 'done') return
    if (state.get(id) === 'visiting') {
      c.error(`skill ${id}`, `prerequisite cycle: ${[...path, id].join(' → ')}`)
      return
    }
    state.set(id, 'visiting')
    for (const p of skills.get(id)?.prerequisites ?? []) if (skills.has(p)) visit(p, [...path, id])
    state.set(id, 'done')
  }
  for (const id of skills.keys()) visit(id, [])
}

function checkTopics(ctx: Ctx, areas: ReadonlySet<string>) {
  const { c, skills } = ctx
  const seenTopics = new Set<string>()
  for (const topic of ctx.pack.topics) {
    const W = `topic ${topic.id}`
    if (seenTopics.has(topic.id)) c.error(W, 'duplicate id')
    if (!DOTTED_ID.test(topic.id)) c.error(W, 'id must be dotted lowercase words')
    seenTopics.add(topic.id)
    checkNames(ctx, W, topic.names)
    if (!(TOPIC_ICONS as readonly string[]).includes(topic.icon)) {
      c.error(W, `unknown icon ${String(topic.icon)} (see TOPIC_ICONS)`)
    }
    if (!areas.has(topic.area)) c.error(W, `unknown area ${topic.area}`)
    const [first, last] = topic.years
    if (!(first >= 1 && first <= last && last <= 13))
      c.error(W, 'years must be [first, last] within 1–13')
    if (topic.skills.length === 0) c.error(W, 'has no skills')
    for (const id of topic.skills) {
      const skill = skills.get(id)
      if (!skill) c.error(W, `unknown skill ${id}`)
      else if (skill.topic !== topic.id) c.error(W, `skill ${id} belongs to topic ${skill.topic}`)
    }
  }
}
