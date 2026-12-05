/**
 * The world's Canvas 2D renderer (docs/architecture/world.md section 9): tiles
 * drawn from the --world-* design tokens, people drawn from the avatar parts
 * (phase 7) as Path2D, a camera that follows the student. No game framework,
 * no picture files.
 */
import { avatarLayers, type AvatarPaint, type AvatarSpec } from '@openmathesis/pack-themes-default'
import {
  TILE_SIZE,
  tileLayers,
  type Cell,
  type TiledMap,
  type TileDef,
  type TileLook,
} from '@openmathesis/world'

export type Palette = Readonly<Record<string, string>>

const WORLD_VARS = [
  'grass',
  'grass-2',
  'path',
  'water',
  'water-2',
  'sand',
  'floor-wood',
  'floor-wood-2',
  'floor-tile',
  'floor-tile-2',
  'wall',
  'wall-edge',
  'roof-red',
  'roof-blue',
  'roof-green',
  'tree',
  'tree-2',
  'trunk',
  'hedge',
  'flower-1',
  'flower-2',
  'field',
  'field-2',
  'fence',
  'counter',
  'counter-top',
  'door',
  'rug',
  'shadow',
  'marker',
]

/** The colours in effect (theme, light or dark), read from the tokens. */
export function readPalette(root: Element = document.documentElement): Palette {
  const style = getComputedStyle(root)
  const out: Record<string, string> = {}
  for (const v of WORLD_VARS) out[v] = style.getPropertyValue(`--world-${v}`).trim()
  for (const v of ['color-text', 'color-surface', 'color-accent', 'color-focus', 'scene-line'])
    out[v] = style.getPropertyValue(`--${v}`).trim()
  return out
}

/** Avatar paints to colours: the --avatar-* tokens of packages/ui avatar.css. */
export function avatarColors(spec: AvatarSpec, root: Element = document.documentElement) {
  const style = getComputedStyle(root)
  const v = (name: string) => style.getPropertyValue(`--avatar-${name}`).trim()
  return (paint: AvatarPaint): string => {
    switch (paint) {
      case 'skin':
        return v(`skin-${spec.skin}`)
      case 'hair':
        return v(`hair-${spec.hairColor}`)
      case 'shirt':
        return v(`shirt-${spec.shirtColor}`)
      case 'accent':
        return v(`accent-${spec.accessoryColor}`)
      default:
        return v(paint)
    }
  }
}

/** A small deterministic hash for tile variation (no Math.random in drawing either). */
const vary = (x: number, y: number) => ((x * 73856093) ^ (y * 19349663)) >>> 0

function drawTile(
  ctx: CanvasRenderingContext2D,
  look: TileLook,
  x: number,
  y: number,
  s: number,
  p: Palette,
  t: number,
  cx: number,
  cy: number,
) {
  const h = vary(cx, cy)
  const fill = (c: string, ax = 0, ay = 0, w = 1, hh = 1) => {
    ctx.fillStyle = c
    ctx.fillRect(x + ax * s, y + ay * s, w * s, hh * s)
  }
  const circle = (c: string, ax: number, ay: number, r: number) => {
    ctx.fillStyle = c
    ctx.beginPath()
    ctx.arc(x + ax * s, y + ay * s, r * s, 0, Math.PI * 2)
    ctx.fill()
  }
  switch (look) {
    case 'grass':
      fill(h % 2 ? p['grass']! : p['grass-2']!)
      if (h % 7 === 0) fill(p['grass-2']!, 0.3, 0.55, 0.08, 0.18)
      break
    case 'path':
      fill(p['path']!)
      if (h % 5 === 0) circle(p['wall-edge']!, 0.3 + (h % 3) * 0.2, 0.6, 0.04)
      break
    case 'water': {
      fill(p['water']!)
      const wave = Math.sin(t / 700 + cx + cy) * 0.08
      fill(p['water-2']!, 0.15, 0.35 + wave, 0.3, 0.06)
      fill(p['water-2']!, 0.55, 0.7 - wave, 0.25, 0.06)
      break
    }
    case 'sand':
      fill(p['sand']!)
      if (h % 4 === 0) circle(p['path']!, 0.6, 0.4, 0.05)
      break
    case 'floor-wood':
      fill(p['floor-wood']!)
      fill(p['floor-wood-2']!, 0, cy % 2 ? 0.48 : 0.98, 1, 0.04)
      break
    case 'floor-tile':
      fill((cx + cy) % 2 ? p['floor-tile']! : p['floor-tile-2']!)
      break
    case 'wall':
      fill(p['wall']!)
      fill(p['wall-edge']!, 0, 0.88, 1, 0.12)
      break
    case 'roof-red':
    case 'roof-blue':
    case 'roof-green':
      fill(p[look]!)
      fill(p['shadow']!, 0, 0.8, 1, 0.2)
      fill(p['shadow']!, 0.45, 0, 0.1, 0.8)
      break
    case 'tree':
      circle(p['shadow']!, 0.5, 0.82, 0.32)
      fill(p['trunk']!, 0.42, 0.55, 0.16, 0.35)
      circle(p['tree']!, 0.5, 0.42, 0.4)
      circle(p['tree-2']!, 0.62, 0.5, 0.2)
      break
    case 'hedge':
      fill(p['hedge']!, 0.02, 0.15, 0.96, 0.8)
      circle(p['tree-2']!, 0.3, 0.4, 0.12)
      break
    case 'flowers':
      fill(h % 2 ? p['grass']! : p['grass-2']!)
      circle(p['flower-1']!, 0.3, 0.35, 0.09)
      circle(p['flower-2']!, 0.68, 0.6, 0.09)
      circle(p['flower-1']!, 0.4, 0.75, 0.07)
      break
    case 'fence':
      fill(p['fence']!, 0, 0.35, 1, 0.1)
      fill(p['fence']!, 0, 0.65, 1, 0.1)
      fill(p['fence']!, 0.15, 0.2, 0.12, 0.7)
      fill(p['fence']!, 0.7, 0.2, 0.12, 0.7)
      break
    case 'field':
      fill(p['field']!)
      for (let i = 0; i < 3; i++) fill(p['field-2']!, 0.15 + i * 0.3, 0.25, 0.08, 0.3)
      break
    case 'counter':
      fill(p['counter']!)
      fill(p['counter-top']!, 0, 0, 1, 0.55)
      break
    case 'door':
      fill(p['door']!)
      fill(p['path']!, 0.12, 0.1, 0.76, 0.9)
      break
    case 'rug':
      fill(p['rug']!)
      fill(p['wall']!, 0.1, 0.1, 0.8, 0.04)
      fill(p['wall']!, 0.1, 0.86, 0.8, 0.04)
      break
  }
}

