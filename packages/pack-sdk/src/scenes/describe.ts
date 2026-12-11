/**
 * `describeScene`: the text alternative of a scene, for screen readers and read-aloud. The
 * structure lives here, the words and sentence patterns of each locale in `words/`. A concealed
 * scene (`conceal`) names only the picture, never the values an item asks for.
 */
import { formatNumber, NOTATION, rat, unitSymbol, type Locale } from '@openmathesis/core'
import { fractionLabel } from './fraction-label.ts'
import {
  ASKED,
  type FigureItem,
  type Point,
  type Scene,
  type TreeNode,
  type Tone,
} from './types.ts'
import { deCH } from './words/de-CH.ts'
import { en } from './words/en.ts'
import { frCH } from './words/fr-CH.ts'
import { itCH } from './words/it-CH.ts'
import { rm } from './words/rm.ts'
import { join, NB } from './words/text.ts'
import type { Gender, Pair, SceneWords } from './words/types.ts'

const WORDS: Record<Locale, SceneWords> = {
  'de-CH': deCH,
  'fr-CH': frCH,
  'it-CH': itCH,
  en,
  rm,
}

/** The text alternative of a scene in a locale (for screen readers and read-aloud). */
export function describeScene(scene: Scene, locale: Locale): string {
  const text = sceneText(scene, locale)
  return WORDS[locale].typeset?.(text) ?? text
}

