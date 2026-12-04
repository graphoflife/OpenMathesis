/**
 * Every constant of the learning engine (PLAN.md section 8, spec:
 * docs/specs/engine.md). They are starting values from the literature, tuned
 * with the simulator (tools/sim) and later with real use. Change them here
 * only, and run `pnpm sim` afterwards.
 */

// Learner model (8.1) ----------------------------------------------------------------

/** Logits per school year in the prior θ = c · (G − skill.year). */
export const PRIOR_SLOPE = 1.5

/** Step size U(n) = 1 / (1 + U_DECAY · n). */
export const U_DECAY = 0.05

/**
 * The area ability G moves at a fifth of a skill's step (in logits), converted
 * to school years by PRIOR_SLOPE.
 */
export const G_STEP_SHARE = 0.2

/**
 * After a break the model forgets how sure it was: the attempt count used in
 * U(n) halves every BREAK_HALF_LIFE days without practice, so θ moves faster
 * again after the holidays.
 */
export const BREAK_HALF_LIFE_DAYS = 45

/** Scores: first try without help, second try or after a hint, otherwise. */
export const SCORE_FIRST = 1
export const SCORE_HELPED = 0.5
export const SCORE_MISSED = 0

/** A wrong answer faster than this counts as a guess: half weight, guess counter. */
export const GUESS_MS = 1500
export const GUESS_WEIGHT = 0.5

/** A wrong answer matching a bug of another skill moves that skill by this share of a full miss. */
export const BUG_SUBSKILL_WEIGHT = 0.3

/** How many recent scores a skill keeps (mastery rule, rhythm). */
export const RECENT_SCORES = 6

// Mastery and display levels (8.1) ----------------------------------------------------

export const MASTERY_P = 0.85
/** Attempts needed at the top levels (the top core level and the one below it). */
export const MASTERY_TOP_ATTEMPTS = 4
/** The last attempts that must be right at the first try without help. */
export const MASTERY_LAST_CORRECT = 3
export const GETTING_THERE_P = 0.5
export const SECURE_P = 0.75

/**
 * Fluency for skills of kind `fact`: median time of the last correct answers,
 * by school year (index 0 = year 1). Measured silently, never shown.
 */
export const FLUENT_MS_BY_YEAR = [6000, 6000, 5000, 4500, 4000, 4000, 3500, 3500, 3500] as const

// Review (8.2) -------------------------------------------------------------------------

/** Days between reviews of a mastered skill. */
export const REVIEW_LADDER_DAYS = [1, 3, 7, 16, 35, 75, 150] as const
/** Rungs a failed review goes down. */
export const REVIEW_FAIL_DROP = 2

/** Facts: ts-fsrs with FSRS-6 default weights, no learning steps. */
export const FACT_RETENTION = 0.9
export const FACT_MAX_INTERVAL_DAYS = 365
/** Ratings from correctness and time: under EASY × fluent time is easy, over fluent time is hard. */
export const FACT_EASY_SHARE = 0.5
/** Instances drawn to find a weak or due fact. */
export const FACT_CANDIDATES = 12

// Scheduler (8.3) ------------------------------------------------------------------------

export type Slot = 'learn' | 'mix' | 'confidence' | 'stretch'

export const SLOT_SHARES: Readonly<Record<Slot, number>> = {
  learn: 0.5,
  mix: 0.35,
  confidence: 0.1,
  stretch: 0.05,
}

/** When reviews pile up, Mix may take up to this share. */
export const MIX_SHARE_MAX = 0.6

export type Challenge = 'gentle' | 'balanced' | 'bold'

export const TARGET_P: Readonly<Record<Challenge, number>> = {
  gentle: 0.9,
  balanced: 0.75,
  bold: 0.6,
}
/** Balanced in school years 1–2. */
export const TARGET_P_YOUNG = 0.8
/** How far behaviour may move p*. */
export const TARGET_DRIFT_MAX = 0.05

/** Targets of the special slots and situations. */
export const TARGET_CONFIDENCE = 0.92
export const TARGET_STRETCH = 0.6
/** After one failure the next item aims at least this high. */
export const TARGET_AFTER_FAIL = 0.85
/** The last item of a session. */
export const TARGET_CLOSING = 0.92

