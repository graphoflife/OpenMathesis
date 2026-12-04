import { ArrowLeft, ArrowRight, Delete } from 'lucide-react'
import type { Locale } from '@openmathesis/core'
import type { Key } from './keys.ts'
import { INPUT_LABELS } from './labels.ts'
import styles from './inputs.module.css'

export interface KeypadProps {
  rows: readonly (readonly (Key | null)[])[]
  locale: Locale
  onKey: (key: Key) => void
  disabled?: boolean
}

/**
 * On-screen keypad. Keys never take the focus away from the box being typed
 * in (pointer down is cancelled), so the caret stays where it was.
 */
export function Keypad({ rows, locale, onKey, disabled }: KeypadProps) {
  const labels = INPUT_LABELS[locale]
  const columns = Math.max(...rows.map((r) => r.length))
  return (
    <div className={styles.keypad} role="group" aria-label={labels.keypad} data-columns={columns}>
      {rows.map((row, r) => (
        <div
          key={r}
          className={styles.keyRow}
          style={{ gridTemplateColumns: `repeat(${row.length}, 1fr)` }}
        >
          {row.map((key, k) => {
            if (key === null) return <span key={k} aria-hidden="true" />
            const { label, name, className } = describeKey(key, labels)
            return (
              <button
                key={k}
                type="button"
                className={`${styles.key} ${className ? styles[className] : ''}`}
                aria-label={name}
                disabled={disabled}
                onPointerDown={(e) => e.preventDefault()}
                onClick={() => onKey(key)}
              >
                {label}
              </button>
            )
          })}
        </div>
      ))}
    </div>
  )
}

function describeKey(key: Key, labels: (typeof INPUT_LABELS)[Locale]) {
  switch (key.kind) {
    case 'insert':
      return {
        label: key.label,
        name: key.name,
        className: /^[0-9]$/.test(key.label) ? undefined : 'op',
      }
    case 'delete':
      return { label: <Delete aria-hidden="true" />, name: labels.delete, className: 'action' }
    case 'left':
      return { label: <ArrowLeft aria-hidden="true" />, name: labels.left, className: 'action' }
    case 'right':
      return { label: <ArrowRight aria-hidden="true" />, name: labels.right, className: 'action' }
  }
}
