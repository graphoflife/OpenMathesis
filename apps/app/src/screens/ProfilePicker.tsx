import { Plus, Settings } from 'lucide-react'
import { schoolYearLabel } from '@openmathesis/core'
import { IconButton } from '@openmathesis/ui'
import { Logo } from '../components/Logo.tsx'
import { Page, TopBar } from '../components/Page.tsx'
import { useApp } from '../data/StoreProvider.tsx'
import { useLocale, useT } from '../i18n/I18nProvider.tsx'
import { ProfileAvatar } from '../personal/AvatarFigure.tsx'
import { navigate } from '../router.ts'
import { BackupReminder } from './Backup.tsx'
import styles from './ProfilePicker.module.css'

/** "Who is learning?" — several students can share one device. */
export function ProfilePicker() {
  const t = useT()
  const locale = useLocale()
  const profiles = useApp((s) => s.profiles)
  const selectProfile = useApp((s) => s.selectProfile)

  const choose = async (id: string) => {
    await selectProfile(id)
    navigate({ name: 'home' }, { replace: true })
  }

  return (
    <Page width="narrow">
      <TopBar
        start={<Logo size={36} />}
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
      <h1 className={styles.title}>{t('profiles.title')}</h1>
      <ul role="list" className={styles.grid}>
        {profiles.map((p) => (
          <li key={p.id}>
            <button type="button" className={styles.card} onClick={() => void choose(p.id)}>
              <ProfileAvatar profile={p} size="lg" />
              <span className={styles.name}>{p.name}</span>
              <span className={styles.year}>{schoolYearLabel(p.schoolYear, locale)}</span>
            </button>
          </li>
        ))}
        <li>
          <button
            type="button"
            className={`${styles.card} ${styles.add}`}
            onClick={() => navigate({ name: 'newProfile' })}
          >
            <span className={styles.addIcon}>
              <Plus aria-hidden="true" />
            </span>
            <span className={styles.name}>{t('profiles.add')}</span>
          </button>
        </li>
      </ul>
    </Page>
  )
}
