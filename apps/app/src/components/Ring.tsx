import type { ReactNode } from 'react'
import { cx } from '@openmathesis/ui'
import styles from './Ring.module.css'

/**
 * A progress ring (PLAN.md section 12): fills with `value` from 0 to 1. Never
 * a percentage; with a `label` it is an image with that name, without one it
 * is decoration beside a word that says the same.
 */
export function Ring({
  value,
  size = 40,
  stroke = 4,
  label,
  className,
  children,
}: {
  value: number
  size?: number
  stroke?: number
  label?: string
  className?: string
  /** Shown in the middle (an icon). */
  children?: ReactNode
}) {
  const r = (size - stroke) / 2
  const circumference = 2 * Math.PI * r
  const filled = Math.min(1, Math.max(0, value)) * circumference
  const c = size / 2
  return (
    <span
      className={cx(styles.ring, className)}
      style={{ width: size, height: size }}
      {...(label ? { role: 'img', 'aria-label': label } : { 'aria-hidden': true })}
    >
      <svg viewBox={`0 0 ${size} ${size}`} width={size} height={size} aria-hidden="true">
        <circle cx={c} cy={c} r={r} strokeWidth={stroke} className={styles.track} />
        {filled > 0.5 ? (
          <circle
            cx={c}
            cy={c}
            r={r}
            strokeWidth={stroke}
            className={styles.fill}
            strokeDasharray={`${filled} ${circumference}`}
            transform={`rotate(-90 ${c} ${c})`}
          />
        ) : null}
      </svg>
      {children ? <span className={styles.center}>{children}</span> : null}
    </span>
  )
}
