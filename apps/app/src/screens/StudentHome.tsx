import {
  Calculator,
  ChevronRight,
  ListMusic,
  Play,
  Map as MapIcon,
  QrCode,
  ScanLine,
  Settings,
} from 'lucide-react'
import { schoolYearLabel, subjectsForStudent } from '@openmathesis/core'
import { IconButton } from '@openmathesis/ui'
import { Link } from '../components/Link.tsx'
import { Page, TopBar } from '../components/Page.tsx'
import { SubjectGrid } from '../components/SubjectGrid.tsx'
import { SUBJECTS } from '../content.ts'
import type { Profile } from '../data/model.ts'
import { useLocale, useT } from '../i18n/I18nProvider.tsx'
import { subjectProgress, useProgress } from '../learning/useProgress.ts'
import { ProfileAvatar } from '../personal/AvatarFigure.tsx'
import { BoardView, spaceOf } from '../personal/Board.tsx'
import personal from '../personal/Personal.module.css'
import { navigate } from '../router.ts'
import { PROTOTYPES } from '../prototypes.ts'
import { ALL_SUBJECTS } from './practice/PracticeScreen.tsx'
import styles from './StudentHome.module.css'

export function StudentHome({ profile }: { profile: Profile }) {
  const t = useT()
  const locale = useLocale()
  const subjects = subjectsForStudent(SUBJECTS, locale, profile.schoolYear)
  const { summary, ctx } = useProgress()
  // A ring for every subject with practicable skills, from its own skills only.
  const progress = Object.fromEntries(
    subjects.flatMap((s) => {
      const p = subjectProgress(summary, ctx, s.id)
      return p ? [[s.id, { value: p.value, label: t('progress.ring', p) }]] : []
    }),
  )

  return (
    <Page>
      <TopBar
        start={
          <button
            type="button"
            className={styles.profileChip}
            onClick={() => navigate({ name: 'profiles' })}
          >
            <ProfileAvatar profile={profile} size="md" />
            <span className={styles.profileText}>
              <span className={styles.profileName}>{profile.name}</span>
              <span className={styles.profileYear}>
                {schoolYearLabel(profile.schoolYear, locale)}
              </span>
            </span>
            {/* The visible name is part of the button's name (WCAG 2.5.3). */}
            <span className="visually-hidden">{t('home.switchProfile')}</span>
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
        {profile.classLink ? (
          <p className={styles.classLabel} data-class-label>
            {t('home.class', { label: profile.classLink.label })}
          </p>
        ) : null}
      </header>
      <Link
        className={`${styles.tool} ${styles.learnAll}`}
        route={{ name: 'learn', subject: ALL_SUBJECTS, mode: 'endless' }}
        data-link="learn-all"
      >
        <span className={styles.toolIcon}>
          <Play aria-hidden="true" fill="currentColor" />
        </span>
        <span className={styles.toolText}>
          <span className={styles.toolName}>{t('home.learnAll')}</span>
          <span className={styles.toolHint}>{t('home.learnAllHint')}</span>
        </span>
        <ChevronRight aria-hidden="true" className={styles.toolChevron} />
      </Link>
      <SubjectGrid subjects={subjects} label={t('home.subjects')} progress={progress} />
      <Link className={personal.homeCard} route={{ name: 'board' }} data-link="board">
        <ProfileAvatar profile={profile} size="xl" />
        <span className={personal.homeCardText}>
          <span className={personal.homeCardTitle}>{t('space.title')}</span>
          {spaceOf(profile).board.length ? (
            <BoardView space={spaceOf(profile)} label={t('space.title')} />
          ) : (
            <span className={personal.homeCardHint}>
              {t(spaceOf(profile).owned.length ? 'space.edit.intro' : 'space.empty')}
            </span>
          )}
        </span>
      </Link>
      {PROTOTYPES ? (
        <Link className={styles.tool} route={{ name: 'world' }} data-link="world">
          <span className={styles.toolIcon}>
            <MapIcon aria-hidden="true" />
          </span>
          <span className={styles.toolText}>
            <span className={styles.toolName}>{t('world.title')}</span>
            <span className={styles.toolHint}>{t('world.tagline')}</span>
          </span>
          <ChevronRight aria-hidden="true" className={styles.toolChevron} />
        </Link>
      ) : null}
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
      <Link className={styles.tool} route={{ name: 'teacherCode' }} data-link="teacher-code">
        <span className={styles.toolIcon}>
          <ScanLine aria-hidden="true" />
        </span>
        <span className={styles.toolText}>
          <span className={styles.toolName}>{t('join.link')}</span>
          <span className={styles.toolHint}>{t('join.linkHint')}</span>
        </span>
        <ChevronRight aria-hidden="true" className={styles.toolChevron} />
      </Link>
      <Link className={styles.tool} route={{ name: 'playlists' }} data-link="playlists">
        <span className={styles.toolIcon}>
          <ListMusic aria-hidden="true" />
        </span>
        <span className={styles.toolText}>
          <span className={styles.toolName}>{t('playlist.title')}</span>
          <span className={styles.toolHint}>{t('playlist.linkHint')}</span>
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
