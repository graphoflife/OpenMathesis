/** Pictures shared by the lessons, the summary and the generators of num.add-sub-100. */
import type { NumberLineScene } from '@openmathesis/pack-sdk'
import { rechenstrich, stepLabel } from '../num-numbers-100/common.ts'
import type { Jump } from './generators.ts'

/** A Rechenstrich through the given stops: the first marked as start, the last as result. */
export function stops(...at: readonly number[]): NumberLineScene {
  return rechenstrich(
    at.map((x, i) => ({ at: x, tone: i === 0 ? 'a' : i === at.length - 1 ? 'c' : 'b' })),
    at.slice(1).map((x, i) => ({ from: at[i]!, to: x, label: stepLabel(x - at[i]!) })),
  )
}

/**
 * Rechenstrich of counting up: start and target marked, the stops between
 * them as well, the jumps labelled with their size, or asked with "?".
 */
export function countUpLine(jumps: readonly Jump[], ask: boolean): NumberLineScene {
  const at = [jumps[0]![0], ...jumps.map((j) => j[1])]
  return rechenstrich(
    at.map((x, i) => ({ at: x, tone: i === 0 || i === at.length - 1 ? 'a' : 'b' })),
    jumps.map(([from, to]) => ({ from, to, label: ask ? '?' : stepLabel(to - from) })),
    ask,
  )
}
