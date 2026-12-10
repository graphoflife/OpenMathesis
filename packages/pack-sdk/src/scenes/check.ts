/**
 * `checkScene`: problems with a scene's data (sizes bounded, values finite, labels short). Pack
 * data is untrusted JSON, so the checks look at values, not only at types.
 */
import {
  MONEY_VALUES,
  TRIANGLE_SIDES,
  type FigureScene,
  type PictureScene,
  type PlaneScene,
  type Point,
  type Scene,
  type TreeNode,
} from './types.ts'

/** One problem, or undefined when the value is fine. */
type Problem = string | undefined
type Add = (problem: Problem) => void

const MAX_VALUE = 1e9
const MAX_TEXT = 12

/** Pattern of a picture name (as in `@openmathesis/pictures`; the validator checks the set). */
const PICTURE_NAME = /^[a-z][a-z0-9]*(-[a-z0-9]+)*$/

/** Characters allowed in a column-calc line. */
const COLUMN_CHARS = /^[0-9+−·:=.,? ]*$/

const TONES_D: readonly string[] = ['a', 'b', 'c', 'd']

const natural = (n: number, what: string): Problem =>
  !Number.isInteger(n) || n < 0 ? `${what} must be a natural number` : undefined

/** Undefined (absent) is fine. */
const whole = (n: number | undefined, lo: number, hi: number, what: string): Problem =>
  n !== undefined && (!Number.isInteger(n) || n < lo || n > hi)
    ? `${what} must be a whole number from ${lo} to ${hi}`
    : undefined

const value = (v: number | null, what: string): Problem =>
  v !== null && (!Number.isFinite(v) || Math.abs(v) > MAX_VALUE)
    ? `${what} must be a number up to 10^9`
    : undefined

const text = (s: string | null | undefined, what: string): Problem =>
  s != null && s.length > MAX_TEXT ? `${what} longer than ${MAX_TEXT} characters` : undefined

const most = (n: number, max: number, what: string): Problem =>
  n > max ? `more than ${max} ${what}` : undefined

const close = (a: number, b: number) =>
  Math.abs(a - b) <= 1e-9 * Math.max(1, Math.abs(a), Math.abs(b))

const finite = (p: Point) => p.length === 2 && p.every((v) => Number.isFinite(v))

