/**
 * The map on a canvas: draws the scene every frame (water moves, the walker
 * walks), turns a click or tap into a cell, and is the keyboard target for
 * walking (WASD, arrows) and talking (Enter, Space). Decorative for screen
 * readers: the list view gives the same world as buttons.
 */
import { useEffect, useRef } from 'react'
import type { Cell } from '@openmathesis/world'
import { cellAt, drawScene, readPalette, type Scene, type View } from './renderer.ts'
import styles from './World.module.css'

export type Direction = 'up' | 'down' | 'left' | 'right'

const KEYS: Readonly<Record<string, Direction>> = {
  ArrowUp: 'up',
  ArrowDown: 'down',
  ArrowLeft: 'left',
  ArrowRight: 'right',
  w: 'up',
  s: 'down',
  a: 'left',
  d: 'right',
  W: 'up',
  S: 'down',
  A: 'left',
  D: 'right',
}

export function MapCanvas({
  scene,
  label,
  onCell,
  onMove,
  onAct,
}: {
  /** Read every frame: pass a ref-backed getter so walking does not re-render React. */
  scene: () => Scene
  label: string
  onCell: (cell: Cell) => void
  onMove: (dir: Direction) => void
  onAct: () => void
}) {
  const canvas = useRef<HTMLCanvasElement>(null)
  const view = useRef<View | undefined>(undefined)
  const sceneRef = useRef(scene)
  useEffect(() => {
    sceneRef.current = scene
  })

  useEffect(() => {
    const el = canvas.current
    if (!el) return
    const ctx = el.getContext('2d')
    if (!ctx) return
    let palette = readPalette()
    let frame = 0
    let paletteAt = 0
    const draw = (time: number) => {
      // Re-read the colours now and then: the theme or light/dark may change.
      if (time - paletteAt > 1000) {
        palette = readPalette()
        paletteAt = time
      }
      const rect = el.getBoundingClientRect()
      const ratio = window.devicePixelRatio || 1
      const w = Math.max(1, Math.round(rect.width * ratio))
      const h = Math.max(1, Math.round(rect.height * ratio))
      if (el.width !== w || el.height !== h) {
        el.width = w
        el.height = h
      }
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0)
      const scene = sceneRef.current()
      view.current = drawScene(ctx, scene, palette, rect.width, rect.height, time)
      // Where the walker stands, for tests.
      const at = `${Math.round(scene.focus.x)},${Math.round(scene.focus.y)}`
      if (el.dataset.at !== at) el.dataset.at = at
      frame = requestAnimationFrame(draw)
    }
    frame = requestAnimationFrame(draw)
    return () => cancelAnimationFrame(frame)
  }, [])

  return (
    <div className={styles.mapWrap}>
      <canvas
        ref={canvas}
        className={styles.canvas}
        tabIndex={0}
        role="application"
        aria-label={label}
        data-world-map
        onPointerDown={(e) => {
          if (!view.current) return
          const rect = e.currentTarget.getBoundingClientRect()
          onCell(cellAt(view.current, e.clientX - rect.left, e.clientY - rect.top))
        }}
        onKeyDown={(e) => {
          const dir = KEYS[e.key]
          if (dir) {
            e.preventDefault()
            onMove(dir)
          } else if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault()
            onAct()
          }
        }}
      />
    </div>
  )
}