/** Level choice: softmax over −|P − p*| with this temperature (jitter). */
export const LEVEL_TEMPERATURE = 0.04
/** Skill choice inside a slot: softmax temperature. */
export const SKILL_TEMPERATURE = 0.6

/** A new skill is first practised in a block of this many items. */
export const NEW_SKILL_BLOCK = 4
/** Failures in a row that trigger an easier item or a prerequisite. */
export const FAILS_FOR_EASIER = 2
/** Failures on one skill in a session that offer the lesson and park the skill. */
export const FAILS_FOR_LESSON = 3
/** At most this many items in a row with the same input format. */
export const SAME_FORMAT_MAX = 3
/** A second twin after a viewed solution comes this many items later. */
export const TWIN_LATER_ITEMS = 4
/** How many twins wait for the next session. */
export const TWINS_NEXT_SESSION_MAX = 5

/** Skill choice: weight per school year above the student's year (later topics come slowly). */
export const AHEAD_PENALTY_PER_YEAR = 1.5
/** Skill choice in Learn: started skills are finished before new ones are begun. */
export const STARTED_BONUS = 1
/** Skill choice in Learn: earlier skills along the curriculum first. */
export const SPINE_WEIGHT_PER_YEAR = 1.2

// Goals (8.9) ------------------------------------------------------------------------------

/** Typical items from "not started" to secure for one skill (simulator figure; tune). */
export const ITEMS_PER_SKILL = 14
/** Mix keeps at least this share even under goal pressure. */
export const MIX_SHARE_MIN = 0.2
/** In the last days before a goal's due day, Mix reviews its skills. */
export const GOAL_REVISION_DAYS = 3
/** Practice days per week assumed before the student's own rhythm is known. */
export const DEFAULT_DAYS_PER_WEEK = 3

// Sessions (8.4) ---------------------------------------------------------------------------

export const DEFAULT_SESSION_MINUTES = 15
export const SESSION_MINUTES_RANGE = [5, 45] as const
export const DEFAULT_ROUND_ITEMS = 10
/** Endless mode: a gentle break hint about every this many minutes. */
export const BREAK_HINT_MINUTES = 15
/** Fatigue: suggest a break when the late accuracy drops this far below the early one. */
export const FATIGUE_DROP = 0.25
export const FATIGUE_MIN_MINUTES = 10

// Calibration (8.5) ------------------------------------------------------------------------

export const CALIBRATION_MAX_ITEMS_YOUNG = 12
export const CALIBRATION_MAX_ITEMS = 15
export const CALIBRATION_MIN_ITEMS = 6
/** Stop when the estimate's standard deviation (school years) is below this. */
export const CALIBRATION_STOP_SD = 0.4
/** Prior on G before calibration: centred on the school year, this wide (years). */
export const CALIBRATION_PRIOR_SD = 1.5
/** The first items aim at this success (start one year below the school year). */
export const CALIBRATION_START_OFFSET = -1
export const CALIBRATION_TARGET_P = 0.5
export const CALIBRATION_FIRST_TARGET_P = 0.75
export const CALIBRATION_FIRST_ITEMS = 2
/** Misses in a row at the lowest year tried that end calibration. */
export const CALIBRATION_STOP_MISSES = 3
/** "Not learned yet" is enabled after this many milliseconds. */
export const NOT_LEARNED_DELAY_MS = 4000
/** Propagation: a success lifts every prerequisite to at least this P(top); a miss caps dependents. */
export const INFER_KNOWN_P = 0.8
export const INFER_UNKNOWN_P = 0.3

// Traits (8.7) -------------------------------------------------------------------------------

/** Rolling rates are exponential moving averages with this weight per item. */
export const TRAIT_EMA = 0.05
/** Weight per session for session-level traits. */
export const TRAIT_SESSION_EMA = 0.2
/** Skims: steps revealed faster than this many words per second. */
export const SKIM_WORDS_PER_SECOND = 4
/** Help, quits and guesses above these rates move p* up (easier) a little. */
export const DRIFT_QUIT_RATE = 0.15
export const DRIFT_SOLUTION_RATE = 0.15
export const DRIFT_GUESS_RATE = 0.1

// Progress (section 12) -----------------------------------------------------------------------

/** Weekly topic snapshots kept for the trend on the topic page. */
export const SNAPSHOT_WEEKS = 12
