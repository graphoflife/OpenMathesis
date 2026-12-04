/**
 * The feed scheduler (PLAN.md 8.3, 8.4, 8.9): each next item comes from a
 * slot (learn, mix, confidence, stretch), then a skill inside the slot by
 * softmax, then the level whose predicted success is closest to the target,
 * with jitter. Rhythm rules and goals override the slot draw.
 *
 * Pure: the caller passes the learner state, the session state, the time and
 * a seeded RNG; `nextItem` returns a choice and `afterAttempt` the new session.
 */
import type { Rng } from '@openmathesis/core'
import {
  AHEAD_PENALTY_PER_YEAR,
  BREAK_HINT_MINUTES,
  DEFAULT_DAYS_PER_WEEK,
  DEFAULT_ROUND_ITEMS,
  DEFAULT_SESSION_MINUTES,
  FAILS_FOR_EASIER,
  FAILS_FOR_LESSON,
  FATIGUE_DROP,
  FATIGUE_MIN_MINUTES,
  GOAL_REVISION_DAYS,
  ITEMS_PER_SKILL,
  LEVEL_TEMPERATURE,
  MIX_SHARE_MAX,
  MIX_SHARE_MIN,
  NEW_SKILL_BLOCK,
  SAME_FORMAT_MAX,
  SECURE_P,
  SKILL_TEMPERATURE,
  SLOT_SHARES,
  SPINE_WEIGHT_PER_YEAR,
  STARTED_BONUS,
  TARGET_AFTER_FAIL,
  TARGET_CLOSING,
  TARGET_CONFIDENCE,
  TARGET_STRETCH,
  TWIN_LATER_ITEMS,
  type Slot,
} from './config.ts'
import { ancestors } from './curriculum.ts'
import { factDue, factKey } from './facts.ts'
import { goalSkills, openGoals } from './learner.ts'
import { pTop, predictAt, satisfiedSet, skillLevel, thetaOf } from './model.ts'
import { isDue } from './review.ts'
import { targetP } from './traits.ts'
import type {
  Attempt,
  Choice,
  ChoiceReason,
  Curriculum,
  EngineContext,
  Goal,
  LearnerState,
  Level,
  SessionItem,
  SessionPlan,
  SessionState,
  Twin,
} from './types.ts'

const MS_PER_MINUTE = 60_000
/** Items a typical session holds, for goal pacing. */
const ITEMS_PER_SESSION = 20

// Session lifecycle ----------------------------------------------------------------------------

export function startSession(
  curriculum: Curriculum,
  learner: LearnerState,
  plan: SessionPlan,
  ctx: EngineContext,
): SessionState {
  const before: Record<string, Level> = {}
  for (const id of curriculum.skillOrder)
    before[id] = skillLevel(curriculum, learner, id, ctx).level
  const scope = scopeOf(curriculum, plan)
  return {
    plan,
    started: ctx.now,
    day: ctx.day,
    items: [],
    parked: [],
    misses: {},
    twins: [],
    carried: learner.twins.filter(
      (t) => curriculum.generators.has(t.generator) && (!scope || scope.has(t.skill)),
    ),
    over: false,
    before,
    breakHints: 0,
    fatigueHint: false,
  }
}

/** The next item is the session's last (an easy one). */
export function isClosing(session: SessionState, now: number): boolean {
  const { plan } = session
  if (plan.mode === 'timed') {
    return now - session.started >= (plan.minutes ?? DEFAULT_SESSION_MINUTES) * MS_PER_MINUTE
  }
  if (plan.mode === 'rounds') return session.items.length >= (plan.items ?? DEFAULT_ROUND_ITEMS) - 1
  return false
}

/** Share of the session done, for the progress ring (no countdown). Endless: undefined. */
export function sessionProgress(session: SessionState, now: number): number | undefined {
  const { plan } = session
  if (plan.mode === 'timed') {
    const total = (plan.minutes ?? DEFAULT_SESSION_MINUTES) * MS_PER_MINUTE
    return Math.min(1, (now - session.started) / total)
  }
  if (plan.mode === 'rounds') return session.items.length / (plan.items ?? DEFAULT_ROUND_ITEMS)
  return undefined
}

