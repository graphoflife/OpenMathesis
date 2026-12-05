/**
 * Small animations of the Rechenblatt with the Web Animations API, timed by the
 * motion tokens (tokens.css) and skipped when motion is reduced, by the app's
 * setting or the system (`data-motion` on <html>, appearance.ts).
 */

export function motionReduced(): boolean {
  return document.documentElement.dataset.motion === 'reduced'
}

/** A duration token such as --duration-base, in milliseconds. */
export function duration(token: '--duration-fast' | '--duration-base' | '--duration-slow'): number {
  const value = getComputedStyle(document.documentElement).getPropertyValue(token)
  const ms = Number.parseFloat(value)
  return Number.isFinite(ms) ? ms : 200
}

function easing(): string {
  return (
    getComputedStyle(document.documentElement).getPropertyValue('--ease-out').trim() || 'ease-out'
  )
}

/** A new result: fades in and slides up a little. */
export function slideIn(element: Element): void {
  element.animate(
    [
      { opacity: 0, transform: 'translateY(0.35rem)' },
      { opacity: 1, transform: 'none' },
    ],
    { duration: duration('--duration-base'), easing: easing() },
  )
}

/** A changed result: fades in while the old one fades out on top. */
export function fadeIn(element: Element): void {
  element.animate([{ opacity: 0 }, { opacity: 1 }], {
    duration: duration('--duration-base'),
    easing: easing(),
  })
}

/** The old content leaves; the element is removed when it is gone. */
export function fadeOutAndRemove(element: Element): void {
  const animation = element.animate([{ opacity: 1 }, { opacity: 0 }], {
    duration: duration('--duration-base'),
    easing: easing(),
    fill: 'forwards',
  })
  animation.finished.then(
    () => element.remove(),
    () => element.remove(),
  )
}

/** A line that moved: from where it was to where it is now (FLIP). */
export function moveFrom(element: Element, dy: number): void {
  element.animate([{ transform: `translateY(${dy}px)` }, { transform: 'none' }], {
    duration: duration('--duration-slow'),
    easing: easing(),
  })
}
