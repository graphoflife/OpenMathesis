/**
 * Levels with icon and word, never colour alone (PLAN.md section 12). What
 * calibration only inferred is "probably …" and outlined; skills of later
 * school years are "later", never something failed.
 */
import type { ReactNode } from 'react'
import {
  Award,
  CalendarCheck,
  CircleCheck,
  CircleDashed,
  Clock,
  RotateCcw,
  Sparkles,
  Sprout,
  TrendingUp,
  type LucideIcon,
} from 'lucide-react'
import type { Level } from '@openmathesis/engine'
import { cx } from '@openmathesis/ui'
import { useT } from '../i18n/I18nProvider.tsx'
import type { Translate } from '../i18n/translator.ts'
import styles from './LevelBadge.module.css'

export const LEVEL_ICONS: Readonly<Record<Level, LucideIcon>> = {
  notStarted: CircleDashed,
  started: Sprout,
  gettingThere: TrendingUp,
  secure: CircleCheck,
  mastered: Award,
}

const LEVEL_KEYS = {
  notStarted: 'level.notStarted',
  started: 'level.started',
  gettingThere: 'level.gettingThere',
  secure: 'level.secure',
  mastered: 'level.mastered',
} as const

export interface LevelView {
  readonly level: Level
  readonly inferred?: boolean
  readonly later?: boolean
}

/** The word for a level as the student sees it. */
export function levelLabel(t: Translate, { level, inferred = false, later = false }: LevelView) {
  if (later && level === 'notStarted') return t('level.later')
  if (inferred && (level === 'secure' || level === 'mastered')) return t('level.probablySecure')
  if (inferred && level === 'gettingThere') return t('level.probablyGettingThere')
  return t(LEVEL_KEYS[level])
}

export function LevelIcon({ level, later = false, size = 18 }: LevelView & { size?: number }) {
  const Icon = later && level === 'notStarted' ? Clock : LEVEL_ICONS[level]
  return <Icon size={size} aria-hidden="true" />
}

export function LevelBadge({
  level,
  inferred = false,
  later = false,
  className,
}: LevelView & { className?: string }) {
  const t = useT()
  const shownLater = later && level === 'notStarted'
  return (
    <span
      className={cx(
        styles.badge,
        styles[shownLater ? 'later' : level],
        inferred && styles.inferred,
        className,
      )}
      data-level={shownLater ? 'later' : level}
      data-inferred={inferred || undefined}
    >
      <LevelIcon level={level} later={later} size={16} />
      {levelLabel(t, { level, inferred, later })}
    </span>
  )
}

const MARKERS = {
  next: { icon: Sparkles, key: 'marker.next' },
  refresh: { icon: RotateCcw, key: 'marker.refresh' },
  goal: { icon: CalendarCheck, key: 'marker.goal' },
} as const

/** "Next for you", "refresh" and goal markers beside a level. */
export function Marker({
  kind,
  children,
}: {
  kind: keyof typeof MARKERS
  /** Replaces the default word (the goal marker shows its date). */
  children?: ReactNode
}) {
  const t = useT()
  const { icon: Icon, key } = MARKERS[kind]
  return (
    <span className={cx(styles.marker, styles[kind])} data-marker={kind}>
      <Icon size={14} aria-hidden="true" />
      {children ?? t(key)}
    </span>
  )
}
