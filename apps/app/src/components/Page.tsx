import type { ReactNode } from 'react'
import { cx } from '@openmathesis/ui'
import styles from './Page.module.css'

/** Standard page frame: centred column with responsive side gutters. */
export function Page({
  children,
  width = 'wide',
  className,
}: {
  children: ReactNode
  width?: 'wide' | 'narrow'
  className?: string
}) {
  return <main className={cx(styles.page, styles[width], className)}>{children}</main>
}

/** Row at the top of a page with optional content on the left and right. */
export function TopBar({ start, end }: { start?: ReactNode; end?: ReactNode }) {
  return (
    <div className={styles.topBar}>
      <div className={styles.topStart}>{start}</div>
      <div className={styles.topEnd}>{end}</div>
    </div>
  )
}
