import { whole, value, close } from '../check.ts'
import { TRIANGLE_SIDES, type ArithmeticTriangleScene } from '../types.ts'
import type { SceneKind } from './kind.ts'

export const arithmeticTriangle: SceneKind<ArithmeticTriangleScene> = {
  check(scene, add) {
    if (scene.inner.length !== 3 || scene.outer.length !== 3)
      add('three inner and three outer fields')
    scene.inner.forEach((v) => add(value(v, 'inner field')))
    scene.outer.forEach((v) => add(value(v, 'outer field')))
    if (scene.dots)
      scene.inner.forEach((v) => add(v === null ? undefined : whole(v, 0, 20, 'dots')))
    TRIANGLE_SIDES.forEach(([p, q], i) => {
      const [o, a, b] = [scene.outer[i], scene.inner[p], scene.inner[q]]
      if (typeof o === 'number' && typeof a === 'number' && typeof b === 'number')
        if (!close(o, a + b)) add(`outer field ${i} is not the sum of its two corners`)
    })
    if (scene.ask) add(whole(scene.ask.index, 0, 2, 'ask.index'))
  },
  concealed(scene, { w }) {
    return w.triangle[0] + (scene.dots ? ` ${w.withDots}` : '')
  },
  describe(scene, { w, n }) {
    const [name, inside, top, left, right, outside, sLeft, sBottom, sRight] = w.triangle
    const show = (place: 'inner' | 'outer', i: number, v: number | null) =>
      scene.ask?.place === place && scene.ask.index === i
        ? w.asked
        : v === null
          ? w.empty
          : place === 'inner' && scene.dots
            ? w.dots(v)
            : n(v)
    const [i0, i1, i2] = scene.inner.map((v, i) => show('inner', i, v))
    const [o0, o1, o2] = scene.outer.map((v, i) => show('outer', i, v))
    return (
      `${name}, ${inside} ${top} ${i0}, ${left} ${i1}, ${right} ${i2}` +
      `${w.semi}${outside} ${sLeft} ${o0}, ${sBottom} ${o1}, ${sRight} ${o2}`
    )
  },
}
