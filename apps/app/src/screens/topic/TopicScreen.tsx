/**
 * The topic page (PLAN.md section 12): the topic's level and ring, practice
 * of the whole topic, its skills with a level each (attempts and help on a
 * tap, in neutral words), its lessons as cards to read at one's own pace
 * (theory to look at, first version), its deck of cards (Lernkarten) with
 * how many are collected, a goal with a due date (8.9) and the trend of
 * recent weeks.
 */
import { useState, type CSSProperties } from 'react'
import { ArrowLeft, BookOpen, ChevronRight, FileText, Play, WalletCards } from 'lucide-react'
import { localize, type SubjectDef } from '@openmathesis/core'
import type { LessonDef, TopicDef } from '@openmathesis/pack-sdk'
import { subjectById } from '@openmathesis/subjects'
import { Button, IconButton } from '@openmathesis/ui'
import { LevelBadge, Marker } from '../../components/LevelBadge.tsx'
import { Link } from '../../components/Link.tsx'
import { Page, TopBar } from '../../components/Page.tsx'
import { Redirect } from '../../components/Redirect.tsx'
import { Ring } from '../../components/Ring.tsx'
import { TopicIcon } from '../../components/TopicIcon.tsx'
import { useLocale, useT } from '../../i18n/I18nProvider.tsx'
import { useApp } from '../../data/StoreProvider.tsx'
import { selectActiveProfile } from '../../data/store.ts'
import { expectedYear } from '@openmathesis/engine'
import {
  getCurriculum,
  skillDef,
  subjectOfTopic,
  topicDef,
  usesForYear,
} from '../../learning/engine.ts'
import { deckFor, lessonsFor, summaryFor, usesFor } from '../../learning/packContent.ts'
import { useProgress } from '../../learning/useProgress.ts'
import { goBack, navigate } from '../../router.ts'
import { UseCardView } from '../uses/UseCardView.tsx'
import usesStyles from '../uses/Uses.module.css'
import { LessonView } from '../practice/LessonView.tsx'
import { ReadingExplain } from '../practice/Steps.tsx'
import { useYearsLabel } from '../overview/TopicCard.tsx'
import { AddToPlaylist } from './AddToPlaylist.tsx'
import { GoalPanel } from './GoalPanel.tsx'
import { Sparkline } from './Sparkline.tsx'
import styles from './TopicScreen.module.css'

export function TopicScreen({ id }: { id: string }) {
  const topic = topicDef(id)
  const subject = subjectById(subjectOfTopic(id) ?? '')
  if (!topic || !subject) return <Redirect route={{ name: 'home' }} />
  return <TopicPage topic={topic} subject={subject} />
}

