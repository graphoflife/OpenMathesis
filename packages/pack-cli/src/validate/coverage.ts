/**
 * What a pack does not have yet (PLAN.md section 12): a lesson for a skill
 * with a generator; a summary and uses cards for a topic with generators; and
 * messages nothing reads.
 */
import type { Ctx } from './context.ts'

export function checkCoverage(
  ctx: Ctx,
  withGenerator: ReadonlySet<string>,
  withLesson: ReadonlySet<string>,
) {
  const { c, pack } = ctx
  for (const gen of pack.generators) {
    if (!withLesson.has(gen.skill))
      c.missing('warning', `skill ${gen.skill}`, 'has a generator but no lesson')
  }
  if (ctx.only) return
  const summaryTopics = new Set((pack.summaries ?? []).map((s) => s.topic))
  const usesByTopic = new Map<string, Set<string>>()
  for (const use of pack.uses ?? []) {
    const kinds = usesByTopic.get(use.topic) ?? new Set<string>()
    kinds.add(use.perspective)
    usesByTopic.set(use.topic, kinds)
  }
  // Summaries and uses come with the topic's generators (PLAN.md section 12).
  for (const topic of pack.topics) {
    if (!topic.skills.some((id) => withGenerator.has(id))) continue
    const W = `topic ${topic.id}`
    if (!summaryTopics.has(topic.id)) c.missing('warning', W, 'has no summary')
    const kinds = usesByTopic.get(topic.id)
    if (!kinds) c.warn(W, 'has no uses cards')
    else {
      if (!kinds.has('everyday')) c.warn(W, 'has no everyday uses card')
      if (!kinds.has('trade')) c.warn(W, 'has no trade uses card')
    }
  }
  for (const key of ctx.options.unusedMessages === false
    ? []
    : Object.keys(pack.messages[ctx.locales[0] ?? 'de-CH'])) {
    if (!ctx.usedMessages.has(key)) c.missing('warning', 'messages', `"${key}" is never used`)
  }
}
