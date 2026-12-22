import { whole, value, text, most, finite, type Add } from '../check.ts'
import { ASKED, type PlaneScene } from '../types.ts'
import type { SceneKind } from './kind.ts'

export const plane: SceneKind<PlaneScene> = {
  check(scene, add) {
    checkPlane(scene, add)
  },
  concealed(scene, { w }) {
    const points = scene.points ?? []
    const polygons = scene.polygons ?? []
    const lines = scene.lines ?? []
    return w.plane + w.planeHidden(points.length > 0, polygons.length > 0, lines.length > 0)
  },
  describe(scene, { w, n, field, coords }) {
    const points = scene.points ?? []
    const polygons = scene.polygons ?? []
    const lines = scene.lines ?? []
    const sections = [w.ranges([n(scene.x[0]), n(scene.x[1])], [n(scene.y[0]), n(scene.y[1])])]
    if (points.length)
      sections.push(
        `${w.pointsWord} ${points
          .map((p) => (p.label === ASKED ? w.asked : `${p.label ?? ''}${coords([p.x, p.y])}`))
          .join(', ')}`,
      )
    for (const poly of polygons) {
      const kind = poly.points.length === 2 ? w.segment : w.polygon(poly.points.length)
      sections.push(`${kind} ${poly.points.map(coords).join(', ')}`)
    }
    for (const line of lines) {
      const label = line.label === undefined ? '' : ` ${field(line.label)}`
      if (line.kind === 'line')
        sections.push(`${w.line}${label}${w.colon}${equation(line.m, line.q, n)}`)
      else if (line.kind === 'segment')
        sections.push(`${w.segment}${label} ${w.fromTo(coords(line.from), coords(line.to))}`)
      else {
        const pts = line.points
        sections.push(
          `${w.curve}${label} ` +
            (pts.length <= 8
              ? `${w.through} ${pts.map(coords).join(', ')}`
              : w.fromTo(coords(pts[0]!), coords(pts.at(-1)!))),
        )
      }
    }
    return `${w.plane}, ${sections.join(w.semi)}`
  },
}

/** Coordinate plane: ranges and steps bounded, points and polygons inside. */
function checkPlane(scene: PlaneScene, add: Add): void {
  const step = scene.step ?? 1
  if (!(step > 0) || !Number.isFinite(step)) add('step must be positive')
  for (const [[lo, hi], axis] of [
    [scene.x, 'x'],
    [scene.y, 'y'],
  ] as const) {
    add(value(lo, axis))
    add(value(hi, axis))
    if (!(hi > lo)) add(`${axis}: max must be above min`)
    else if (hi - lo > 40) add(`${axis}: span more than 40`)
    else if (step > 0 && (hi - lo) / step > 40) add(`${axis}: more than 40 steps`)
  }
  add(whole(scene.labelEvery, 1, 20, 'labelEvery'))
  const inside = (x: number, y: number) =>
    x >= scene.x[0] && x <= scene.x[1] && y >= scene.y[0] && y <= scene.y[1]
  add(most(scene.points?.length ?? 0, 26, 'points'))
  for (const p of scene.points ?? []) {
    if (!finite([p.x, p.y])) add('coordinates must be finite numbers')
    else if (!inside(p.x, p.y)) add('point outside the plane')
    add(text(p.label, 'label'))
  }
  add(most(scene.polygons?.length ?? 0, 6, 'polygons'))
  for (const poly of scene.polygons ?? []) {
    if (poly.points.length < 2 || poly.points.length > 12) add('a polygon has 2–12 corners')
    if (poly.points.some((p) => !finite(p) || !inside(p[0], p[1])))
      add('polygon corner outside the plane')
  }
  add(most(scene.lines?.length ?? 0, 6, 'lines'))
  for (const line of scene.lines ?? []) {
    add(text(line.label, 'label'))
    if (line.kind === 'line') {
      add(value(line.m, 'm'))
      add(value(line.q, 'q'))
    } else if (line.kind === 'segment') {
      if (![line.from, line.to].every((p) => finite(p) && inside(p[0], p[1])))
        add('segment outside the plane')
    } else {
      if (line.points.length < 2 || line.points.length > 100) add('a curve has 2–100 points')
      if (line.points.some((p) => !finite(p) || Math.abs(p[0]) > 1e6 || Math.abs(p[1]) > 1e6))
        add('curve points must be finite numbers')
    }
  }
}
/** "y = 2x + 1", "y = −x", "y = 3" in the locale's numbers. */
function equation(m: number, q: number, n: (x: number) => string): string {
  const slope = m === 0 ? '' : m === 1 ? 'x' : m === -1 ? '−x' : `${n(m)}x`
  if (!slope) return `y = ${n(q)}`
  if (q === 0) return `y = ${slope}`
  return q > 0 ? `y = ${slope} + ${n(q)}` : `y = ${slope} − ${n(-q)}`
}
