/**
 * "Add to a playlist" on the topic page (PLAN.md 8.10): the topic with a
 * difficulty and a number of problems, into a new playlist or one that has
 * not been started yet.
 */
import { useState } from 'react'
import { ListPlus } from 'lucide-react'
import { DIFFICULTIES, type Difficulty } from '@openmathesis/engine'
import { Button, useToast } from '@openmathesis/ui'
import { canAddEntry, ENTRY_COUNTS } from '../../components/PlaylistEditor.tsx'
import type { Profile } from '../../data/model.ts'
import { useRecords } from '../../data/StoreProvider.tsx'
import { useT } from '../../i18n/I18nProvider.tsx'
import { playlistDone } from '../../learning/playlist.ts'
import { randomId } from '../../platform/index.ts'
import { usePlaylists } from '../playlists/PlaylistsScreen.tsx'
import styles from './TopicScreen.module.css'

const NEW = ''
const NAME_MAX = 15

export function AddToPlaylist({
  topic,
  name,
  profile,
}: {
  topic: string
  name: string
  profile: Profile
}) {
  const t = useT()
  const toast = useToast()
  const savePlaylist = useRecords().playlists.save
  const all = usePlaylists(profile.id)
  const [added, setAdded] = useState(0)
  const open = (all ?? []).filter((p) => playlistDone(p) === 0 && canAddEntry(p.entries))
  const [target, setTarget] = useState(NEW)
  const [difficulty, setDifficulty] = useState<Difficulty>('medium')
  const [count, setCount] = useState(5)

  const add = async (at: number) => {
    const entry = { id: topic, difficulty, count }
    const existing = open.find((p) => p.id === target)
    const record = existing
      ? { ...existing, entries: [...existing.entries, entry], done: [...existing.done, 0] }
      : {
          id: randomId(),
          profileId: profile.id,
          name: name.slice(0, NAME_MAX),
          entries: [entry],
          done: [0],
          createdAt: at,
          updatedAt: at,
        }
    await savePlaylist(record)
    setAdded(added + 1)
    toast.show(t('playlist.added', { name: record.name || t('board.untitled') }))
  }

  return (
    <section aria-labelledby="playlist-title" className={styles.section} data-add-playlist>
      <h2 id="playlist-title" className={styles.sectionTitle}>
        {t('playlist.addTitle')}
      </h2>
      <p className={styles.hint}>{t('playlist.addHint')}</p>
      <div className={styles.playlistForm} key={added}>
        <label className={styles.playlistField}>
          <span>{t('playlist.target')}</span>
          <select value={target} onChange={(e) => setTarget(e.target.value)} data-playlist-target>
            <option value={NEW}>{t('playlist.newOne')}</option>
            {open.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name || t('board.untitled')}
              </option>
            ))}
          </select>
        </label>
        <label className={styles.playlistField}>
          <span>{t('board.difficulty')}</span>
          <select value={difficulty} onChange={(e) => setDifficulty(e.target.value as Difficulty)}>
            {DIFFICULTIES.map((d) => (
              <option key={d} value={d}>
                {t(`difficulty.${d}`)}
              </option>
            ))}
          </select>
        </label>
        <label className={styles.playlistField}>
          <span>{t('board.count')}</span>
          <select value={count} onChange={(e) => setCount(Number(e.target.value))}>
            {ENTRY_COUNTS.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </label>
        <Button
          variant="secondary"
          icon={<ListPlus aria-hidden="true" />}
          onClick={(e) => void add(e.timeStamp + performance.timeOrigin)}
          data-playlist-add
        >
          {t('playlist.add')}
        </Button>
      </div>
    </section>
  )
}
