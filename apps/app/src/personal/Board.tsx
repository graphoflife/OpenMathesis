/**
 * The sticker board on the student's home (phase 7). `BoardView` shows it;
 * `BoardScreen` arranges it: tap a found sticker to put it on the board,
 * drag it (or move it with the arrow keys), make it bigger or smaller, turn
 * it, take it off again. Every change is saved.
 */
import { useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent } from 'react'
import { ArrowLeft, Minus, Plus, RotateCcw, RotateCw, Shirt, Undo2 } from 'lucide-react'
import { Button, Card, IconButton, cx } from '@openmathesis/ui'
import { EMPTY_COLLECTION } from '@openmathesis/engine'
import { Page, TopBar } from '../components/Page.tsx'
import type { PersonalSpace, PlacedSticker, Profile } from '../data/model.ts'
import { useApp, useAppStore } from '../data/StoreProvider.tsx'
import { useLocale, useT } from '../i18n/I18nProvider.tsx'
import { goBack, navigate } from '../router.ts'
import { stickerCatalog, stickerName, type StickerEntry } from './catalog.ts'
import styles from './Personal.module.css'

export const EMPTY_SPACE: PersonalSpace = { ...EMPTY_COLLECTION, board: [] }

export function spaceOf(profile: Pick<Profile, 'space'>): PersonalSpace {
  return profile.space ?? EMPTY_SPACE
}

const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v))
const SCALE = { min: 0.6, max: 1.6, step: 0.2 }
/** Where new stickers go, in turn: a loose grid over the board. */
const SPOTS: readonly (readonly [number, number])[] = [
  [0.5, 0.5],
  [0.2, 0.3],
  [0.8, 0.3],
  [0.2, 0.72],
  [0.8, 0.72],
  [0.5, 0.2],
  [0.5, 0.8],
  [0.35, 0.5],
  [0.65, 0.5],
  [0.1, 0.5],
  [0.9, 0.5],
]
const TURN = { max: 30, step: 10 }

function stickerStyle(p: PlacedSticker): CSSProperties {
  return {
    left: `${p.x * 100}%`,
    top: `${p.y * 100}%`,
    '--sticker-scale': p.scale,
    '--sticker-turn': `${p.turn}deg`,
  } as CSSProperties
}

function useStickers() {
  const installed = useApp((s) => s.themes)
  return stickerCatalog(installed)
}

/** The board as shown on the home page. */
export function BoardView({ space, label }: { space: PersonalSpace; label: string }) {
  const catalog = useStickers()
  const locale = useLocale()
  const placed = space.board.filter((p) => catalog.has(p.key))
  return (
    <div className={styles.board} role="img" aria-label={label} data-board>
      {placed.map((p, i) => {
        const entry = catalog.get(p.key)!
        return (
          <img
            key={`${p.key}-${i}`}
            src={entry.url}
            alt={stickerName(entry, locale)}
            className={styles.sticker}
            style={stickerStyle(p)}
            draggable={false}
            data-sticker={p.key}
          />
        )
      })}
    </div>
  )
}

