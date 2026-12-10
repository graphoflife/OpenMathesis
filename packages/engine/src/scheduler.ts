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
  EASIER_SURE_WEIGHT,
  FAILS_FOR_EASIER,
  FAILS_FOR_LESSON,
  FATIGUE_DROP,
  FATIGUE_MIN_MINUTES,
  GOAL_REVISION_DAYS,
  GOAL_CONFIRM_ITEMS,
  GOAL_LEARN_ITEMS,
  GOAL_SHARE_MIN,
  LEVEL_TEMPERATURE,
  MIX_EASIEST_P,
  REACHABLE_WEIGHT,
  ROUGH_FAILS,
  ROUGH_WINDOW,
  TARGET_ROUGH,
  RECOVER_MARGIN,
  MIX_SHARE_MAX,
  MIX_SHARE_MIN,
  PUZZLE_SCORE,
  NEW_SKILL_BLOCK,
  GAIN_PACING_MIN,
  SAME_FORMAT_MAX,
  SECURE_P,
  SKILL_TEMPERATURE,
  SLOT_SHARES,
  SPINE_WEIGHT_PER_YEAR,
  STARTED_BONUS,
  STEER_GAIN,
  STEER_RANGE,
  TARGET_AFTER_FAIL,
  TARGET_CLOSING,
  TARGET_CONFIDENCE,
  TARGET_EASIER,
  TARGET_STRETCH,
  TWIN_LATER_ITEMS,
  TWIN_MIN_P,
  TWIN_NOW_MIN_P,
  type Slot,
} from './config.ts'
import { ancestors } from './curriculum.ts'
import { factDue, factKey } from './facts.ts'
import { goalSkills, openGoals } from './learner.ts'
import {
  dueFact,
  earliestRelearn,
  factTarget,
  mayIntroduce,
  relearnAfter,
  waitingRelearn,
} from './words.ts'
import { areaContext, logit, pTop, predictAt, satisfiedSet, skillLevel, thetaOf } from './model.ts'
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
  FactState,
  Relearn,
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
    relearn: [],
    newFacts: 0,
    introduced: 0,
    introStreak: 0,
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
  target = 0.75,
): Scored[] {
  const found: {
    skill: string
    year: number
    started: boolean
    hardest: number
    easiest: number
    ahead: number
  }[] = []
  for (const id of pools.allowed) {
    const info = curriculum.skills.get(id)!
    const st = learner.skills[id]
    if (st?.review) continue
    const started = (st?.practice ?? 0) > 0
    if (!started && pTop(curriculum, learner, id, ctx) >= SECURE_P) continue
    if (!info.prerequisites.every((p) => pools.satisfied.has(p))) continue
    const theta = thetaOf(curriculum, learner, id, ctx).theta
    const hardest = Math.min(
      ...info.generators.map((g) =>
        predictAt(curriculum, theta, g, curriculum.generators.get(g)!.levels.length - 1),
      ),
    )
    const easiest = Math.max(...info.generators.map((g) => predictAt(curriculum, theta, g, 0)))
    // A free area (a subject with levels) has no school year to stay close to.
    const ahead = areaContext(ctx, info.area).free ? 0 : info.year - (ctx.schoolYear + 1)
    found.push({ skill: id, year: info.year, started, hardest, easiest, ahead })
  }
  if (!found.length) return []
  const minYear = Math.min(...found.map((f) => f.year))
  return found.map((f) => ({
    skill: f.skill,
    score:
      -SPINE_WEIGHT_PER_YEAR * (f.year - minYear) +
      (f.started ? STARTED_BONUS : 0) -
      AHEAD_PENALTY_PER_YEAR * Math.max(0, f.ahead) -
      // Prefer skills where the target is reachable: nearly mastered ones (even the hardest
      // level is easy) reach mastery through Mix; too hard ones (even the easiest level is
      // hard) wait until the student is ready.
      REACHABLE_WEIGHT * Math.max(0, f.hardest - target - 0.05) -
      REACHABLE_WEIGHT * Math.max(0, target - 0.05 - f.easiest),
  }))
}

