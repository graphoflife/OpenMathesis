/**
 * One playlist (PLAN.md 8.10): its entries with progress and check animal,
 * playing it, building it by hand (a rebuilt board playlist shows the same
 * animal as the board), the Wochenplan days, deleting it.
 */
import { useEffect, useState } from 'react'
import { ArrowLeft, Play, RotateCcw } from 'lucide-react'
import { Button, IconButton, TextField } from '@openmathesis/ui'
import { ConfirmDialog } from '../../components/ConfirmDialog.tsx'
import { Page, TopBar } from '../../components/Page.tsx'
import { canAddEntry, EntryForm, PlaylistEntries } from '../../components/PlaylistEditor.tsx'
import { Redirect } from '../../components/Redirect.tsx'
import type { PlaylistRecord } from '../../data/model.ts'
import { useApp } from '../../data/StoreProvider.tsx'
import { useT } from '../../i18n/I18nProvider.tsx'
import { isFinished, playlistDone, playlistPlan } from '../../learning/playlist.ts'
import { goBack, navigate } from '../../router.ts'
import styles from './Playlists.module.css'
import { WEEKDAYS } from './PlaylistsScreen.tsx'

const NAME_MAX = 15

export function PlaylistScreen({ id }: { id: string }) {
  const load = useApp((s) => s.playlist)
  const [record, setRecord] = useState<PlaylistRecord | null | undefined>()
  useEffect(() => {
    let live = true
    void load(id).then((r) => {
      if (live) setRecord(r ?? null)
    })
    return () => {
      live = false
    }
  }, [id, load])
  if (record === undefined) return null
  if (record === null) return <Redirect route={{ name: 'playlists' }} />
  return <PlaylistView initial={record} />
}

function PlaylistView({ initial }: { initial: PlaylistRecord }) {
  const t = useT()
  const savePlaylist = useApp((s) => s.savePlaylist)
  const deletePlaylist = useApp((s) => s.deletePlaylist)
  const [record, setRecord] = useState(initial)
  const [confirm, setConfirm] = useState(false)
  const total = playlistPlan(record.entries).length
  const done = playlistDone(record)
  const started = done > 0

  const save = (next: PlaylistRecord) => {
    setRecord(next)
    void savePlaylist(next)
  }

  return (
    <Page width="narrow">
      <TopBar
        start={
          <IconButton
            label={t('common.back')}
            icon={<ArrowLeft aria-hidden="true" />}
            variant="surface"
            onClick={() => goBack({ name: 'playlists' })}
          />
        }
      />
      <TextField
        label={t('board.name')}
        value={record.name}
        maxLength={NAME_MAX}
        onChange={(e) => save({ ...record, name: e.target.value })}
        data-playlist-name
      />
      {record.entries.length ? (
        <PlaylistEntries
          title={record.name.trim() || t('board.untitled')}
          entries={record.entries}
          done={record.done}
          {...(started
            ? {}
            : {
                onChange: (entries) => save({ ...record, entries, done: entries.map(() => 0) }),
              })}
        />
      ) : (
        <p className={styles.note}>{t('playlist.emptyHint')}</p>
      )}

      <div className={styles.actions}>
        {total && !isFinished(record) ? (
          <Button
            size="lg"
            icon={<Play aria-hidden="true" fill="currentColor" />}
            onClick={() => navigate({ name: 'playPlaylist', id: record.id })}
            data-play-playlist
          >
            {started ? t('playlist.resume', { done, total }) : t('playlist.play')}
          </Button>
        ) : null}
        {started ? (
          <Button
            variant="secondary"
            icon={<RotateCcw aria-hidden="true" />}
            onClick={() => save({ ...record, done: record.entries.map(() => 0) })}
            data-playlist-reset
          >
            {t('playlist.reset')}
          </Button>
        ) : null}
      </div>

      {started ? null : (
        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>{t('playlist.build')}</h2>
          <p className={styles.hint}>{t('playlist.buildHint')}</p>
          <EntryForm
            disabled={!canAddEntry(record.entries)}
            onAdd={(entry) =>
              save({ ...record, entries: [...record.entries, entry], done: [...record.done, 0] })
            }
          />
        </section>
      )}

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>{t('playlist.week')}</h2>
        <p className={styles.hint}>{t('playlist.weekHint')}</p>
        <div className={styles.days} role="group" aria-label={t('playlist.week')}>
          {WEEKDAYS.map((d) => {
            const on = record.days?.includes(d) ?? false
            return (
              <button
                key={d}
                type="button"
                className={on ? `${styles.day} ${styles.dayOn}` : styles.day}
                aria-pressed={on}
                onClick={() =>
                  save({
                    ...record,
                    days: on
                      ? (record.days ?? []).filter((x) => x !== d)
                      : [...(record.days ?? []), d].sort(),
                  })
                }
                data-day={d}
              >
                {t(`week.short.${d}`)}
              </button>
            )
          })}
        </div>
      </section>

      <div className={styles.actions}>
        <Button variant="secondary" onClick={() => setConfirm(true)} data-delete-playlist>
          {t('playlist.delete')}
        </Button>
      </div>
      <ConfirmDialog
        open={confirm}
        title={t('playlist.deleteTitle')}
        confirm={t('common.delete')}
        marker="data-confirm-delete"
        onClose={() => setConfirm(false)}
        onConfirm={() => {
          void deletePlaylist(record.id).then(() =>
            navigate({ name: 'playlists' }, { replace: true }),
          )
        }}
      >
        {t('playlist.deleteText')}
      </ConfirmDialog>
    </Page>
  )
}
