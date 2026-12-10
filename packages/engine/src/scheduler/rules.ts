/**
 * The rules of the next item (PLAN.md 8.3, 8.4, 8.9), in order: the first rule that returns a choice
 * wins, and the slot draw comes last. The numbers every rule reads (target, failures, format rule)
 * are computed once in `pickContext`.
 */
import type { Rng } from '@openmathesis/core'
import {
  EASIER_SURE_WEIGHT,
  FAILS_FOR_EASIER,
  MIX_SHARE_MAX,
  RECOVER_MARGIN,
  ROUGH_FAILS,
  ROUGH_WINDOW,
  SAME_FORMAT_MAX,
  SKILL_TEMPERATURE,
  SLOT_SHARES,
  STEER_GAIN,
  STEER_RANGE,
  TARGET_AFTER_FAIL,
  TARGET_CLOSING,
  TARGET_CONFIDENCE,
  TARGET_EASIER,
  TARGET_ROUGH,
  TARGET_STRETCH,
  TWIN_MIN_P,
  TWIN_NOW_MIN_P,
  type Slot,
  PROBE_GAP,
  PROBE_P,
  SPINE_WEIGHT_PER_YEAR,
  PROBE_SPREAD,
} from '../config.ts'
import { pTop, predictAt, satisfiedSet, thetaOf } from '../model.ts'
import { targetP } from '../traits.ts'
import { waitingRelearn } from '../words.ts'
import type {
  Choice,
  ChoiceReason,
  Curriculum,
  EngineContext,
  LearnerState,
  SessionItem,
  SessionState,
} from '../types.ts'
import {
  confidenceCandidates,
  learnCandidates,
  mixCandidates,
  softmaxPick,
  stretchCandidates,
  type Pools,
  type Scored,
} from './candidates.ts'
import { goalPick } from './goals.ts'
import { choice, relearnChoice, topChoice, twinChoice } from './level.ts'
import { allowedSkills, isClosing, trailingFailures } from './session.ts'

/** What every rule reads, computed once per item. */
interface Pick {
  readonly curriculum: Curriculum
  readonly learner: LearnerState
  readonly session: SessionState
  readonly ctx: EngineContext
  readonly rng: Rng
  readonly allowed: readonly string[]
  readonly parked: ReadonlySet<string>
  readonly pools: Pools
  readonly items: readonly SessionItem[]
  readonly last: SessionItem | undefined
  /** Items not solved at the first try at the end of the session. */
  readonly fails: number
  /** After a failure the next item should succeed. */
  readonly recovering: boolean
  readonly target: number
  readonly blockedFormat: string | undefined
}

type Rule = (p: Pick) => Choice | undefined

function pickContext(
  curriculum: Curriculum,
  learner: LearnerState,
  session: SessionState,
  ctx: EngineContext,
  rng: Rng,
): Pick | undefined {
  const allowed = allowedSkills(curriculum, session)
  if (!allowed.length) return undefined
  const items = session.items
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
  return {
    curriculum,
    learner,
    session,
    ctx,
    rng,
    allowed,
    parked: new Set(session.parked),
    pools: { allowed, satisfied: satisfiedSet(curriculum, learner, ctx) },
    items,
    last: items.at(-1),
    fails,
    recovering: fails >= 1,
    target,
    blockedFormat,
  }
}

// Helpers the rules share ---------------------------------------------------------------------

function make(
  p: Pick,
  skill: string,
  slot: Slot,
  reason: ChoiceReason,
  target: number,
  extra?: Partial<Choice>,
): Choice {
  return choice(
    p.curriculum,
    p.learner,
    skill,
    slot,
    reason,
    target,
    p.ctx,
    p.rng,
    p.blockedFormat,
    extra,
  )
}

function formatOk(p: Pick, skill: string): boolean {
  return (
    !p.blockedFormat ||
    p.curriculum.skills
      .get(skill)!
      .generators.some((g) => p.curriculum.generators.get(g)!.format !== p.blockedFormat)
  )
}

function respectFormat(p: Pick, list: Scored[]): Scored[] {
  const ok = list.filter((c) => formatOk(p, c.skill))
  return ok.length ? ok : list
}