function mixCandidates(
  curriculum: Curriculum,
  learner: LearnerState,
  ctx: EngineContext,
  pools: Pools,
  exclude: ReadonlySet<string>,
  target: number,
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
      // Interleave skills the student has met and can mostly do; weak ones belong in Learn.
      const theta = thetaOf(curriculum, learner, id, ctx).theta
      const gens = curriculum.skills.get(id)!.generators
      const easiest = Math.max(...gens.map((g) => predictAt(curriculum, theta, g, 0)))
      const hardest = Math.min(
        ...gens.map((g) =>
          predictAt(curriculum, theta, g, curriculum.generators.get(g)!.levels.length - 1),
        ),
      )
      other.push({
        skill: id,
        score:
          (st.shaky ? 1.5 : 0) +
          0.5 * Math.log1p(idle) -
          4 * Math.max(0, MIX_EASIEST_P - easiest) -
          (REACHABLE_WEIGHT / 2) * Math.max(0, hardest - target - 0.05),
      })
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
    // Prefer what the student has shown recently over what calibration only inferred.
    const shown =
      st && st.recent.length ? st.recent.reduce((a, b) => a + b, 0) / st.recent.length : 0
    found.push({
      skill: id,
      score: (inSession.has(id) ? 0.5 : 0) + 2 * shown + easiest,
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
  served: ReadonlySet<string>,
): Scored[] {
  const found: Scored[] = []
  for (const id of pools.allowed) {
    const info = curriculum.skills.get(id)!
    // A puzzle whose prerequisites are there, once per session, also when it is known.
    if (info.puzzle) {
      if (!served.has(id) && info.prerequisites.every((x) => pools.satisfied.has(x))) {
        found.push({ skill: id, score: PUZZLE_SCORE })
        continue
      }
    }
    if (learn.has(id)) continue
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
    if (
      pre.length > 0 &&
      ok * 2 >= pre.length &&
      (areaContext(ctx, info.area).free || info.year <= ctx.schoolYear + 1.5)
    ) {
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

/** Items a skill still needs to become secure from the student's own answers (8.9). */
export function itemsToSecure(
  curriculum: Curriculum,
  learner: LearnerState,
  skill: string,
  ctx: EngineContext,
): number {
  const { level, inferred } = skillLevel(curriculum, learner, skill, ctx)
  if (level === 'secure' || level === 'mastered') return inferred ? GOAL_CONFIRM_ITEMS : 0
  const info = curriculum.skills.get(skill)!
  const gap = logit(SECURE_P) - (thetaOf(curriculum, learner, skill, ctx).theta - info.bTop)
  const gain = Math.max(GAIN_PACING_MIN, learner.traits.gain)
  return Math.max(GOAL_LEARN_ITEMS, Math.ceil(gap / gain))
}

export function goalStatus(
  curriculum: Curriculum,
  learner: LearnerState,
  goal: Goal,
  ctx: EngineContext,
): GoalStatus {
  const skills = goalSkills(curriculum, goal)
  const inGoal = new Set(skills)
  const satisfied = satisfiedSet(curriculum, learner, ctx)
  const met: string[] = []
  let need = 0
  const before = new Set<string>()
  for (const id of skills) {
    const items = itemsToSecure(curriculum, learner, id, ctx)
    if (items === 0) met.push(id)
    need += items
    // Prerequisites that are not there yet come first.
    for (const a of ancestors(curriculum, id)) {
      if (!inGoal.has(a) && !satisfied.has(a) && curriculum.skills.get(a)!.generators.length) {
        before.add(a)
      }
    }
  }
  for (const a of before) need += itemsToSecure(curriculum, learner, a, ctx)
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
      share = Math.min(1 - MIX_SHARE_MIN, Math.max(GOAL_SHARE_MIN, status.pressure))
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

/** Same generator, new instance; the same level unless the student is unlikely to solve it now. */
function sameGenerator(
  curriculum: Curriculum,
  learner: LearnerState,
  twin: Twin,
  slot: Slot,
  reason: ChoiceReason,
  ctx: EngineContext,
  minP: number,
): Choice {
  const theta = thetaOf(curriculum, learner, twin.skill, ctx).theta
  let level = twin.level
  while (level > 0 && predictAt(curriculum, theta, twin.generator, level) < minP) level--
  const p = predictAt(curriculum, theta, twin.generator, level)
  return { skill: twin.skill, generator: twin.generator, level, slot, reason, p }
}

function twinChoice(
  curriculum: Curriculum,
  learner: LearnerState,
  twin: Twin,
  slot: Slot,
  ctx: EngineContext,
  minP: number,
): Choice {
  return { ...sameGenerator(curriculum, learner, twin, slot, 'twin', ctx, minP), twin: true }
}

/**
 * The next item of a session. Undefined only when the scope holds no
 * practicable skill. For a generator whose instances name a fact, the choice
 * also says which card to ask (words.ts).
 */
export function nextItem(
  curriculum: Curriculum,
  learner: LearnerState,
  session: SessionState,
  ctx: EngineContext,
  rng: Rng,
): Choice | undefined {
  if (session.plan.words) return nextWordItem(curriculum, learner, session, ctx)
  const picked = pickItem(curriculum, learner, session, ctx, rng)
  if (!picked || picked.fact || !curriculum.generators.get(picked.generator)?.facts) return picked
  const fact = factTarget(learner, session, picked.skill, picked.generator, ctx.now)
  // Enough new cards for now (the budget, or a few shown in a row): the cards just met come first.
  if (fact.reason === 'new' && !mayIntroduce(session, ctx.now)) {
    const early = earliestRelearn(session, new Set(allowedSkills(curriculum, session)))
    if (early) return relearnChoice(curriculum, learner, early, ctx)
  }
  return { ...picked, fact }
}

/**
 * "Wörter wiederholen": a session of cards only, no new ones and no other items. The relearning
 * queue first when its turn has come, then the most forgotten due card, then the queue early;
 * undefined when nothing is left, which ends the session.
 */
function nextWordItem(
  curriculum: Curriculum,
  learner: LearnerState,
  session: SessionState,
  ctx: EngineContext,
): Choice | undefined {
  const allowed = new Set(allowedSkills(curriculum, session))
  const waiting = waitingRelearn(session, allowed)
  if (waiting) return relearnChoice(curriculum, learner, waiting, ctx)
  const generatorOf = (skill: string, state: FactState) => {
    if (state.gen !== undefined && curriculum.generators.has(state.gen)) return state.gen
    return curriculum.skills.get(skill)!.generators.find((g) => curriculum.generators.get(g)!.facts)
  }
  const due = dueFact(learner, session, allowed, generatorOf, ctx.now)
  if (due) {
    const top = curriculum.generators.get(due.generator)!.levels.length - 1
    const c = sameGenerator(
      curriculum,
      learner,
      { ...due, level: top },
      'mix',
      'review',
      ctx,
      TWIN_MIN_P,
    )
    return { ...c, fact: { reason: 'due', fact: due.fact } }
  }
  const early = earliestRelearn(session, allowed)
  return early ? relearnChoice(curriculum, learner, early, ctx) : undefined
}

/** Skills the session may serve: with a generator, not parked, inside its scope. */
function allowedSkills(curriculum: Curriculum, session: SessionState): string[] {
  const scope = scopeOf(curriculum, session.plan)
  const parked = new Set(session.parked)
  return curriculum.skillOrder.filter(
    (id) =>
      curriculum.skills.get(id)!.generators.length > 0 &&
      !parked.has(id) &&
      (!scope || scope.has(id)),
  )
}

function relearnChoice(
  curriculum: Curriculum,
  learner: LearnerState,
  r: Relearn,
  ctx: EngineContext,
): Choice {
  const c = sameGenerator(curriculum, learner, r, 'mix', 'relearn', ctx, TWIN_MIN_P)
  return { ...c, fact: { reason: 'relearn', fact: r.fact } }
}

function pickItem(
  curriculum: Curriculum,
  learner: LearnerState,
  session: SessionState,
  ctx: EngineContext,
  rng: Rng,
): Choice | undefined {
  const parked = new Set(session.parked)
  const allowed = allowedSkills(curriculum, session)
  if (!allowed.length) return undefined
  const pools: Pools = { allowed, satisfied: satisfiedSet(curriculum, learner, ctx) }
  const items = session.items
  const last = items.at(-1)
  const fails = trailingFailures(items)
  const pStar = targetP(learner.traits, ctx.schoolYear)
  // Closed loop: easy slots, reviews and a model that lags fast learners push the observed
  // success above p*; the learn, mix and stretch targets lean the other way.
  const { steer, success } = learner.traits
  const steered = Math.min(
    pStar + STEER_RANGE,
    Math.max(pStar - STEER_RANGE, pStar + steer + STEER_GAIN * (pStar - success)),
  )
  // After a failure, and for a while in a rough patch, the next items aim high.
  const rough = items.slice(-ROUGH_WINDOW).filter((i) => i.s < 1).length >= ROUGH_FAILS
  const target =
    fails >= 1
      ? Math.max(steered, TARGET_AFTER_FAIL)
      : rough
        ? Math.max(steered, TARGET_ROUGH)
        : steered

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
  const easiestP = (skill: string) => {
    const theta = thetaOf(curriculum, learner, skill, ctx).theta
    return Math.max(
      ...curriculum.skills.get(skill)!.generators.map((g) => predictAt(curriculum, theta, g, 0)),
    )
  }

  // 1. The last item of the session is an easy one.
  if (isClosing(session, ctx.now)) {
    const pool = confidence()
    const list = pool.length ? pool : allowed.map((skill) => ({ skill, score: 0 }))
    const skill = softmaxPick(rng, respectFormat(list), SKILL_TEMPERATURE)
    return make(skill, 'confidence', 'closing', TARGET_CLOSING, { closing: true })
  }

  // 2. After a viewed solution, a twin at once, unless even its easiest form is unlikely
  //    now; then it waits in the queue (afterAttempt) and the next item is easier.
  //    A missed card has no twin: the relearning queue brings the same card back instead.
  if (last && last.solution && !last.twin && last.fact === undefined && !parked.has(last.skill)) {
    const twin = twinChoice(curriculum, learner, last, last.slot, ctx, TWIN_MIN_P)
    if (twin.p >= TWIN_NOW_MIN_P) return twin
  }

  // 2b. A card the session is relearning (a missed or newly introduced word), when its turn has
  //     come; also after failures: the card was just shown, it is the way back to success.
  const relearn = waitingRelearn(session, new Set(allowed))
  if (relearn) return relearnChoice(curriculum, learner, relearn, ctx)

  // 3. Twins waiting from earlier in the session.
  const waiting = session.twins.find((t) => t.after <= items.length && !parked.has(t.skill))
  // Later twins are spaced practice: same level unless it is below the current target.
  if (waiting && fails === 0)
    return twinChoice(curriculum, learner, waiting, 'mix', ctx, target - 0.1)

  // 4. After two failures in a row: something easier, preferably a prerequisite of the failed skill.
  if (fails >= FAILS_FOR_EASIER && last) {
    const prereqs = new Set(curriculum.skills.get(last.skill)?.prerequisites ?? [])
    // Here certainty matters most: skills the student surely solves at their easiest level.
    const pool = confidence().map((c) => ({
      skill: c.skill,
      score:
        c.score +
        EASIER_SURE_WEIGHT * easiestP(c.skill) +
        (prereqs.has(c.skill) ? 1.5 : 0) +
        (c.skill === last.skill ? 0.5 : 0),
    }))
    if (pool.length) {
      const skill = softmaxPick(rng, respectFormat(pool), SKILL_TEMPERATURE)
      return make(skill, 'confidence', 'easier', TARGET_EASIER)
    }
  }

  // After a failure the next item should succeed: Learn and Mix offer only skills whose
  // easiest level reaches the raised target; otherwise the item comes from another slot.
  const recovering = fails >= 1
  const reachable = (list: Scored[]) =>
    recovering ? list.filter((c) => easiestP(c.skill) >= target - RECOVER_MARGIN) : list

  // 5. A new skill is practised in a short block first (paused for an item after a failure
  //    when even its easiest level is out of reach).
  const block = session.block
  if (
    block &&
    block.left > 0 &&
    allowed.includes(block.skill) &&
    (!recovering || easiestP(block.skill) >= target - RECOVER_MARGIN)
  ) {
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

  // 6b. Reviews already overdue before today come early, every other item, so none waits
  // longer than two sessions.
  if (last?.reason !== 'review') {
    const served = new Set(items.map((i) => i.skill))
    const overdue = allowed.filter((id) => {
      const review = learner.skills[id]?.review
      return review !== undefined && review.due < ctx.day && !served.has(id)
    })
    if (overdue.length) {
      const skill = overdue.reduce((a, b) =>
        learner.skills[a]!.review!.due <= learner.skills[b]!.review!.due ? a : b,
      )
      return make(skill, 'mix', 'review', target)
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
  const learn = learnCandidates(curriculum, learner, ctx, pools, target)
  const exclude = new Set([last?.skill, block?.skill].filter((x): x is string => !!x))
  const mix = mixCandidates(curriculum, learner, ctx, pools, exclude, target)
  const carried = recovering ? undefined : session.carried.find((t) => allowed.includes(t.skill))
  const lists: Record<Slot, Scored[]> = {
    learn: respectFormat(reachable(learn)),
    mix: respectFormat(reachable(mix.due.length ? mix.due : mix.other)),
    confidence: respectFormat(confidence()),
    // No stretch right after a failure.
    stretch: recovering
      ? []
      : respectFormat(
          stretchCandidates(
            curriculum,
            learner,
            ctx,
            pools,
            new Set(learn.map((l) => l.skill)),
            new Set(items.map((i) => i.skill)),
          ),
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
    // Nothing reachable (a beginner after a miss has nothing known yet): stay on the path of what
    // is being learnt or due, the easiest first; never a random skill of the subject (user,
    // 2026-12-10: a Dutch beginner got B1 items here).
    const near = learn.length ? learn : mix.due.length ? mix.due : mix.other
    const pool = (near.length ? near : allowed.map((s) => ({ skill: s, score: 0 }))).map((c) => ({
      skill: c.skill,
      score: c.score + EASIER_SURE_WEIGHT * easiestP(c.skill),
    }))
    return make(softmaxPick(rng, pool, SKILL_TEMPERATURE), 'confidence', 'fallback', target)
  }
  const slot = rng.weighted(slots.map((s) => [s, shares[s]] as const))
  if (slot === 'mix' && carried) {
    return twinChoice(curriculum, learner, carried, 'mix', ctx, target - 0.1)
  }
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
    reason: picked.reason,
    format,
    s,
    solution: attempt.solution || attempt.result === 'missed',
    twin: picked.twin === true,
    closing: picked.closing === true,
    at: attempt.at,
    ...(attempt.fact !== undefined ? { fact: attempt.fact } : {}),
  }
  const items = [...session.items, item]

  // Block on a new skill.
  let block = session.block
  if (picked.startsBlock) block = { skill: picked.skill, left: NEW_SKILL_BLOCK - 1 }
  else if (block && picked.skill === block.skill && picked.reason === 'block') {
    block = { ...block, left: block.left - 1 }
  }
  if (block && (block.left <= 0 || trailingFailures(items) >= FAILS_FOR_EASIER)) block = undefined

  // Misses and parking: three misses offer the skill's lesson. A skill of cards is not parked: the
  // relearning queue brings the missed cards back (words.ts), which is the second chance.
  const misses = { ...session.misses }
  let parked = session.parked
  let offerLesson: string | undefined
  if (s <= 0) {
    misses[attempt.skill] = (misses[attempt.skill] ?? 0) + 1
    if (misses[attempt.skill] === FAILS_FOR_LESSON) {
      offerLesson = attempt.skill
      if (attempt.fact === undefined) {
        parked = [...parked, attempt.skill]
        if (block?.skill === attempt.skill) block = undefined
      }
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
  if (item.solution && !item.twin && item.fact === undefined) {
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
      ...relearnAfter(session, picked, attempt, s, items.length + session.introduced),
      introStreak: 0,
      over: session.over || item.closing,
      breakHints,
      fatigueHint,
    },
    ...(offerLesson ? { offerLesson } : {}),
    ...(suggestBreak ? { suggestBreak } : {}),
  }
}