function scopeOf(curriculum: Curriculum, plan: SessionPlan): Set<string> | undefined {
  if (!plan.topic && !plan.skills) return undefined
  const scope = new Set<string>(plan.skills ?? [])
  if (plan.topic) for (const id of curriculum.topics.get(plan.topic)?.skills ?? []) scope.add(id)
  return scope
}

// Helpers -----------------------------------------------------------------------------------------

interface Scored {
  readonly skill: string
  readonly score: number
}

function softmaxPick(rng: Rng, items: readonly Scored[], temperature: number): string {
  const max = Math.max(...items.map((i) => i.score))
  return rng.weighted(items.map((i) => [i.skill, Math.exp((i.score - max) / temperature)] as const))
}

function trailingFailures(items: readonly SessionItem[]): number {
  let n = 0
  for (let i = items.length - 1; i >= 0 && items[i]!.s < 1; i--) n++
  return n
}

/** Practice days per week from the last four weeks; a default until two weeks are known. */
export function daysPerWeek(learner: LearnerState, day: number): number {
  const recent = learner.days.filter((d) => d > day - 28)
  if (learner.days.length === 0 || day - learner.days[0]! < 14) return DEFAULT_DAYS_PER_WEEK
  return Math.max(1, (recent.length / Math.min(28, day - learner.days[0]!)) * 7)
}

function hasDueFact(learner: LearnerState, skill: string, now: number): boolean {
  const prefix = factKey(skill, '')
  for (const [key, fact] of Object.entries(learner.facts)) {
    if (key.startsWith(prefix) && factDue(fact, now)) return true
  }
  return false
}

/** Due for review: a mastered skill on its ladder, or a fact skill with due facts. */
export function isReviewDue(
  curriculum: Curriculum,
  learner: LearnerState,
  skill: string,
  ctx: EngineContext,
): boolean {
  const st = learner.skills[skill]
  if (isDue(st?.review, ctx.day)) return true
  return curriculum.skills.get(skill)?.kind === 'fact' && hasDueFact(learner, skill, ctx.now)
}

// Candidates per slot --------------------------------------------------------------------------

interface Pools {
  readonly allowed: readonly string[]
  readonly satisfied: ReadonlySet<string>
}

/** Frontier skills: prerequisites satisfied, skill not mastered and not already known. */
export function learnCandidates(
  curriculum: Curriculum,
  learner: LearnerState,
  ctx: EngineContext,
  pools: Pools,
): Scored[] {
  const found: { skill: string; year: number; started: boolean }[] = []
  for (const id of pools.allowed) {
    const info = curriculum.skills.get(id)!
    const st = learner.skills[id]
    if (st?.review) continue
    const started = (st?.practice ?? 0) > 0
    if (!started && pTop(curriculum, learner, id, ctx) >= SECURE_P) continue
    if (!info.prerequisites.every((p) => pools.satisfied.has(p))) continue
    found.push({ skill: id, year: info.year, started })
  }
  if (!found.length) return []
  const minYear = Math.min(...found.map((f) => f.year))
  return found.map((f) => ({
    skill: f.skill,
    score:
      -SPINE_WEIGHT_PER_YEAR * (f.year - minYear) +
      (f.started ? STARTED_BONUS : 0) -
      AHEAD_PENALTY_PER_YEAR * Math.max(0, f.year - (ctx.schoolYear + 1)),
  }))
}

