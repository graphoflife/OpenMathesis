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
 * Floor of U for skills that are not mastered yet: while a student learns a
 * skill, its ability moves, and 1/(1 + 0.05 n) alone falls too fast to follow
 * it (simulator: a full logit behind after 30 items). Mastered skills use the
 * formula alone.
 */
export const U_LEARNING = 0.4

/**
 * Expected learning from one practice item on a skill that is not mastered
 * yet, in logits (the learning rate of the Additive Factors Model). Added after
 * each feed attempt, so the estimate does not trail a student who is learning.
 * It is personal (`traits.gain`): it starts here and follows the model's
 * residuals on skills being learned (GAIN_RATE per unit of s − P), within
 * [0, GAIN_MAX], so it neither trails fast learners nor runs ahead of slow ones.
 */
export const PRACTICE_GAIN = 0.05
export const GAIN_RATE = 0.002
export const GAIN_MAX = 0.2
/** Goal pacing never assumes less learning per item than this. */
export const GAIN_PACING_MIN = 0.02

/**
 * The area ability G moves at two fifths of a skill's step (in logits), converted
 * to school years by PRIOR_SLOPE.
 */
export const G_STEP_SHARE = 0.4

/**
 * While the placement of an area is this unsure (spread in years), the feed asks a check at the
 * level of G every PROBE_GAP items: the level check goes on in the feed (PLAN.md 18 A).
 */
export const PROBE_SPREAD = 0.45
/** A probe is served at the level the learner solves with this chance by G: it tells most. */
export const PROBE_P = 0.5
/**
 * "Kenne ich schon" on a new skill's lesson: this many checks at its top level. Right, they move θ
 * by large steps, the skill counts as known and the feed moves on; one wrong, the skill is learnt
 * as usual, its lesson offered again.
 */
export const TEST_OUT_ITEMS = 2
export const PROBE_GAP = 2

/**
 * After a break the model forgets how sure it was: the attempt count used in
 * U(n) halves every BREAK_HALF_LIFE days without practice, so θ moves faster
 * again after the holidays.
 */
export const BREAK_HALF_LIFE_DAYS = 45

/**
 * Careless errors: even a well-known item fails now and then, so predicted
 * success tops out at 1 − SLIP (the upper asymptote of a 4PL item model).
 * Mastery and display levels use the ability itself (pTop), without it.
 */
export const SLIP = 0.04

/** Scores: first try without help, second try or after a hint, otherwise. */
export const SCORE_FIRST = 1
export const SCORE_HELPED = 0.5
export const SCORE_MISSED = 0

/** A wrong answer faster than this counts as a guess: half weight, guess counter. */
export const GUESS_MS = 1500
export const GUESS_WEIGHT = 0.5
/**
 * Weight of an answer picked from options (multiple choice): one in four is
 * right by chance, so it is half the evidence of a written answer.
 */
export const CHOICE_WEIGHT = 0.5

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
/**
 * A deck skill is mastered only when this share of its cards has an FSRS stability of at least
 * MASTERY_CARD_STABILITY_DAYS (PLAN.md phase 18 C).
 */
export const MASTERY_DECK_SHARE = 0.9
export const MASTERY_CARD_STABILITY_DAYS = 21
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
/** Instances drawn to find a new fact, or (as a fallback) a weak one. */
export const FACT_CANDIDATES = 12
/** Instances tried to find the one that asks a given fact (words.ts picks the fact). */
export const FACT_SEARCH = 400
/**
 * A skill's first item (PLAN.md 18 B): from this predicted success at the top level the learner is
 * close to the skill, gets the short lesson and is not started at the easiest level.
 */
export const LESSON_SHORT_P = 0.6

/**
 * Words and other facts inside a session (words.ts, PLAN.md phase 18 C): a missed or newly
 * introduced card comes back after RELEARN_GAP_ITEMS items, a right answer on a queued card brings
 * it back once more after RELEARN_LATER_ITEMS; a new card needs RELEARN_NEW_RIGHT right answers to
 * leave the queue. At most NEW_FACTS_PER_QUARTER_HOUR new cards per quarter of an hour. A card is
 * not asked again within NO_FACT_REPEAT_ITEMS items unless the queue brings it.
 */
export const RELEARN_GAP_ITEMS = 3
export const RELEARN_LATER_ITEMS = 8
export const RELEARN_NEW_RIGHT = 2
export const NEW_FACTS_PER_QUARTER_HOUR = 10
/** The window of that budget: a quarter of an hour, in milliseconds. */
export const NEW_FACTS_WINDOW_MS = 15 * 60_000
export const NO_FACT_REPEAT_ITEMS = 3
/** New cards shown in a row before the session asks one of them. */
export const MAX_INTROS_IN_A_ROW = 3

// Scheduler (8.3) ------------------------------------------------------------------------

export type Slot = 'learn' | 'mix' | 'confidence' | 'stretch'

export const SLOT_SHARES: Readonly<Record<Slot, number>> = {
  learn: 0.5,
  mix: 0.35,
  confidence: 0.1,
  stretch: 0.05,
}

