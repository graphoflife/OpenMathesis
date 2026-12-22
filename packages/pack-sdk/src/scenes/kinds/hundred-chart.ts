import { whole, most } from '../check.ts'
import type { HundredChartScene } from '../types.ts'
import type { Pair } from '../words/types.ts'
import type { SceneKind, Speech } from './kind.ts'

/** Blank or asked: a number the description must not say. */
const unseen = (scene: HundredChartScene, k: number) =>
  scene.ask === k || (scene.blank ?? []).includes(k)

function titleOf(scene: HundredChartScene, { w, n }: Speech): string {
  const rows = scene.rows ?? 10
  const last = scene.start + rows * 10 - 1
  // A range whose first or last number is blank would give that number away.
  const range: Pair | null =
    unseen(scene, scene.start) || unseen(scene, last) ? null : [n(scene.start), n(last)]
  return w.chart(range, rows)
}

export const hundredChart: SceneKind<HundredChartScene> = {
  check(scene, add) {
    const rows = scene.rows ?? 10
    add(whole(scene.start, 0, 1_000_000, 'start'))
    if (scene.start % 10 > 1) add('start must end in 0 or 1')
    add(whole(rows, 1, 10, 'rows'))
    const shown = (k: number) =>
      Number.isInteger(k) && k >= scene.start && k < scene.start + rows * 10
    add(most(scene.marks?.length ?? 0, 200, 'marks'))
    if ((scene.marks ?? []).some((m) => !shown(m.at))) add('mark outside the chart')
    if ((scene.blank ?? []).some((k) => !shown(k))) add('blank cell outside the chart')
    if (scene.ask !== undefined && !shown(scene.ask)) add('asked cell outside the chart')
  },
  concealed(scene, speech) {
    const { marks = [], blank = [] } = scene
    return (
      titleOf(scene, speech) +
      speech.w.chartHidden(marks.length > 0, blank.length > 0 || scene.ask !== undefined)
    )
  },
  describe(scene, speech) {
    const { w, n } = speech
    const { marks = [], blank = [] } = scene
    const at = (k: number) => {
      const i = k - scene.start
      return w.cell(Math.floor(i / 10) + 1, (i % 10) + 1)
    }
    const tones = [...new Set(marks.map((m) => m.tone ?? 'a'))]
    const sections = tones.flatMap((tone) => {
      const cells = [
        ...new Set(
          marks.filter((m) => (m.tone ?? 'a') === tone && !unseen(scene, m.at)).map((m) => m.at),
        ),
      ].sort((a, b) => a - b)
      const name = tones.length === 1 ? w.marked : w.cellTones[tone]
      return cells.length ? [`${name}${w.colon}${cells.map(n).join(', ')}`] : []
    })
    const blanks = [...new Set(blank)].sort((a, b) => a - b)
    if (blanks.length) sections.push(`${w.blankCells}${w.colon}${blanks.map(at).join(', ')}`)
    if (scene.ask !== undefined) sections.push(`${w.asked}${w.colon}${at(scene.ask)}`)
    return titleOf(scene, speech) + (sections.length ? `, ${sections.join(w.semi)}` : '')
  },
}