function mixCandidates(
  curriculum: Curriculum,
  learner: LearnerState,
  ctx: EngineContext,
  pools: Pools,
  exclude: ReadonlySet<string>,
): { due: Scored[]; other: Scored[] } {
  const due: Scored[] = []
  const other: Scored[] = []
  for (const id of pools.allowed) {
    if (exclude.has(id)) continue
    const st = learner.skills[id]
    if (!st || (st.practice === 0 && !st.review)) continue
    const idle = Math.max(0, ctx.day - (st.lastDay ?? ctx.day))
    if (isReviewDue(curriculum, learner, id, ctx)) {
      const overdue = st.review ? Math.max(0, ctx.day - st.review.due) : 0
      due.push({ skill: id, score: Math.log1p(overdue) + (st.shaky ? 1 : 0) })
    } else {
      const p = pTop(curriculum, learner, id, ctx)
      other.push({ skill: id, score: (st.shaky ? 1.5 : 0) + 0.5 * Math.log1p(idle) - p })
    }
  }
  return { due, other }
}

function confidenceCandidates(
  curriculum: Curriculum,
  learner: LearnerState,
  ctx: EngineContext,
  pools: Pools,
  session: SessionState,
): Scored[] {
  const inSession = new Set(session.items.map((i) => i.skill))
  const found: Scored[] = []
  for (const id of pools.allowed) {
    const info = curriculum.skills.get(id)!
    const theta = thetaOf(curriculum, learner, id, ctx).theta
    const easiest = Math.max(...info.generators.map((g) => predictAt(curriculum, theta, g, 0)))
    if (!pools.satisfied.has(id) && easiest < 0.85) continue
    const st = learner.skills[id]
    found.push({
      skill: id,
      score: (inSession.has(id) ? 0.5 : 0) + ((st?.attempts ?? 0) > 0 ? 0.5 : 0) + easiest,
    })
  }
  return found
}

function stretchCandidates(
  curriculum: Curriculum,
  learner: LearnerState,
  ctx: EngineContext,
  pools: Pools,
  learn: ReadonlySet<string>,
): Scored[] {
  const found: Scored[] = []
  for (const id of pools.allowed) {
    if (learn.has(id)) continue
    const info = curriculum.skills.get(id)!
    const st = learner.skills[id]
    const p = pTop(curriculum, learner, id, ctx)
    const { source } = thetaOf(curriculum, learner, id, ctx)
    // Probe what calibration only inferred.
    if ((st?.attempts ?? 0) === 0 && source === 'inferred' && p >= 0.3 && p <= 0.92) {
      found.push({ skill: id, score: 0 })
      continue
    }
    // A look at something new: half of the prerequisites are there.
    if (st?.review || pools.satisfied.has(id)) continue
    const pre = info.prerequisites
    const ok = pre.filter((x) => pools.satisfied.has(x)).length
    if (pre.length > 0 && ok * 2 >= pre.length && info.year <= ctx.schoolYear + 1.5) {
      found.push({ skill: id, score: -0.5 })
    }
  }
  return found
}

// Goals (8.9) ----------------------------------------------------------------------------------

export interface GoalStatus {
  readonly goal: Goal
  readonly skills: readonly string[]
  /** Skills that are secure or mastered from the student's own attempts. */
  readonly met: readonly string[]
  /** Items estimated to make every skill secure. */
  readonly need: number
  /** need ÷ items expected until the due day; above 1 the goal is behind. */
  readonly pressure: number
}

export function goalStatus(
  curriculum: Curriculum,
  learner: LearnerState,
  goal: Goal,
  ctx: EngineContext,
): GoalStatus {
  const skills = goalSkills(curriculum, goal)
  const met: string[] = []
  let need = 0
  for (const id of skills) {
    const { level, inferred, p } = skillLevel(curriculum, learner, id, ctx)
    const secure = level === 'secure' || level === 'mastered'
    if (secure && !inferred) met.push(id)
    else if (secure) need += 0.3 * ITEMS_PER_SKILL
    else need += ITEMS_PER_SKILL * Math.min(1, Math.max(0.15, (SECURE_P - p) / SECURE_P + 0.15))
  }
  const daysLeft = Math.max(1, goal.due - ctx.day + 1)
  const practiceDays = Math.max(1, (daysLeft * daysPerWeek(learner, ctx.day)) / 7)
  return { goal, skills, met, need, pressure: need / (practiceDays * ITEMS_PER_SESSION) }
}

