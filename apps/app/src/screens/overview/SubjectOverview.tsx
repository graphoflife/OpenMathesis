/**
 * "Where do I stand?" for a subject (PLAN.md section 12): what comes next,
 * then the areas with their topics as cards, each with its level. A filter
 * shows the topics up to the student's school year or all of them; the cards
 * collected of the subject's decks (Lernkarten), when it has any. Links lead
 * to the topic pages, the skill map and "How I learn".
 */
import { useState } from 'react'
import {
  ChevronRight,
  Compass,
  Lightbulb,
  Map as MapIcon,
  Repeat,
  SlidersHorizontal,
  WalletCards,
} from 'lucide-react'
import { hasTool, localize } from '@openmathesis/core'
import { areasToCalibrate, expectedYear } from '@openmathesis/engine'
import { subjectById } from '@openmathesis/subjects'
import { ChoiceGroup } from '@openmathesis/ui'
import { Link } from '../../components/Link.tsx'
import { Ring } from '../../components/Ring.tsx'
import { SubjectIcon } from '../../components/SubjectIcon.tsx'
import { useApp } from '../../data/StoreProvider.tsx'
import { selectActiveProfile } from '../../data/store.ts'
import { useLocale, useT } from '../../i18n/I18nProvider.tsx'
import { getCurriculum, subjectAreas, subjectContent, topicDef } from '../../learning/engine.ts'
import { useProgress } from '../../learning/useProgress.ts'
import { TopicCard } from './TopicCard.tsx'
import styles from './Overview.module.css'

type Filter = 'mine' | 'all'

export function SubjectOverview({ subject }: { subject: string }) {
  const t = useT()
  const locale = useLocale()
  const { summary, learner, schoolYear, ctx } = useProgress()
  const own = new Set(subjectAreas(subject))
  // A teacher, a student without a school year, or a subject with its own levels (CEFR for
  // Dutch, not school years) has no year to filter by: show everything.
  const hasYear =
    useApp((s) => selectActiveProfile(s) !== undefined) &&
    [...own].some((area) => expectedYear(getCurriculum(), ctx, area) !== undefined)
  const [filter, setFilter] = useState<Filter>(hasYear ? 'mine' : 'all')
  const content = subjectContent(subject)
  const calibrating = areasToCalibrate(getCurriculum(), learner).some((a) => own.has(a))
  const cards = [...own].reduce(
    (sum, area) => {
      const c = summary.areas[area]?.cards
      return c ? { collected: sum.collected + c.collected, total: sum.total + c.total } : sum
    },
    { collected: 0, total: 0 },
  )
  const next = summary.next.flatMap((id) => {
    const topic = topicDef(id)
    const progress = summary.topics[id]
    return topic && progress && own.has(topic.area) ? [{ topic, progress }] : []
  })

  return (
    <div className={styles.overview}>
      {calibrating ? (
        <p className={styles.notice} data-overview-calibrate>
          <Compass size={22} aria-hidden="true" />
          {t('overview.calibrate')}
        </p>
      ) : next.length ? (
        <section aria-labelledby="next-title" className={styles.section} data-overview-next>
          <h2 id="next-title" className={styles.sectionTitle}>
            {t('overview.next')}
          </h2>
          <p className={styles.sectionHint}>{t('overview.nextHint')}</p>
          <ul role="list" className={styles.cards}>
            {next.map(({ topic, progress }) => (
              <li key={topic.id}>
                <TopicCard topic={topic} progress={progress} showNext={false} />
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      {cards.total > 0 ? (
        <p className={styles.subjectCards} data-subject-cards>
          <WalletCards size={20} aria-hidden="true" />
          {t('overview.cards', { done: cards.collected, total: cards.total })}
        </p>
      ) : null}

      <section aria-labelledby="topics-title" className={styles.section}>
        <div className={styles.sectionHead}>
          <h2 id="topics-title" className={styles.sectionTitle}>
            {t('overview.topics')}
          </h2>
          {hasYear ? (
            <ChoiceGroup<Filter>
              label={t('overview.filter')}
              hideLabel
              value={filter}
              onChange={setFilter}
              choices={[
                { value: 'mine', label: t('overview.filterMine', { year: schoolYear }) },
                { value: 'all', label: t('overview.filterAll') },
              ]}
            />
          ) : null}
        </div>
        {content.map(({ area, topics }) => {
          const shown = topics.filter((tp) => filter === 'all' || tp.years[0] <= schoolYear)
          const areaProgress = summary.areas[area.id]
          return (
            <section
              key={area.id}
              aria-labelledby={`area-${area.id}`}
              className={styles.area}
              data-area={area.id}
            >
              <h3 id={`area-${area.id}`} className={styles.areaTitle}>
                <span className={styles.areaIcon}>
                  <SubjectIcon icon={area.icon} size={24} />
                </span>
                <span className={styles.areaName}>{localize(area.names, locale)}</span>
                {topics.length && areaProgress ? (
                  <Ring value={areaProgress.progress} size={32} />
                ) : null}
              </h3>
              {shown.length ? (
                <ul role="list" className={styles.cards}>
                  {shown.map((topic) => {
                    const progress = summary.topics[topic.id]
                    return progress ? (
                      <li key={topic.id}>
                        <TopicCard topic={topic} progress={progress} />
                      </li>
                    ) : null
                  })}
                </ul>
              ) : (
                <p className={styles.areaEmpty}>
                  {topics.length ? t('overview.areaLater') : t('overview.areaSoon')}
                </p>
              )}
            </section>
          )
        })}
      </section>

      <nav className={styles.links} aria-label={t('overview.more')}>
        <Link className={styles.link} route={{ name: 'map', subject }} data-link="map">
          <MapIcon size={22} aria-hidden="true" />
          <span>{t('overview.map')}</span>
          <ChevronRight size={20} aria-hidden="true" />
        </Link>
        {/* A language (a subject with CEFR levels): the words met, when each comes back. */}
        {subjectById(subject)?.levels ? (
          <Link className={styles.link} route={{ name: 'words', subject }} data-link="words">
            <Repeat size={22} aria-hidden="true" />
            <span>{t('overview.words')}</span>
            <ChevronRight size={20} aria-hidden="true" />
          </Link>
        ) : null}
        {/* "Where maths is used": a page of the subjects that offer it. */}
        {hasTool(subjectById(subject), 'uses') ? (
          <Link className={styles.link} route={{ name: 'uses', subject }} data-link="uses">
            <Lightbulb size={22} aria-hidden="true" />
            <span>{t('overview.uses')}</span>
            <ChevronRight size={20} aria-hidden="true" />
          </Link>
        ) : null}
        <Link className={styles.link} route={{ name: 'howILearn' }} data-link="how-i-learn">
          <SlidersHorizontal size={22} aria-hidden="true" />
          <span>{t('overview.howILearn')}</span>
          <ChevronRight size={20} aria-hidden="true" />
        </Link>
      </nav>
    </div>
  )
}
