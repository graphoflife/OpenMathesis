/**
 * Tap-only inputs for young learners (docs/specs/answers.md, sort and order):
 * cards with a picture and a short label, large targets, no dragging. The
 * keyboard works the same way (Tab to a card, Enter or Space). Each edits a
 * draft; checking is the app's job.
 */
import { Undo2 } from 'lucide-react'
import { useRef, useState } from 'react'
import type { AnswerInput as Draft } from '@openmathesis/core'
import type { PictureItem } from '@openmathesis/pack-sdk'
import { Picture } from '../pictures/Picture.tsx'
import { RichText } from '../rich/RichText.tsx'
import type { InputLabels } from './labels.ts'
import styles from './cards.module.css'

/** A card: the picture above, the label below. The label is the accessible name. */
export function Card({
  item,
  size = 'normal',
  hideLabel = false,
}: {
  item: PictureItem
  size?: 'normal' | 'small'
  /** Only for screen readers: the picture is the whole card (`pictureOnly` choices). */
  hideLabel?: boolean
}) {
  return (
    <span className={styles.card} data-size={size}>
      {item.picture ? <Picture name={item.picture} className={styles.picture} /> : null}
      <RichText text={item.label} className={hideLabel ? 'visually-hidden' : styles.label} />
    </span>
  )
}

interface CardsProps {
  value: Draft
  onChange: (value: Draft) => void
  disabled?: boolean
  labels: InputLabels
}

/**
 * Sort: tap a card, then the group it belongs to. A card in a group can be
 * tapped again: it comes back and is selected, so the next group tap moves it.
 */
export function SortInput({
  items,
  groups,
  value,
  onChange,
  disabled,
  labels,
}: CardsProps & { items: readonly PictureItem[]; groups: readonly PictureItem[] }) {
  const placed = value.kind === 'sort' ? value.groups : items.map(() => null)
  const [selected, setSelected] = useState<number | null>(null)
  const pool = items.flatMap((_, i) => (placed[i] === null || placed[i] === undefined ? [i] : []))
  const cards = useRef<(HTMLButtonElement | null)[]>([])

  const place = (group: number) => {
    if (disabled || selected === null) return
    onChange({ kind: 'sort', groups: placed.map((g, i) => (i === selected ? group : g)) })
    setSelected(null)
  }
  const takeBack = (item: number) => {
    if (disabled) return
    onChange({ kind: 'sort', groups: placed.map((g, i) => (i === item ? null : g)) })
    setSelected(item)
    // The card is now in the pool: keep the focus on it.
    requestAnimationFrame(() => cards.current[item]?.focus())
  }

  return (
    <div className={styles.sort} data-sort>
      <div className={styles.pool} role="group" aria-label={labels.toSort} data-pool>
        {pool.map((i) => (
          <button
            key={i}
            ref={(el) => {
              cards.current[i] = el
            }}
            type="button"
            className={styles.tile}
            aria-pressed={selected === i}
            disabled={disabled}
            data-item={i}
            onClick={() => setSelected(selected === i ? null : i)}
          >
            <Card item={items[i]!} />
          </button>
        ))}
      </div>
      <div className={styles.groups} data-count={groups.length}>
        {groups.map((group, g) => (
          <div key={g} className={styles.group} data-group={g}>
            <button
              type="button"
              className={styles.groupHead}
              aria-disabled={disabled || selected === null}
              data-ready={selected !== null}
              onClick={() => place(g)}
            >
              <span className="visually-hidden">{labels.putInto} </span>
              <Card item={group} />
            </button>
            <div className={styles.groupCards}>
              {items.map((item, i) =>
                placed[i] === g ? (
                  <button
                    key={i}
                    type="button"
                    className={`${styles.tile} ${styles.placed}`}
                    disabled={disabled}
                    data-placed={i}
                    onClick={() => takeBack(i)}
                  >
                    <Card item={item} size="small" />
                    <span className="visually-hidden">, {labels.takeBack}</span>
                    <Undo2 aria-hidden="true" className={styles.back} />
                  </button>
                ) : null,
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

/**
 * Order: tap the cards in sequence; each fills the next numbered slot. A
 * card in a slot can be tapped to take it back (the later ones move up).
 */
export function OrderInput({
  items,
  value,
  onChange,
  disabled,
  labels,
}: CardsProps & { items: readonly PictureItem[] }) {
  const order = value.kind === 'order' ? value.order : []
  const pool = items.flatMap((_, i) => (order.includes(i) ? [] : [i]))
  const cards = useRef<(HTMLButtonElement | null)[]>([])
  // A tapped card leaves the pool or a slot: the focus goes to a card that is still there.
  const focus = (item: number | undefined) =>
    requestAnimationFrame(() => (item === undefined ? undefined : cards.current[item]?.focus()))

  const add = (item: number) => {
    if (disabled) return
    onChange({ kind: 'order', order: [...order, item] })
    const at = pool.indexOf(item)
    focus(pool[at + 1] ?? pool[at - 1])
  }
  const takeBack = (item: number) => {
    if (disabled) return
    onChange({ kind: 'order', order: order.filter((i) => i !== item) })
    focus(item)
  }

  return (
    <div className={styles.order} data-order>
      <ol className={styles.slots} aria-label={labels.sequence}>
        {items.map((_, k) => {
          const item = order[k]
          return (
            <li key={k} className={styles.slot} data-slot={k}>
              <span className={styles.number} aria-hidden="true">
                {k + 1}
              </span>
              {item === undefined ? (
                <span className={styles.emptySlot}>
                  <span className="visually-hidden">
                    {labels.slot} {k + 1}, {labels.empty}
                  </span>
                </span>
              ) : (
                <button
                  type="button"
                  className={`${styles.tile} ${styles.placed}`}
                  disabled={disabled}
                  data-placed={item}
                  onClick={() => takeBack(item)}
                >
                  <span className="visually-hidden">
                    {labels.slot} {k + 1}:{' '}
                  </span>
                  <Card item={items[item]!} size="small" />
                  <span className="visually-hidden">, {labels.takeBack}</span>
                  <Undo2 aria-hidden="true" className={styles.back} />
                </button>
              )}
            </li>
          )
        })}
      </ol>
      <div className={styles.pool} role="group" aria-label={labels.toOrder} data-pool>
        {pool.map((i) => (
          <button
            key={i}
            ref={(el) => {
              cards.current[i] = el
            }}
            type="button"
            className={styles.tile}
            disabled={disabled}
            data-item={i}
            onClick={() => add(i)}
          >
            <Card item={items[i]!} />
          </button>
        ))}
      </div>
    </div>
  )
}
