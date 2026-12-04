/**
 * A surface to write on with a pen, a finger or a mouse (PLAN.md 9). It
 * captures strokes into the pure ink model of @openmathesis/ink and draws
 * them; it does not read them.
 *
 * - Pressure: a pen's pressure sets the line width; fingers and mice draw a
 *   constant width.
 * - Palm rejection: once a pen has touched any writing surface, touches are
 *   ignored (the hand rests on the screen while writing); a very large touch
 *   is ignored always. One pointer draws at a time.
 * - The eraser end of a pen, or the eraser tool, removes the strokes it
 *   touches.
 * - Coalesced pointer events give all points of a fast stroke.
 *
 * Points are CSS pixels of the surface; `onChange` gets the whole new ink
 * after every stroke and the surface size. Colours come from CSS (`color` of
 * the canvas and the guide lines), so themes apply.
 */
import { useEffect, useRef, type PointerEvent as ReactPointerEvent } from 'react'
import {
  distanceToStroke,
  type Ink,
  type Point,
  type PointerKind,
  type Stroke,
} from '@openmathesis/ink'
import styles from './ink.module.css'

/** Where the guide lines are, as shares of the surface height. */
export const GUIDE_TOP = 0.2
export const GUIDE_BASELINE = 0.78

export function guidesFor(height: number) {
  return { top: GUIDE_TOP * height, baseline: GUIDE_BASELINE * height }
}

export interface InkSize {
  readonly width: number
  readonly height: number
}

export interface InkCanvasProps {
  ink: Ink
  /** After every stroke: the new ink, the surface size and the pointer the stroke was written with. */
  onChange: (ink: Ink, size: InkSize, pointer: PointerKind) => void
  /** Accessible name of the surface. */
  label: string
  /** Draw a top line and a baseline, like a school exercise book. */
  guides?: boolean
  tool?: 'pen' | 'eraser'
  disabled?: boolean
  className?: string
  /** Data attribute for tests: `data-ink`. */
  name?: string
}

/** A touch larger than this (CSS px) is a palm. */
const PALM = 40
/** Touches are ignored for this long after the last pen stroke. */
const PEN_MEMORY_MS = 5 * 60 * 1000
let lastPen = -Infinity

const penRecently = (now: number) => now - lastPen < PEN_MEMORY_MS

/** Eraser reach in CSS px. */
const ERASE_RADIUS = 10

