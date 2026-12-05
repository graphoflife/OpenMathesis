/**
 * Every problem fits on one screen, whatever the phone and however much room
 * the browser's own bars take: after the problem is laid out (before it is
 * painted) the page checks that the prompt is fully visible and the answer
 * with its buttons fits below it. If not, the root size (--fit-scale, which
 * text, keys and spacing follow) steps down until it fits, to at most 60 %;
 * --fit-shrink tells the parts sized by the screen height (the keys) how far
 * the page shrank. A figure, font or keypad arriving later shrinks it further
 * until the student first touches or types; after that feedback and help do
 * not move the buttons (the prompt area scrolls instead);
 * turning the phone or a bar appearing fits it again from the start. Leaving
 * practice hands the size back to the stylesheet.
 */
import { useLayoutEffect, type RefObject } from 'react'

const MIN_SCALE = 0.6
const STEP = 0.03

export function useAutoFit(
  problem: RefObject<HTMLElement | null>,
  stage: RefObject<HTMLElement | null>,
  key: unknown,
): void {
  useLayoutEffect(() => {
    const root = document.documentElement
    let base = 1
    let scale = 1
    const fits = () => {
      const p = problem.current
      const s = stage.current
      if (!p || !s) return true
      return s.scrollHeight <= s.clientHeight + 1 && p.scrollHeight <= p.clientHeight + 1
    }
    const set = (to: number) => {
      scale = to
      root.style.setProperty('--fit-scale', String(scale))
      root.style.setProperty('--fit-shrink', String(Math.round((scale / base) * 1000) / 1000))
    }
    const shrink = () => {
      while (!fits() && scale - STEP >= MIN_SCALE) set(Math.round((scale - STEP) * 100) / 100)
    }
    const fit = () => {
      root.style.removeProperty('--fit-scale')
      root.style.removeProperty('--fit-shrink')
      const css = parseFloat(getComputedStyle(root).getPropertyValue('--fit-scale'))
      base = Number.isFinite(css) ? css : 1
      scale = base
      shrink()
    }
    fit()
    let frame = 0
    const later = (run: () => void) => () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(run)
    }
    // A prompt that grows after the first layout (a figure, a font) only ever shrinks
    // the page further, so this cannot loop.
    // Feedback and help appearing later do not count: the buttons must stay where they are.
    const content = new ResizeObserver(later(shrink))
    const prompt = stage.current?.firstElementChild
    const dock = stage.current?.nextElementSibling
    for (const el of [prompt, dock]) if (el) content.observe(el)
    // Once the student starts, nothing moves under their finger any more.
    const settle = () => content.disconnect()
    window.addEventListener('pointerdown', settle, { once: true, capture: true })
    window.addEventListener('keydown', settle, { once: true, capture: true })
    // The screen's height changes with the browser's bars and when the phone turns.
    const onResize = later(fit)
    window.addEventListener('resize', onResize)
    return () => {
      cancelAnimationFrame(frame)
      content.disconnect()
      window.removeEventListener('pointerdown', settle, { capture: true })
      window.removeEventListener('keydown', settle, { capture: true })
      window.removeEventListener('resize', onResize)
      root.style.removeProperty('--fit-scale')
      root.style.removeProperty('--fit-shrink')
    }
  }, [problem, stage, key])
}
