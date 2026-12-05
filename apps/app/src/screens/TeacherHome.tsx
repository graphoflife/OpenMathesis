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
import styles from './TeacherHome.module.css'

interface Feature {
  icon: ReactNode
  title: MessageKey
  body: MessageKey
  color: string
}

/** Teacher tools. In phase 0 they are announced; they arrive in phases 5, 6 and 8. */
const FEATURES: Feature[] = [
  {
    icon: <QrCode />,
    title: 'teacher.session.title',
    body: 'teacher.session.body',
    color: '#218358',
  },
  { icon: <FileText />, title: 'teacher.exam.title', body: 'teacher.exam.body', color: '#c2510c' },
  { icon: <Package />, title: 'teacher.packs.title', body: 'teacher.packs.body', color: '#8e4ec6' },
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
      <header className={styles.hero}>
        <h1 className={styles.title}>{t('teacher.title')}</h1>
        <p className={styles.subtitle}>{t('teacher.subtitle')}</p>
      </header>
      <Link className={styles.feature} route={{ name: 'classes' }} data-link="classes">
        <span className={styles.featureIcon} style={{ background: '#3e63dd' }} aria-hidden="true">
          <ScanLine />
        </span>
        <span className={styles.featureText}>
          <span className={styles.featureTitle}>{t('teacher.scan.title')}</span>
          <span className={styles.featureBody}>{t('teacher.scan.body')}</span>
        </span>
      </Link>
      <ul role="list" className={styles.features}>
        {FEATURES.map((f) => (
          <li key={f.title} className={styles.feature}>
            <span className={styles.featureIcon} style={{ background: f.color }} aria-hidden="true">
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
      <h2 className={styles.sectionTitle}>{t('teacher.subjects')}</h2>
      <SubjectGrid subjects={SUBJECTS} label={t('teacher.subjects')} featureAvailable={false} />
    </Page>
  )
}
