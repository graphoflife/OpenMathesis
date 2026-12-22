/**
 * Types of the learning engine. The learner state, sessions, calibration and
 * attempts are plain JSON (stored in IndexedDB, exported, sent between
 * devices). The curriculum is derived from packs at start-up and is not
 * stored.
 */
import type { SkillKind, Tier } from '@openmathesis/pack-sdk'
import type { Challenge, Slot } from './config.ts'

export type { Challenge, Slot }

// Curriculum ---------------------------------------------------------------------------

export interface LevelInfo {
  /** Difficulty offset in logits relative to the skill. */
  readonly b: number
  /** Beyond the core requirement: not needed for mastery. */
  readonly extended: boolean
  /** Its facts in the order new ones are introduced (`GeneratorDef.factOrder`, PLAN.md 18 C). */
  readonly facts?: readonly string[]
}

export interface GeneratorInfo {
  readonly id: string
  readonly skill: string
  readonly levels: readonly LevelInfo[]
  /** Input kind of its problems (`number`, `fraction`, `expression`, `choice`, …), for the format rule. */
  readonly format: string
  /** Number of options when the answer is a single choice (guessing raises P). */
  readonly choices?: number
  /** True when instances name a fact (`GeneratorDef.fact`); the skill's facts get ts-fsrs cards. */
  readonly facts: boolean
  /** Fact → tight set (colours): two of a set are not asked within a few items. */
  readonly sets?: Readonly<Record<string, string>>
}

export interface SkillInfo {
  readonly id: string
  readonly topic: string
  readonly area: string
  readonly year: number
  readonly tier: Tier
  readonly kind: SkillKind
  readonly prerequisites: readonly string[]
  readonly dependents: readonly string[]
  /** Generators that serve the skill; empty when it cannot be practised yet. */
  readonly generators: readonly string[]
  /** Difficulty of the top core level (the hardest level not marked extended); 0 without generators. */
  readonly bTop: number
  /** Position in curriculum order. */
  readonly order: number
  /** A puzzle format the stretch slot offers now and then, also once known. */
  readonly puzzle: boolean
  /** The skill has a lesson: it comes before the skill's first item (PLAN.md 18 B). */
  readonly lesson: boolean
  /** Writing follows recognising, card by card (`SkillDef.follows`, follows.ts). */
  readonly follows?: { readonly skill: string; readonly cardPrefix: string }
}

export interface TopicInfo {
  readonly id: string
  readonly area: string
  readonly years: readonly [number, number]
  readonly skills: readonly string[]
  readonly order: number
}

export interface AreaInfo {
  readonly id: string
  readonly topics: readonly string[]
  /**
   * Its skills are expected by the school year. False for a subject with its own levels (CEFR for a
   * language, `SubjectDef.levels`): a year-5 profile learns Dutch like a profile without a year.
   */
  readonly anchored: boolean
}

/**
 * A deck of cards (Lernkarten): each card is a fact of the deck's skill,
 * keyed by the card id (`factKey(skill, card)`).
 */
export interface DeckInfo {
  readonly id: string
  readonly topic: string
  readonly skill: string
  readonly cards: readonly string[]
}

/** Everything the engine needs to know about the content, built by `buildCurriculum`. */
export interface Curriculum {
  readonly areas: ReadonlyMap<string, AreaInfo>
  readonly topics: ReadonlyMap<string, TopicInfo>
  readonly skills: ReadonlyMap<string, SkillInfo>
  readonly generators: ReadonlyMap<string, GeneratorInfo>
  readonly decks: ReadonlyMap<string, DeckInfo>
  /** Skills in curriculum order. */
  readonly skillOrder: readonly string[]
}

// Context ------------------------------------------------------------------------------------

/** Time and the student's school year, injected by the caller (no clock inside the engine). */
/** A learner within a curriculum at a moment: what the scheduler's functions read. */
export interface Student {
  readonly curriculum: Curriculum
  readonly learner: LearnerState
  readonly ctx: EngineContext
}

export interface EngineContext {
  /** Milliseconds since the epoch. */
  readonly now: number
  /** Local day number (days since 1970-01-01 in the student's time zone). */
  readonly day: number
  /**
   * School year 1–9 (later 10+); undefined for a profile without one ("ohne Klasse"). Whether an
   * area follows it is `expectedYear` (model.ts): not without a year, not for an area that is not
   * `anchored`. Fluency times and the target success use the oldest year without one.
   */
  readonly schoolYear: number | undefined
}