export interface Figure {
  readonly spec: AvatarSpec
  /** Position in tiles (fractions while walking). */
  readonly x: number
  readonly y: number
  /** Walking animation phase, or undefined when standing. */
  readonly step?: number
  readonly marked?: boolean
}

const avatarPaths = new Map<string, Path2D>()
const pathOf = (d: string) => {
  let p = avatarPaths.get(d)
  if (!p) avatarPaths.set(d, (p = new Path2D(d)))
  return p
}

function drawFigure(
  ctx: CanvasRenderingContext2D,
  f: Figure,
  x: number,
  y: number,
  s: number,
  p: Palette,
) {
  const color = avatarColors(f.spec)
  const bob = f.step === undefined ? 0 : Math.abs(Math.sin(f.step * Math.PI)) * 0.05
  // Shadow, legs, then the avatar bust (100 × 100 units) scaled to the tile.
  ctx.fillStyle = p['shadow']!
  ctx.beginPath()
  ctx.ellipse(x + s / 2, y + s * 0.95, s * 0.3, s * 0.09, 0, 0, Math.PI * 2)
  ctx.fill()
  ctx.fillStyle = p['scene-line']!
  const swing = f.step === undefined ? 0 : Math.sin(f.step * Math.PI * 2) * 0.06
  ctx.fillRect(x + s * (0.36 + swing), y + s * 0.72, s * 0.1, s * 0.22)
  ctx.fillRect(x + s * (0.54 - swing), y + s * 0.72, s * 0.1, s * 0.22)
  ctx.save()
  const size = s * 1.05
  ctx.translate(x + (s - size) / 2, y - s * 0.32 - bob * s)
  ctx.scale(size / 100, size / 100)
  ctx.beginPath()
  ctx.arc(50, 50, 50, 0, Math.PI * 2)
  ctx.clip()
  for (const shape of avatarLayers(f.spec)) {
    const c = color(shape.paint)
    ctx.globalAlpha = shape.opacity ?? 1
    if (shape.stroke) {
      ctx.strokeStyle = c
      ctx.lineWidth = shape.stroke
      ctx.lineCap = 'round'
      ctx.lineJoin = 'round'
      ctx.stroke(pathOf(shape.d))
    } else {
      ctx.fillStyle = c
      ctx.fill(pathOf(shape.d))
    }
  }
  ctx.restore()
  ctx.globalAlpha = 1
  if (f.marked) {
    // "Here is where you are needed": a small bobbing marker above the head.
    ctx.fillStyle = p['marker']!
    ctx.strokeStyle = p['scene-line']!
    ctx.lineWidth = Math.max(1, s * 0.03)
    const my = y - s * 0.55 - bob * s
    ctx.beginPath()
    ctx.moveTo(x + s * 0.5, my + s * 0.22)
    ctx.lineTo(x + s * 0.36, my)
    ctx.lineTo(x + s * 0.64, my)
    ctx.closePath()
    ctx.fill()
    ctx.stroke()
  }
}

