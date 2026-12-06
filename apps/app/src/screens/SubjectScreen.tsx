import type { CSSProperties, ReactNode } from 'react'
import { ArrowLeft, Calculator, Infinity as Endless, ListOrdered, Play } from 'lucide-react'
import { localize, ON_COLOR_LIGHT, textColorOn, type SubjectDef } from '@openmathesis/core'
import { subjectById } from '@openmathesis/subjects'
import { Button, IconButton } from '@openmathesis/ui'
import { Link } from '../components/Link.tsx'
import { Page } from '../components/Page.tsx'
import { Redirect } from '../components/Redirect.tsx'
import { SubjectIcon } from '../components/SubjectIcon.tsx'
import { isSubjectAvailable } from '../content.ts'
import { useLocale, useT } from '../i18n/I18nProvider.tsx'
import { goBack, navigate } from '../router.ts'
import { SubjectOverview } from './overview/SubjectOverview.tsx'
import styles from './SubjectScreen.module.css'

export function SubjectScreen({ id }: { id: string }) {
  const subject = subjectById(id)
  if (!subject) return <Redirect route={{ name: 'home' }} />
  return isSubjectAvailable(subject.id) ? (
    <SubjectFrame subject={subject} band={<PracticeBand subject={subject.id} />}>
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

/**
 * "Start practising": a timed session where the engine chooses; rounds and
 * endless beside it. Mathematics adds its tagline and the Rechenblatt.
 */
function PracticeBand({ subject }: { subject: string }) {
  const t = useT()
  const math = subject === 'math'
  return (
    <div className={styles.bandContent}>
      {math ? <p className={styles.tagline}>{t('home.mathTagline')}</p> : null}
      <Button
        variant="onColor"
        size="xl"
        icon={<Play aria-hidden="true" fill="currentColor" />}
        onClick={() => navigate({ name: 'learn', subject, mode: 'timed' })}
        data-start
      >
        {t('math.start')}
      </Button>
      <div className={styles.modes}>
        <Link
          className={styles.mode}
          route={{ name: 'learn', subject, mode: 'rounds' }}
          data-mode="rounds"
        >
          <ListOrdered aria-hidden="true" size={20} />
          {t('math.mode.rounds', { count: 10 })}
        </Link>
        <Link
          className={styles.mode}
          route={{ name: 'learn', subject, mode: 'endless' }}
          data-mode="endless"
        >
          <Endless aria-hidden="true" size={20} />
          {t('math.mode.endless')}
        </Link>
        {math ? (
          <Link className={styles.mode} route={{ name: 'rechenblatt' }} data-link="rechenblatt">
            <Calculator aria-hidden="true" size={20} />
            {t('rechenblatt.title')}
          </Link>
        ) : null}
      </div>
    </div>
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
