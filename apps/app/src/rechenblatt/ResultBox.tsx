import { useLayoutEffect, useRef, type PointerEvent } from 'react'
import { cx } from '@openmathesis/ui'
import { RichText } from '@openmathesis/widgets'
import { motionReduced } from '../appearance.ts'
import { useT } from '../i18n/I18nProvider.tsx'
import type { ResultView } from './display.ts'
import type { LineResult } from './evaluate.ts'
import { fadeIn, fadeOutAndRemove, slideIn } from './motion.ts'
import type { Insert } from './useLineEditor.ts'
import styles from './Rechenblatt.module.css'

/** Keys keep the focus in the line, so the caret and the phone keyboard stay. */
export const keepFocus = (event: PointerEvent) => event.preventDefault()

/**
 * A line's result. The old content stays on top for a moment and fades out
 * while the new one fades in (a cross-fade); a first result slides in.
 */
export function ResultBox({
  spokenId,
  view,
  kind,
  onInsert,
}: {
  spokenId: string
  view: ResultView | undefined
  kind: LineResult['kind']
  onInsert: (insert: Insert) => void
}) {
  const t = useT()
  const token = view ? [view.tone, view.text ?? '', view.label ?? '', ...view.math].join('\n') : ''
  const live = useRef<HTMLDivElement>(null)
  const ghosts = useRef<HTMLDivElement>(null)
  const last = useRef<{ token: string; node: Node | undefined } | undefined>(undefined)

  useLayoutEffect(() => {
    const before = last.current
    const content = live.current
    if (before && before.token !== token && !motionReduced()) {
      if (before.node instanceof Element && ghosts.current) {
        ghosts.current.append(before.node)
        fadeOutAndRemove(before.node)
      }
      if (token && content) (before.token ? fadeIn : slideIn)(content)
    }
    last.current = { token, node: token && content ? content.cloneNode(true) : undefined }
  }, [token])

  const visual = view ? (
    <span className={styles.visual} aria-hidden="true">
      {view.text ? <RichText text={view.text} className={styles.sentence} /> : null}
      {view.math.map((m, i) => (
        <RichText key={i} text={`$${m}$`} className={i === 0 ? styles.mathMain : styles.mathAlt} />
      ))}
      {view.label ? <span className={styles.label}>{view.label}</span> : null}
    </span>
  ) : null

  return (
    <div
      className={cx(styles.result, view && styles[view.tone])}
      data-result
      data-kind={view ? kind : 'none'}
      data-value={view?.plain ?? ''}
    >
      <div ref={ghosts} className={styles.ghosts} aria-hidden="true" inert />
      <div ref={live} className={styles.live}>
        {view?.insert ? (
          <button
            type="button"
            className={styles.resultButton}
            aria-label={t('rechenblatt.insert', { value: view.insert.text })}
            onPointerDown={keepFocus}
            onClick={() => view.insert && onInsert(view.insert)}
            data-insert
          >
            {visual}
          </button>
        ) : (
          visual
        )}
      </div>
      <span id={spokenId} className="visually-hidden">
        {view?.spoken ?? ''}
      </span>
    </div>
  )
}
