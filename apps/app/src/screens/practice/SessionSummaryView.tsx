/**
 * End of a session (PLAN.md 8.4): what was learned, informative and
 * effort-based. No score, no rank, no comparison. One tap continues.
 */
import { Award, TrendingUp } from 'lucide-react'
import { localize } from '@openmathesis/core'
import type { SessionSummary } from '@openmathesis/engine'
import { Button, Card } from '@openmathesis/ui'
import { Link } from '../../components/Link.tsx'
import { useLocale, useT } from '../../i18n/I18nProvider.tsx'
import { skillDef } from '../../learning/engine.ts'
import { stickerName, type StickerEntry } from '../../personal/catalog.ts'
import personal from '../../personal/Personal.module.css'
import styles from './PracticeScreen.module.css'

export function SessionSummaryView({
  summary,
  onAgain,
  onDone,
  doneLabel,
  found,
}: {
  summary: SessionSummary
  /** A sticker that turned up after this round (phase 7): a surprise, never announced. */
  found?: StickerEntry
  /** Absent where a new session makes no sense (the end of a playlist). */
  onAgain?: () => void
  onDone: () => void
  doneLabel?: string
}) {
  const t = useT()
  const locale = useLocale()
  const name = (skill: string) => {
    const names = skillDef(skill)?.names
    return names ? localize(names, locale) : skill
  }
  const minutes = Math.max(1, Math.round(summary.minutes))
  const moved = summary.skills.filter(
    (s) => summary.improved.includes(s.skill) && !summary.mastered.includes(s.skill),
  )

  return (
    <Card padding="lg" className={styles.summary} data-session-summary>
      <h2 className={styles.lessonTitle}>{t('session.summary.title')}</h2>
      <p>{t('session.summary.body', { items: summary.items, minutes })}</p>
      {summary.persisted > 0 ? (
        <p>{t('session.summary.persisted', { count: summary.persisted })}</p>
      ) : null}

      {found ? (
        <div className={personal.found} data-found={found.key}>
          <img src={found.url} alt="" className={personal.foundImage} />
          <span className={personal.foundText}>
            <strong>{t('space.found.title')}</strong>
            <span>{t('space.found.body', { name: stickerName(found, locale) })}</span>
            <Link route={{ name: 'board' }} data-link="board">
              {t('space.found.link')}
            </Link>
          </span>
        </div>
      ) : null}

      {summary.mastered.length > 0 ? (
        <section className={styles.summaryGroup}>
          <h3 className={styles.summaryTitle}>
            <Award aria-hidden="true" className={styles.summaryIcon} />
            {t('session.summary.mastered')}
          </h3>
          <ul role="list" className={styles.summaryList}>
            {summary.mastered.map((skill) => (
              <li key={skill}>{name(skill)}</li>
            ))}
          </ul>
        </section>
      ) : null}

      {moved.length > 0 ? (
        <section className={styles.summaryGroup}>
          <h3 className={styles.summaryTitle}>
            <TrendingUp aria-hidden="true" className={styles.summaryIcon} />
            {t('session.summary.improved')}
          </h3>
          <ul role="list" className={styles.summaryList}>
            {moved.map((s) => (
              <li key={s.skill}>
                {name(s.skill)}
                <span className={styles.summaryLevel}>
                  {t('session.summary.level', {
                    from: t(`level.${s.before}`),
                    to: t(`level.${s.after}`),
                  })}
                </span>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      <section className={styles.summaryGroup}>
        <h3 className={styles.summaryTitle}>{t('session.summary.practised')}</h3>
        <ul role="list" className={styles.summaryList}>
          {summary.skills.map((s) => (
            <li key={s.skill}>
              {name(s.skill)}
              <span className={styles.summaryLevel}>{t(`level.${s.after}`)}</span>
            </li>
          ))}
        </ul>
      </section>

      <div className={styles.actions}>
        {onAgain ? (
          <Button variant="secondary" onClick={onAgain}>
            {t('session.summary.again')}
          </Button>
        ) : null}
        <Button onClick={onDone} autoFocus data-session-done>
          {doneLabel ?? t('practice.backToOverview')}
        </Button>
      </div>
    </Card>
  )
}