function confidence(p: Pick): Scored[] {
  return confidenceCandidates(p.curriculum, p.learner, p.ctx, p.pools, p.session)
}

function easiestP(p: Pick, skill: string): number {
  const theta = thetaOf(p.curriculum, p.learner, skill, p.ctx).theta
  return Math.max(
    ...p.curriculum.skills.get(skill)!.generators.map((g) => predictAt(p.curriculum, theta, g, 0)),
  )
}

/** While recovering, Learn and Mix offer only skills whose easiest level reaches the target. */
function reachable(p: Pick, list: Scored[]): Scored[] {
  return p.recovering ? list.filter((c) => easiestP(p, c.skill) >= p.target - RECOVER_MARGIN) : list
}

/**
 * A prerequisite of `skill` that counts as known from the prior alone: the learner never answered
 * an item of it nor of a skill above it (PLAN.md 18 A, as ALEKS's progress check). Before the feed builds on it,
 * one check item decides; it is recorded as evidence (`Attempt.check`), so it moves θ by a large
 * step and does not count as practice.
 */
function unverified(p: Pick, skill: string): string | undefined {
  for (const pre of p.curriculum.skills.get(skill)!.prerequisites) {
    const st = p.learner.skills[pre]
    // Own answers, or a floor from the level check (a harder skill answered right), are evidence.
    if (st?.theta !== undefined || st?.review !== undefined || st?.floor !== undefined) continue
    if (!p.pools.satisfied.has(pre) || !p.allowed.includes(pre)) continue
    if (!p.curriculum.skills.get(pre)!.generators.length) continue
    return pre
  }
  return undefined
}

// The rules ---------------------------------------------------------------------------------------

/** 1. The last item of the session is an easy one. */
const closing: Rule = (p) => {
  if (!isClosing(p.session, p.ctx.now)) return undefined
  const pool = confidence(p)
  const list = pool.length ? pool : p.allowed.map((skill) => ({ skill, score: 0 }))
  const skill = softmaxPick(p.rng, respectFormat(p, list), SKILL_TEMPERATURE)
  return make(p, skill, 'confidence', 'closing', TARGET_CLOSING, { closing: true })
}

/**
 * 2. After a viewed solution, a twin at once, unless even its easiest form is unlikely now; then
 *    it waits in the queue (afterAttempt) and the next item is easier. A missed card has no twin:
 *    the relearning queue brings the same card back instead.
 */
const twinNow: Rule = (p) => {
  const { last } = p
  if (
    !last ||
    !last.solution ||
    last.twin ||
    last.fact !== undefined ||
    last.reason === 'check' ||
    p.parked.has(last.skill)
  )
    return undefined
  const twin = twinChoice(p.curriculum, p.learner, last, last.slot, p.ctx, TWIN_MIN_P)
  return twin.p >= TWIN_NOW_MIN_P ? twin : undefined
}

/**
 * 2b. A card the session is relearning (a missed or newly introduced word), when its turn has
 *     come; also after failures: the card was just shown, it is the way back to success.
 */
const relearn: Rule = (p) => {
  const waiting = waitingRelearn(p.session, new Set(p.allowed))
  return waiting ? relearnChoice(p.curriculum, p.learner, waiting, p.ctx) : undefined
}

/** 3. Twins waiting from earlier in the session: spaced practice, same level unless too hard. */
const laterTwin: Rule = (p) => {
  const waiting = p.session.twins.find((t) => t.after <= p.items.length && !p.parked.has(t.skill))
  if (!waiting || p.fails !== 0) return undefined
  return twinChoice(p.curriculum, p.learner, waiting, 'mix', p.ctx, p.target - 0.1)
}

/** 4. After two failures in a row: something easier, preferably a prerequisite of the failed skill. */
const easier: Rule = (p) => {
  const { last } = p
  if (p.fails < FAILS_FOR_EASIER || !last) return undefined
  const prereqs = new Set(p.curriculum.skills.get(last.skill)?.prerequisites ?? [])
  // Here certainty matters most: skills the student surely solves at their easiest level.
  const pool = confidence(p).map((c) => ({
    skill: c.skill,
    score:
      c.score +
      EASIER_SURE_WEIGHT * easiestP(p, c.skill) +
      (prereqs.has(c.skill) ? 1.5 : 0) +
      (c.skill === last.skill ? 0.5 : 0),
  }))
  if (!pool.length) return undefined
  const skill = softmaxPick(p.rng, respectFormat(p, pool), SKILL_TEMPERATURE)
  return make(p, skill, 'confidence', 'easier', TARGET_EASIER)
}

