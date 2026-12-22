import { COLUMN_CHARS, whole } from '../check.ts'
import { ASKED, type ColumnCalcScene } from '../types.ts'
import type { SceneKind } from './kind.ts'

export const columnCalc: SceneKind<ColumnCalcScene> = {
  check(scene, add) {
    add(whole(scene.width, 1, 20, 'width'))
    if (scene.lines.length < 1 || scene.lines.length > 16) add('1–16 lines')
    for (const line of scene.lines) {
      if (!COLUMN_CHARS.test(line.text)) add(`unknown character in "${line.text}"`)
      add(whole(line.end, 1, scene.width, 'end'))
      if ([...line.text].length > (line.end ?? scene.width)) add(`"${line.text}" does not fit`)
    }
  },
  concealed(_scene, { w }) {
    return w.column[0]
  },
  describe(scene, { w, notation, op }) {
    const [name, rule, carries] = w.column
    const lines = scene.lines.flatMap((line) => {
      const chars = [...line.text].map((c) =>
        c === '·' || c === ':' ? op(c) : c === '.' || c === ',' ? notation.decimal : c,
      )
      // Carries and lines with an asked square are read square by square.
      const text =
        line.small || line.text.includes(ASKED)
          ? chars
              .filter((c) => c !== ' ')
              .map((c) => (c === ASKED ? w.asked : c))
              .join(' ')
          : chars.join('').trim().replace(/ +/g, ' ')
      if (!text && !line.rule) return []
      return [(line.rule ? `${rule}, ` : '') + (line.small ? `${carries} ` : '') + text]
    })
    return `${name}${w.colon}${lines.join(w.semi)}`
  },
}
