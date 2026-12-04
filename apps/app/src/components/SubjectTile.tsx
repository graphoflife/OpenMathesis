import type { CSSProperties } from 'react'
import { localize, textColorOn, type SubjectDef } from '@openmathesis/core'
import { cx, Pill } from '@openmathesis/ui'
import { useLocale, useT } from '../i18n/I18nProvider.tsx'
import { Ring } from './Ring.tsx'
import { SubjectIcon } from './SubjectIcon.tsx'
import styles from './SubjectTile.module.css'

export interface SubjectTileProps {
  subject: SubjectDef
  available: boolean
  /** Larger tile with a tagline, used for the subject the student can practise. */
  featured?: boolean
  /** The student's progress ring (PLAN.md section 12): 0–1 and its spoken label. */
  progress?: { value: number; label: string }
  onOpen: (subject: SubjectDef, from: DOMRect) => void
}

export function SubjectTile({
  subject,
  available,
  featured = false,
  progress,
  onOpen,
}: SubjectTileProps) {
  const t = useT()
  const locale = useLocale()
  const name = localize(subject.names, locale)
  const style = {
    '--tile-color': subject.color,
    '--tile-text': textColorOn(subject.color),
  } as CSSProperties

  return (
    <button
      type="button"
      className={cx(styles.tile, featured && styles.featured, !available && styles.soon)}
      style={style}
      onClick={(event) => onOpen(subject, event.currentTarget.getBoundingClientRect())}
      data-subject={subject.id}
    >
      <span className={styles.watermark} aria-hidden="true">
        <SubjectIcon icon={subject.icon} size={featured ? 220 : 120} />
      </span>
      <span className={styles.top}>
        <span className={styles.bubble}>
          <SubjectIcon icon={subject.icon} size={featured ? 34 : 24} />
        </span>
        {available ? null : (
          <Pill tone="onColor" className={styles.pill}>
            {t('common.comingSoon')}
          </Pill>
        )}
        {progress ? (
          <Ring
            value={progress.value}
            label={progress.label}
            size={featured ? 48 : 36}
            stroke={featured ? 5 : 4}
            className={styles.ring}
          />
        ) : null}
      </span>
      <span className={styles.text}>
        <span className={styles.name}>{name}</span>
        {featured ? <span className={styles.tagline}>{t('home.mathTagline')}</span> : null}
      </span>
    </button>
  )
}