// Attempts -----------------------------------------------------------------------------------

/** Right at the first try, right at the second, or not solved (wrong twice or solution viewed). */
export type Result = 'first' | 'second' | 'missed'

/**
 * An answer that shows where the learner stands: a large step on θ, no practice, no mastery.
 * `calibration`: part of the level check, which places the area itself. `check`: a check in the
 * feed; the area's G moves with it. `testOut`: a check after "Kenne ich schon"; right at the top
 * level, the skill counts as known.
 */
export type Evidence = Extract<ChoiceReason, 'calibration' | 'check' | 'testOut'>

/** One finished problem, as the app reports it. */
export interface Attempt {
  readonly skill: string
  readonly generator: string
  readonly level: number
  /** End of the attempt, ms since the epoch. */
  readonly at: number
  readonly day: number
  /** Time to the first answer in ms. */
  readonly ms: number
  readonly result: Result
  /** Hints seen before the problem was solved. */
  readonly hints: number
  /**
   * The student opened the worked solution (any step of it) themselves before
   * the problem was over: asking for help. The solution the app shows after
   * two wrong answers does not count here (that is `result: 'missed'`).
   */
  readonly solution: boolean
  /** Steps clicked through too fast to read. */
  readonly skims?: number
  /** Misconception tag of the first wrong answer. */
  readonly bug?: string
  /** Fact key of the instance (`GeneratorDef.fact`). */
  readonly fact?: string
  /** `choice` when the problem was shown as multiple choice (weighted by `CHOICE_WEIGHT`). */
  readonly format?: string
  /** Evidence of what the learner can do already, not practice (absent: practice). */
  readonly evidence?: Evidence
  /** Ended with "Not learned yet" (calibration). */
  readonly notLearned?: boolean
}

// Learner state ------------------------------------------------------------------------------

export interface AreaState {
  /** Global ability G in school years: where the student stands in this area. */
  readonly g: number
  /** Scored feed attempts in the area (step size of G). */
  readonly n: number
  readonly lastDay?: number
  /** Day calibration of this area finished. */
  readonly calibrated?: number
  /**
   * How unsure G is, in years: the level check's spread, smaller with every feed answer by what it
   * tells about G. Missing for areas placed before phase 18 A (then G moves by the Elo step).
   */
  readonly spread?: number
}

export interface ReviewState {
  /** Day the skill was first mastered. */
  readonly since: number
  /** Rung on the review ladder (index into REVIEW_LADDER_DAYS). */
  readonly rung: number
  /** Day the next review is due. */
  readonly due: number
}

export interface SkillState {
  /** Own ability estimate in logits; absent until the student answered an item of the skill. */
  readonly theta?: number
  /** Scored attempts (feed and calibration). */
  readonly n: number
  /** Feed attempts (not calibration). */
  readonly practice: number
  readonly lastDay?: number
  /** Last scores, newest last. */
  readonly recent: readonly number[]
  /** Scored attempts at the top levels. */
  readonly top: number
  /** Inferred bounds on θ from calibration, used while the skill has no own estimate. */
  readonly floor?: number
  readonly ceil?: number
  /** Present once mastered (also while shaky). */
  readonly review?: ReviewState
  readonly shaky?: boolean
  // Counters (8.6, 8.7; shown on tap and to the teacher).
  readonly attempts: number
  readonly firstTry: number
  readonly hints: number
  readonly solutions: number
  readonly skims: number
  readonly guesses: number
  /** Times the skill was parked after repeated misses (teacher flag). */
  readonly parked: number
  /** Times a sub-step of this skill was opened although it counted as known (review signal). */
  readonly expanded: number
  /** Misconception tags seen, with counts. */
  readonly bugs: Readonly<Record<string, number>>
  /** Response times of recent first-try successes (ms), newest last; fluency of facts. */
  readonly times: readonly number[]
}

/** A ts-fsrs card (FSRS-6), kept as plain JSON. */
export interface FactCard {
  readonly stability: number
  readonly difficulty: number
  readonly state: number
  readonly scheduleStatus: string
  readonly reps: number
  readonly lapses: number
  readonly scheduledDays: number
}

