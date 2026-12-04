/**
 * The scratchpad (PLAN.md 9, stage 1): a free surface beside a problem to
 * work things out with a pen or a finger. Not read, not stored: the ink lives
 * in this component and is gone with the problem.
 */
import { Eraser, Trash2, Undo2 } from 'lucide-react'
import { useState } from 'react'
import type { Locale } from '@openmathesis/core'
import type { Ink } from '@openmathesis/ink'
import { InkCanvas } from './InkCanvas.tsx'
import { INK_LABELS } from './labels.ts'
import styles from './ink.module.css'

export function Scratchpad({ locale }: { locale: Locale }) {
  const labels = INK_LABELS[locale]
  const [ink, setInk] = useState<Ink>([])
  const [tool, setTool] = useState<'pen' | 'eraser'>('pen')
  return (
    <section className={styles.scratch} aria-label={labels.scratchpad} data-scratchpad>
      <InkCanvas
        ink={ink}
        onChange={(next) => setInk(next)}
        label={`${labels.scratchpad}. ${labels.scratchpadHint}`}
        tool={tool}
        className={styles.scratchSurface}
        name="scratchpad"
      />
      <div className={styles.tools}>
        <button
          type="button"
          className={styles.tool}
          aria-pressed={tool === 'eraser'}
          onClick={() => setTool(tool === 'eraser' ? 'pen' : 'eraser')}
        >
          <Eraser aria-hidden="true" />
          {labels.eraser}
        </button>
        <button
          type="button"
          className={styles.tool}
          disabled={ink.length === 0}
          onClick={() => setInk(ink.slice(0, -1))}
        >
          <Undo2 aria-hidden="true" />
          {labels.undo}
        </button>
        <button
          type="button"
          className={styles.tool}
          disabled={ink.length === 0}
          onClick={() => setInk([])}
        >
          <Trash2 aria-hidden="true" />
          {labels.clear}
        </button>
      </div>
    </section>
  )
}
