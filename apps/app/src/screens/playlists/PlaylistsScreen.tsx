/**
 * The student's playlists (PLAN.md 8.10): their own and the teacher's, with
 * progress, and the Wochenplan: which playlists are planned for which
 * weekday, today's first.
 */
import { useEffect, useState } from 'react'
import { ArrowLeft, ChevronRight, ListPlus } from 'lucide-react'
import { Button, IconButton } from '@openmathesis/ui'
import { Link } from '../../components/Link.tsx'
import { Page, TopBar } from '../../components/Page.tsx'
import type { PlaylistRecord, Profile } from '../../data/model.ts'
import { useApp } from '../../data/StoreProvider.tsx'
import { useT } from '../../i18n/I18nProvider.tsx'
import { isFinished, playlistDone, playlistPlan } from '../../learning/playlist.ts'
import { randomId } from '../../platform/index.ts'
import { goBack, navigate } from '../../router.ts'
import styles from './Playlists.module.css'

export const WEEKDAYS = [1, 2, 3, 4, 5] as const

/** Today's weekday, 1 Monday … 7 Sunday. */
export function weekday(at: number): number {
  const d = new Date(at).getDay()
  return d === 0 ? 7 : d
}

export function usePlaylists(profileId: string) {
  const list = useApp((s) => s.playlists)
  const [playlists, setPlaylists] = useState<PlaylistRecord[] | undefined>()
  useEffect(() => {
    let live = true
    void list(profileId).then((p) => {
      if (live) setPlaylists(p)
    })
    return () => {
      live = false
    }
  }, [profileId, list])
  return playlists
}

export function PlaylistsScreen({ profile }: { profile: Profile }) {
  const t = useT()
  const savePlaylist = useApp((s) => s.savePlaylist)
  const playlists = usePlaylists(profile.id)
  const [today] = useState(() => weekday(Date.now()))

  const create = async () => {
    const at = Date.now()
    const id = randomId()
    await savePlaylist({
      id,
      profileId: profile.id,
      name: '',
      entries: [],
      done: [],
      createdAt: at,
      updatedAt: at,
    })
    navigate({ name: 'playlist', id })
  }

  const planned = (playlists ?? []).filter((p) => p.days?.includes(today) && !isFinished(p))

  return (
    <Page width="narrow">
      <TopBar
        start={
          <IconButton
            label={t('common.back')}
            icon={<ArrowLeft aria-hidden="true" />}
            variant="surface"
            onClick={() => goBack()}
          />
        }
      />
      <h1 className={styles.title}>{t('playlist.title')}</h1>
      <p className={styles.intro}>{t('playlist.intro')}</p>
      <div className={styles.actions}>
        <Button
          icon={<ListPlus aria-hidden="true" />}
          onClick={() => void create()}
          data-new-playlist
        >
          {t('playlist.new')}
        </Button>
      </div>

      {planned.length ? (
        <section className={styles.section} data-week-today>
          <h2 className={styles.sectionTitle}>{t('playlist.today')}</h2>
          <List playlists={planned} />
        </section>
      ) : null}

      {playlists === undefined ? null : playlists.length ? (
        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>{t('playlist.all')}</h2>
          <List playlists={playlists} />
        </section>
      ) : (
        <p className={styles.note}>{t('playlist.none')}</p>
      )}
    </Page>
  )
}

function List({ playlists }: { playlists: readonly PlaylistRecord[] }) {
  const t = useT()
  return (
    <ul role="list" className={styles.list}>
      {playlists.map((p) => {
        const total = playlistPlan(p.entries).length
        const done = playlistDone(p)
        return (
          <li key={p.id}>
            <Link
              className={styles.row}
              route={{ name: 'playlist', id: p.id }}
              data-playlist={p.id}
            >
              <span className={styles.rowText}>
                <span className={styles.rowName}>{p.name || t('board.untitled')}</span>
                <span className={styles.rowHint}>
                  {total
                    ? done >= total
                      ? t('playlist.finished')
                      : t('playlist.progress', { done, total })
                    : t('playlist.empty')}
                  {p.days?.length
                    ? ` · ${p.days.map((d) => t(`week.short.${d as 1 | 2 | 3 | 4 | 5}`)).join(', ')}`
                    : ''}
                </span>
              </span>
              <ChevronRight aria-hidden="true" />
            </Link>
          </li>
        )
      })}
    </ul>
  )
}
