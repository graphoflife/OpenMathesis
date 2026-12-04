import styles from './PracticeScreen.module.css'

/** A small ring that fills as the round goes on. No countdown, no score. */
export function ProgressRing({
  done,
  total,
  label,
}: {
  done: number
  total: number
  label: string
}) {
  const r = 15
  const circumference = 2 * Math.PI * r
  const filled = Math.min(1, done / total) * circumference
  return (
    <svg
      className={styles.ring}
      viewBox="0 0 36 36"
      width="36"
      height="36"
      role="img"
      aria-label={label}
    >
      <circle cx="18" cy="18" r={r} className={styles.ringTrack} />
      {filled > 0 ? (
        <circle
          cx="18"
          cy="18"
          r={r}
          className={styles.ringFill}
          strokeDasharray={`${filled} ${circumference}`}
          transform="rotate(-90 18 18)"
        />
      ) : null}
    </svg>
  )
}
