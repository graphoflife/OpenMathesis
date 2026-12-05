/**
 * Rechenblatt v2: the graph of a function line (`y = 2x + 1`) with an
 * optional value table, and a slider for a stored letter (`a = 2`) that moves
 * every line using it, graphs included. "Abspielen" sweeps the slider so the
 * graph moves; with reduced motion the button is not offered.
 */
import { Pause, Play, Table2 } from 'lucide-react'
import { useEffect, useId, useRef, useState } from 'react'
import { formatNumber, NOTATION, R, type Expr, type Locale } from '@openmathesis/core'
import { IconButton } from '@openmathesis/ui'
import { useT } from '../i18n/I18nProvider.tsx'
import { sample, TABLE_X, valueAt, WINDOW } from './plot.ts'
import styles from './FunctionView.module.css'

const SIZE = 240
const span = WINDOW.max - WINDOW.min
const px = (x: number) => ((x - WINDOW.min) / span) * SIZE
const py = (y: number) => SIZE - ((y - WINDOW.min) / span) * SIZE

/** The polyline of the samples as an SVG path, broken at gaps. */
function pathOf(points: ([number, number] | null)[]): string {
  let d = ''
  let pen = false
  for (const p of points) {
    if (!p) {
      pen = false
      continue
    }
    // Clamp far points a little outside the box so steep lines leave it cleanly.
    const y = Math.max(WINDOW.min - 2, Math.min(WINDOW.max + 2, p[1]))
    d += `${pen ? 'L' : 'M'}${px(p[0]).toFixed(1)} ${py(y).toFixed(1)}`
    pen = true
  }
  return d
}

export function FunctionView({
  expr,
  locale,
  label,
}: {
  expr: Expr
  locale: Locale
  label: string
}) {
  const t = useT()
  const [table, setTable] = useState(false)
  const tableId = useId()
  const ticks = [-10, -8, -6, -4, -2, 2, 4, 6, 8, 10]
  const fmt = (x: number) =>
    formatNumber(R.fromNumber(x), NOTATION[locale], { maxFractionDigits: 3 })
  return (
    <div className={styles.function} data-graph>
      <svg
        className={styles.plot}
        viewBox={`-14 -6 ${SIZE + 22} ${SIZE + 22}`}
        role="img"
        aria-label={t('rechenblatt.graphOf', { term: label })}
      >
        {Array.from({ length: span + 1 }, (_, i) => WINDOW.min + i).map((v) => (
          <g key={v} className={styles.grid}>
            <line x1={px(v)} y1={0} x2={px(v)} y2={SIZE} />
            <line x1={0} y1={py(v)} x2={SIZE} y2={py(v)} />
          </g>
        ))}
        <line className={styles.axis} x1={0} y1={py(0)} x2={SIZE} y2={py(0)} />
        <line className={styles.axis} x1={px(0)} y1={0} x2={px(0)} y2={SIZE} />
        {ticks.map((v) => (
          <g key={v} className={styles.tick}>
            <text x={px(v)} y={py(0) + 11} textAnchor="middle">
              {fmt(v)}
            </text>
            <text x={px(0) - 4} y={py(v) + 3} textAnchor="end">
              {fmt(v)}
            </text>
          </g>
        ))}
        <text className={styles.axisName} x={SIZE + 4} y={py(0) + 4}>
          x
        </text>
        <text className={styles.axisName} x={px(0) + 4} y={-1}>
          y
        </text>
        <path className={styles.curve} d={pathOf(sample(expr))} data-curve />
      </svg>
      <div className={styles.side}>
        <IconButton
          label={table ? t('rechenblatt.hideTable') : t('rechenblatt.showTable')}
          icon={<Table2 aria-hidden="true" />}
          variant="surface"
          aria-expanded={table}
          aria-controls={tableId}
          onClick={() => setTable(!table)}
          data-table-toggle
        />
        {table ? (
          <table id={tableId} className={styles.table} data-value-table>
            <thead>
              <tr>
                <th scope="col">x</th>
                <th scope="col">y</th>
              </tr>
            </thead>
            <tbody>
              {TABLE_X.map((x) => {
                const y = valueAt(expr, R.rat(x))
                return (
                  <tr key={x}>
                    <td>{fmt(x)}</td>
                    <td>{y ? formatNumber(y, NOTATION[locale], { maxFractionDigits: 3 }) : '–'}</td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        ) : null}
      </div>
    </div>
  )
}

/** Range and step of a slider for a stored value: around the value, finer for decimals. */
export function sliderRange(value: number, decimal: boolean) {
  const step = decimal ? 0.1 : 1
  const reach = Math.max(10, Math.ceil(Math.abs(value) * 2))
  return { min: -reach, max: reach, step }
}

/**
 * A slider under `a = 2`: moving it rewrites the line, so every line below
 * that uses the letter follows (graphs move along).
 */
export function ParamSlider({
  name,
  value,
  decimal,
  locale,
  reduced,
  onChange,
}: {
  name: string
  value: number
  decimal: boolean
  locale: Locale
  reduced: boolean
  onChange: (text: string) => void
}) {
  const t = useT()
  const [range] = useState(() => sliderRange(value, decimal))
  const [playing, setPlaying] = useState(false)
  const current = useRef(value)
  const change = useRef(onChange)
  useEffect(() => {
    current.current = value
    change.current = onChange
  })
  const text = (v: number) => {
    const rounded = Math.round(v / range.step) * range.step
    const fixed = decimal ? rounded.toFixed(1) : String(Math.round(rounded))
    return `${name} = ${fixed.replace('.', NOTATION[locale].decimal)}`
  }

  // Abspielen: up and down across the range, about four seconds one way.
  useEffect(() => {
    if (!playing) return
    let frame = 0
    let last: number | undefined
    let dir = 1
    let v = current.current
    const tick = (now: number) => {
      const dt = last === undefined ? 0 : (now - last) / 1000
      last = now
      v += dir * ((range.max - range.min) / 4) * dt
      if (v >= range.max) {
        v = range.max
        dir = -1
      } else if (v <= range.min) {
        v = range.min
        dir = 1
      }
      change.current(text(v))
      frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [playing])

  return (
    <div className={styles.slider} data-slider={name}>
      <input
        type="range"
        min={range.min}
        max={range.max}
        step={range.step}
        value={value}
        aria-label={t('rechenblatt.slider', { name })}
        onChange={(e) => onChange(text(Number(e.target.value)))}
      />
      {reduced ? null : (
        <IconButton
          label={playing ? t('rechenblatt.pause') : t('rechenblatt.play')}
          icon={playing ? <Pause aria-hidden="true" /> : <Play aria-hidden="true" />}
          variant="surface"
          onClick={() => setPlaying(!playing)}
          data-play
        />
      )}
    </div>
  )
}
