import {
  ChartColumnBig,
  Compass,
  CookingPot,
  Earth,
  FlaskConical,
  HeartHandshake,
  Landmark,
  Laptop,
  Music,
  Palette,
  Scissors,
  Shapes,
  Sprout,
  Volleyball,
  type LucideIcon,
} from 'lucide-react'
import styles from './SubjectIcon.module.css'

const ICONS: Record<string, LucideIcon> = {
  nmg: Sprout,
  nt: FlaskConical,
  rzg: Earth,
  wah: CookingPot,
  erg: HeartHandshake,
  bg: Palette,
  ttg: Scissors,
  music: Music,
  sport: Volleyball,
  mi: Laptop,
  bo: Compass,
  latin: Landmark,
  'area-shape': Shapes,
  'area-quantities': ChartColumnBig,
}

/** Language subjects (icon `lang-xx`) show their two-letter code instead of a pictogram: "De", "Nl". */
function lettersOf(icon: string): string | undefined {
  const code = /^lang-([a-z]{2})$/.exec(icon)?.[1]
  return code ? code[0]!.toUpperCase() + code[1] : undefined
}

/** Mathematics: the four operation signs in a 2 × 2 grid, echoing the app logo. */
function MathGlyph({ size }: { size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <g stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
        <path d="M6.5 3.5v6M3.5 6.5h6" />
        <path d="M14.5 6.5h6" />
        <path d="M4.4 14.4l4.2 4.2M8.6 14.4l-4.2 4.2" />
        <path d="M14.5 16.5h6" />
      </g>
      <g fill="currentColor">
        <circle cx="17.5" cy="13.6" r="1.25" />
        <circle cx="17.5" cy="19.4" r="1.25" />
      </g>
    </svg>
  )
}

function NumbersGlyph({ size }: { size: number }) {
  return (
    <span className={styles.letters} style={{ fontSize: size * 0.62 }} aria-hidden="true">
      1+x
    </span>
  )
}

export function SubjectIcon({ icon, size = 24 }: { icon: string; size?: number }) {
  if (icon === 'math') return <MathGlyph size={size} />
  if (icon === 'area-numbers') return <NumbersGlyph size={size} />
  const letters = lettersOf(icon)
  if (letters) {
    return (
      <span className={styles.letters} style={{ fontSize: size * 0.78 }} aria-hidden="true">
        {letters}
      </span>
    )
  }
  const Icon = ICONS[icon] ?? Shapes
  return <Icon size={size} strokeWidth={2} aria-hidden="true" />
}