/** Mix prefers skills whose easiest level the student solves at least this often. */
export const MIX_EASIEST_P = 0.75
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
/** After two failures in a row: the easiest level of a skill chosen for certainty. */
export const TARGET_EASIER = 1
/** Weight of the easiest level's P in that skill choice (per unit of P, on top of Confidence's). */
export const EASIER_SURE_WEIGHT = 10
export const TARGET_STRETCH = 0.6
/** Stretch score of a puzzle format (probes score 0, a look at something new −0.5). */
export const PUZZLE_SCORE = 0.5
/** After one failure the next item aims at least this high. */
export const TARGET_AFTER_FAIL = 0.95
/** A rough patch: this many failures among the last ROUGH_WINDOW items keeps the target up. */
export const ROUGH_WINDOW = 4
export const ROUGH_FAILS = 2
export const TARGET_ROUGH = 0.85
/** …from a skill whose easiest level reaches at least TARGET_AFTER_FAIL − this. */
export const RECOVER_MARGIN = 0.05
/** The last item of a session. */
export const TARGET_CLOSING = 0.92

/**
 * Closed loop on the observed success, so that the whole feed lands near p*
 * although the easy slots sit above it and the model lags fast learners. The
 * learn, mix and stretch targets move by
 *   steer + STEER_GAIN × (p* − rolling success),
 * at most STEER_RANGE either way. `steer` (in the traits) is the integral term:
 * each feed item adds STEER_INTEGRAL × (p* − score), so a lasting offset is
 * removed, not only reduced.
 */
export const STEER_GAIN = 1.5
export const STEER_INTEGRAL = 0.03
export const STEER_RANGE = 0.3
/**
 * A twin keeps the level of its problem unless P there is below this; then it
 * steps down. It comes right after a miss, so it should succeed ("Now you").
 */
export const TWIN_MIN_P = 0.9
/** The twin comes at once only when its predicted success is at least this; otherwise later. */
export const TWIN_NOW_MIN_P = 0.85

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
/**
 * Skill choice in Learn: weight against skills whose hardest level is easier
 * than the target (per unit of P), so that Learn can actually reach p*.
 */
export const REACHABLE_WEIGHT = 10
/** Skill choice in Learn: earlier skills along the curriculum first. */
export const SPINE_WEIGHT_PER_YEAR = 1.2

// Goals (8.9) ------------------------------------------------------------------------------

/**
 * Items a goal skill still needs: the logit gap to SECURE_P divided by
 * PRACTICE_GAIN (a cautious learning rate, so pacing errs on the early side),
 * at least this many to show it in the student's own answers.
 */
export const GOAL_CONFIRM_ITEMS = 5
/**
 * At least this many items for a goal skill that is not secure yet. Without it, pacing trusted a fast
 * learning gain and a goal on a large topic stayed at its minimum share until too late. 30 (what the
 * simulated students need from first practice to secure on the number strand, phase 4) met 84 % of
 * the feasible goals over 4 × 480 students; 45 meets 90 % (decision log, phase 11).
 */
export const GOAL_LEARN_ITEMS = 45
/** Share of items a goal with open skills always gets; it rises with pressure up to 1 − MIX_SHARE_MIN. */
export const GOAL_SHARE_MIN = 0.3
/** Mix keeps at least this share even under goal pressure. */
export const MIX_SHARE_MIN = 0.2
/** In the last days before a goal's due day, Mix reviews its skills. */
export const GOAL_REVISION_DAYS = 3
/** Practice days per week assumed before the student's own rhythm is known. */
export const DEFAULT_DAYS_PER_WEEK = 3

// Sessions (8.4) ---------------------------------------------------------------------------

export const DEFAULT_SESSION_MINUTES = 15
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
/** Without a school year ("ohne Klasse"): the prior sits in the middle of years 1–9 … */
export const FREE_PRIOR_G = 5
/** … and is wide enough to reach both ends. */
export const FREE_PRIOR_SD = 2.5
/** Spread of an area placed from another area's level check (one check per subject, 18 A). */
export const SHARED_PRIOR_SD = 1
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
/** Help, quits and guesses above these rates move p* up (easier) a little. */
export const DRIFT_QUIT_RATE = 0.15
export const DRIFT_SOLUTION_RATE = 0.15
export const DRIFT_GUESS_RATE = 0.1
/**
 * A student who needs no help moves p* down (more challenge) only while fewer
 * than this share of problems end unsolved; at p* = 0.75 about 15–20 % is normal.
 */
export const DRIFT_BOLD_MISS_RATE = 0.1

// Progress (section 12) -----------------------------------------------------------------------

/** Weekly topic snapshots kept for the trend on the topic page. */
export const SNAPSHOT_WEEKS = 12
/** Days of practice time kept for the export (minutes and problems per day). */
export const ACTIVITY_DAYS = 14

/** "I start from zero": how far below the area's first skill the learner is placed, in school years. */
export const ZERO_BELOW_FIRST_SKILL = 0.5