function sceneText(scene: Scene, locale: Locale): string {
  const w = WORDS[locale]
  const notation = NOTATION[locale]
  const hide = scene.conceal === true
  const n = (x: number) => formatNumber(rat(Math.round(x * 1000), 1000), notation)
  /** A box, cell or label: its text or number, "leer" for null, "gesucht" for "?". */
  const field = (v: string | number | null | undefined) =>
    v === null || v === undefined
      ? w.empty
      : v === ASKED
        ? w.asked
        : typeof v === 'number'
          ? n(v)
          : v
  /** A point in the locale's notation: (2|3), (2 ; 3), (2, 3). */
  const coords = (p: Point) => w.coords(n(p[0]), n(p[1]))
  const op = (o: string) => (o === '·' ? notation.times : o === ':' ? notation.divide : o)
  /** "a op b" (French spacing before a colon: `typeset`). */
  const binary = (a: string, o: string, b: string) => `${a} ${op(o)} ${b}`

  switch (scene.type) {
    case 'twenty-frame':
      if (hide) return w.twentyFrameHidden((scene.crossedOut ?? 0) > 0)
      return w.twentyFrame(
        scene.counters.map((c) => c.count),
        scene.crossedOut ?? 0,
      )
    case 'number-line': {
      const f = scene.fractions
      const value = (x: number) => {
        const label = f && fractionLabel(x, f.den, f.mixed)
        if (!label) return n(x)
        const sign = label.negative ? '−' : ''
        if (label.num === 0) return n(label.negative ? -label.whole : label.whole)
        return `${sign}${label.whole ? `${label.whole} ` : ''}${label.num}/${label.den}`
      }
      const range: Pair | null = scene.empty ? null : [n(scene.min), n(scene.max)]
      if (hide) return w.numberLineHidden(range, scene.marks?.length ?? 0, scene.jumps?.length ?? 0)
      // A jump's ends read as the mark there when the mark has its own label (a clock time).
      const at = (x: number) => {
        const mark = scene.marks?.find(
          (m) => m.at === x && m.label !== undefined && m.label !== '?',
        )
        return mark?.label !== undefined ? field(mark.label) : value(x)
      }
      return w.numberLine(
        range,
        (scene.marks ?? []).map((m) => (m.label === undefined ? value(m.at) : field(m.label))),
        (scene.jumps ?? []).map((j) => [at(j.from), at(j.to)]),
      )
    }
    case 'place-value-table': {
      const places = scene.places.map((p) => w.placeNames[p] ?? `10^${p}`)
      if (hide) return w.placeValueHidden(places)
      return w.placeValue(
        places,
        scene.rows.map(
          (row) =>
            (row.op ? `${row.op} ` : '') +
            row.digits.map((x) => (x === null ? w.empty : String(x))).join(' '),
        ),
      )
    }
    case 'base-ten-blocks':
      if (hide) return w.blocksHidden
      return w.blocks(scene.groups.map((g) => [g.hundreds, g.tens, g.ones]))
    case 'fraction-bars':
      if (hide) return w.fractionBarsHidden
      return w.fractionBars(
        scene.bars.map((b) => [
          b.parts,
          b.shaded,
          b.label === undefined ? undefined : field(b.label),
        ]),
      )
    case 'balance-scale':
      if (hide) return w.balanceHidden
      return w.balance(
        w.balanceSide(scene.left.x, scene.left.units, scene.variable),
        w.balanceSide(scene.right.x, scene.right.units, scene.variable),
      )
    case 'number-wall': {
      if (hide) return w.wall(scene.rows.length)
      const rows = scene.rows.map((row, r) =>
        row
          .map((v, i) =>
            scene.ask?.row === r && scene.ask.index === i ? w.asked : v === null ? w.empty : n(v),
          )
          .join(', '),
      )
      return `${w.wall(scene.rows.length)}, ${w.bottomUp}${w.colon}${rows.join(w.semi)}`
    }
    case 'arithmetic-triangle': {
      const [name, inside, top, left, right, outside, sLeft, sBottom, sRight] = w.triangle
      if (hide) return name + (scene.dots ? ` ${w.withDots}` : '')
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
    }
    case 'hundred-chart': {
      const rows = scene.rows ?? 10
      const last = scene.start + rows * 10 - 1
      const blank = new Set(scene.blank ?? [])
      const unseen = (k: number) => blank.has(k) || scene.ask === k
      // A range whose first or last number is blank would give that number away.
      const range: Pair | null =
        unseen(scene.start) || unseen(last) ? null : [n(scene.start), n(last)]
      const marks = scene.marks ?? []
      if (hide)
        return (
          w.chart(range, rows) +
          w.chartHidden(marks.length > 0, blank.size > 0 || scene.ask !== undefined)
        )
      const at = (k: number) => {
        const i = k - scene.start
        return w.cell(Math.floor(i / 10) + 1, (i % 10) + 1)
      }
      const tones = [...new Set(marks.map((m) => m.tone ?? 'a'))]
      const sections = tones.flatMap((tone) => {
        const cells = [
          ...new Set(
            marks.filter((m) => (m.tone ?? 'a') === tone && !unseen(m.at)).map((m) => m.at),
          ),
        ].sort((a, b) => a - b)
        const name = tones.length === 1 ? w.marked : w.cellTones[tone]
        return cells.length ? [`${name}${w.colon}${cells.map(n).join(', ')}`] : []
      })
      const blanks = [...blank].sort((a, b) => a - b)
      if (blanks.length) sections.push(`${w.blankCells}${w.colon}${blanks.map(at).join(', ')}`)
      if (scene.ask !== undefined) sections.push(`${w.asked}${w.colon}${at(scene.ask)}`)
      return w.chart(range, rows) + (sections.length ? `, ${sections.join(w.semi)}` : '')
    }
    case 'dot-field': {
      const split = scene.splitRow !== undefined || scene.splitCol !== undefined
      if (hide) return w.dotFieldHidden(scene.squares === true, split)
      const fill: [Tone | 'empty', number][] = []
      if (scene.fill) {
        for (const f of scene.fill) {
          const same = fill.find(([t]) => t === f.tone)
          if (same) same[1] += f.count
          else if (f.count > 0) fill.push([f.tone, f.count])
        }
        const rest = scene.rows * scene.cols - scene.fill.reduce((sum, f) => sum + f.count, 0)
        if (rest > 0) fill.push(['empty', rest])
        // All cells in tone a reads like the default: no "davon".
        if (fill.length === 1 && fill[0]![0] === 'a') fill.length = 0
      }
      return w.dotField(scene.squares === true, scene.rows, scene.cols, fill, [
        scene.splitRow ?? 0,
        scene.splitCol ?? 0,
      ])
    }
    case 'area-model': {
      const [rect, cross] = w.area
      const name = scene.cross ? cross : rect
      if (hide) return `${name}, ${scene.rows.length} ${w.by} ${scene.cols.length} ${w.cells}`
      const factor = (parts: readonly string[]) => {
        const shown = parts.map((p) => field(p))
        // A negative part reads as a minus: (x − 4), not (x + −4).
        const sum = shown
          .map((p, i) => (i === 0 ? p : /^[−-]/.test(p) ? ` − ${p.slice(1)}` : ` + ${p}`))
          .join('')
        return shown.length > 1 ? `(${sum})` : sum
      }
      const cells = scene.cells
        ? `, ${w.cells}${w.colon}${scene.cells.map((row) => row.map(field).join(', ')).join(w.semi)}`
        : ''
      return `${name} ${factor(scene.rows)} ${w.times} ${factor(scene.cols)}${cells}`
    }
    case 'equal-groups':
      if (hide) return w.groupsHidden(scene.groups > 0, scene.each > 0, (scene.loose ?? 0) > 0)
      return w.groups(scene.groups, scene.each, scene.loose ?? 0)
    case 'tree': {
      const [factorName, calcName] = w.tree
      const name = scene.kind === 'factor' ? factorName : calcName
      if (hide) return name
      const lines: string[] = []
      const marked: string[] = []
      const visit = (node: TreeNode) => {
        const [a, b] = node.children ?? []
        if (node.tone && node.label !== null && node.label !== ASKED) marked.push(node.label)
        if (!a || !b) return
        const joined = binary(field(a.label), node.op ?? '·', field(b.label))
        if (scene.kind === 'factor') {
          lines.push(`${field(node.label)} = ${joined}`)
          visit(a)
          visit(b)
        } else {
          visit(a)
          visit(b)
          lines.push(`${joined} = ${field(node.label)}`)
        }
      }
      visit(scene.root)
      if (!lines.length) lines.push(field(scene.root.label))
      return (
        `${name}${w.colon}${lines.join(w.semi)}` +
        (marked.length ? `${w.semi}${w.marked}${w.colon}${marked.join(', ')}` : '')
      )
    }
    case 'column-calc': {
      const [name, rule, carries] = w.column
      if (hide) return name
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
    }
    case 'double-line': {
      const [barName, lineName] = w.doubleLine
      const name = scene.bar ? barName : lineName
      if (hide) return name
      const unit = (v: string | null | undefined, u: string | undefined) =>
        v === null || v === undefined || v === ASKED || !u ? field(v) : `${v}\u00a0${u}`
      const marks = [...scene.marks].sort((a, b) => a.at - b.at)
      const pairs = marks.map((m) => {
        const top = m.top === undefined ? '' : unit(m.top, scene.topUnit)
        const bottom = m.bottom === undefined ? '' : unit(m.bottom, scene.bottomUnit)
        return top && bottom ? `${top} ${w.corresponds} ${bottom}` : top || bottom
      })
      let shaded = ''
      if (scene.shaded !== undefined && scene.shaded > 0) {
        const end = marks.find((m) => Math.abs(m.at - scene.shaded!) < 1e-9)
        const to = end?.bottom ?? end?.top
        shaded =
          w.semi +
          (to !== undefined && to !== null && to !== ASKED
            ? w.shadedTo(unit(to, end?.bottom != null ? scene.bottomUnit : scene.topUnit))
            : w.partlyShaded)
      }
      return (pairs.length ? `${name}${w.colon}${pairs.join(', ')}` : name) + shaded
    }
    case 'fraction-shape': {
      if (hide) return w.shapeHidden(scene.shape, scene.shaded.length > 0)
      const equal = !scene.sizes || scene.sizes.every((s) => Math.abs(s - scene.sizes![0]!) < 1e-9)
      return w.shape(scene.shape, scene.parts, equal, scene.shaded.length)
    }
    case 'picture':
      return hide ? w.pictureHidden : scene.label
    case 'clock': {
      const [name, digital] = w.clock
      const title = scene.digital ? digital : name
      if (hide) return title
      const h = scene.digital ? scene.hours : scene.hours % 12 || 12
      const mm = String(scene.minutes).padStart(2, '0')
      return w.clockText(title, w.time(h, mm, scene.seconds))
    }
    case 'money': {
      const coins = scene.items.filter((i) => i.value <= 500 && i.count > 0)
      const notes = scene.items.filter((i) => i.value > 500 && i.count > 0)
      if (hide) return w.moneyHidden(coins.length > 0, notes.length > 0)
      const fr = unitSymbol('fr', locale)
      const rp = unitSymbol('rp', locale)
      const sum = (list: typeof coins): [number, string][] => {
        const byValue = new Map<number, number>()
        for (const i of list) byValue.set(i.value, (byValue.get(i.value) ?? 0) + i.count)
        return [...byValue]
          .sort((a, b) => b[0] - a[0])
          .map(([v, c]) => [c, v < 100 ? `${v}${NB}${rp}` : `${n(v / 100)}${NB}${fr}`])
      }
      return w.money(sum(coins), sum(notes))
    }
    case 'ruler': {
      if (hide) return w.rulerHidden(scene.object !== undefined)
      const o = scene.object
      return w.ruler(
        n(scene.length),
        o ? [n(o.from / 10), n(o.to / 10)] : null,
        o?.label !== undefined ? field(o.label) : null,
      )
    }
    case 'figure': {
      const [name, squares, dots, atWord] = w.figure
      const g = scene.grid
      const title = g ? `${name} ${g.kind === 'dots' ? dots : squares}` : name
      if (hide) {
        // Polygons read as "Figur" without their corners, so counting items keep their answer.
        const kinds = [
          ...new Set(
            scene.items.map((item) => (item.kind === 'polygon' ? name : kindName(item, w))),
          ),
        ]
        return `${title}${w.colon}${kinds.join(', ')}`
      }
      const items = scene.items.map((item) =>
        describeItem(item, w, g !== undefined, field, coords, atWord),
      )
      return `${title}${w.colon}${items.join(w.semi)}`
    }
    case 'solid': {
      const net = scene.net === true
      if (hide) return w.solidHidden[net ? 1 : 0]
      const name = net ? w.nets[scene.kind === 'cube' ? 0 : 1] : w.solids[scene.kind]
      const labels = (['a', 'b', 'c', 'r', 'h'] as const).flatMap((k) => {
        const v = scene.labels?.[k]
        if (v === undefined) return []
        // A label that is just the letter ("r") reads as the letter, not "r = r".
        return [v === ASKED ? `${k} ${w.asked}` : v === k ? k : `${k} = ${v}`]
      })
      return [name, ...labels].join(', ')
    }
    case 'cubes': {
      const top = scene.view === 'top'
      if (hide) return w.cubesHidden(top)
      const total = scene.heights.flat().reduce((a, b) => a + b, 0)
      const rows = scene.heights.map((row) => row.join(', '))
      return `${w.cubes(total, top)}, ${w.backToFront}${w.colon}${rows.join(w.semi)}`
    }
    case 'plane': {
      const points = scene.points ?? []
      const polygons = scene.polygons ?? []
      const lines = scene.lines ?? []
      if (hide)
        return w.plane + w.planeHidden(points.length > 0, polygons.length > 0, lines.length > 0)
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
    }
    case 'chart': {
      const name = w.charts[scene.kind]
      const per =
        scene.kind === 'pictogram' && scene.perIcon !== undefined && scene.perIcon !== 1
          ? w.perIcon(n(scene.perIcon))
          : ''
      if (hide) return `${name}${per}${w.colon}${scene.categories.join(', ')}`
      const unit = scene.unit ? `${NB}${scene.unit}` : ''
      // "Mo: 12 kg; Di: 8 kg": categories may be numbers themselves (dice results).
      const pairs = scene.categories.map(
        (c, i) =>
          `${c}${w.colon}${scene.ask === i ? w.asked : `${n(scene.values[i] ?? 0)}${unit}`}`,
      )
      return `${name}${per}${w.colon}${pairs.join(w.semi)}`
    }
    case 'table': {
      const [name, withColumns] = w.table
      const head = scene.header ? `${name} ${withColumns} ${scene.header.join(', ')}` : name
      // Concealed: the heads only (column heads, and the head column of a table laid out across).
      if (hide)
        return scene.firstColumnHeader
          ? `${head}${w.colon}${scene.rows.map((row) => field(row[0])).join(', ')}`
          : head
      const rows = scene.rows.map((row) => {
        const cells = row.map(field)
        return scene.firstColumnHeader && cells.length > 1
          ? `${cells[0]}${w.colon}${cells.slice(1).join(', ')}`
          : cells.join(', ')
      })
      return `${head}${w.colon}${rows.join(w.semi)}`
    }
    case 'chance': {
      if (scene.kind === 'dice') {
        const faces = scene.faces
        if (hide || !faces) return w.diceHidden(faces?.length ?? 1)
        return w.dice(faces.map(String))
      }
      if (scene.kind === 'coin') {
        const faces = scene.faces
        if (hide) return w.coinHidden(faces?.length ?? 1)
        return w.coin(faces ? faces.map((f) => (f ? 1 : 0)) : null)
      }
      const spinner = scene.kind === 'spinner'
      if (hide) return w.chanceHidden[spinner ? 0 : 1]
      const total = scene.parts.reduce((sum, p) => sum + p.count, 0)
      const gender: Gender = spinner ? 'm' : 'f'
      const parts = scene.parts
        .filter((p) => p.count > 0)
        .map(
          (p) =>
            `${p.count} ${w.chanceTone(p.tone ?? 'a', gender, p.count)}` +
            (p.label !== undefined ? ` (${field(p.label)})` : ''),
        )
      return `${spinner ? w.spinner(total) : w.urn(total)}${w.colon}${join(parts, w.and)}`
    }
    default:
      return outsideCatalog(scene)
  }
}

/**
 * Every type is handled (`never`). A type outside the catalog (untrusted JSON) has no description
 * and reads as undefined, as it always has.
 */
function outsideCatalog(_scene: never): string {
  return undefined as unknown as string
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

/** "y = 2x + 1", "y = −x", "y = 3" in the locale's numbers. */
function equation(m: number, q: number, n: (x: number) => string): string {
  const slope = m === 0 ? '' : m === 1 ? 'x' : m === -1 ? '−x' : `${n(m)}x`
  if (!slope) return `y = ${n(q)}`
  if (q === 0) return `y = ${slope}`
  return q > 0 ? `y = ${slope} + ${n(q)}` : `y = ${slope} − ${n(-q)}`
}

/** One figure item read aloud. */
function describeItem(
  item: FigureItem,
  w: SceneWords,
  grid: boolean,
  field: (v: string | null | undefined) => string,
  coords: (p: Point) => string,
  atWord: string,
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
        (grid ? ` ${atWord} ${coords(item.vertex)}` : '')
      )
  }
}
