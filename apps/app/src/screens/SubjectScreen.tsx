import type { CSSProperties, ReactNode } from 'react'
import {
  ArrowLeft,
  ChevronRight,
  CircleDashed,
  Infinity as Endless,
  ListOrdered,
  Play,
  Sparkles,
} from 'lucide-react'
import { localize, ON_COLOR_LIGHT, textColorOn, type SubjectDef } from '@openmathesis/core'
import { mathPack } from '@openmathesis/pack-math-ch'
import { subjectById } from '@openmathesis/subjects'
import { Button, IconButton } from '@openmathesis/ui'
import { Page } from '../components/Page.tsx'
import { Redirect } from '../components/Redirect.tsx'
import { SubjectIcon } from '../components/SubjectIcon.tsx'
import { INSTALLED_PACKS, isSubjectAvailable } from '../content.ts'
import { useLocale, useT } from '../i18n/I18nProvider.tsx'
import { goBack, navigate, routeToHash } from '../router.ts'
import styles from './SubjectScreen.module.css'

export function SubjectScreen({ id }: { id: string }) {
  const subject = subjectById(id)
  if (!subject) return <Redirect route={{ name: 'home' }} />
  return isSubjectAvailable(subject.id) ? (
    <SubjectFrame subject={subject} band={<MathBand />}>
      <MathPractice />
      <MathAreas />
    </SubjectFrame>
  ) : (
    <SubjectFrame subject={subject} band={<ComingSoonBand subject={subject} />} />
  )
}

/** Coloured header band in the subject colour, continuing the flood transition. */
function SubjectFrame({
  subject,
  band,
  children,
}: {
  subject: SubjectDef
  band: ReactNode
  children?: ReactNode
}) {
  const t = useT()
  const locale = useLocale()
  const onSurface = textColorOn(subject.color)
  const style = {
    '--surface-color': subject.color,
    '--on-surface': onSurface,
    '--surface-button-text': onSurface === ON_COLOR_LIGHT ? subject.color : onSurface,
  } as CSSProperties

  return (
    <div className={styles.screen} style={style}>
      <header className={styles.band}>
        <div className={styles.bandInner}>
          <div className={styles.bandTop}>
            <IconButton
              label={t('common.back')}
              icon={<ArrowLeft aria-hidden="true" />}
              variant="onColor"
              onClick={() => goBack()}
            />
          </div>
          <div className={styles.titleRow}>
            <span className={styles.titleIcon}>
              <SubjectIcon icon={subject.icon} size={40} />
            </span>
            <h1 className={styles.title}>{localize(subject.names, locale)}</h1>
          </div>
          {band}
        </div>
        <span className={styles.bandWatermark} aria-hidden="true">
          <SubjectIcon icon={subject.icon} size={320} />
        </span>
      </header>
      {children ? <Page className={styles.body}>{children}</Page> : null}
    </div>
  )
}

/** "Start practising": a timed session where the engine chooses; rounds and endless beside it. */
function MathBand() {
  const t = useT()
  return (
    <div className={styles.bandContent}>
      <p className={styles.tagline}>{t('home.mathTagline')}</p>
      <Button
        variant="onColor"
        size="xl"
        icon={<Play aria-hidden="true" fill="currentColor" />}
        onClick={() => navigate({ name: 'learn', subject: 'math', mode: 'timed' })}
        data-start
      >
        {t('math.start')}
      </Button>
      <div className={styles.modes}>
        <a
          className={styles.mode}
          href={routeToHash({ name: 'learn', subject: 'math', mode: 'rounds' })}
          data-mode="rounds"
        >
          <ListOrdered aria-hidden="true" size={20} />
          {t('math.mode.rounds', { count: 10 })}
        </a>
        <a
          className={styles.mode}
          href={routeToHash({ name: 'learn', subject: 'math', mode: 'endless' })}
          data-mode="endless"
        >
          <Endless aria-hidden="true" size={20} />
          {t('math.mode.endless')}
        </a>
      </div>
    </div>
  )
}

/**
 * Phase 1: every skill that has a generator, by topic in school-year order,
 * each opening its practice screen. Phase 2 puts the learning engine's
 * "Start practising" and the progress overview (PLAN.md 12) in front of it.
 */
function MathPractice() {
  const t = useT()
  const locale = useLocale()
  const served = new Set(mathPack.generators.map((g) => g.skill))
  const skills = new Map(mathPack.skills.map((s) => [s.id, s]))
  const topics = mathPack.topics
    .filter((topic) => topic.skills.some((id) => served.has(id)))
    .toSorted((a, b) => a.years[0] - b.years[0] || a.years[1] - b.years[1])
  return (
    <section aria-labelledby="practice-title" className={styles.practice}>
      <h2 id="practice-title" className={styles.sectionTitle}>
        {t('math.practice.title')}
      </h2>
      <p className={styles.sectionHint}>{t('math.practice.hint')}</p>
      <ul role="list" className={styles.topics}>
        {topics.map((topic) => {
          const [from, to] = topic.years
          return (
            <li key={topic.id} className={styles.topic}>
              <h3 className={styles.topicName}>
                {localize(topic.names, locale)}
                <span className={styles.topicYears}>
                  {from === to
                    ? t('math.practice.year', { year: from })
                    : t('math.practice.years', { from, to })}
                </span>
              </h3>
              <ul role="list" className={styles.skills}>
                {topic.skills
                  .flatMap((id) => {
                    const skill = skills.get(id)
                    return skill && served.has(id) ? [skill] : []
                  })
                  .map((skill) => (
                    <li key={skill.id}>
                      <a
                        className={styles.skill}
                        href={routeToHash({ name: 'practice', skill: skill.id })}
                        data-skill={skill.id}
                      >
                        <span>{localize(skill.names, locale)}</span>
                        <ChevronRight aria-hidden="true" size={20} />
                      </a>
                    </li>
                  ))}
              </ul>
            </li>
          )
        })}
      </ul>
    </section>
  )
}

function MathAreas() {
  const t = useT()
  const locale = useLocale()
  const areas = INSTALLED_PACKS[0].areas
  return (
    <>
      <h2 className={styles.sectionTitle}>{t('math.areas')}</h2>
      <ul role="list" className={styles.areas}>
        {areas.map((area) => (
          <li key={area.id} className={styles.area}>
            <span className={styles.areaIcon}>
              <SubjectIcon icon={area.icon} size={28} />
            </span>
            <span className={styles.areaText}>
              <span className={styles.areaName}>{localize(area.names, locale)}</span>
              <span className={styles.areaStatus}>
                <CircleDashed size={16} aria-hidden="true" />
                {t('math.area.notStarted')}
              </span>
            </span>
            <span className={styles.areaCode}>{area.code}</span>
          </li>
        ))}
      </ul>
      <p className={styles.hint}>
        <Sparkles size={20} aria-hidden="true" />
        {t('math.overviewHint')}
      </p>
    </>
  )
}

function ComingSoonBand({ subject }: { subject: SubjectDef }) {
  const t = useT()
  const locale = useLocale()
  return (
    <div className={styles.bandContent}>
      <p className={styles.soonTitle}>
        {t('subject.soon.title', { subject: localize(subject.names, locale) })}
      </p>
      <p className={styles.soonBody}>{t('subject.soon.body')}</p>
      <Button
        variant="onColor"
        size="lg"
        onClick={() => navigate({ name: 'subject', id: 'math' }, { replace: true })}
      >
        {t('subject.soon.toMath')}
      </Button>
    </div>
  )
}
