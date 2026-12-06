import { WalletCards } from 'lucide-react'
import { localize, subjectYearsLabel, type SubjectDef } from '@openmathesis/core'
import type { TopicProgress } from '@openmathesis/engine'
import type { TopicDef } from '@openmathesis/pack-sdk'
import { subjectById } from '@openmathesis/subjects'
import { cx } from '@openmathesis/ui'
import { LevelBadge, Marker } from '../../components/LevelBadge.tsx'
import { Link } from '../../components/Link.tsx'
import { Ring } from '../../components/Ring.tsx'
import { TopicIcon } from '../../components/TopicIcon.tsx'
import { useLocale, useT } from '../../i18n/I18nProvider.tsx'
import { formatDay } from '../../learning/dates.ts'
import { subjectOfTopic } from '../../learning/engine.ts'
import styles from './Overview.module.css'

/**
 * School years of a topic: "Klasse 5–6", or the subject's level labels
 * ("A1", "A1–A2") when it declares them (`SubjectDef.levels`, CEFR for Dutch).
 */
export function useYearsLabel(subject?: Pick<SubjectDef, 'levels'>) {
  const t = useT()
  return (years: readonly [number, number]) => {
    const levels = subjectYearsLabel(subject, years)
    if (levels) return levels
    const [from, to] = years
    return from === to
      ? t('math.practice.year', { year: from })
      : t('math.practice.years', { from, to })
  }
}

/** A topic on the subject overview: icon, name, years, level with markers, cards collected, and a ring. */
export function TopicCard({
  topic,
  progress,
  showNext = true,
}: {
  topic: TopicDef
  progress: TopicProgress
  /** Mark "next for you" (not inside the section that already says so). */
  showNext?: boolean
}) {
  const t = useT()
  const locale = useLocale()
  const subject = subjectById(subjectOfTopic(topic.id) ?? '')
  const years = useYearsLabel(subject)
  const { level, inferred, refresh, next, goal } = progress
  // "Later" means a later school year; a subject with its own levels (CEFR) has none.
  const later = progress.later && !subject?.levels
  return (
    <Link
      className={cx(styles.card, later && styles.cardLater)}
      route={{ name: 'topic', id: topic.id }}
      data-topic={topic.id}
    >
      <span className={styles.cardIcon}>
        <TopicIcon icon={topic.icon} size={28} />
      </span>
      <span className={styles.cardText}>
        <span className={styles.cardName}>{localize(topic.names, locale)}</span>
        <span className={styles.cardYears}>{years(topic.years)}</span>
        <span className={styles.cardBadges}>
          <LevelBadge level={level} inferred={inferred} later={later} />
          {showNext && next ? <Marker kind="next" /> : null}
          {refresh ? <Marker kind="refresh" /> : null}
          {goal ? (
            <Marker kind="goal">{t('marker.goal', { date: formatDay(goal.due, locale) })}</Marker>
          ) : null}
        </span>
        {progress.cards ? (
          <span className={styles.cardCards} data-topic-cards-count>
            <WalletCards size={16} aria-hidden="true" />
            {t('cards.count', { done: progress.cards.collected, total: progress.cards.total })}
          </span>
        ) : null}
      </span>
      <Ring value={progress.progress} size={44} className={styles.cardRing} />
    </Link>
  )
}
