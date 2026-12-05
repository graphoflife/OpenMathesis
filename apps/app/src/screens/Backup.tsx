/**
 * Saving and restoring the backup file (data/backup.ts), and the calm
 * reminder on the profile picker and the teacher's home: at most monthly,
 * "Später" puts it off for a week, no countdown and no warning colour.
 */
import { useEffect, useState } from 'react'
import { ArchiveRestore, Download, HardDriveDownload } from 'lucide-react'
import { Button, Card } from '@openmathesis/ui'
import { ConfirmDialog } from '../components/ConfirmDialog.tsx'
import {
  BACKUP_MAX_BYTES,
  backupFileName,
  backupReminderDue,
  readBackup,
  summarizeBackup,
  type BackupFile,
} from '../data/backup.ts'
import { useApp } from '../data/StoreProvider.tsx'
import { selectLocale } from '../data/store.ts'
import { useT } from '../i18n/I18nProvider.tsx'
import { dayToIso, formatDay } from '../learning/dates.ts'
import { localDay } from '../learning/engine.ts'
import { platform } from '../platform/index.ts'
import styles from './Backup.module.css'

/** Saves the backup file; resolves once the browser has it. */
function useSaveBackup() {
  const makeBackup = useApp((s) => s.makeBackup)
  return async () => {
    const file = await makeBackup()
    await platform.files.save(
      backupFileName(dayToIso(localDay(file.createdAt))),
      'application/json',
      JSON.stringify(file),
    )
  }
}

/** The body of the "Sicherung" section in the settings. */
export function BackupControls() {
  const t = useT()
  const locale = useApp(selectLocale)
  const last = useApp((s) => s.device.lastBackupAt)
  const restoreBackup = useApp((s) => s.restoreBackup)
  const save = useSaveBackup()
  const [message, setMessage] = useState<string>()
  const [pending, setPending] = useState<BackupFile>()

  async function open() {
    setMessage(undefined)
    const [picked] = await platform.files.open('.json,application/json', false, BACKUP_MAX_BYTES)
    if (!picked) return
    const file = readBackup(picked.text)
    if (file) setPending(file)
    else setMessage(t('backup.invalid'))
  }

  const summary = pending ? summarizeBackup(pending) : undefined

  return (
    <div className={styles.controls} data-backup>
      <p>{t('backup.intro')}</p>
      <p className={styles.muted}>
        {last === undefined
          ? t('backup.never')
          : t('backup.last', { date: formatDay(localDay(last), locale) })}
      </p>
      <div className={styles.buttons}>
        <Button
          variant="secondary"
          icon={<Download aria-hidden="true" />}
          onClick={() =>
            void save().then(() => {
              setMessage(t('backup.saved'))
            })
          }
          data-backup-save
        >
          {t('backup.save')}
        </Button>
        <Button
          variant="secondary"
          icon={<ArchiveRestore aria-hidden="true" />}
          onClick={() => void open()}
          data-backup-open
        >
          {t('backup.restore')}
        </Button>
      </div>
      <p className={styles.muted}>{t('backup.note')}</p>
      <p role="status" className={styles.status}>
        {message}
      </p>
      <ConfirmDialog
        open={summary !== undefined}
        title={t('backup.restoreTitle')}
        confirm={t('backup.restoreConfirm')}
        icon={<ArchiveRestore aria-hidden="true" />}
        marker="data-backup-confirm"
        onClose={() => setPending(undefined)}
        onConfirm={() => {
          const file = pending
          setPending(undefined)
          if (file)
            void restoreBackup(file).then(() => {
              setMessage(t('backup.restored'))
            })
        }}
      >
        {summary ? (
          <>
            <p>
              {t('backup.restoreBody', {
                date: formatDay(localDay(summary.createdAt), locale),
                profiles: summary.profiles.length,
                classes: summary.classes,
              })}
            </p>
            {summary.profiles.length ? <p>{summary.profiles.join(', ')}</p> : null}
            <p>{t('backup.restoreMerge')}</p>
          </>
        ) : null}
      </ConfirmDialog>
    </div>
  )
}

/** The reminder card; renders nothing unless a backup is due. */
export function BackupReminder() {
  const t = useT()
  const device = useApp((s) => s.device)
  const firstDataAt = useApp((s) => s.firstDataAt)
  const later = useApp((s) => s.remindBackupLater)
  const save = useSaveBackup()
  const [now] = useState(() => Date.now())
  const [first, setFirst] = useState<number | undefined | 'loading'>('loading')

  useEffect(() => {
    let cancelled = false
    void firstDataAt().then((at) => {
      if (!cancelled) setFirst(at)
    })
    return () => {
      cancelled = true
    }
  }, [firstDataAt])

  if (first === 'loading' || !backupReminderDue(device, first, now)) return null
  return (
    <Card padding="md" className={styles.reminder} data-backup-reminder>
      <HardDriveDownload aria-hidden="true" className={styles.icon} />
      <div className={styles.text}>
        <h2 className={styles.title}>{t('backup.reminder.title')}</h2>
        <p>{t('backup.reminder.body')}</p>
        <div className={styles.buttons}>
          <Button variant="primary" onClick={() => void save()} data-backup-save>
            {t('backup.save')}
          </Button>
          <Button variant="ghost" onClick={() => void later()} data-backup-later>
            {t('backup.reminder.later')}
          </Button>
        </div>
      </div>
    </Card>
  )
}
