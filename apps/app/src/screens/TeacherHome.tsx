import type { ReactNode } from 'react'
import { FileText, Package, QrCode, ScanLine, Settings } from 'lucide-react'
import { IconButton, Pill } from '@openmathesis/ui'
import { Link } from '../components/Link.tsx'
import { Logo } from '../components/Logo.tsx'
import { Page, TopBar } from '../components/Page.tsx'
import { SubjectGrid } from '../components/SubjectGrid.tsx'
import { SUBJECTS } from '../content.ts'
import { useT } from '../i18n/I18nProvider.tsx'
import type { MessageKey } from '../i18n/catalogs.ts'
import { navigate } from '../router.ts'
import { BackupReminder } from './Backup.tsx'
import styles from './TeacherHome.module.css'

interface Feature {
  icon: ReactNode
  title: MessageKey
  body: MessageKey
  tone: 'success' | 'warning' | 'accent'
}

/** Teacher tools still to come (phase 8). */
const COMING: Feature[] = [
  { icon: <Package />, title: 'teacher.packs.title', body: 'teacher.packs.body', tone: 'accent' },
]

/** The classroom loop in five steps: the in-app walk-through (docs/guides/teacher.md). */
const STEPS: readonly { title: MessageKey; body: MessageKey }[] = [
  { title: 'teacher.how.class.title', body: 'teacher.how.class.body' },
  { title: 'teacher.how.join.title', body: 'teacher.how.join.body' },
  { title: 'teacher.how.lesson.title', body: 'teacher.how.lesson.body' },
  { title: 'teacher.how.scan.title', body: 'teacher.how.scan.body' },
  { title: 'teacher.how.plan.title', body: 'teacher.how.plan.body' },
]

export function TeacherHome() {
  const t = useT()
  return (
    <Page>
      <TopBar
        start={
          <span className={styles.brand}>
            <Logo size={36} />
            <Pill tone="accent">{t('teacher.badge')}</Pill>
          </span>
        }
        end={
          <IconButton
            label={t('common.settings')}
            icon={<Settings aria-hidden="true" />}
            variant="surface"
            onClick={() => navigate({ name: 'settings' })}
          />
        }
      />
      <BackupReminder />
      <header className={styles.hero}>
        <h1 className={styles.title}>{t('teacher.title')}</h1>
        <p className={styles.subtitle}>{t('teacher.subtitle')}</p>
      </header>
      <ul role="list" className={styles.features}>
        <li>
          <Link className={styles.feature} route={{ name: 'classes' }} data-link="classes">
            <span className={styles.featureIcon} data-tone="accent" aria-hidden="true">
              <ScanLine />
            </span>
            <span className={styles.featureText}>
              <span className={styles.featureTitle}>{t('teacher.scan.title')}</span>
              <span className={styles.featureBody}>{t('teacher.scan.body')}</span>
            </span>
          </Link>
        </li>
        <li>
          <Link className={styles.feature} route={{ name: 'classes' }} data-link="session">
            <span className={styles.featureIcon} data-tone="success" aria-hidden="true">
              <QrCode />
            </span>
            <span className={styles.featureText}>
              <span className={styles.featureTitle}>{t('teacher.session.title')}</span>
              <span className={styles.featureBody}>{t('teacher.session.body')}</span>
            </span>
          </Link>
        </li>
        <li>
          <Link className={styles.feature} route={{ name: 'exam' }} data-link="exam">
            <span className={styles.featureIcon} data-tone="warning" aria-hidden="true">
              <FileText />
            </span>
            <span className={styles.featureText}>
              <span className={styles.featureTitle}>{t('teacher.exam.title')}</span>
              <span className={styles.featureBody}>{t('teacher.exam.body')}</span>
            </span>
          </Link>
        </li>
        {COMING.map((f) => (
          <li key={f.title} className={styles.feature}>
            <span className={styles.featureIcon} data-tone={f.tone} aria-hidden="true">
              {f.icon}
            </span>
            <span className={styles.featureText}>
              <span className={styles.featureTitle}>{t(f.title)}</span>
              <span className={styles.featureBody}>{t(f.body)}</span>
            </span>
            <Pill className={styles.featurePill}>{t('common.comingSoon')}</Pill>
          </li>
        ))}
      </ul>
      <section className={styles.how} aria-labelledby="teacher-how" data-teacher-guide>
        <h2 id="teacher-how" className={styles.sectionTitle}>
          {t('teacher.how.title')}
        </h2>
        <ol className={styles.steps}>
          {STEPS.map((step) => (
            <li key={step.title} className={styles.step}>
              <span className={styles.stepTitle}>{t(step.title)}</span>
              <span className={styles.featureBody}>{t(step.body)}</span>
            </li>
          ))}
        </ol>
        <p className={styles.featureBody}>{t('teacher.how.more')}</p>
      </section>
      <h2 className={styles.sectionTitle}>{t('teacher.subjects')}</h2>
      <SubjectGrid subjects={SUBJECTS} label={t('teacher.subjects')} featureAvailable={false} />
    </Page>
  )
}