function TopicPage({ topic, subject }: { topic: TopicDef; subject: SubjectDef }) {
  const t = useT()
  const locale = useLocale()
  const years = useYearsLabel(subject)
  const handle = useProgress()
  const { summary } = handle
  const activeProfile = useApp(selectActiveProfile)
  const hasProfile = activeProfile !== undefined
  // Playlists belong to a student profile; the teacher's practice learner has none.
  const profile = useApp((s) => s.device.role) === 'student' ? activeProfile : undefined
  const progress = summary.topics[topic.id]
  const [lesson, setLesson] = useState<LessonDef>()
  const style = { '--surface-color': subject.color } as CSSProperties
  const back = () => goBack({ name: 'subject', id: subject.id })
  const backButton = (onClick: () => void) => (
    <IconButton
      label={t('common.back')}
      icon={<ArrowLeft aria-hidden="true" />}
      variant="surface"
      onClick={onClick}
    />
  )

  if (!progress) return <Redirect route={{ name: 'subject', id: subject.id }} />

  if (lesson) {
    return (
      <div style={style}>
        <Page width="narrow">
          <TopBar start={backButton(() => setLesson(undefined))} />
          <ReadingExplain>
            <LessonView lesson={lesson} onDone={() => setLesson(undefined)} />
          </ReadingExplain>
        </Page>
      </div>
    )
  }

  const skills = topic.skills.flatMap((id) => {
    const def = skillDef(id)
    const sp = summary.skills[id]
    return def && sp ? [{ def, sp }] : []
  })
  const lessons = lessonsFor(topic.skills)
  const hasSummary = summaryFor(topic.id) !== undefined
  const hasDeck = deckFor(topic.id) !== undefined
  const uses = usesForYear(
    usesFor(topic.id),
    hasProfile ? expectedYear(getCurriculum(), handle.ctx, topic.area) : undefined,
  )
  const practicable = skills.some(({ sp }) => sp.practicable)
  const name = localize(topic.names, locale)

  return (
    <div style={style} data-topic-page={topic.id}>
      <Page width="narrow">
        <TopBar start={backButton(back)} />

        <header className={styles.header}>
          <span className={styles.icon}>
            <TopicIcon icon={topic.icon} size={36} />
          </span>
          <div className={styles.headText}>
            <p className={styles.years}>{years(topic.years)}</p>
            <h1 className={styles.title}>{name}</h1>
            <div className={styles.badges}>
              <LevelBadge
                level={progress.level}
                inferred={progress.inferred}
                later={progress.later}
              />
              {progress.refresh ? <Marker kind="refresh" /> : null}
            </div>
          </div>
          <Ring value={progress.progress} size={72} stroke={6} className={styles.ring} />
        </header>

        {practicable ? (
          <Button
            size="lg"
            icon={<Play aria-hidden="true" fill="currentColor" />}
            onClick={() => navigate({ name: 'practiceTopic', topic: topic.id })}
            className={styles.practice}
            data-practice-topic
          >
            {t('topic.practice')}
          </Button>
        ) : null}

        <section aria-labelledby="skills-title" className={styles.section}>
          <h2 id="skills-title" className={styles.sectionTitle}>
            {t('topic.skills')}
          </h2>
          <ul role="list" className={styles.skills}>
            {skills.map(({ def, sp }) => {
              const skillName = localize(def.names, locale)
              return (
                <li key={def.id} className={styles.skill} data-skill-row={def.id}>
                  <div className={styles.skillMain}>
                    <span className={styles.skillName}>{skillName}</span>
                    <span className={styles.skillBadges}>
                      <LevelBadge level={sp.level} inferred={sp.inferred} later={sp.later} />
                      {sp.refresh ? <Marker kind="refresh" /> : null}
                    </span>
                    {sp.practicable ? null : (
                      <span className={styles.skillSoon}>{t('topic.skillSoon')}</span>
                    )}
                  </div>
                  {sp.practicable ? (
                    <Link
                      className={styles.skillPractice}
                      route={{ name: 'practice', skill: def.id }}
                      aria-label={t('topic.practiceSkill', { skill: skillName })}
                      data-skill={def.id}
                    >
                      <Play size={16} aria-hidden="true" fill="currentColor" />
                      {t('topic.practiceShort')}
                    </Link>
                  ) : null}
                  {sp.attempts > 0 ? (
                    <details className={styles.details}>
                      <summary>{t('topic.details')}</summary>
                      <dl className={styles.stats}>
                        <dt>{t('topic.stats.attempts')}</dt>
                        <dd>{sp.attempts}</dd>
                        <dt>{t('topic.stats.firstTry')}</dt>
                        <dd>{sp.firstTry}</dd>
                        <dt>{t('topic.stats.hints')}</dt>
                        <dd>{sp.hints}</dd>
                        <dt>{t('topic.stats.solutions')}</dt>
                        <dd>{sp.solutions}</dd>
                      </dl>
                    </details>
                  ) : null}
                </li>
              )
            })}
          </ul>
        </section>

        {hasDeck && progress.cards ? (
          <section aria-labelledby="cards-title" className={styles.section} data-topic-cards>
            <h2 id="cards-title" className={styles.sectionTitle}>
              {t('topic.cards')}
            </h2>
            <p className={styles.hint}>{t('topic.cardsHint')}</p>
            <Link
              className={styles.lesson}
              route={{ name: 'cards', topic: topic.id }}
              data-cards-link
            >
              <WalletCards size={22} aria-hidden="true" />
              <span>
                {t('cards.count', {
                  done: progress.cards.collected,
                  total: progress.cards.total,
                })}
              </span>
              <ChevronRight size={20} aria-hidden="true" />
            </Link>
          </section>
        ) : null}

        {lessons.length || hasSummary ? (
          <section aria-labelledby="lessons-title" className={styles.section}>
            <h2 id="lessons-title" className={styles.sectionTitle}>
              {t('topic.lessons')}
            </h2>
            <p className={styles.hint}>{t('topic.lessonsHint')}</p>
            <ul role="list" className={styles.lessons}>
              {hasSummary ? (
                <li>
                  <Link
                    className={styles.lesson}
                    route={{ name: 'summary', topic: topic.id }}
                    data-summary-link
                  >
                    <FileText size={22} aria-hidden="true" />
                    <span>{t('topic.summary')}</span>
                    <ChevronRight size={20} aria-hidden="true" />
                  </Link>
                </li>
              ) : null}
              {lessons.map((l) => (
                <li key={l.id}>
                  <button
                    type="button"
                    className={styles.lesson}
                    onClick={() => setLesson(l)}
                    data-lesson={l.id}
                  >
                    <BookOpen size={22} aria-hidden="true" />
                    <span>{localize(l.names, locale)}</span>
                    <ChevronRight size={20} aria-hidden="true" />
                  </button>
                </li>
              ))}
            </ul>
          </section>
        ) : null}

        {uses.length ? (
          <section aria-labelledby="uses-title" className={styles.section} data-topic-uses>
            <h2 id="uses-title" className={styles.sectionTitle}>
              {t('topic.uses')}
            </h2>
            <p className={styles.hint}>{t('topic.usesHint')}</p>
            <ul role="list" className={usesStyles.cards}>
              {uses.map((use) => (
                <li key={use.id}>
                  <UseCardView use={use} locale={locale} />
                </li>
              ))}
            </ul>
          </section>
        ) : null}

        {practicable ? <GoalPanel topic={topic.id} handle={handle} /> : null}

        {practicable && profile ? (
          <AddToPlaylist topic={topic.id} name={name} profile={profile} />
        ) : null}

        {progress.trend.length >= 2 ? (
          <section aria-labelledby="trend-title" className={styles.section}>
            <h2 id="trend-title" className={styles.sectionTitle}>
              {t('topic.trend')}
            </h2>
            <Sparkline
              values={progress.trend}
              label={t('topic.trendLabel', { count: progress.trend.length - 1 })}
            />
          </section>
        ) : null}
      </Page>
    </div>
  )
}