export function InkCanvas({
  ink,
  onChange,
  label,
  guides,
  tool = 'pen',
  disabled,
  className,
  name,
}: InkCanvasProps) {
  const canvas = useRef<HTMLCanvasElement>(null)
  const live = useRef<{
    id: number
    points: Point[]
    erase: boolean
    pen: boolean
    kind: PointerKind
  } | null>(null)
  const t0 = useRef<number | null>(null)
  const inkRef = useRef(ink)

  useEffect(() => {
    inkRef.current = ink
    if (ink.length === 0) t0.current = null
    redraw(canvas.current, ink)
  }, [ink])

  // Keep the backing store matched to the size and pixel ratio.
  useEffect(() => {
    const el = canvas.current
    if (!el) return
    const fit = () => {
      const ratio = window.devicePixelRatio || 1
      const rect = el.getBoundingClientRect()
      el.width = Math.round(rect.width * ratio)
      el.height = Math.round(rect.height * ratio)
      redraw(el, inkRef.current)
    }
    fit()
    const observer = new ResizeObserver(fit)
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  const pointOf = (e: PointerEvent | ReactPointerEvent, pen: boolean): Point => {
    const rect = canvas.current!.getBoundingClientRect()
    const now = e.timeStamp
    if (t0.current === null) t0.current = now
    return [
      e.clientX - rect.left,
      e.clientY - rect.top,
      Math.max(0, now - t0.current),
      pen ? e.pressure || 0.5 : 0.5,
    ]
  }

  const down = (e: ReactPointerEvent<HTMLCanvasElement>) => {
    if (disabled || live.current) return
    const now = e.timeStamp
    const pen = e.pointerType === 'pen'
    if (e.pointerType === 'touch' && (penRecently(now) || e.width > PALM || e.height > PALM)) return
    if (e.pointerType === 'mouse' && e.button !== 0) return
    if (pen) lastPen = now
    e.preventDefault()
    e.currentTarget.setPointerCapture(e.pointerId)
    // Button 5 is the eraser end of a pen (Pointer Events spec).
    const erase = tool === 'eraser' || e.button === 5 || (e.buttons & 32) !== 0
    const kind: PointerKind = pen ? 'pen' : e.pointerType === 'mouse' ? 'mouse' : 'touch'
    live.current = { id: e.pointerId, points: [pointOf(e, pen)], erase, pen, kind }
    if (!erase) drawDot(canvas.current, live.current.points[0]!, pen)
  }

  const move = (e: ReactPointerEvent<HTMLCanvasElement>) => {
    const stroke = live.current
    if (!stroke || stroke.id !== e.pointerId) return
    if (stroke.pen) lastPen = e.timeStamp
    const events = e.nativeEvent.getCoalescedEvents?.() ?? [e.nativeEvent]
    for (const ev of events.length > 0 ? events : [e.nativeEvent]) {
      const p = pointOf(ev, stroke.pen)
      const prev = stroke.points[stroke.points.length - 1]!
      if (Math.hypot(p[0] - prev[0], p[1] - prev[1]) < 0.75) continue
      stroke.points.push(p)
      if (!stroke.erase) drawSegment(canvas.current, prev, p, stroke.pen)
    }
  }

  const up = (e: ReactPointerEvent<HTMLCanvasElement>) => {
    const stroke = live.current
    if (!stroke || stroke.id !== e.pointerId) return
    live.current = null
    const el = canvas.current
    const size = el ? { width: el.clientWidth, height: el.clientHeight } : { width: 0, height: 0 }
    if (stroke.erase) {
      const kept = inkRef.current.filter(
        (s) => !stroke.points.some(([x, y]) => distanceToStroke(s, x, y) <= ERASE_RADIUS),
      )
      if (kept.length !== inkRef.current.length) onChange(kept, size, stroke.kind)
      else redraw(el, inkRef.current)
      return
    }
    onChange([...inkRef.current, stroke.points], size, stroke.kind)
  }

  return (
    <div className={`${styles.surface} ${className ?? ''}`} data-ink={name ?? ''}>
      {guides ? (
        <>
          <span
            className={styles.guideTop}
            style={{ top: `${GUIDE_TOP * 100}%` }}
            aria-hidden="true"
          />
          <span
            className={styles.guideBase}
            style={{ top: `${GUIDE_BASELINE * 100}%` }}
            aria-hidden="true"
          />
        </>
      ) : null}
      <canvas
        ref={canvas}
        className={styles.canvas}
        role="img"
        aria-label={label}
        data-tool={tool}
        data-disabled={disabled ? '' : undefined}
        onPointerDown={down}
        onPointerMove={move}
        onPointerUp={up}
        onPointerCancel={up}
      />
    </div>
  )
}

const BASE_WIDTH = 3

function widthOf(p: Point, pen: boolean) {
  return pen ? BASE_WIDTH * (0.55 + 0.9 * p[3]) : BASE_WIDTH
}

function context(el: HTMLCanvasElement | null) {
  const ctx = el?.getContext('2d')
  if (!el || !ctx) return null
  const ratio = el.width / Math.max(1, el.clientWidth)
  ctx.setTransform(ratio, 0, 0, ratio, 0, 0)
  ctx.lineCap = 'round'
  ctx.lineJoin = 'round'
  const color = getComputedStyle(el).color
  ctx.strokeStyle = color
  ctx.fillStyle = color
  return ctx
}

function drawDot(el: HTMLCanvasElement | null, p: Point, pen: boolean) {
  const ctx = context(el)
  if (!ctx) return
  ctx.beginPath()
  ctx.arc(p[0], p[1], widthOf(p, pen) / 2, 0, Math.PI * 2)
  ctx.fill()
}

function drawSegment(el: HTMLCanvasElement | null, a: Point, b: Point, pen: boolean) {
  const ctx = context(el)
  if (!ctx) return
  ctx.lineWidth = widthOf(b, pen)
  ctx.beginPath()
  ctx.moveTo(a[0], a[1])
  ctx.lineTo(b[0], b[1])
  ctx.stroke()
}

function drawStroke(ctx: CanvasRenderingContext2D, stroke: Stroke) {
  const pen = stroke.some((p) => p[3] !== 0.5)
  if (stroke.length === 1) {
    ctx.beginPath()
    ctx.arc(stroke[0]![0], stroke[0]![1], widthOf(stroke[0]!, pen) / 2, 0, Math.PI * 2)
    ctx.fill()
    return
  }
  for (let i = 1; i < stroke.length; i++) {
    ctx.lineWidth = widthOf(stroke[i]!, pen)
    ctx.beginPath()
    ctx.moveTo(stroke[i - 1]![0], stroke[i - 1]![1])
    ctx.lineTo(stroke[i]![0], stroke[i]![1])
    ctx.stroke()
  }
}

function redraw(el: HTMLCanvasElement | null, ink: Ink) {
  const ctx = context(el)
  if (!el || !ctx) return
  ctx.clearRect(0, 0, el.clientWidth, el.clientHeight)
  for (const stroke of ink) drawStroke(ctx, stroke)
}