/**
 * 5. A new skill is practised in a short block first (paused for an item after a failure when
 *    even its easiest level is out of reach).
 */
const block: Rule = (p) => {
  const b = p.session.block
  if (
    !b ||
    b.left <= 0 ||
    !p.allowed.includes(b.skill) ||
    (p.recovering && easiestP(p, b.skill) < p.target - RECOVER_MARGIN)
  )
    return undefined
  return make(p, b.skill, 'learn', 'block', p.target)
}

/** 6. Sessions start with something the student can do. */
const start: Rule = (p) => {
  if (p.items.length !== 0) return undefined
  const pool = confidence(p)
  if (!pool.length) return undefined
  return make(
    p,
    softmaxPick(p.rng, pool, SKILL_TEMPERATURE),
    'confidence',
    'start',
    TARGET_CONFIDENCE,
  )
}

/** 6b. Reviews already overdue before today come early, every other item, so none waits long. */
const overdue: Rule = (p) => {
  if (p.last?.reason === 'review') return undefined
  const served = new Set(p.items.map((i) => i.skill))
  const due = p.allowed.filter((id) => {
    const review = p.learner.skills[id]?.review
    return review !== undefined && review.due < p.ctx.day && !served.has(id)
  })
  if (!due.length) return undefined
  const skills = p.learner.skills
  const skill = due.reduce((a, b) => (skills[a]!.review!.due <= skills[b]!.review!.due ? a : b))
  return make(p, skill, 'mix', 'review', p.target)
}

/**
 * 6c. While an area's placement is unsure, the level check goes on in the feed (PLAN.md 18 A): a
 * skill of that area never answered, the one whose top level the learner masters with even odds
 * by G, comes as a check, one every PROBE_GAP items. It tells most about G, which moves by what it
 * tells, until the spread is below PROBE_SPREAD.
 */
const probe: Rule = (p) => {
  if (p.recovering || p.items.length < PROBE_GAP) return undefined
  if (p.items.slice(-PROBE_GAP).some((i) => i.reason === 'check' && i.slot === 'stretch'))
    return undefined
  let best: { skill: string; d: number } | undefined
  for (const id of p.allowed) {
    const info = p.curriculum.skills.get(id)!
    if ((p.learner.areas[info.area]?.spread ?? 0) < PROBE_SPREAD) continue
    const st = p.learner.skills[id]
    if (st?.theta !== undefined || st?.review || !info.generators.length || info.kind === 'fact')
      continue
    if (!formatOk(p, id)) continue
    const d = Math.abs(pTop(p.curriculum, p.learner, id, p.ctx) - 0.5)
    if (!best || d < best.d) best = { skill: id, d }
  }
  return best && make(p, best.skill, 'stretch', 'check', PROBE_P)
}

/** 7. Goals with a due day take their share. */
const goal: Rule = (p) => {
  const g = goalPick(p.curriculum, p.learner, p.ctx, p.pools)
  if (!g || !p.rng.chance(g.share)) return undefined
  const pool = respectFormat(
    p,
    g.candidates.filter((c) => c.skill !== p.last?.skill || !g.revision),
  )
  if (!pool.length) return undefined
  const skill = softmaxPick(p.rng, pool, SKILL_TEMPERATURE)
  const pre = g.revision ? undefined : unverified(p, skill)
  if (pre) return make(p, pre, 'learn', 'check', p.target, { goal: g.goal.id })
  const st = p.learner.skills[skill]
  return make(p, skill, g.revision ? 'mix' : 'learn', 'goal', p.target, {
    goal: g.goal.id,
    ...(!g.revision && (st?.practice ?? 0) === 0 && !p.session.block ? { startsBlock: true } : {}),
  })
}

