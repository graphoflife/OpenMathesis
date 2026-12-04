import type { HTMLAttributes } from 'react'
import styles from './Pill.module.css'
import { cx } from '../cx.ts'

export interface PillProps extends HTMLAttributes<HTMLSpanElement> {
  tone?: 'neutral' | 'accent' | 'onColor' | 'warning'
}

/** Small rounded label, e.g. "coming soon" or "beta". */
export function Pill({ tone = 'neutral', className, ...rest }: PillProps) {
  return <span className={cx(styles.pill, styles[tone], className)} {...rest} />
}