/** Problems with a scene's data (negative counts, too many counters, …). */
export function checkScene(scene: Scene): string[] {
  const problems: string[] = []
  const add: Add = (problem) => {
    if (problem !== undefined) problems.push(`${scene.type}: ${problem}`)
  }

  switch (scene.type) {
    case 'twenty-frame': {
      scene.counters.forEach((c) => add(natural(c.count, 'count')))
      const total = scene.counters.reduce((sum, c) => sum + c.count, 0)
      if (total > 20) add('more than 20 counters')
      if ((scene.crossedOut ?? 0) > total) add('crosses out more than shown')
      break
    }
    case 'number-line': {
      if (!(scene.max > scene.min)) add('max must be above min')
      const f = scene.fractions
      if (f) add(whole(f.den, 1, 24, 'fractions.den'))
      if (!scene.empty && f) {
        if (!Number.isInteger(scene.min) || !Number.isInteger(scene.max))
          add('min and max must be whole numbers on a fraction scale')
        else if ((scene.max - scene.min) * f.den > 200) add('more than 200 ticks')
      } else if (!scene.empty) {
        if (!(scene.tick > 0)) add('tick must be positive')
        if ((scene.max - scene.min) / scene.tick > 200) add('more than 200 ticks')
      }
      add(value(scene.min, 'min'))
      add(value(scene.max, 'max'))
      add(most(scene.marks?.length ?? 0, 40, 'marks'))
      add(most(scene.jumps?.length ?? 0, 40, 'jumps'))
      for (const m of scene.marks ?? []) {
        if (m.at < scene.min || m.at > scene.max) add('mark outside range')
        add(text(m.label, 'mark label'))
      }
      for (const j of scene.jumps ?? []) {
        for (const at of [j.from, j.to]) {
          if (at < scene.min || at > scene.max) add('jump outside range')
        }
        add(text(j.label, 'jump label'))
      }
      break
    }
    case 'place-value-table':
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
      break
    case 'base-ten-blocks':
      add(most(scene.groups.length, 6, 'groups'))
      for (const g of scene.groups) {
        add(natural(g.hundreds, 'hundreds'))
        add(natural(g.tens, 'tens'))
        add(natural(g.ones, 'ones'))
        add(most(g.hundreds, 20, 'hundreds in a group'))
        add(most(g.tens, 50, 'tens in a group'))
        add(most(g.ones, 50, 'ones in a group'))
      }
      break
    case 'fraction-bars':
      add(most(scene.bars.length, 12, 'bars'))
      for (const bar of scene.bars) {
        add(natural(bar.parts, 'parts'))
        add(natural(bar.shaded, 'shaded'))
        if (bar.parts < 1 || bar.parts > 60) add('1–60 parts')
        if (bar.shaded > bar.parts) add('more shaded than parts')
        add(text(bar.label, 'label'))
      }
      break
    case 'balance-scale':
      for (const side of [scene.left, scene.right]) {
        add(natural(side.x, 'x'))
        add(natural(side.units, 'units'))
        add(value(side.x, 'x'))
        add(value(side.units, 'units'))
      }
      add(text(scene.variable, 'variable'))
      break
    case 'number-wall': {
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
      break
    }
    case 'arithmetic-triangle': {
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
      break
    }
    case 'hundred-chart': {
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
      break
    }
    case 'dot-field': {
      add(whole(scene.rows, 1, 20, 'rows'))
      add(whole(scene.cols, 1, 20, 'cols'))
      add(most(scene.fill?.length ?? 0, 6, 'fill entries'))
      ;(scene.fill ?? []).forEach((f) => add(natural(f.count, 'count')))
      const filled = (scene.fill ?? []).reduce((sum, f) => sum + f.count, 0)
      if (filled > scene.rows * scene.cols) add('more filled than cells')
      add(whole(scene.splitRow, 1, scene.rows - 1, 'splitRow'))
      add(whole(scene.splitCol, 1, scene.cols - 1, 'splitCol'))
      break
    }
    case 'area-model': {
      if (scene.rows.length < 1 || scene.rows.length > 4) add('1–4 rows')
      if (scene.cols.length < 1 || scene.cols.length > 4) add('1–4 cols')
      for (const [sizes, parts, what] of [
        [scene.rowSizes, scene.rows, 'rowSizes'],
        [scene.colSizes, scene.cols, 'colSizes'],
      ] as const) {
        if (!sizes) continue
        if (sizes.length !== parts.length) add(`${what} must match the parts`)
        if (sizes.some((s) => !(s > 0) || !Number.isFinite(s))) add(`${what} must be positive`)
      }
      ;[...scene.rows, ...scene.cols].forEach((s) => add(text(s, 'part')))
      if (scene.cells) {
        if (
          scene.cells.length !== scene.rows.length ||
          scene.cells.some((row) => row.length !== scene.cols.length)
        )
          add('cells must be rows × cols')
        scene.cells.forEach((row) => row.forEach((c) => add(text(c, 'cell'))))
      }
      break
    }
    case 'equal-groups':
      add(whole(scene.groups, 0, 12, 'groups'))
      add(whole(scene.each, 0, 12, 'each'))
      add(whole(scene.loose, 0, 40, 'loose'))
      if (scene.groups === 0 && !scene.loose) add('nothing to show')
      break
    case 'tree': {
      const walk = (node: TreeNode, depth: number) => {
        if (depth > 5) {
          add('more than 5 levels')
          return
        }
        add(text(node.label, 'label'))
        const kids = node.children ?? []
        if (kids.length !== 0 && kids.length !== 2) add('a node has 0 or 2 children')
        if (scene.kind === 'calc' && kids.length > 0 && !node.op) add('a joining node needs op')
        kids.forEach((k) => walk(k, depth + 1))
      }
      walk(scene.root, 1)
      break
    }
    case 'column-calc':
      add(whole(scene.width, 1, 20, 'width'))
      if (scene.lines.length < 1 || scene.lines.length > 16) add('1–16 lines')
      for (const line of scene.lines) {
        if (!COLUMN_CHARS.test(line.text)) add(`unknown character in "${line.text}"`)
        add(whole(line.end, 1, scene.width, 'end'))
        if ([...line.text].length > (line.end ?? scene.width)) add(`"${line.text}" does not fit`)
      }
      break
    case 'double-line':
      add(most(scene.marks.length, 12, 'marks'))
      for (const m of scene.marks) {
        if (!(m.at >= 0 && m.at <= 1)) add('mark outside 0–1')
        add(text(m.top, 'label'))
        add(text(m.bottom, 'label'))
      }
      if (scene.shaded !== undefined && !(scene.shaded >= 0 && scene.shaded <= 1))
        add('shaded outside 0–1')
      add(text(scene.topUnit, 'unit'))
      add(text(scene.bottomUnit, 'unit'))
      break
    case 'fraction-shape':
      add(whole(scene.parts, 1, 24, 'parts'))
      if (scene.shaded.some((i) => !Number.isInteger(i) || i < 0 || i >= scene.parts))
        add('shaded part outside the shape')
      if (new Set(scene.shaded).size !== scene.shaded.length) add('a part is shaded twice')
      if (scene.sizes) {
        if (scene.sizes.length !== scene.parts) add('one size per part')
        if (scene.sizes.some((s) => !(s > 0) || !Number.isFinite(s))) add('sizes must be positive')
      }
      break
    case 'picture': {
      // Pack data is untrusted JSON: check the shape, not only the type.
      const pictures: PictureScene['pictures'] = Array.isArray(scene.pictures) ? scene.pictures : []
      if (pictures.length < 1) add('no pictures')
      add(most(pictures.length, 6, 'entries'))
      let total = 0
      for (const entry of pictures) {
        const name: unknown = entry?.picture
        if (typeof name !== 'string' || !PICTURE_NAME.test(name))
          add(`"${String(name)}" is not a picture name`)
        add(whole(entry.count, 1, 10, 'count'))
        total += entry.count ?? 1
      }
      add(most(total, 20, 'pictures'))
      if (typeof scene.label !== 'string' || scene.label.trim() === '') add('label is missing')
      else if (scene.label.length > 200) add('label longer than 200 characters')
      else if (/[$\n]/.test(scene.label)) add('label must be plain text (no $ or line break)')
      break
    }
    case 'clock':
      add(whole(scene.hours, 0, 23, 'hours'))
      add(whole(scene.minutes, 0, 59, 'minutes'))
      add(whole(scene.seconds, 0, 59, 'seconds'))
      break
    case 'money': {
      if (scene.items.length < 1) add('no coins or notes')
      add(most(scene.items.length, MONEY_VALUES.length, 'items'))
      for (const item of scene.items) {
        if (!(MONEY_VALUES as readonly number[]).includes(item.value))
          add(`${item.value} Rappen is not a Swiss coin or note`)
        add(natural(item.count, 'count'))
      }
      const pieces = scene.items.reduce((sum, item) => sum + item.count, 0)
      add(most(pieces, 30, 'coins and notes'))
      if (pieces === 0) add('no coins or notes')
      break
    }
    case 'ruler':
      add(whole(scene.length, 1, 30, 'length'))
      if (scene.object) {
        const { from, to } = scene.object
        if (!(from >= 0 && to > from && to <= scene.length * 10))
          add('object must lie on the ruler, from < to')
        add(text(scene.object.label, 'object label'))
      }
      break
    case 'figure':
      checkFigure(scene, add)
      break
    case 'solid':
      for (const s of Object.values(scene.labels ?? {})) add(text(s, 'label'))
      if (scene.net && scene.kind !== 'cube' && scene.kind !== 'cuboid')
        add('a net only for cube and cuboid')
      break
    case 'cubes': {
      const rows = scene.heights.length
      const cols = scene.heights[0]?.length ?? 0
      if (rows < 1 || rows > 6 || cols < 1 || cols > 6) add('1–6 rows and 1–6 columns')
      if (scene.heights.some((row) => row.length !== cols)) add('rows must have the same length')
      scene.heights.forEach((row) => row.forEach((h) => add(whole(h, 0, 9, 'height'))))
      break
    }
    case 'plane':
      checkPlane(scene, add)
      break
    case 'chart': {
      const n = scene.categories.length
      if (n < 1 || n > 12) add('1–12 categories')
      if (scene.values.length !== n) add('one value per category')
      scene.categories.forEach((s) => add(text(s, 'category')))
      add(text(scene.unit, 'unit'))
      for (const v of scene.values) {
        if (!(v >= 0 && v <= 1e6) || !Number.isFinite(v)) add('values must be from 0 to 10^6')
        if (scene.kind === 'tally') add(whole(v, 0, 50, 'tally value'))
      }
      const top = Math.max(0, ...scene.values)
      if (scene.max !== undefined) {
        if (!(scene.max > 0) || !Number.isFinite(scene.max)) add('max must be positive')
        else if (scene.max < top) add('a value is above max')
      }
      if (scene.step !== undefined) {
        if (!(scene.step > 0) || !Number.isFinite(scene.step)) add('step must be positive')
        else if ((scene.max ?? top) / scene.step > 20) add('more than 20 axis steps')
      }
      if (scene.perIcon !== undefined && !(scene.perIcon > 0 && Number.isFinite(scene.perIcon)))
        add('perIcon must be positive')
      if (scene.kind === 'pictogram' && top / (scene.perIcon ?? 1) > 20)
        add('more than 20 icons in a row')
      if (scene.ask !== undefined) add(whole(scene.ask, 0, n - 1, 'ask'))
      break
    }
    case 'table': {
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
      break
    }
    case 'chance': {
      scene.parts.forEach((p) => {
        add(natural(p.count, 'count'))
        add(text(p.label, 'label'))
        if (p.tone !== undefined && !TONES_D.includes(p.tone)) add('tone must be a, b, c or d')
      })
      add(most(scene.parts.length, 8, 'parts'))
      const total = scene.parts.reduce((sum, p) => sum + p.count, 0)
      if (scene.kind === 'spinner') {
        if (total < 1) add('a spinner needs sectors')
        add(most(total, 24, 'sectors'))
      } else if (scene.kind === 'urn') {
        if (total < 1) add('an urn needs balls')
        add(most(total, 30, 'balls'))
      } else if (scene.faces) {
        const [lo, hi, max] = scene.kind === 'dice' ? [1, 6, 2] : [0, 1, 3]
        if (scene.faces.length < 1) add('faces must not be empty')
        add(most(scene.faces.length, max, scene.kind === 'dice' ? 'dice' : 'coins'))
        scene.faces.forEach((f) => add(whole(f, lo, hi, 'face')))
      }
      break
    }
    default: {
      // Every type is handled; a type outside the catalog (untrusted JSON) has nothing to check.
      const _unknown: never = scene
    }
  }
  return [...new Set(problems)]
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
