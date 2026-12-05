import { mathPack } from '@openmathesis/pack-math-ch'
import { validateWorld, worldCoverage } from '@openmathesis/world'
import { describe, expect, it } from 'vitest'
import { worldPack } from './index.ts'

describe('world-ch', () => {
  it('passes the world validator without errors', () => {
    const issues = validateWorld(worldPack, [mathPack])
    expect(issues.filter((i) => i.level === 'error')).toEqual([])
  })

  it('reports coverage for every math skill with generators', () => {
    const coverage = worldCoverage([worldPack], [mathPack])
    expect(coverage.length).toBe(
      mathPack.skills.filter((s) => mathPack.generators.some((g) => g.skill === s.id)).length,
    )
  })
})
