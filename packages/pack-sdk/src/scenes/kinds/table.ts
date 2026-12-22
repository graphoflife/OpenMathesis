import { value, text } from '../check.ts'
import type { TableScene } from '../types.ts'
import type { SceneWords } from '../words/types.ts'
import type { SceneKind } from './kind.ts'

/** "Tabelle mit den Spalten x, y". */
function headOf({ header }: TableScene, w: SceneWords): string {
  const [name, withColumns] = w.table
  return header ? `${name} ${withColumns} ${header.join(', ')}` : name
}

export const table: SceneKind<TableScene> = {
  check(scene, add) {
    const cols = scene.header?.length ?? scene.rows[0]?.length ?? 0
    if (scene.rows.length < 1 || scene.rows.length > 10) add('1–10 rows')
    if (cols < 1 || cols > 8) add('1–8 columns')
    if (scene.rows.some((row) => row.length !== cols)) add('every row needs one cell per column')
    scene.header?.forEach((s) => add(text(s, 'header')))
    scene.rows.forEach((row) =>
      row.forEach((cell) =>
        add(typeof cell === 'number' ? value(cell, 'cell') : text(cell, 'cell')),
      ),
    )
  },
  concealed(scene, { w, field }) {
    const head = headOf(scene, w)
    // The heads only: column heads, and the head column of a table laid out across.
    return scene.firstColumnHeader
      ? `${head}${w.colon}${scene.rows.map((row) => field(row[0])).join(', ')}`
      : head
  },
  describe(scene, { w, field }) {
    const head = headOf(scene, w)
    const rows = scene.rows.map((row) => {
      const cells = row.map(field)
      return scene.firstColumnHeader && cells.length > 1
        ? `${cells[0]}${w.colon}${cells.slice(1).join(', ')}`
        : cells.join(', ')
    })
    return `${head}${w.colon}${rows.join(w.semi)}`
  },
}
