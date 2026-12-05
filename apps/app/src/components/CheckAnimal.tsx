/**
 * The scan-check animal (PLAN.md 10.1): drawn from `checkAnimal(key)`, the
 * same on the teacher's screen and on every student's screen that read the
 * same code. Species, body and accent colour, a pattern and an accessory;
 * plain shapes, no text, no assets.
 */
import { useId } from 'react'
import type { CheckAnimal as Traits } from '@openmathesis/engine'
import styles from './CheckAnimal.module.css'

const color = (i: number) => `var(--animal-${i})`
const INK = 'var(--animal-ink)'
const WHITE = 'var(--animal-white)'

/** Ears, horns or fins drawn behind the head. */
function Behind({ species, body, accent }: { species: number; body: string; accent: string }) {
  switch (species) {
    case 0: // cat
      return (
        <>
          <path d="M22 40 L28 12 L46 30 Z" fill={body} />
          <path d="M78 40 L72 12 L54 30 Z" fill={body} />
          <path d="M28 32 L30 20 L39 29 Z" fill={accent} />
          <path d="M72 32 L70 20 L61 29 Z" fill={accent} />
        </>
      )
    case 1: // owl
      return (
        <>
          <path d="M24 34 L20 10 L42 26 Z" fill={body} />
          <path d="M76 34 L80 10 L58 26 Z" fill={body} />
        </>
      )
    case 2: // fish: tail and fins
      return (
        <>
          <path d="M14 50 L2 32 L2 68 Z" fill={accent} />
          <path d="M44 24 L58 10 L64 26 Z" fill={accent} />
        </>
      )
    case 3: // frog: eye bumps
      return (
        <>
          <circle cx="32" cy="30" r="13" fill={body} />
          <circle cx="68" cy="30" r="13" fill={body} />
        </>
      )
    case 4: // bear
      return (
        <>
          <circle cx="26" cy="26" r="12" fill={body} />
          <circle cx="74" cy="26" r="12" fill={body} />
          <circle cx="26" cy="26" r="6" fill={accent} />
          <circle cx="74" cy="26" r="6" fill={accent} />
        </>
      )
    case 5: // fox
      return (
        <>
          <path d="M18 44 L20 8 L44 28 Z" fill={body} />
          <path d="M82 44 L80 8 L56 28 Z" fill={body} />
          <path d="M24 36 L25 18 L37 28 Z" fill={WHITE} />
          <path d="M76 36 L75 18 L63 28 Z" fill={WHITE} />
        </>
      )
    case 6: // rabbit
      return (
        <>
          <ellipse cx="36" cy="18" rx="8" ry="20" fill={body} />
          <ellipse cx="64" cy="18" rx="8" ry="20" fill={body} />
          <ellipse cx="36" cy="18" rx="4" ry="14" fill={accent} />
          <ellipse cx="64" cy="18" rx="4" ry="14" fill={accent} />
        </>
      )
    default: // mouse
      return (
        <>
          <circle cx="22" cy="30" r="17" fill={body} />
          <circle cx="78" cy="30" r="17" fill={body} />
          <circle cx="22" cy="30" r="10" fill={accent} />
          <circle cx="78" cy="30" r="10" fill={accent} />
        </>
      )
  }
}

/** The head (or body, for the fish) as a path for clipping and filling. */
function headPath(species: number): string {
  switch (species) {
    case 2: // fish
      return 'M14 50 C24 26 66 22 90 50 C66 78 24 74 14 50 Z'
    case 3: // frog: wide
      return 'M12 58 C12 34 88 34 88 58 C88 80 12 80 12 58 Z'
    case 5: // fox: pointed chin
      return 'M18 40 C18 26 82 26 82 40 C82 56 62 80 50 86 C38 80 18 56 18 40 Z'
    case 1: // owl: tall
      return 'M20 52 C20 22 80 22 80 52 C80 78 66 90 50 90 C34 90 20 78 20 52 Z'
    default:
      return 'M50 22 C72 22 86 38 86 56 C86 74 70 86 50 86 C30 86 14 74 14 56 C14 38 28 22 50 22 Z'
  }
}

function Pattern({ kind, accent }: { kind: number; accent: string }) {
  switch (kind) {
    case 1:
      return (
        <g fill={accent} opacity="0.85">
          <rect x="10" y="30" width="80" height="6" />
          <rect x="10" y="46" width="80" height="6" />
          <rect x="10" y="62" width="80" height="6" />
        </g>
      )
    case 2:
      return (
        <g fill={accent} opacity="0.85">
          <circle cx="28" cy="40" r="5" />
          <circle cx="72" cy="42" r="6" />
          <circle cx="26" cy="70" r="6" />
          <circle cx="74" cy="72" r="5" />
          <circle cx="50" cy="30" r="4" />
        </g>
      )
    case 3:
      return <ellipse cx="50" cy="78" rx="24" ry="16" fill={WHITE} opacity="0.9" />
    default:
      return null
  }
}