export interface Scene {
  readonly map: TiledMap
  readonly tiles: readonly TileDef[]
  readonly figures: readonly Figure[]
  /** Cells with a marker (a station where the quest goes on). */
  readonly marks: readonly Cell[]
  /** Things placed in the student's room: drawn by `drawThing`. */
  readonly things?: readonly {
    readonly x: number
    readonly y: number
    readonly draw: (ctx: CanvasRenderingContext2D, x: number, y: number, s: number) => void
  }[]
  /** The cell the camera follows (fractions allowed). */
  readonly focus: { readonly x: number; readonly y: number }
  /** A path being walked, drawn as dots. */
  readonly path?: readonly Cell[]
}

export interface View {
  /** Screen pixels per tile. */
  readonly scale: number
  readonly offsetX: number
  readonly offsetY: number
}

/** Screen pixels per tile: about 11 tiles across the smaller side, within limits. */
export function tileScale(width: number, height: number): number {
  return Math.max(32, Math.min(72, Math.floor(Math.min(width, height) / 11)))
}

/** Where the map's top-left corner goes so the focus is centred, clamped to the map. */
export function viewFor(scene: Scene, width: number, height: number): View {
  const scale = tileScale(width, height)
  const mapW = scene.map.width * scale
  const mapH = scene.map.height * scale
  const clamp = (want: number, view: number, map: number) =>
    map <= view ? (view - map) / 2 : Math.min(0, Math.max(view - map, want))
  return {
    scale,
    offsetX: clamp(width / 2 - (scene.focus.x + 0.5) * scale, width, mapW),
    offsetY: clamp(height / 2 - (scene.focus.y + 0.5) * scale, height, mapH),
  }
}

/** The cell under a point of the canvas (CSS pixels). */
export function cellAt(view: View, px: number, py: number): Cell {
  return {
    x: Math.floor((px - view.offsetX) / view.scale),
    y: Math.floor((py - view.offsetY) / view.scale),
  }
}

export function drawScene(
  ctx: CanvasRenderingContext2D,
  scene: Scene,
  palette: Palette,
  width: number,
  height: number,
  time: number,
): View {
  const view = viewFor(scene, width, height)
  const s = view.scale
  ctx.fillStyle = palette['tree-2'] || palette['color-surface']!
  ctx.fillRect(0, 0, width, height)
  const first = scene.map.tilesets[0]?.firstgid ?? 1
  const x0 = Math.max(0, Math.floor(-view.offsetX / s))
  const y0 = Math.max(0, Math.floor(-view.offsetY / s))
  const x1 = Math.min(scene.map.width, Math.ceil((width - view.offsetX) / s))
  const y1 = Math.min(scene.map.height, Math.ceil((height - view.offsetY) / s))
  const layers = tileLayers(scene.map)
  for (const layer of layers) {
    for (let cy = y0; cy < y1; cy++) {
      for (let cx = x0; cx < x1; cx++) {
        const g = layer.data[cy * scene.map.width + cx] ?? 0
        const tile = g ? scene.tiles[g - first] : undefined
        if (!tile) continue
        drawTile(
          ctx,
          tile.look,
          view.offsetX + cx * s,
          view.offsetY + cy * s,
          s,
          palette,
          time,
          cx,
          cy,
        )
      }
    }
  }
  for (const thing of scene.things ?? [])
    thing.draw(ctx, view.offsetX + thing.x * s, view.offsetY + thing.y * s, s)
  if (scene.path) {
    ctx.fillStyle = palette['color-focus'] || palette['marker']!
    for (const c of scene.path.slice(1)) {
      ctx.beginPath()
      ctx.arc(
        view.offsetX + (c.x + 0.5) * s,
        view.offsetY + (c.y + 0.5) * s,
        s * 0.07,
        0,
        Math.PI * 2,
      )
      ctx.fill()
    }
  }
  for (const m of scene.marks) {
    const pulse = 0.35 + Math.sin(time / 300) * 0.05
    ctx.strokeStyle = palette['marker']!
    ctx.lineWidth = Math.max(2, s * 0.08)
    ctx.beginPath()
    ctx.arc(
      view.offsetX + (m.x + 0.5) * s,
      view.offsetY + (m.y + 0.5) * s,
      s * pulse,
      0,
      Math.PI * 2,
    )
    ctx.stroke()
  }
  // People from back to front, so the nearer one is drawn over the one behind.
  for (const f of [...scene.figures].sort((a, b) => a.y - b.y))
    drawFigure(ctx, f, view.offsetX + f.x * s, view.offsetY + f.y * s, s, palette)
  return view
}

export { TILE_SIZE }
