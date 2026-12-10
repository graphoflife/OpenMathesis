/**
 * A playlist's entries (PLAN.md 8.10), shared by the teacher's board and the
 * student's own playlists: a form to add a topic with a difficulty and a
 * number of problems, and the list with its check animal. The animal comes
 * from the entries alone, so a playlist rebuilt by hand from the board shows
 * the same animal as the board.
 */
import { useMemo, useState, type ReactNode } from 'react'
import { ArrowUp, Plus, Trash2 } from 'lucide-react'
import { localize } from '@openmathesis/core'
import {
  checkAnimal,
  DIFFICULTIES,
  ENTRY_COUNT_MAX,
  PLAYLIST_ENTRIES_MAX,
  playlistAnimalKey,
  type Difficulty,
  type PlaylistEntry,
} from '@openmathesis/engine'
import { Button, IconButton } from '@openmathesis/ui'
import { useLocale, useT } from '../i18n/I18nProvider.tsx'
import { skillDef, MAIN_SUBJECT, subjectContent, topicDef } from '../learning/engine.ts'
import { CheckAnimal } from './CheckAnimal.tsx'
import styles from './Playlist.module.css'
import { TopicIcon } from './TopicIcon.tsx'

export const ENTRY_COUNTS = [3, 5, 8, 10, 15, 20].filter((c) => c <= ENTRY_COUNT_MAX)

export function DifficultyDots({ difficulty }: { difficulty: Difficulty }) {
  const n = DIFFICULTIES.indexOf(difficulty) + 1
  return (
    <span className={styles.dots} aria-hidden="true">
      {[1, 2, 3].map((i) => (
        <span key={i} className={i <= n ? styles.dotOn : styles.dot} />
      ))}
    </span>
  )
}

/** The name of an entry: a topic's or a skill's. */
export function entryName(id: string, locale: Parameters<typeof localize>[1]): string {
  const def = topicDef(id) ?? skillDef(id)
  return def ? localize(def.names, locale) : id
}

/** The form that adds an entry. */
export function EntryForm({
  onAdd,
  disabled,
}: {
  onAdd: (entry: PlaylistEntry) => void
  disabled?: boolean
}) {
  const t = useT()
  const locale = useLocale()
  const [topic, setTopic] = useState('')
  const [difficulty, setDifficulty] = useState<Difficulty>('medium')
  const [count, setCount] = useState(5)
  return (
    <div className={styles.entryForm}>
      <label className={styles.field}>
        <span>{t('board.topic')}</span>
        <select value={topic} onChange={(e) => setTopic(e.target.value)} data-board-topic>
          <option value="">{t('board.chooseTopic')}</option>
          {subjectContent(MAIN_SUBJECT).map(({ area, topics }) => (
            <optgroup key={area.id} label={localize(area.names, locale)}>
              {topics.map((x) => (
                <option key={x.id} value={x.id}>
                  {localize(x.names, locale)}
                </option>
              ))}
            </optgroup>
          ))}
        </select>
      </label>
      <label className={styles.field}>
        <span>{t('board.difficulty')}</span>
        <select
          value={difficulty}
          onChange={(e) => setDifficulty(e.target.value as Difficulty)}
          data-board-difficulty
        >
          {DIFFICULTIES.map((d) => (
            <option key={d} value={d}>
              {t(`difficulty.${d}`)}
            </option>
          ))}
        </select>
      </label>
      <label className={styles.field}>
        <span>{t('board.count')}</span>
        <select value={count} onChange={(e) => setCount(Number(e.target.value))} data-board-count>
          {ENTRY_COUNTS.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
      </label>
      <Button
        icon={<Plus aria-hidden="true" />}
        disabled={!topic || disabled}
        onClick={() => onAdd({ id: topic, difficulty, count })}
        data-board-add
      >
        {t('board.add')}
      </Button>
    </div>
  )
}

/**
 * The entries as a large, clear list with the check animal. With `onChange`
 * entries can be moved up and removed; `done` shows progress per entry.
 */
export function PlaylistEntries({
  title,
  entries,
  onChange,
  done,
  children,
}: {
  title: string
  entries: readonly PlaylistEntry[]
  onChange?: (entries: PlaylistEntry[]) => void
  done?: readonly number[]
  children?: ReactNode
}) {
  const t = useT()
  const locale = useLocale()
  const animal = useMemo(() => checkAnimal(playlistAnimalKey(entries)), [entries])
  return (
    <div className={styles.board} data-board>
      <div className={styles.boardHead}>
        <h2 className={styles.boardTitle}>{title}</h2>
        <CheckAnimal animal={animal} label={t('codes.animal')} size="md" />
      </div>
      <ol className={styles.boardList}>
        {entries.map((entry, i) => {
          const def = topicDef(entry.id)
          const finished = done ? (done[i] ?? 0) >= entry.count : false
          return (
            <li
              key={i}
              className={finished ? `${styles.boardEntry} ${styles.finished}` : styles.boardEntry}
              data-entry={entry.id}
            >
              <span className={styles.boardNumber}>{i + 1}</span>
              {def ? <TopicIcon icon={def.icon} size={32} /> : null}
              <span className={styles.boardName}>{entryName(entry.id, locale)}</span>
              <DifficultyDots difficulty={entry.difficulty} />
              <span className={styles.boardCount}>
                {done
                  ? t('playlist.entryDone', {
                      done: Math.min(done[i] ?? 0, entry.count),
                      total: entry.count,
                    })
                  : t('board.problems', { count: entry.count })}
              </span>
              {onChange ? (
                <span className={styles.boardTools}>
                  <IconButton
                    label={t('board.up')}
                    icon={<ArrowUp aria-hidden="true" />}
                    disabled={i === 0}
                    onClick={() => {
                      const next = [...entries]
                      ;[next[i - 1], next[i]] = [next[i]!, next[i - 1]!]
                      onChange(next)
                    }}
                  />
                  <IconButton
                    label={t('board.remove')}
                    icon={<Trash2 aria-hidden="true" />}
                    onClick={() => onChange(entries.filter((_, j) => j !== i))}
                  />
                </span>
              ) : null}
            </li>
          )
        })}
      </ol>
      {children}
    </div>
  )
}

export const canAddEntry = (entries: readonly PlaylistEntry[]) =>
  entries.length < PLAYLIST_ENTRIES_MAX
