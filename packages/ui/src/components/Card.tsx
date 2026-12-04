import type { HTMLAttributes } from 'react'
import styles from './Card.module.css'
import { cx } from '../cx.ts'

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  padding?: 'sm' | 'md' | 'lg'
}

/** A raised surface for grouping content. */
export function Card({ padding = 'md', className, ...rest }: CardProps) {
  return <div className={cx(styles.card, styles[padding], className)} {...rest} />
}
