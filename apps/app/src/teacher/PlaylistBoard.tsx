/**
 * The teacher's playlist board (PLAN.md 8.10): a playlist composed on the
 * teacher's device, shown large on the projector as a clear overview for the
 * students to rebuild by hand. The check animal comes from the entries alone,
 * so a student who rebuilt it correctly sees the same animal. The QR code is
 * the shortcut when there is no time for rebuilding.
 */
import { useMemo, useState } from 'react'
import { ArrowUp, Plus, QrCode as QrIcon, Trash2 } from 'lucide-react'
import { localize } from '@openmathesis/core'
import {
  checkAnimal,
  ENTRY_COUNT_MAX,
  PLAYLIST_ENTRIES_MAX,
  playlistAnimalKey,
  type Difficulty,
  type PlaylistEntry,
  type TeacherCode,
} from '@openmathesis/engine'
import { Button, IconButton, TextField } from '@openmathesis/ui'
import { CheckAnimal } from '../components/CheckAnimal.tsx'
import { TopicIcon } from '../components/TopicIcon.tsx'
import { useLocale, useT } from '../i18n/I18nProvider.tsx'
import { subjectContent, topicDef } from '../learning/engine.ts'
import { CodeDisplay } from './CodeDisplay.tsx'
import { makeCode, type CodeContext } from './codes.ts'
import styles from './Codes.module.css'

const COUNTS = [3, 5, 8, 10, 15, 20]
const DIFFICULTIES: readonly Difficulty[] = ['easy', 'medium', 'hard']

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

export function PlaylistBoard({ ctx }: { ctx: CodeContext }) {
  const t = useT()
  const locale = useLocale()
  const [name, setName] = useState('')
  const [entries, setEntries] = useState<PlaylistEntry[]>([])
  const [seed, setSeed] = useState(false)
  const [seedValue] = useState(() => crypto.getRandomValues(new Uint32Array(1))[0]!)
  const [topic, setTopic] = useState('')
  const [difficulty, setDifficulty] = useState<Difficulty>('medium')
  const [count, setCount] = useState(5)
  const [qr, setQr] = useState<string | undefined>()
  const animal = useMemo(() => checkAnimal(playlistAnimalKey(entries)), [entries])
  const areas = subjectContent('math')

  const change = (next: PlaylistEntry[]) => {
    setEntries(next)
    setQr(undefined)
  }
  const showQr = async () => {
    const code: TeacherCode = {
      kind: 'P',
      classId: ctx.classId,
      name: name.trim(),
      ...(seed ? { seed: seedValue } : {}),
      entries,
    }
    setQr(await makeCode(code, ctx.key))
  }

  return (
    <section className={styles.panel} data-panel="board">
      <p className={styles.hint}>{t('board.intro')}</p>
      <TextField
        label={t('board.name')}
        value={name}
        maxLength={15}
        onChange={(e) => {
          setName(e.target.value)
          setQr(undefined)
        }}
      />
      <div className={styles.entryForm}>
        <label className={styles.field}>
          <span>{t('board.topic')}</span>
          <select value={topic} onChange={(e) => setTopic(e.target.value)} data-board-topic>
            <option value="">{t('board.chooseTopic')}</option>
            {areas.map(({ area, topics }) => (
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
          <select value={count} onChange={(e) => setCount(Number(e.target.value))}>
            {COUNTS.filter((c) => c <= ENTRY_COUNT_MAX).map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </label>
        <Button
          icon={<Plus aria-hidden="true" />}
          disabled={!topic || entries.length >= PLAYLIST_ENTRIES_MAX}
          onClick={() => change([...entries, { id: topic, difficulty, count }])}
          data-board-add
        >
          {t('board.add')}
        </Button>
      </div>

      {entries.length ? (
        <div className={styles.board} data-board>
          <div className={styles.boardHead}>
            <h2 className={styles.boardTitle}>{name.trim() || t('board.untitled')}</h2>
            <CheckAnimal animal={animal} label={t('codes.animal')} size="md" />
          </div>
          <ol className={styles.boardList}>
            {entries.map((entry, i) => {
              const def = topicDef(entry.id)
              return (
                <li key={i} className={styles.boardEntry}>
                  <span className={styles.boardNumber}>{i + 1}</span>
                  {def ? <TopicIcon icon={def.icon} size={32} /> : null}
                  <span className={styles.boardName}>
                    {def ? localize(def.names, locale) : entry.id}
                  </span>
                  <DifficultyDots difficulty={entry.difficulty} />
                  <span className={styles.boardCount}>
                    {t('board.problems', { count: entry.count })}
                  </span>
                  <span className={styles.boardTools}>
                    <IconButton
                      label={t('board.up')}
                      icon={<ArrowUp aria-hidden="true" />}
                      disabled={i === 0}
                      onClick={() => {
                        const next = [...entries]
                        ;[next[i - 1], next[i]] = [next[i]!, next[i - 1]!]
                        change(next)
                      }}
                    />
                    <IconButton
                      label={t('board.remove')}
                      icon={<Trash2 aria-hidden="true" />}
                      onClick={() => change(entries.filter((_, j) => j !== i))}
                    />
                  </span>
                </li>
              )
            })}
          </ol>
          <label className={styles.toggle}>
            <input
              type="checkbox"
              checked={seed}
              onChange={(e) => {
                setSeed(e.target.checked)
                setQr(undefined)
              }}
            />
            {t('board.seed')}
          </label>
          <p className={styles.hint}>{t('board.seedHint')}</p>
          <Button
            variant="secondary"
            icon={<QrIcon aria-hidden="true" />}
            onClick={() => void showQr()}
            data-board-qr
          >
            {t('board.qr')}
          </Button>
        </div>
      ) : (
        <p className={styles.note}>{t('board.empty')}</p>
      )}
      {qr ? <CodeDisplay text={qr} label={t('codes.tab.board')} /> : null}
    </section>
  )
}