interface GoalPick {
  readonly goal: Goal
  readonly share: number
  readonly candidates: Scored[]
  readonly revision: boolean
}

function goalPick(
  curriculum: Curriculum,
  learner: LearnerState,
  ctx: EngineContext,
  pools: Pools,
): GoalPick | undefined {
  let best: GoalPick | undefined
  let bestPressure = -1
  const allowed = new Set(pools.allowed)
  for (const goal of openGoals(learner, ctx.day)) {
    const status = goalStatus(curriculum, learner, goal, ctx)
    const met = new Set(status.met)
    const unmet = status.skills.filter((id) => !met.has(id) && allowed.has(id))
    let candidates: Scored[]
    let revision = false
    let share: number
    if (unmet.length) {
      // Unmet goal skills whose prerequisites are there; otherwise the frontier toward them.
      const frontier = new Set<string>()
      for (const id of unmet) {
        const info = curriculum.skills.get(id)!
        if (info.prerequisites.every((p) => pools.satisfied.has(p))) frontier.add(id)
        else {
          for (const a of ancestors(curriculum, id)) {
            const ai = curriculum.skills.get(a)!
            if (
              allowed.has(a) &&
              !pools.satisfied.has(a) &&
              ai.prerequisites.every((p) => pools.satisfied.has(p))
            ) {
              frontier.add(a)
            }
          }
        }
      }
      candidates = [...frontier].map((id) => ({
        skill: id,
        score: -SPINE_WEIGHT_PER_YEAR * curriculum.skills.get(id)!.year,
      }))
      share = Math.min(1 - MIX_SHARE_MIN, Math.max(0.25, 1.5 * status.pressure))
    } else if (goal.due - ctx.day < GOAL_REVISION_DAYS) {
      revision = true
      candidates = status.skills
        .filter((id) => allowed.has(id))
        .map((id) => ({ skill: id, score: 0 }))
      share = 0.3
    } else continue
    if (candidates.length && status.pressure > bestPressure) {
      best = { goal, share, candidates, revision }
      bestPressure = status.pressure
    }
  }
  return best
}

// Level choice --------------------------------------------------------------------------------

function chooseLevel(
  curriculum: Curriculum,
  learner: LearnerState,
  skill: string,
  target: number,
  ctx: EngineContext,
  rng: Rng,
  blockedFormat: string | undefined,
): { generator: string; level: number; p: number } {
  const info = curriculum.skills.get(skill)!
  const theta = thetaOf(curriculum, learner, skill, ctx).theta
  let gens = info.generators
  if (blockedFormat) {
    const other = gens.filter((g) => curriculum.generators.get(g)!.format !== blockedFormat)
    if (other.length) gens = other
  }
  const options: { generator: string; level: number; p: number }[] = []
  for (const g of gens) {
    const levels = curriculum.generators.get(g)!.levels
    for (let level = 0; level < levels.length; level++) {
      options.push({ generator: g, level, p: predictAt(curriculum, theta, g, level) })
    }
  }
  const max = Math.max(...options.map((o) => -Math.abs(o.p - target)))
  const picked = rng.weighted(
    options.map(
      (o, i) => [i, Math.exp((-Math.abs(o.p - target) - max) / LEVEL_TEMPERATURE)] as const,
    ),
  )
  return options[picked]!
}

// The next item --------------------------------------------------------------------------------

function choice(
  curriculum: Curriculum,
  learner: LearnerState,
  skill: string,
  slot: Slot,
  reason: ChoiceReason,
  target: number,
  ctx: EngineContext,
  rng: Rng,
  blockedFormat: string | undefined,
  extra: Partial<Choice> = {},
): Choice {
  const picked = chooseLevel(curriculum, learner, skill, target, ctx, rng, blockedFormat)
  return { skill, slot, reason, ...picked, ...extra }
}

