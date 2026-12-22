import { value, close } from '../check.ts'
import type { NumberWallScene } from '../types.ts'
import type { SceneKind } from './kind.ts'

export const numberWall: SceneKind<NumberWallScene> = {
  check(scene, add) {
    const n = scene.rows[0]?.length ?? 0
    if (n < 2 || n > 5) add('2–5 bricks in the bottom row')
    else if (scene.rows.length !== n || scene.rows.some((row, i) => row.length !== n - i))
      add('each row must be one brick shorter, up to a single brick')
    scene.rows.forEach((row) => row.forEach((v) => add(value(v, 'brick'))))
    scene.rows.forEach((row, r) => {
      if (r === 0) return
      row.forEach((v, i) => {
        const a = scene.rows[r - 1]?.[i]
        const b = scene.rows[r - 1]?.[i + 1]
        if (typeof v === 'number' && typeof a === 'number' && typeof b === 'number')
          if (!close(v, a + b)) add(`brick ${r}/${i} is not the sum of the two below`)
      })
    })
    if (scene.ask && scene.rows[scene.ask.row]?.[scene.ask.index] === undefined)
      add('asked brick outside the wall')
  },
  concealed(scene, { w }) {
    return w.wall(scene.rows.length)
  },
  describe(scene, { w, n }) {
    const rows = scene.rows.map((row, r) =>
      row
        .map((v, i) =>
          scene.ask?.row === r && scene.ask.index === i ? w.asked : v === null ? w.empty : n(v),
        )
        .join(', '),
    )
    return `${w.wall(scene.rows.length)}, ${w.bottomUp}${w.colon}${rows.join(w.semi)}`
  },
}
