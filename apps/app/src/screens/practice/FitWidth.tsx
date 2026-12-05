/**
 * The calculation of a prompt on one line, made smaller until it fits the
 * width of the screen (down to 60 %); only a longer one still scrolls
 * sideways. Measured with a ResizeObserver, so turning the phone refits it.
 */
import { useLayoutEffect, useRef, type ReactNode } from 'react'
import styles from './PracticeScreen.module.css'

const MIN_SCALE = 0.6

export function FitWidth({ className, children }: { className?: string; children: ReactNode }) {
  const outer = useRef<HTMLDivElement>(null)
  const inner = useRef<HTMLDivElement>(null)

  useLayoutEffect(() => {
    const box = outer.current
    const content = inner.current
    if (!box || !content) return
    const fit = () => {
      content.style.fontSize = ''
      const room = box.clientWidth
      const needed = content.scrollWidth
      if (needed > room && room > 0) {
        content.style.fontSize = `${Math.max(MIN_SCALE, room / needed) * 100}%`
      }
    }
    fit()
    const observer = new ResizeObserver(fit)
    observer.observe(box)
    return () => observer.disconnect()
  }, [children])

  return (
    <div ref={outer} className={className} data-prompt-math>
      <div ref={inner} className={styles.fitInner}>
        {children}
      </div>
    </div>
  )
}
