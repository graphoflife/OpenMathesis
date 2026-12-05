/**
 * Activities of quest steps (docs/specs/world-pack.md): putting steps in
 * order and matching pairs. Not graded: a wrong choice only says "try
 * again", nothing is recorded or lost.
 */
import { Check, RotateCcw } from 'lucide-react'
import { useMemo, useState } from 'react'
import { createRng } from '@openmathesis/core'
import type { Toolkit } from '@openmathesis/pack-sdk'
import { Button } from '@openmathesis/ui'
import type { Activity } from '@openmathesis/world'
import { useT } from '../i18n/I18nProvider.tsx'
import styles from './World.module.css'

export function ActivityView({
  activity,
  seed,
  toolkit,
  onDone,
}: {
  activity: Activity
  seed: string
  toolkit: Toolkit
  onDone: () => void
}) {
  return activity.type === 'order' ? (
    <OrderView
      items={activity.items.map((i) => toolkit.msg(i.key, i.args))}
      seed={seed}
      onDone={onDone}
    />
  ) : (
    <MatchView
      pairs={activity.pairs.map(
        (p) =>
          [toolkit.msg(p.left.key, p.left.args), toolkit.msg(p.right.key, p.right.args)] as const,
      )}
      seed={seed}
      onDone={onDone}
    />
  )
}

function OrderView({
  items,
  seed,
  onDone,
}: {
  items: readonly string[]
  seed: string
  onDone: () => void
}) {
  const t = useT()
  const shuffled = useMemo(() => {
    const order = createRng(`order:${seed}`).shuffle(items.map((_, i) => i))
    // Never start in the right order.
    return order.every((v, i) => v === i) ? [...order.slice(1), order[0]!] : order
  }, [items, seed])
  const [chosen, setChosen] = useState<number[]>([])
  const [wrong, setWrong] = useState(false)
  const done = chosen.length === items.length
  return (
    <div className={styles.activity} data-activity="order">
      <p className={styles.helperLabel}>{t('world.order.hint')}</p>
      <ol className={styles.orderDone}>
        {chosen.map((i) => (
          <li key={i}>{items[i]}</li>
        ))}
      </ol>
      {!done ? (
        <div className={styles.choices}>
          {shuffled
            .filter((i) => !chosen.includes(i))
            .map((i) => (
              <Button
                key={i}
                variant="secondary"
                data-order-item={i}
                onClick={() => {
                  if (i === chosen.length) {
                    setChosen([...chosen, i])
                    setWrong(false)
                  } else setWrong(true)
                }}
              >
                {items[i]}
              </Button>
            ))}
        </div>
      ) : null}
      {wrong ? (
        <p className={styles.gentle} role="status">
          {t('world.order.again')}
        </p>
      ) : null}
      <div className={styles.helperRow}>
        {chosen.length && !done ? (
          <Button
            variant="ghost"
            icon={<RotateCcw aria-hidden="true" />}
            onClick={() => setChosen([])}
          >
            {t('world.order.restart')}
          </Button>
        ) : null}
        {done ? (
          <Button icon={<Check aria-hidden="true" />} onClick={onDone} data-activity-done>
            {t('world.activity.done')}
          </Button>
        ) : null}
      </div>
    </div>
  )
}

function MatchView({
  pairs,
  seed,
  onDone,
}: {
  pairs: readonly (readonly [string, string])[]
  seed: string
  onDone: () => void
}) {
  const t = useT()
  const rights = useMemo(
    () => createRng(`match:${seed}`).shuffle(pairs.map((_, i) => i)),
    [pairs, seed],
  )
  const [picked, setPicked] = useState<Record<number, number>>({})
  const [checked, setChecked] = useState(false)
  const allRight = pairs.every((_, i) => picked[i] === i)
  return (
    <div className={styles.activity} data-activity="match">
      <p className={styles.helperLabel}>{t('world.match.hint')}</p>
      {pairs.map(([left], i) => (
        <label key={i} className={styles.matchRow}>
          <span>{left}</span>
          <select
            value={picked[i] ?? ''}
            onChange={(e) => {
              setPicked({ ...picked, [i]: Number(e.target.value) })
              setChecked(false)
            }}
            data-match={i}
          >
            <option value="" disabled>
              {t('world.match.choose')}
            </option>
            {rights.map((r) => (
              <option key={r} value={r}>
                {pairs[r]![1]}
              </option>
            ))}
          </select>
        </label>
      ))}
      {checked && !allRight ? (
        <p className={styles.gentle} role="status">
          {t('world.match.again')}
        </p>
      ) : null}
      <div className={styles.helperRow}>
        {checked && allRight ? (
          <Button icon={<Check aria-hidden="true" />} onClick={onDone} data-activity-done>
            {t('world.activity.done')}
          </Button>
        ) : (
          <Button
            onClick={() => setChecked(true)}
            disabled={Object.keys(picked).length < pairs.length}
            data-match-check
          >
            {t('world.match.check')}
          </Button>
        )}
      </div>
    </div>
  )
}
