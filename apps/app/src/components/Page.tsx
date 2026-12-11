import { ArrowLeft } from 'lucide-react'
import type { ReactNode } from 'react'
import { cx, IconButton, type IconButtonProps } from '@openmathesis/ui'
import { useT } from '../i18n/I18nProvider.tsx'
import { goBack, type Route } from '../router.ts'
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

type BackButtonProps = Omit<IconButtonProps, 'label' | 'icon' | 'onClick'> &
  (
    | {
        /** Where to go when there is no screen of the app to step back to (home by default). */
        to?: Route
        onClick?: never
      }
    | { onClick: () => void; to?: never }
  )

/**
 * The back arrow of a page: steps back in the app (`goBack`, with `to` as the
 * fallback), or does `onClick` on a screen with steps of its own.
 */
export function BackButton({ to, onClick, variant = 'surface', ...rest }: BackButtonProps) {
  const t = useT()
  return (
    <IconButton
      label={t('common.back')}
      icon={<ArrowLeft aria-hidden="true" />}
      variant={variant}
      onClick={onClick ?? (() => goBack(to))}
      {...rest}
    />
  )
}