function Face({ species }: { species: number }) {
  const eyes =
    species === 1 ? (
      <>
        <circle cx="36" cy="50" r="11" fill={WHITE} />
        <circle cx="64" cy="50" r="11" fill={WHITE} />
        <circle cx="36" cy="50" r="5" fill={INK} />
        <circle cx="64" cy="50" r="5" fill={INK} />
      </>
    ) : species === 2 ? (
      <>
        <circle cx="70" cy="44" r="6" fill={WHITE} />
        <circle cx="71" cy="44" r="3" fill={INK} />
      </>
    ) : species === 3 ? (
      <>
        <circle cx="32" cy="30" r="7" fill={WHITE} />
        <circle cx="68" cy="30" r="7" fill={WHITE} />
        <circle cx="32" cy="30" r="3.5" fill={INK} />
        <circle cx="68" cy="30" r="3.5" fill={INK} />
      </>
    ) : (
      <>
        <circle cx="38" cy="50" r="5" fill={INK} />
        <circle cx="62" cy="50" r="5" fill={INK} />
        <circle cx="39.5" cy="48.5" r="1.6" fill={WHITE} />
        <circle cx="63.5" cy="48.5" r="1.6" fill={WHITE} />
      </>
    )
  const mouth =
    species === 1 ? (
      <path d="M45 60 L55 60 L50 70 Z" fill="var(--animal-2)" stroke={INK} strokeWidth="1.5" />
    ) : species === 2 ? (
      <path d="M84 52 Q80 56 76 54" fill="none" stroke={INK} strokeWidth="2" />
    ) : species === 3 ? (
      <path
        d="M30 62 Q50 74 70 62"
        fill="none"
        stroke={INK}
        strokeWidth="3"
        strokeLinecap="round"
      />
    ) : (
      <>
        <ellipse cx="50" cy="62" rx="5" ry="3.5" fill={INK} />
        <path
          d="M50 65 Q44 72 40 68 M50 65 Q56 72 60 68"
          fill="none"
          stroke={INK}
          strokeWidth="2"
          strokeLinecap="round"
        />
      </>
    )
  const whiskers =
    species === 0 || species === 7 ? (
      <g stroke={INK} strokeWidth="1.5" strokeLinecap="round">
        <path d="M30 62 L14 58 M30 66 L14 68 M70 62 L86 58 M70 66 L86 68" />
      </g>
    ) : null
  return (
    <>
      {eyes}
      {mouth}
      {whiskers}
    </>
  )
}

function Accessory({ kind, accent }: { kind: number; accent: string }) {
  switch (kind) {
    case 1: // party hat
      return (
        <>
          <path d="M38 26 L50 0 L62 26 Z" fill={accent} stroke={INK} strokeWidth="1.5" />
          <circle cx="50" cy="2" r="4" fill={WHITE} stroke={INK} strokeWidth="1.5" />
        </>
      )
    case 2: // bow
      return (
        <g stroke={INK} strokeWidth="1.5" fill={accent}>
          <path d="M50 88 L36 80 L36 96 Z" />
          <path d="M50 88 L64 80 L64 96 Z" />
          <circle cx="50" cy="88" r="4" />
        </g>
      )
    case 3: // glasses
      return (
        <g fill="none" stroke={INK} strokeWidth="2.5">
          <circle cx="38" cy="50" r="10" />
          <circle cx="62" cy="50" r="10" />
          <path d="M48 50 L52 50" />
        </g>
      )
    case 4: // scarf
      return (
        <g fill={accent} stroke={INK} strokeWidth="1.5">
          <path d="M22 80 Q50 92 78 80 L78 88 Q50 100 22 88 Z" />
          <path d="M64 88 L70 99 L60 99 Z" />
        </g>
      )
    default:
      return null
  }
}

export function CheckAnimal({
  animal,
  label,
  size = 'lg',
}: {
  animal: Traits
  label: string
  size?: 'md' | 'lg'
}) {
  const clip = useId()
  const body = color(animal.body)
  const accent = color(animal.accent)
  const head = headPath(animal.species)
  return (
    <svg
      className={`${styles.animal} ${styles[size]}`}
      viewBox="-10 -12 120 120"
      role="img"
      aria-label={label}
      data-animal={`${animal.species}-${animal.body}-${animal.accent}-${animal.pattern}-${animal.accessory}`}
    >
      <circle cx="50" cy="48" r="58" fill="var(--animal-disc)" />
      <Behind species={animal.species} body={body} accent={accent} />
      <clipPath id={clip}>
        <path d={head} />
      </clipPath>
      <path d={head} fill={body} />
      <g clipPath={`url(#${clip})`}>
        <Pattern kind={animal.pattern} accent={accent} />
      </g>
      <path d={head} fill="none" stroke={INK} strokeWidth="2" />
      <Face species={animal.species} />
      <Accessory kind={animal.accessory} accent={accent} />
    </svg>
  )
}