export interface FactState {
  readonly card: FactCard
  /** Last review, ms since the epoch. */
  readonly last: number
  /**
   * First time the fact was recalled right at the first try (ms since the
   * epoch). A deck's card counts as collected from then on, also if it is
   * forgotten later: collecting is never taken back.
   */
  readonly known?: number
  /** Generator that asked it last; facts of a skill can come from several generators. */
  readonly gen?: string
  /** Day of the last review that moved the card (only the first answer of a day does). */
  readonly day?: number
}

export interface Traits {
  readonly challenge: Challenge
  /** Drift of p* from behaviour, within ±TARGET_DRIFT_MAX. */
  readonly drift: number
  /** The student switched the automatic adjustment off. */
  readonly driftOff: boolean
  /** Rolling rates (exponential moving averages per item). */
  readonly success: number
  /** Integral term of the closed loop on success (STEER_INTEGRAL), within ±STEER_RANGE. */
  readonly steer: number
  /** Personal learning gain per practice item, in logits (PRACTICE_GAIN at first). */
  readonly gain: number
  readonly hint: number
  readonly solution: number
  /** Problems not solved (wrong twice, or solution opened). */
  readonly miss: number
  readonly skim: number
  /** Problems skipped instead of answered (absent in states before phase 5: 0). */
  readonly skip?: number
  readonly guess: number
  /** Share of sessions left right after a miss. */
  readonly quitAfterError: number
  /** Typical session length in minutes. */
  readonly minutes: number
  /** Typical drop in accuracy from the first to the last third of a session. */
  readonly fatigue: number
  readonly items: number
  readonly sessions: number
  /** Lesson variant that preceded success, per skill. */
  readonly lessonVariant: Readonly<Record<string, string>>
  /** Preferred input mode (keypad, keyboard, pen). */
  readonly input?: string
}

/** Something to know by a due day (PLAN.md 8.9). */
export interface Goal {
  readonly id: string
  readonly topics: readonly string[]
  /** Only these skills of the topics; all of them when absent. */
  readonly skills?: readonly string[]
  readonly due: number
  readonly source: 'teacher' | 'student'
  readonly created: number
}

/** A problem to repeat with new numbers (after a viewed solution). */
export interface Twin {
  readonly skill: string
  readonly generator: string
  readonly level: number
}

/** Topic progress (0–1) at the end of a week, for the trend on the topic page. */
export interface Snapshot {
  readonly day: number
  readonly topics: Readonly<Record<string, number>>
}

/** Practice on one day, summed over its sessions. */
export interface DayActivity {
  readonly day: number
  readonly minutes: number
  readonly items: number
}

export interface LearnerState {
  readonly v: 1
  readonly areas: Readonly<Record<string, AreaState>>
  readonly skills: Readonly<Record<string, SkillState>>
  /** Key: `<skill>|<fact>`. */
  readonly facts: Readonly<Record<string, FactState>>
  readonly traits: Traits
  readonly goals: readonly Goal[]
  /** Twins waiting for the next session. */
  readonly twins: readonly Twin[]
  readonly snapshots: readonly Snapshot[]
  /** Distinct days with practice, newest last (at most 56). */
  readonly days: readonly number[]
  /** Minutes and problems per day with a session, newest last (at most ACTIVITY_DAYS). */
  readonly activity?: readonly DayActivity[]
}

// Display (8.1, section 12) -------------------------------------------------------------------

export type Level = 'notStarted' | 'started' | 'gettingThere' | 'secure' | 'mastered'
export type SkillStatus = 'locked' | 'ready' | 'learning' | 'mastered' | 'shaky'

// Sessions (8.3, 8.4) -------------------------------------------------------------------------

export type SessionMode = 'timed' | 'rounds' | 'endless'

export interface SessionPlan {
  readonly mode: SessionMode
  /** Timed: minutes (5–45). */
  readonly minutes?: number
  /** Rounds: number of problems. */
  readonly items?: number
  /** Topic practice: the scheduler works inside this topic. */
  readonly topic?: string
  /** A set of skills to work inside (teacher focus, simulator). */
  readonly skills?: readonly string[]
  /** "Wörter wiederholen": only due cards and the relearning queue, no new cards (words.ts). */
  readonly words?: boolean
}

