/**
 * The simulator targets (PLAN.md 8.8, 8.9), shared by `pnpm sim` and the
 * test that runs in CI.
 */
import {
  calibrationExperiment,
  efficiencyExperiment,
  goalExperiment,
  reviewExperiment,
  successExperiment,
} from './run.ts'
import { lessonsExperiment } from './lessons.ts'
import { placementExperiment } from './placement.ts'
import { followsExperiment, wordListExperiment, wordsExperiment } from './words.ts'
import { finishExperiment, worldLearningExperiment } from './world.ts'

export interface TargetResult {
  readonly name: string
  readonly value: string
  readonly target: string
  readonly pass: boolean
  readonly detail?: string
  /**
   * Reported but not gating: the village world is switched off unless the build sets
   * VITE_PROTOTYPES=1 (PLAN.md phase 18 F), so its targets cannot fail a run for a feature
   * nobody sees.
   */
  readonly informational?: boolean
}

const WORLD_ON = process.env['VITE_PROTOTYPES'] === '1'

const pct = (x: number) => `${(x * 100).toFixed(1)} %`

/**
 * Every experiment with the targets it answers. They do not depend on each other, so `pnpm sim`
 * runs each in a worker (cli.ts). `n` scales a number of students, `salt` draws other students.
 */
const EXPERIMENTS = {
  success: (n, salt) => {
    const success = successExperiment(n(120), undefined, salt)
    return [
      {
        name: 'success within ±0.05 of p* (balanced, plus drift) after 30 items',
        value: pct(success.near.share),
        target: '≥ 90 % of students',
        pass: success.near.share >= 0.9,
        detail: `mean success ${pct(success.meanRate)}, mean offset from p* ${(success.meanOffset * 100).toFixed(1)} points`,
      },
      {
        name: 'sessions with three or more failures in a row',
        value: pct(success.runsOfThree.share),
        target: '< 5 %',
        pass: success.runsOfThree.share < 0.05,
        detail: `${success.runsOfThree.passed} of ${success.runsOfThree.total} sessions`,
      },
    ]
  },
  calibration: (n, salt) => {
    const calibration = calibrationExperiment(n(500), salt)
    return [
      {
        name: 'calibration within ±1 year',
        value: pct(calibration.within1.share),
        target: '≥ 85 % after ≤ 15 items',
        pass: calibration.within1.share >= 0.85 && calibration.maxItems <= 15,
        detail: `at most ${calibration.maxItems} items`,
      },
      {
        name: 'calibration within ±0.5 year after 60 feed items',
        value: pct(calibration.within05.share),
        target: '≥ 85 %',
        pass: calibration.within05.share >= 0.85,
        detail: `mean error ${calibration.meanError.toFixed(2)} years`,
      },
    ]
  },
  efficiency: (n, salt) => {
    const efficiency = efficiencyExperiment(n(40), undefined, salt)
    return [
      {
        name: 'items to master a target set, engine ÷ random order',
        value: efficiency.ratio.toFixed(2),
        target: '≤ 0.75',
        pass: efficiency.ratio <= 0.75,
        detail: `engine ${efficiency.engineMean.toFixed(0)}, random ${efficiency.randomMean.toFixed(0)} items (${efficiency.students} students)`,
      },
    ]
  },
  reviews: (n, salt) => {
    const reviews = reviewExperiment(n(30), undefined, salt)
    return [
      {
        name: 'due reviews served within two sessions',
        value: pct(reviews.share),
        target: '100 %',
        pass: reviews.passed === reviews.total,
        detail: `${reviews.passed} of ${reviews.total}${reviews.late.length ? `; late: ${reviews.late.join(', ')}` : ''}`,
      },
    ]
  },
  goals: (n, salt) => {
    const goals = goalExperiment(n(160), true, salt)
    const noGoals = goalExperiment(n(160), false, salt)
    return [
      {
        name: 'feasible goals met by the due day (next topic, two weeks)',
        value: pct(goals.share),
        target: '≥ 85 %',
        pass: goals.share >= 0.85,
        detail: `${goals.passed} of ${goals.total}; without the goal: ${pct(noGoals.share)}`,
      },
    ]
  },
  lessons: (n, salt) => {
    const lessons = lessonsExperiment(n(40), undefined, salt)
    return [
      {
        name: 'lessons: every first item of a skill with a lesson comes after it',
        value: pct(lessons.share),
        target: '100 %',
        pass: lessons.taught === lessons.first,
        detail: `${lessons.taught} of ${lessons.first}${lessons.missing.length ? `; without: ${lessons.missing.slice(0, 5).join(', ')}` : ''}`,
      },
    ]
  },
  placement: (n, salt) => {
    const placement = placementExperiment(n(40), salt)
    return [
      {
        name: "placement: a true beginner's first 10 items from the lowest year band",
        value: pct(placement.beginners.share),
        target: '≥ 95 %',
        pass: placement.beginners.share >= 0.95,
        detail: Object.entries(placement.cohorts)
          .map(([name, c]) => `${name} ${c.ok} of ${c.total}`)
          .join(', '),
      },
      {
        name: 'placement: placed two years too low, within a year after 30 feed items',
        value: pct(placement.low.ok / placement.low.total),
        target: '≥ 85 %',
        pass: placement.low.ok >= 0.85 * placement.low.total,
        detail: `${placement.low.ok} of ${placement.low.total}`,
      },
      {
        name: 'placement: placed two years too high, within a year after 30 feed items',
        value: pct(placement.high.ok / placement.high.total),
        target: '≥ 85 %',
        pass: placement.high.ok >= 0.85 * placement.high.total,
        detail: `${placement.high.ok} of ${placement.high.total}`,
      },
    ]
  },
  words: (n, salt) => {
    const words = wordsExperiment(n(60), salt)
    return [
      {
        name: 'words: missed cards asked again in the same session',
        value: pct(words.share),
        target: '≥ 95 %',
        pass: words.share >= 0.95,
        detail: `${words.returned} of ${words.misses} (skill ${words.skill})`,
      },
      {
        name: 'words: new cards per quarter of an hour',
        value: String(words.maxNewPerQuarter),
        target: `≤ ${words.budget}`,
        pass: words.maxNewPerQuarter <= words.budget,
      },
    ]
  },
  wordList: (n, salt) => {
    const list = wordListExperiment(n(12), salt)
    return [
      {
        name: "words: new cards while more are due than a quarter hour's budget (200 cards, 60 days)",
        value: String(list.underLoad),
        target: '0',
        pass: list.underLoad === 0,
        detail: `${list.introduced} new cards shown to ${list.students} students`,
      },
      {
        name: 'words: a list of 200 cards mastered with fewer than 80 % of them stable',
        value: String(list.early),
        target: '0 days',
        pass: list.early === 0,
        detail: `mastered within 60 days: ${list.mastered} of ${list.students}; stable at the end ${pct(list.coverage)}`,
      },
    ]
  },
  writing: (n, salt) => {
    const follows = followsExperiment(n(30), salt)
    return [
      {
        name: 'words: a word asked to be written before its picture card is known',
        value: String(follows.early),
        target: '0',
        pass: follows.early === 0,
        detail: `${follows.written} new words written by ${follows.students} students`,
      },
      {
        name: 'words: writing starts before the whole picture deck is mastered',
        value: pct(follows.started ? follows.beforeDeck / follows.started : 0),
        target: '≥ 90 %',
        pass: follows.started > 0 && follows.beforeDeck >= 0.9 * follows.started,
        detail: `${follows.beforeDeck} of ${follows.started} students who wrote (of ${follows.students})`,
      },
    ]
  },
  worldQuests: (n, salt) => {
    const finish = finishExperiment(salt)
    return [
      {
        name: 'world: every quest template finished by students of its school years',
        value: pct(finish.share),
        target: '100 %',
        pass: finish.finished === finish.total,
        ...(WORLD_ON ? {} : { informational: true }),
        detail: `${finish.finished} of ${finish.total}${finish.failed.length ? `; stuck: ${finish.failed.join(', ')}` : ''}`,
      },
    ]
  },
  worldLearning: (n, salt) => {
    const world = worldLearningExperiment(n(160), undefined, undefined, salt)
    return [
      {
        name: 'world: learning per minute ÷ feed',
        value: world.ratio.toFixed(2),
        target: '≥ 0.80',
        pass: world.ratio >= 0.8,
        ...(WORLD_ON ? {} : { informational: true }),
        detail: `${world.questsPerDay.toFixed(1)} quests and ${world.tasksPerDay.toFixed(1)} tasks a day in the world, ${world.feedItemsPerDay.toFixed(0)} items a day in the feed`,
      },
    ]
  },
} satisfies Record<string, (n: (count: number) => number, salt: string) => TargetResult[]>

export type ExperimentName = keyof typeof EXPERIMENTS
export const EXPERIMENT_NAMES = Object.keys(EXPERIMENTS) as ExperimentName[]

/** One experiment; `scale` shrinks the number of students for quick runs. */
export function runExperiment(name: ExperimentName, scale = 1, salt = ''): TargetResult[] {
  return EXPERIMENTS[name]((count) => Math.max(8, Math.round(count * scale)), salt)
}