/** 1b. "Kenne ich schon" on a lesson: checks at the skill's top level (PLAN.md 18 A). */
const testOut: Rule = (p) => {
  const t = p.session.testOut
  if (!t || !p.allowed.includes(t.skill) || p.parked.has(t.skill)) return undefined
  return topChoice(p.curriculum, p.learner, t.skill, 'check', p.ctx, p.rng)
}

const RULES: readonly Rule[] = [
  closing,
  testOut,
  twinNow,
  relearn,
  laterTwin,
  easier,
  block,
  start,
  overdue,
  probe,
  goal,
]

/** 8. The slot draw: learn, mix, confidence or stretch by their shares, then a skill by softmax. */
function slotDraw(p: Pick): Choice {
  const { curriculum, learner, ctx, pools, last, items, session } = p
  const learn = learnCandidates(curriculum, learner, ctx, pools, p.target)
  const exclude = new Set([last?.skill, session.block?.skill].filter((x): x is string => !!x))
  const mix = mixCandidates(curriculum, learner, ctx, pools, exclude, p.target)
  const carried = p.recovering
    ? undefined
    : session.carried.find((t) => p.allowed.includes(t.skill))
  const lists: Record<Slot, Scored[]> = {
    learn: respectFormat(p, reachable(p, learn)),
    mix: respectFormat(p, reachable(p, mix.due.length ? mix.due : mix.other)),
    confidence: respectFormat(p, confidence(p)),
    // No stretch right after a failure.
    stretch: p.recovering
      ? []
      : respectFormat(
          p,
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
  if (p.blockedFormat) {
    const withOther = slots.filter((s) => lists[s].some((c) => formatOk(p, c.skill)))
    if (withOther.length) slots = withOther
  }
  if (!slots.length) {
    // Nothing reachable (a beginner after a miss has nothing known yet): stay on the path of what
    // is being learnt or due, the easiest first; never a random skill of the subject (user,
    // 2026-12-10: a Dutch beginner got B1 items here).
    const near = learn.length ? learn : mix.due.length ? mix.due : mix.other
    // With nothing near either, the start of the path: what is ready, the earliest years first.
    const ready = p.allowed.filter((id) =>
      curriculum.skills.get(id)!.prerequisites.every((x) => pools.satisfied.has(x)),
    )
    const start = (ready.length ? ready : p.allowed).map((id) => ({
      skill: id,
      score: -SPINE_WEIGHT_PER_YEAR * curriculum.skills.get(id)!.year,
    }))
    const pool = (near.length ? near : start).map((c) => ({
      skill: c.skill,
      score: c.score + EASIER_SURE_WEIGHT * easiestP(p, c.skill),
    }))
    return make(p, softmaxPick(p.rng, pool, SKILL_TEMPERATURE), 'confidence', 'fallback', p.target)
  }
  const slot = p.rng.weighted(slots.map((s) => [s, shares[s]] as const))
  if (slot === 'mix' && carried) {
    return twinChoice(curriculum, learner, carried, 'mix', ctx, p.target - 0.1)
  }
  const skill = softmaxPick(p.rng, lists[slot], SKILL_TEMPERATURE)
  if (slot === 'learn') {
    const pre = unverified(p, skill)
    if (pre) return make(p, pre, 'learn', 'check', p.target)
  }
  const slotTarget =
    slot === 'confidence'
      ? TARGET_CONFIDENCE
      : slot === 'stretch'
        ? Math.min(p.target, TARGET_STRETCH)
        : p.target
  const st = learner.skills[skill]
  const reason: ChoiceReason = slot === 'mix' && mix.due.length ? 'review' : 'slot'
  return make(p, skill, slot, reason, slotTarget, {
    ...(slot === 'learn' && (st?.practice ?? 0) === 0 ? { startsBlock: true } : {}),
  })
}

/** The next feed item before any card is named: the first rule that applies, else the slot draw. */
export function pickItem(
  curriculum: Curriculum,
  learner: LearnerState,
  session: SessionState,
  ctx: EngineContext,
  rng: Rng,
): Choice | undefined {
  const p = pickContext(curriculum, learner, session, ctx, rng)
  if (!p) return undefined
  for (const rule of RULES) {
    const c = rule(p)
    if (c) return c
  }
  return slotDraw(p)
}