export function BoardScreen({ profile }: { profile: Profile }) {
  const t = useT()
  const locale = useLocale()
  const updateProfile = useApp((s) => s.updateProfile)
  const catalog = useStickers()
  const space = spaceOf(profile)
  const [selected, setSelected] = useState<number | undefined>()
  const [drag, setDrag] = useState<{ index: number; board: PlacedSticker[] } | undefined>()
  const boardRef = useRef<HTMLDivElement>(null)

  const board = drag?.board ?? space.board
  // The space as stored now: taps faster than a render still build on each other.
  const store = useAppStore()
  const stored = () =>
    spaceOf(store.getState().profiles.find((p) => p.id === profile.id) ?? profile)
  const save = (next: PlacedSticker[]) =>
    void updateProfile(profile.id, { space: { ...stored(), board: next } })

  const owned = space.owned.map((key) => catalog.get(key)).filter((e): e is StickerEntry => !!e)
  const onBoard = new Set(board.map((p) => p.key))

  const place = (key: string) => {
    const board = stored().board
    // The first free spot of a loose grid, else near the middle.
    const n = board.length
    const free = SPOTS.find(([x, y]) =>
      board.every((p) => Math.hypot((p.x - x) * 1.6, p.y - y) > 0.2),
    ) ?? [0.5 + ((n % 5) - 2) * 0.04, 0.5]
    const next = [...board, { key, x: free[0], y: free[1], scale: 1, turn: ((n * 7) % 21) - 10 }]
    save(next)
    setSelected(next.length - 1)
  }

  const change = (index: number, patch: Partial<PlacedSticker>) =>
    save(stored().board.map((p, i) => (i === index ? { ...p, ...patch } : p)))

  const remove = (index: number) => {
    save(stored().board.filter((_, i) => i !== index))
    setSelected(undefined)
  }

  const positionOf = (e: PointerEvent) => {
    const rect = boardRef.current!.getBoundingClientRect()
    return {
      x: clamp((e.clientX - rect.left) / rect.width, 0.04, 0.96),
      y: clamp((e.clientY - rect.top) / rect.height, 0.06, 0.94),
    }
  }

  const onPointerDown = (index: number) => (e: PointerEvent<HTMLButtonElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId)
    setSelected(index)
    setDrag({ index, board })
  }
  const onPointerMove = (e: PointerEvent) => {
    if (!drag) return
    const pos = positionOf(e)
    setDrag({ ...drag, board: drag.board.map((p, i) => (i === drag.index ? { ...p, ...pos } : p)) })
  }
  const onPointerUp = () => {
    if (!drag) return
    save(drag.board)
    setDrag(undefined)
  }

  const onKeyDown = (index: number) => (e: KeyboardEvent) => {
    const step = 0.03
    const p = board[index]!
    const moves: Record<string, Partial<PlacedSticker>> = {
      ArrowLeft: { x: clamp(p.x - step, 0.04, 0.96) },
      ArrowRight: { x: clamp(p.x + step, 0.04, 0.96) },
      ArrowUp: { y: clamp(p.y - step, 0.06, 0.94) },
      ArrowDown: { y: clamp(p.y + step, 0.06, 0.94) },
    }
    const move = moves[e.key]
    if (move) {
      e.preventDefault()
      change(index, move)
    } else if (e.key === 'Delete' || e.key === 'Backspace') {
      e.preventDefault()
      remove(index)
    }
  }

  const current = selected !== undefined ? board[selected] : undefined

  return (
    <Page width="narrow">
      <TopBar
        start={
          <IconButton
            label={t('common.back')}
            icon={<ArrowLeft aria-hidden="true" />}
            variant="surface"
            onClick={() => goBack({ name: 'home' })}
          />
        }
        end={
          <Button
            variant="secondary"
            icon={<Shirt aria-hidden="true" />}
            onClick={() => navigate({ name: 'avatar' })}
          >
            {t('avatar.title')}
          </Button>
        }
      />
      <h1 className={styles.title}>{t('space.title')}</h1>
      <p className={styles.intro}>{t('space.edit.intro')}</p>

      <div
        ref={boardRef}
        className={cx(styles.board, styles.boardEdit)}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        data-board
      >
        {board.map((p, i) => {
          const entry = catalog.get(p.key)
          if (!entry) return null
          return (
            <button
              key={`${p.key}-${i}`}
              type="button"
              className={cx(styles.placed, i === selected && styles.selected)}
              style={stickerStyle(p)}
              aria-label={stickerName(entry, locale)}
              aria-pressed={i === selected}
              onPointerDown={onPointerDown(i)}
              onKeyDown={onKeyDown(i)}
              onFocus={() => setSelected(i)}
              data-placed={p.key}
            >
              <img src={entry.url} alt="" className={styles.stickerImage} draggable={false} />
            </button>
          )
        })}
      </div>

      <div className={styles.toolbar} aria-live="polite">
        {current && selected !== undefined ? (
          <>
            <span className={styles.toolbarName}>
              {stickerName(catalog.get(current.key)!, locale)}
            </span>
            <IconButton
              label={t('space.smaller')}
              icon={<Minus aria-hidden="true" />}
              disabled={current.scale <= SCALE.min + 0.01}
              onClick={() =>
                change(selected, { scale: Math.max(SCALE.min, current.scale - SCALE.step) })
              }
            />
            <IconButton
              label={t('space.bigger')}
              icon={<Plus aria-hidden="true" />}
              disabled={current.scale >= SCALE.max - 0.01}
              onClick={() =>
                change(selected, { scale: Math.min(SCALE.max, current.scale + SCALE.step) })
              }
            />
            <IconButton
              label={t('space.turnLeft')}
              icon={<RotateCcw aria-hidden="true" />}
              disabled={current.turn <= -TURN.max}
              onClick={() =>
                change(selected, { turn: Math.max(-TURN.max, current.turn - TURN.step) })
              }
            />
            <IconButton
              label={t('space.turnRight')}
              icon={<RotateCw aria-hidden="true" />}
              disabled={current.turn >= TURN.max}
              onClick={() =>
                change(selected, { turn: Math.min(TURN.max, current.turn + TURN.step) })
              }
            />
            <IconButton
              label={t('space.takeOff')}
              icon={<Undo2 aria-hidden="true" />}
              onClick={() => remove(selected)}
              data-board-remove
            />
          </>
        ) : (
          <span className={styles.toolbarHint}>{t('space.hint')}</span>
        )}
      </div>

      <Card padding="lg" className={styles.tray}>
        <h2 className={styles.trayTitle}>{t('space.collection')}</h2>
        {owned.length ? (
          <ul className={styles.trayList}>
            {owned.map((entry) => (
              <li key={entry.key}>
                <button
                  type="button"
                  className={cx(styles.trayItem, onBoard.has(entry.key) && styles.trayUsed)}
                  onClick={() => place(entry.key)}
                  data-collected={entry.key}
                >
                  <img src={entry.url} alt="" className={styles.trayImage} draggable={false} />
                  <span>{stickerName(entry, locale)}</span>
                </button>
              </li>
            ))}
          </ul>
        ) : (
          <p className={styles.note}>{t('space.empty')}</p>
        )}
      </Card>
    </Page>
  )
}
