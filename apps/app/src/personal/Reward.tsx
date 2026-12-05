/**
 * Reward moments (PLAN.md 11): a short burst for a correct answer, a bigger
 * one for a mastered skill or a found sticker, with the chosen sound set.
 * Never blocking (no pointer events, gone after a second), never for a
 * wrong answer. Intensity: full (the chosen animation), calm (a soft glow),
 * off. Reduced motion turns the burst into the glow.
 */
import { useCallback, useState, type CSSProperties } from 'react'
import { useApp } from '../data/StoreProvider.tsx'
import { selectSettings } from '../data/store.ts'
import type { RewardStyle } from '../data/model.ts'
import { platform } from '../platform/index.ts'
import { activePack, soundsFor } from './catalog.ts'
import styles from './Reward.module.css'

export type RewardKind = 'correct' | 'mastered' | 'collect'

const TONES = ['accent', 'tone-a', 'tone-b', 'tone-c', 'success', 'warning'] as const

/** Particle shapes as SVG path data on a 24 × 24 grid. */
const SHAPES: Record<RewardStyle, string> = {
  stars: 'M12 2l2.9 6.6 7.1.7-5.4 4.8 1.6 7L12 17.4 5.8 21l1.6-7L2 9.3l7.1-.7z',
  confetti: 'M5 9h14v6H5z',
  bubbles: 'M12 4a8 8 0 1 0 0 16 8 8 0 1 0 0-16zm0 3a5 5 0 1 1 0 10 5 5 0 1 1 0-10z',
  hearts:
    'M12 21C5 16 2 12 2 8.5 2 5.4 4.4 3 7.3 3c2 0 3.6 1 4.7 2.6C13.1 4 14.7 3 16.7 3 19.6 3 22 5.4 22 8.5 22 12 19 16 12 21z',
}

/** Three particles of a style, for the choice in Settings. */
export function RewardIcon({ style }: { style: RewardStyle }) {
  return (
    <svg viewBox="0 0 72 32" className={styles.icon} aria-hidden="true">
      {(['accent', 'tone-b', 'tone-c'] as const).map((tone, i) => (
        <g
          key={tone}
          transform={`translate(${i * 24} ${i === 1 ? 2 : 6}) rotate(${(i - 1) * 15} 12 12)`}
          color={`var(--color-${tone}, var(--${tone}))`}
        >
          <path d={SHAPES[style]} fill="currentColor" fillRule="evenodd" />
        </g>
      ))}
    </svg>
  )
}

/** A burst of particles, placed by index (no randomness: the same each time). */
export function RewardBurst({
  style,
  big,
  calm,
}: {
  style: RewardStyle
  big: boolean
  calm: boolean
}) {
  const count = big ? 22 : 12
  return (
    <div className={styles.layer} aria-hidden="true" data-reward={calm ? 'calm' : style}>
      <span className={styles.glow} data-big={big || undefined} />
      {calm
        ? null
        : Array.from({ length: count }, (_, i) => {
            const angle = (i / count) * Math.PI * 2 + (i % 3) * 0.21
            const distance = (big ? 9 : 6) + (i % 4) * (big ? 2.2 : 1.4)
            const vars = {
              '--dx': `${Math.cos(angle) * distance}rem`,
              '--dy': `${Math.sin(angle) * distance}rem`,
              '--spin': `${((i * 47) % 160) - 80}deg`,
              '--delay': `${(i % 5) * 30}ms`,
              '--size': `${big ? 1.6 : 1.2 + (i % 3) * 0.2}rem`,
              color: `var(--color-${TONES[i % TONES.length]}, var(--${TONES[i % TONES.length]}))`,
            } as CSSProperties
            return (
              <svg key={i} viewBox="0 0 24 24" className={styles.particle} style={vars}>
                <path d={SHAPES[style]} fill="currentColor" fillRule="evenodd" />
              </svg>
            )
          })}
    </div>
  )
}

/** The reward moment of a screen: `celebrate` plays it, `burst` is the element to render. */
export function useReward() {
  const settings = useApp(selectSettings)
  const installed = useApp((s) => s.themes)
  const [shown, setShown] = useState<{ id: number; kind: RewardKind } | undefined>()

  const celebrate = useCallback(
    (kind: RewardKind) => {
      if (settings.rewards === 'off') return
      setShown((s) => ({ id: (s?.id ?? 0) + 1, kind }))
      if (settings.sound === 'on') {
        platform.sound.notes(soundsFor(settings, activePack(settings, installed))[kind])
      }
    },
    [settings, installed],
  )

  const burst = shown ? (
    <RewardBurst
      key={shown.id}
      style={settings.rewardStyle}
      big={shown.kind !== 'correct'}
      calm={settings.rewards === 'calm'}
    />
  ) : null

  return { celebrate, burst }
}
