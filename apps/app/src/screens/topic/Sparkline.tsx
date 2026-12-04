import styles from './TopicScreen.module.css'

const WIDTH = 240
const HEIGHT = 56
const PAD = 6

/** The weekly trend of a topic (values 0–1, oldest first): a line, no axis, no numbers. */
export function Sparkline({ values, label }: { values: readonly number[]; label: string }) {
  const step = (WIDTH - 2 * PAD) / Math.max(1, values.length - 1)
  const points = values.map((v, i) => {
    const x = PAD + i * step
    const y = HEIGHT - PAD - Math.min(1, Math.max(0, v)) * (HEIGHT - 2 * PAD)
    return [x, y] as const
  })
  const line = points.map(([x, y]) => `${x},${y}`).join(' ')
  const [lastX, lastY] = points[points.length - 1] ?? [PAD, HEIGHT - PAD]
  return (
    <svg
      className={styles.sparkline}
      viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
      role="img"
      aria-label={label}
    >
      <line
        x1={PAD}
        x2={WIDTH - PAD}
        y1={HEIGHT - PAD}
        y2={HEIGHT - PAD}
        className={styles.sparkBase}
      />
      <polyline points={line} className={styles.sparkLine} />
      <circle cx={lastX} cy={lastY} r={4} className={styles.sparkDot} />
    </svg>
  )
}
