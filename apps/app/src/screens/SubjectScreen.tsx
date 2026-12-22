import { useEffect, type CSSProperties, type ReactNode } from 'react'
import { Calculator, Clock, ListOrdered, Play } from 'lucide-react'
import { hasTool, localize, ON_COLOR_LIGHT, textColorOn, type SubjectDef } from '@openmathesis/core'
import { subjectById } from '@openmathesis/subjects'
import { Button } from '@openmathesis/ui'
import { Link } from '../components/Link.tsx'
import { BackButton, Page } from '../components/Page.tsx'
import { Redirect } from '../components/Redirect.tsx'
import { SubjectIcon } from '../components/SubjectIcon.tsx'
import { isSubjectAvailable, neededVoices } from '../content.ts'
import { MAIN_SUBJECT } from '../learning/engine.ts'
import { useLocale, useT } from '../i18n/I18nProvider.tsx'
import { platform } from '../platform/index.ts'
import { navigate } from '../router.ts'
import { SubjectOverview } from './overview/SubjectOverview.tsx'
import { ROUND_ITEMS, SESSION_MINUTES } from './practice/PracticeScreen.tsx'
import styles from './SubjectScreen.module.css'

export function SubjectScreen({ id }: { id: string }) {
  const subject = subjectById(id)
  // A language subject: its recordings come onto the device now, for offline use later.
  useEffect(() => {
    for (const v of neededVoices()) if (v.subject === id) platform.speech.prepare(v.lang)
  }, [id])
  if (!subject) return <Redirect route={{ name: 'home' }} />
  return isSubjectAvailable(subject.id) ? (
    <SubjectFrame subject={subject} band={<PracticeBand subject={subject} />}>
      <SubjectOverview subject={subject.id} />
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
            <BackButton variant="onColor" />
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

/**
 * "Lernen": the autopilot (endless, the engine chooses and shows theory when a
 * skill is new) is the main way to learn (user, 2026-12-06). A short round and
 * a timed session beside it, and what each mode does behind "?".
 */
function PracticeBand({ subject: def }: { subject: SubjectDef }) {
  const t = useT()
  const subject = def.id
  return (
    <div className={styles.bandContent}>
      <p className={styles.tagline}>{t('home.tagline')}</p>
      <Button
        variant="onColor"
        size="xl"
        icon={<Play aria-hidden="true" fill="currentColor" />}
        onClick={() => navigate({ name: 'learn', subject, mode: 'endless' })}
        data-start
      >
        {t('learn.start')}
      </Button>
      <p className={styles.startHint}>{t('learn.autopilot')}</p>
      <div className={styles.modes}>
        <Link
          className={styles.mode}
          route={{ name: 'learn', subject, mode: 'rounds' }}
          data-mode="rounds"
        >
          <ListOrdered aria-hidden="true" size={20} />
          {t('math.mode.rounds', { count: ROUND_ITEMS })}
        </Link>
        <Link
          className={styles.mode}
          route={{ name: 'learn', subject, mode: 'timed' }}
          data-mode="timed"
        >
          <Clock aria-hidden="true" size={20} />
          {t('learn.mode.timed', { minutes: SESSION_MINUTES })}
        </Link>
        {hasTool(def, 'rechenblatt') ? (
          <Link className={styles.mode} route={{ name: 'rechenblatt' }} data-link="rechenblatt">
            <Calculator aria-hidden="true" size={20} />
            {t('rechenblatt.title')}
          </Link>
        ) : null}
      </div>
      <ModesHelp />
    </div>
  )
}

/** What the ways to learn mean, folded away until asked. */
export function ModesHelp() {
  const t = useT()
  return (
    <details className={styles.modesHelp} data-modes-help>
      <summary>{t('learn.help.title')}</summary>
      <dl>
        <dt>{t('learn.start')}</dt>
        <dd>{t('learn.help.autopilot')}</dd>
        <dt>{t('math.mode.rounds', { count: ROUND_ITEMS })}</dt>
        <dd>{t('learn.help.rounds', { count: ROUND_ITEMS })}</dd>
        <dt>{t('learn.mode.timed', { minutes: SESSION_MINUTES })}</dt>
        <dd>{t('learn.help.timed', { minutes: SESSION_MINUTES })}</dd>
        <dt>{t('learn.help.topicTitle')}</dt>
        <dd>{t('learn.help.topic')}</dd>
      </dl>
    </details>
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
        onClick={() => navigate({ name: 'subject', id: MAIN_SUBJECT }, { replace: true })}
      >
        {t('subject.soon.toMath')}
      </Button>
    </div>
  )
}
