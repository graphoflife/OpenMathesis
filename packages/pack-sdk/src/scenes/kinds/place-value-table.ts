import { whole, most } from '../check.ts'
import type { PlaceValueTableScene } from '../types.ts'
import type { SceneKind } from './kind.ts'

export const placeValueTable: SceneKind<PlaceValueTableScene> = {
  check(scene, add) {
    if (scene.places.length < 1 || scene.places.length > 16) add('1–16 places')
    scene.places.forEach((p) => add(whole(p, -6, 9, 'place')))
    if (new Set(scene.places).size !== scene.places.length) add('places must differ')
    add(most(scene.rows.length, 16, 'rows'))
    for (const row of scene.rows) {
      if (row.digits.length !== scene.places.length) add('row length')
      row.digits.forEach((d) => {
        if (d !== null && (!Number.isInteger(d) || d < 0 || d > 9)) add('digits are 0–9')
      })
    }
  },
  concealed(scene, { w }) {
    const places = scene.places.map((p) => w.placeNames[p] ?? `10^${p}`)
    return w.placeValueHidden(places)
  },
  describe(scene, { w }) {
    const places = scene.places.map((p) => w.placeNames[p] ?? `10^${p}`)
    return w.placeValue(
      places,
      scene.rows.map(
        (row) =>
          (row.op ? `${row.op} ` : '') +
          row.digits.map((x) => (x === null ? w.empty : String(x))).join(' '),
      ),
    )
  },
}