function twinChoice(
  curriculum: Curriculum,
  learner: LearnerState,
  twin: Twin,
  slot: Slot,
  ctx: EngineContext,
): Choice {
  // Same generator and level, new numbers; a level easier when even that is unlikely.
  const theta = thetaOf(curriculum, learner, twin.skill, ctx).theta
  let level = twin.level
  while (level > 0 && predictAt(curriculum, theta, twin.generator, level) < 0.5) level--
  const p = predictAt(curriculum, theta, twin.generator, level)
  return {
    skill: twin.skill,
    generator: twin.generator,
    level,
    slot,
    reason: 'twin',
    p,
    twin: true,
  }
}

/**
 * The next item of a session. Undefined only when the scope holds no
 * practicable skill.
 */
export function nextItem(
  curriculum: Curriculum,
  learner: LearnerState,
  session: SessionState,
  ctx: EngineContext,
  rng: Rng,
): Choice | undefined {
  const scope = scopeOf(curriculum, session.plan)
  const parked = new Set(session.parked)
  const allowed = curriculum.skillOrder.filter(
    (id) =>
      curriculum.skills.get(id)!.generators.length > 0 &&
      !parked.has(id) &&
      (!scope || scope.has(id)),
  )
  if (!allowed.length) return undefined
  const pools: Pools = { allowed, satisfied: satisfiedSet(curriculum, learner, ctx) }
  const items = session.items
  const last = items.at(-1)
  const fails = trailingFailures(items)
  const pStar = targetP(learner.traits, ctx.schoolYear)
  const target = fails >= 1 ? Math.max(pStar, TARGET_AFTER_FAIL) : pStar

  // Format rule: no more than SAME_FORMAT_MAX in a row with one input format.
  const recentFormats = items.slice(-SAME_FORMAT_MAX).map((i) => i.format)
  const blockedFormat =
    recentFormats.length === SAME_FORMAT_MAX && recentFormats.every((f) => f === recentFormats[0])
      ? recentFormats[0]
      : undefined
  const formatOk = (skill: string) =>
    !blockedFormat ||
    curriculum.skills
      .get(skill)!
      .generators.some((g) => curriculum.generators.get(g)!.format !== blockedFormat)
  const respectFormat = (list: Scored[]) => {
    const ok = list.filter((c) => formatOk(c.skill))
    return ok.length ? ok : list
  }
  const make = (
    skill: string,
    slot: Slot,
    reason: ChoiceReason,
    t: number,
    extra?: Partial<Choice>,
  ) => choice(curriculum, learner, skill, slot, reason, t, ctx, rng, blockedFormat, extra)

  const confidence = () => confidenceCandidates(curriculum, learner, ctx, pools, session)

  // 1. The last item of the session is an easy one.
  if (isClosing(session, ctx.now)) {
    const pool = confidence()
    const list = pool.length ? pool : allowed.map((skill) => ({ skill, score: 0 }))
    const skill = softmaxPick(rng, respectFormat(list), SKILL_TEMPERATURE)
    return make(skill, 'confidence', 'closing', TARGET_CLOSING, { closing: true })
  }

  // 2. After a viewed solution, a twin at once.
  if (last && last.solution && !last.twin && !parked.has(last.skill)) {
    return twinChoice(curriculum, learner, last, last.slot, ctx)
  }

  // 3. Twins waiting from earlier in the session.
  const waiting = session.twins.find((t) => t.after <= items.length && !parked.has(t.skill))
  if (waiting && fails === 0) return twinChoice(curriculum, learner, waiting, 'mix', ctx)

  // 4. After two failures in a row: something easier, preferably a prerequisite of the failed skill.
  if (fails >= FAILS_FOR_EASIER && last) {
    const prereqs = new Set(curriculum.skills.get(last.skill)?.prerequisites ?? [])
    const pool = confidence().map((c) => ({
      skill: c.skill,
      score: c.score + (prereqs.has(c.skill) ? 1.5 : 0) + (c.skill === last.skill ? 0.5 : 0),
    }))
    if (pool.length) {
      const skill = softmaxPick(rng, respectFormat(pool), SKILL_TEMPERATURE)
      return make(skill, 'confidence', 'easier', TARGET_CONFIDENCE)
    }
  }

  // 5. A new skill is practised in a short block first.
  const block = session.block
  if (block && block.left > 0 && allowed.includes(block.skill)) {
    return make(block.skill, 'learn', 'block', target)
  }

  // 6. Sessions start with something the student can do.
  if (items.length === 0) {
    const pool = confidence()
    if (pool.length) {
      return make(
        softmaxPick(rng, pool, SKILL_TEMPERATURE),
        'confidence',
        'start',
        TARGET_CONFIDENCE,
      )
    }
  }

  // 7. Goals with a due day take their share.
  const goal = goalPick(curriculum, learner, ctx, pools)
  if (goal && rng.chance(goal.share)) {
    const pool = respectFormat(
      goal.candidates.filter((c) => c.skill !== last?.skill || !goal.revision),
    )
    if (pool.length) {
      const skill = softmaxPick(rng, pool, SKILL_TEMPERATURE)
      const st = learner.skills[skill]
      return make(skill, goal.revision ? 'mix' : 'learn', 'goal', target, {
        goal: goal.goal.id,
        ...(!goal.revision && (st?.practice ?? 0) === 0 && !block ? { startsBlock: true } : {}),
      })
    }
  }

  // 8. The slot draw.
  const learn = learnCandidates(curriculum, learner, ctx, pools)
  const exclude = new Set([last?.skill, block?.skill].filter((x): x is string => !!x))
  const mix = mixCandidates(curriculum, learner, ctx, pools, exclude)
  const carried = session.carried.find((t) => allowed.includes(t.skill))
  const lists: Record<Slot, Scored[]> = {
    learn: respectFormat(learn),
    mix: respectFormat(mix.due.length ? mix.due : mix.other),
    confidence: respectFormat(confidence()),
    stretch: respectFormat(
      stretchCandidates(curriculum, learner, ctx, pools, new Set(learn.map((l) => l.skill))),
    ),
  }
  const mixShare = Math.min(MIX_SHARE_MAX, SLOT_SHARES.mix + 0.05 * mix.due.length)
  const shares: Record<Slot, number> = {
    learn: Math.max(0, SLOT_SHARES.learn - (mixShare - SLOT_SHARES.mix)),
    mix: mixShare,
    confidence: SLOT_SHARES.confidence,
    stretch: SLOT_SHARES.stretch,
  }
  let slots = (Object.keys(shares) as Slot[]).filter(
    (s) => shares[s] > 0 && (lists[s].length > 0 || (s === 'mix' && carried)),
  )
  // The format rule first picks among slots that offer another format.
  if (blockedFormat) {
    const withOther = slots.filter((s) => lists[s].some((c) => formatOk(c.skill)))
    if (withOther.length) slots = withOther
  }
  if (!slots.length) {
    const skill = softmaxPick(
      rng,
      allowed.map((s) => ({ skill: s, score: 0 })),
      SKILL_TEMPERATURE,
    )
    return make(skill, 'confidence', 'fallback', target)
  }
  const slot = rng.weighted(slots.map((s) => [s, shares[s]] as const))
  if (slot === 'mix' && carried) return twinChoice(curriculum, learner, carried, 'mix', ctx)
  const skill = softmaxPick(rng, lists[slot], SKILL_TEMPERATURE)
  const slotTarget =
    slot === 'confidence'
      ? TARGET_CONFIDENCE
      : slot === 'stretch'
        ? Math.min(target, TARGET_STRETCH)
        : target
  const st = learner.skills[skill]
  const reason: ChoiceReason = slot === 'mix' && mix.due.length ? 'review' : 'slot'
  return make(skill, slot, reason, slotTarget, {
    ...(slot === 'learn' && (st?.practice ?? 0) === 0 ? { startsBlock: true } : {}),
  })
}

