import { Calculator, ChevronRight, QrCode, Settings } from 'lucide-react'
import { schoolYearLabel, subjectsForStudent } from '@openmathesis/core'
import { Avatar, IconButton } from '@openmathesis/ui'
import { Link } from '../components/Link.tsx'
import { Page, TopBar } from '../components/Page.tsx'
import { SubjectGrid } from '../components/SubjectGrid.tsx'
import { SUBJECTS } from '../content.ts'
import type { Profile } from '../data/model.ts'
import { useLocale, useT } from '../i18n/I18nProvider.tsx'
import { subjectCounts, useProgress } from '../learning/useProgress.ts'
import { navigate } from '../router.ts'
import styles from './StudentHome.module.css'

export function StudentHome({ profile }: { profile: Profile }) {
  const t = useT()
  const locale = useLocale()
  const subjects = subjectsForStudent(SUBJECTS, locale, profile.schoolYear)
  const { summary, schoolYear } = useProgress()
  const counts = subjectCounts(summary, schoolYear)
  // One ring for mathematics for now; every subject gets its own once it has a pack.
  const progress = {
    math: { value: summary.progress, label: t('progress.ring', counts) },
  }

  return (
    <Page>
      <TopBar
        start={
          <button
            type="button"
            className={styles.profileChip}
            onClick={() => navigate({ name: 'profiles' })}
            aria-label={t('home.switchProfile')}
          >
            <Avatar name={profile.name} color={profile.color} size="md" />
            <span className={styles.profileText}>
              <span className={styles.profileName}>{profile.name}</span>
              <span className={styles.profileYear}>
                {schoolYearLabel(profile.schoolYear, locale)}
              </span>
            </span>
          </button>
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
        <h1 className={styles.greeting}>{t('home.greeting', { name: profile.name })}</h1>
        <p className={styles.subtitle}>{t('home.subtitle')}</p>
      </header>
      <SubjectGrid subjects={subjects} label={t('home.subjects')} progress={progress} />
      <Link className={styles.tool} route={{ name: 'rechenblatt' }} data-link="rechenblatt">
        <span className={styles.toolIcon}>
          <Calculator aria-hidden="true" />
        </span>
        <span className={styles.toolText}>
          <span className={styles.toolName}>{t('rechenblatt.title')}</span>
          <span className={styles.toolHint}>{t('rechenblatt.tagline')}</span>
        </span>
        <ChevronRight aria-hidden="true" className={styles.toolChevron} />
      </Link>
      <Link className={styles.tool} route={{ name: 'export' }} data-link="export">
        <span className={styles.toolIcon}>
          <QrCode aria-hidden="true" />
        </span>
        <span className={styles.toolText}>
          <span className={styles.toolName}>{t('export.link')}</span>
          <span className={styles.toolHint}>{t('export.linkHint')}</span>
        </span>
        <ChevronRight aria-hidden="true" className={styles.toolChevron} />
      </Link>
    </Page>
  )
}
