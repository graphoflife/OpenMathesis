/**
 * Smoke test of the simulator plumbing with a handful of students. The
 * targets themselves are enforced by `pnpm sim` (a CI step), with enough
 * students for the shares to mean something.
 */
import { describe, expect, it } from 'vitest'
import { AREA, calibrate, newRun, session, successExperiment } from './run.ts'
import { finishExperiment, worldLearningExperiment } from './world.ts'

describe('simulator', () => {
  it('calibrates and runs sessions through the engine', () => {
    const run = newRun('smoke', { schoolYear: 4, frontier: 4.2, learning: true })
    const items = calibrate(run)
    expect(items).toBeGreaterThan(0)
    expect(items).toBeLessThanOrEqual(15)
    expect(Math.abs(run.learner.areas[AREA]!.g - 4.2)).toBeLessThan(1.5)
    session(run)
    // Checks are evidence, not feed items (PLAN.md 18 A).
    expect(run.feed.length).toBeGreaterThan(10)
    expect(run.feed.length).toBeLessThanOrEqual(20)
    expect(run.sessions).toHaveLength(1)
  })

  it('measures success near p*', () => {
    const result = successExperiment(2, 120)
    expect(result.meanRate).toBeGreaterThan(0.55)
    expect(result.meanRate).toBeLessThan(0.95)
  })

  it('plays quests of the village (world mode)', { timeout: 60_000 }, () => {
    const finish = finishExperiment()
    expect(finish.failed).toEqual([])
    const world = worldLearningExperiment(2, 2)
    expect(world.tasksPerDay).toBeGreaterThan(10)
    expect(world.worldGain).toBeGreaterThan(0)
  })
})