// After an attempt ------------------------------------------------------------------------------

export interface SessionStep {
  readonly session: SessionState
  /** Three misses on this skill: offer its lesson; the skill is parked for the session. */
  readonly offerLesson?: string
  /** A gentle, non-blocking break hint. */
  readonly suggestBreak?: 'time' | 'tired'
}

export function afterAttempt(
  curriculum: Curriculum,
  session: SessionState,
  picked: Choice,
  attempt: Attempt,
  s: number,
): SessionStep {
  const format = attempt.format ?? curriculum.generators.get(attempt.generator)?.format ?? 'number'
  const item: SessionItem = {
    skill: attempt.skill,
    generator: attempt.generator,
    level: attempt.level,
    slot: picked.slot,
    format,
    s,
    solution: attempt.solution || attempt.result === 'missed',
    twin: picked.twin === true,
    closing: picked.closing === true,
    at: attempt.at,
  }
  const items = [...session.items, item]

  // Block on a new skill.
  let block = session.block
  if (picked.startsBlock) block = { skill: picked.skill, left: NEW_SKILL_BLOCK - 1 }
  else if (block && picked.skill === block.skill && picked.reason === 'block') {
    block = { ...block, left: block.left - 1 }
  }
  if (block && (block.left <= 0 || trailingFailures(items) >= FAILS_FOR_EASIER)) block = undefined

  // Misses and parking.
  const misses = { ...session.misses }
  let parked = session.parked
  let offerLesson: string | undefined
  if (s <= 0) {
    misses[attempt.skill] = (misses[attempt.skill] ?? 0) + 1
    if (misses[attempt.skill] === FAILS_FOR_LESSON) {
      parked = [...parked, attempt.skill]
      offerLesson = attempt.skill
      if (block?.skill === attempt.skill) block = undefined
    }
  }

  // Twins: served ones leave the queues; a viewed solution queues a later twin.
  let twins = session.twins
  let carried = session.carried
  if (picked.twin) {
    const i = twins.findIndex((t) => t.skill === picked.skill && t.generator === picked.generator)
    if (i >= 0 && twins[i]!.after <= session.items.length) twins = twins.filter((_, j) => j !== i)
    else {
      const k = carried.findIndex(
        (t) => t.skill === picked.skill && t.generator === picked.generator,
      )
      if (k >= 0 && picked.slot === 'mix') carried = carried.filter((_, j) => j !== k)
    }
  }
  if (item.solution && !item.twin) {
    twins = [
      ...twins,
      {
        skill: item.skill,
        generator: item.generator,
        level: item.level,
        after: items.length + 1 + TWIN_LATER_ITEMS,
      },
    ]
  }

  // Break hints: every BREAK_HINT_MINUTES in endless mode; once when accuracy drops late.
  const minutes = (attempt.at - session.started) / MS_PER_MINUTE
  let suggestBreak: SessionStep['suggestBreak']
  let breakHints = session.breakHints
  if (session.plan.mode === 'endless' && minutes >= (breakHints + 1) * BREAK_HINT_MINUTES) {
    breakHints++
    suggestBreak = 'time'
  }
  let fatigueHint = session.fatigueHint
  if (!fatigueHint && minutes >= FATIGUE_MIN_MINUTES && items.length >= 12) {
    const accuracy = (list: readonly SessionItem[]) =>
      list.filter((i) => i.s >= 1).length / Math.max(1, list.length)
    if (accuracy(items.slice(0, 6)) - accuracy(items.slice(-6)) >= FATIGUE_DROP) {
      fatigueHint = true
      suggestBreak ??= 'tired'
    }
  }

  return {
    session: {
      ...session,
      items,
      ...(block ? { block } : { block: undefined }),
      misses,
      parked,
      twins,
      carried,
      over: session.over || item.closing,
      breakHints,
      fatigueHint,
    },
    ...(offerLesson ? { offerLesson } : {}),
    ...(suggestBreak ? { suggestBreak } : {}),
  }
}
