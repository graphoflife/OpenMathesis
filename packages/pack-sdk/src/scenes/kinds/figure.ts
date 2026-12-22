import { whole, text, most, finite, type Add } from '../check.ts'
import { ASKED, type FigureItem, type Point, type FigureScene } from '../types.ts'
import type { SceneWords } from '../words/types.ts'
import type { SceneKind } from './kind.ts'

/** "Figur auf Karopapier". */
function titleOf({ grid }: FigureScene, w: SceneWords): string {
  const [name, squares, dots] = w.figure
  return grid ? `${name} ${grid.kind === 'dots' ? dots : squares}` : name
}

export const figure: SceneKind<FigureScene> = {
  check(scene, add) {
    checkFigure(scene, add)
  },
  concealed(scene, { w }) {
    // Polygons read as "Figur" without their corners, so counting items keep their answer.
    const kinds = [
      ...new Set(
        scene.items.map((item) => (item.kind === 'polygon' ? w.figure[0] : kindName(item, w))),
      ),
    ]
    return `${titleOf(scene, w)}${w.colon}${kinds.join(', ')}`
  },
  describe(scene, { w, field, coords }) {
    const items = scene.items.map((item) =>
      describeItem(item, w, scene.grid !== undefined, field, coords),
    )
    return `${titleOf(scene, w)}${w.colon}${items.join(w.semi)}`
  },
}

/** Plane figure: corners on the grid (or within 30 units), labels short. */
function checkFigure(scene: FigureScene, add: Add): void {
  const g = scene.grid
  if (g) {
    add(whole(g.width, 1, 30, 'grid.width'))
    add(whole(g.height, 1, 30, 'grid.height'))
  }
  if (scene.items.length < 1) add('no items')
  add(most(scene.items.length, 30, 'items'))
  const all: Point[] = []
  const point = (p: Point) => {
    if (!finite(p)) add('coordinates must be finite numbers')
    else all.push(p)
  }
  for (const item of scene.items) {
    switch (item.kind) {
      case 'polygon': {
        const n = item.points.length
        if (n < 3 || n > 12) add('a polygon has 3–12 corners')
        item.points.forEach(point)
        for (const [list, what] of [
          [item.sideLabels, 'sideLabels'],
          [item.vertexLabels, 'vertexLabels'],
          [item.angleLabels, 'angleLabels'],
        ] as const) {
          if (!list) continue
          if (list.length > n) add(`more ${what} than corners`)
          list.forEach((s) => add(text(s, 'label')))
        }
        for (const i of item.rightAngles ?? []) add(whole(i, 0, n - 1, 'rightAngles'))
        break
      }
      case 'circle':
        point(item.center)
        if (!(item.r > 0 && item.r <= 15)) add('r must be above 0 and at most 15')
        else {
          all.push([item.center[0] - item.r, item.center[1] - item.r])
          all.push([item.center[0] + item.r, item.center[1] + item.r])
        }
        add(text(item.label, 'label'))
        break
      case 'segment':
      case 'axis':
        point(item.from)
        point(item.to)
        add(text(item.label, 'label'))
        break
      case 'point':
        point(item.at)
        add(text(item.label, 'label'))
        break
      case 'angle':
        point(item.vertex)
        point(item.from)
        point(item.to)
        add(text(item.label, 'label'))
        break
    }
  }
  if (g) {
    if (all.some(([x, y]) => x < -1e-9 || y < -1e-9 || x > g.width + 1e-9 || y > g.height + 1e-9))
      add('item outside the grid')
  } else if (all.length) {
    const xs = all.map((p) => p[0])
    const ys = all.map((p) => p[1])
    if (Math.max(...xs) - Math.min(...xs) > 30 || Math.max(...ys) - Math.min(...ys) > 30)
      add('figure wider or higher than 30 units')
  }
}

/** The name of a figure item, for the concealed form. */
function kindName(item: FigureItem, words: SceneWords): string {
  switch (item.kind) {
    case 'polygon':
      return words.polygon(item.points.length)
    case 'circle':
      return words.circle
    case 'segment':
      return words.segment
    case 'point':
      return words.point
    case 'axis':
      return words.axis
    case 'angle':
      return item.right ? words.rightAngle : words.angle
  }
}

/** One figure item read aloud. */
function describeItem(
  item: FigureItem,
  w: SceneWords,
  grid: boolean,
  field: (v: string | null | undefined) => string,
  coords: (p: Point) => string,
): string {
  const label = (s: string | undefined) => (s === undefined ? '' : ` ${field(s)}`)
  switch (item.kind) {
    case 'polygon': {
      const names = item.vertexLabels ?? []
      const named = names.length === item.points.length && names.every((s) => s && s !== ASKED)
      const corner = (i: number) => {
        const s = names[i]
        if (s && s !== ASKED) return s
        return grid ? coords(item.points[i]!) : w.corner(i + 1)
      }
      const parts = [w.polygon(item.points.length) + (named ? ` ${names.join('')}` : '')]
      if (grid) parts[0] += ` ${w.corners} ${item.points.map(coords).join(', ')}`
      // Sides by their corners when every corner is named: "AB 5 cm, DA gesucht".
      const n = item.points.length
      const sides = (item.sideLabels ?? []).flatMap((s, i) =>
        s === null ? [] : [named ? `${names[i]}${names[(i + 1) % n]} ${field(s)}` : field(s)],
      )
      if (sides.length) parts.push(`${w.sides} ${sides.join(', ')}`)
      if (item.rightAngles?.length) parts.push(w.rightAngles(item.rightAngles.map(corner)))
      ;(item.angleLabels ?? []).forEach((s, i) => {
        if (s !== null) parts.push(w.angleAt(field(s), corner(i)))
      })
      return parts.join(', ')
    }
    case 'circle': {
      const onLine = item.radius === true || item.diameter === true
      let text = w.circle + (onLine ? '' : label(item.label))
      if (grid) text += ` ${w.centred} ${coords(item.center)}`
      if (item.radius) text += `, ${w.radius}${label(item.label)}`
      if (item.diameter) text += `, ${w.diameter}${label(item.label)}`
      return text
    }
    case 'segment':
      return (
        w.segment +
        label(item.label) +
        (grid ? ` ${w.fromTo(coords(item.from), coords(item.to))}` : '') +
        (item.dashed ? `, ${w.dashed}` : '')
      )
    case 'point': {
      // "Punkt P(8|6)" like a point in the plane; an asked label keeps the coordinates apart.
      const named = item.label !== undefined && item.label !== ASKED
      return w.point + label(item.label) + (grid ? `${named ? '' : ' '}${coords(item.at)}` : '')
    }
    case 'axis':
      return (
        w.axis +
        label(item.label) +
        (grid ? ` ${w.fromTo(coords(item.from), coords(item.to))}` : '')
      )
    case 'angle':
      return (
        (item.right ? w.rightAngle : w.angle) +
        label(item.label) +
        (grid ? ` ${w.figure[3]} ${coords(item.vertex)}` : '')
      )
  }
}
