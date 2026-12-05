/**
 * The teacher's playlist board (PLAN.md 8.10): a playlist composed on the
 * teacher's device, shown large on the projector as a clear overview for the
 * students to rebuild by hand. The check animal comes from the entries alone,
 * so a student who rebuilt it correctly sees the same animal. The QR code is
 * the shortcut when there is no time for rebuilding.
 */
import { useState } from 'react'
import { QrCode as QrIcon } from 'lucide-react'
import type { PlaylistEntry, TeacherCode } from '@openmathesis/engine'
import { Button, TextField } from '@openmathesis/ui'
import { canAddEntry, EntryForm, PlaylistEntries } from '../components/PlaylistEditor.tsx'
import { useT } from '../i18n/I18nProvider.tsx'
import { CodeDisplay } from './CodeDisplay.tsx'
import { makeCode, type CodeContext } from './codes.ts'
import styles from './Codes.module.css'

/** Longest playlist name a code carries. */
export const PLAYLIST_NAME_MAX = 15

export function PlaylistBoard({ ctx }: { ctx: CodeContext }) {
  const t = useT()
  const [name, setName] = useState('')
  const [entries, setEntries] = useState<PlaylistEntry[]>([])
  const [seed, setSeed] = useState(false)
  const [seedValue] = useState(() => crypto.getRandomValues(new Uint32Array(1))[0]!)
  const [qr, setQr] = useState<string | undefined>()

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
        maxLength={PLAYLIST_NAME_MAX}
        onChange={(e) => {
          setName(e.target.value)
          setQr(undefined)
        }}
      />
      <EntryForm disabled={!canAddEntry(entries)} onAdd={(entry) => change([...entries, entry])} />
      {entries.length ? (
        <PlaylistEntries
          title={name.trim() || t('board.untitled')}
          entries={entries}
          onChange={change}
        >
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
          <div>
            <Button
              variant="secondary"
              icon={<QrIcon aria-hidden="true" />}
              onClick={() => void showQr()}
              data-board-qr
            >
              {t('board.qr')}
            </Button>
          </div>
        </PlaylistEntries>
      ) : (
        <p className={styles.note}>{t('board.empty')}</p>
      )}
      {qr ? <CodeDisplay text={qr} label={t('codes.tab.board')} /> : null}
    </section>
  )
}