/** What the scheduler chose and why. */
export interface Choice {
  readonly skill: string
  readonly generator: string
  readonly level: number
  readonly slot: Slot
  /** Predicted chance of a first-try success. */
  readonly p: number
  readonly reason: ChoiceReason
  /** The first item of a block on a new skill. */
  readonly startsBlock?: boolean
  /** The goal this item works toward. */
  readonly goal?: string
  /** For a generator whose instances name a fact: which card to ask (words.ts). */
  readonly fact?: FactTarget
  /**
   * The skill's first item and it has a lesson (PLAN.md 18 B): the app shows the lesson first.
   * `full`: try an item, then its steps, then the lesson; `short`: the learner is already close,
   * the gist and "Kenne ich schon".
   */
  readonly lesson?: 'full' | 'short'
  /** A first item after a full lesson: the app shows its first step (a guided item). */
  readonly guided?: boolean
}

/**
 * The card a fact item asks: one the session is relearning, a due one, one already seen (the
 * weakest), or a new one (the app draws an instance with a fact not seen yet).
 */
export type FactTarget =
  | { readonly reason: 'relearn' | 'due' | 'review'; readonly fact: string }
  | { readonly reason: 'new'; readonly fact?: string }

export type ChoiceReason =
  | 'start'
  | 'block'
  | 'twin'
  | 'easier'
  | 'goal'
  | 'review'
  | 'slot'
  | 'closing'
  | 'calibration'
  | 'fallback'
  | 'relearn'
  /** A prerequisite known from the placement alone, checked before the feed builds on it. */
  | 'check'
  /** A check at the skill's top level after "Kenne ich schon" on its lesson. */
  | 'testOut'
  /** A fixed item of a playlist (`scriptedChoice`), not the scheduler's pick. */
  | 'script'

export interface SessionItem {
  readonly skill: string
  readonly generator: string
  readonly level: number
  readonly slot: Slot
  readonly reason: ChoiceReason
  readonly format: string
  readonly s: number
  readonly solution: boolean
  readonly at: number
  /** The fact the item asked, if any. */
  readonly fact?: string
}

/** A card waiting in the session's relearning queue. */
export interface Relearn {
  readonly skill: string
  readonly generator: string
  readonly level: number
  readonly fact: string
  /** Served once the session has this many items. */
  readonly after: number
  /** Right answers still needed before it leaves the queue. */
  readonly left: number
}

export interface SessionState {
  readonly plan: SessionPlan
  readonly started: number
  readonly day: number
  readonly items: readonly SessionItem[]
  readonly block?: { readonly skill: string; readonly left: number }
  /** "Kenne ich schon" on a lesson: this many checks at the skill's top level (PLAN.md 18 A). */
  readonly testOut?: { readonly skill: string; readonly left: number }
  readonly parked: readonly string[]
  /** Misses per skill in this session. */
  readonly misses: Readonly<Record<string, number>>
  /** Twins waiting until the session has this many items. */
  readonly twins: readonly (Twin & { readonly after: number })[]
  /** Twins carried over from the last session, served early in this one. */
  readonly carried: readonly Twin[]
  /** Cards coming back within the session (words.ts). */
  readonly relearn: readonly Relearn[]
  /** New cards met in this session, against the budget. */
  readonly newFacts: number
  /** New cards shown before they were asked ("Neues Wort"); they count as steps of the queue. */
  readonly introduced: number
  /** Introductions since the last answered item. */
  readonly introStreak: number
  readonly over: boolean
  /** Levels at the start, for the summary. */
  readonly before: Readonly<Record<string, Level>>
  readonly breakHints: number
  readonly fatigueHint: boolean
}

// Calibration (8.5) ---------------------------------------------------------------------------

export interface CalibrationResponse {
  readonly skill: string
  readonly generator: string
  readonly level: number
  readonly s: number
}

export interface CalibrationState {
  readonly area: string
  readonly schoolYear: number | undefined
  /** Mean and standard deviation of the prior on G (school years). */
  readonly prior: number
  readonly priorSd: number
  readonly responses: readonly CalibrationResponse[]
  /** Current estimate of G and its standard deviation (school years). */
  readonly g: number
  readonly sd: number
  readonly done: boolean
}
