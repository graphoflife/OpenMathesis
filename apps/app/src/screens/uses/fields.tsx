/** Pictograms for the areas of life and work of the "Wozu?" cards (USE_FIELDS in the pack SDK). */
import {
  Briefcase,
  ChefHat,
  FlaskConical,
  Gamepad2,
  Hammer,
  HardHat,
  HeartPulse,
  House,
  Laptop,
  Leaf,
  Package,
  PencilRuler,
  Scissors,
  Tractor,
  TrainFront,
  Trophy,
  Wallet,
  Zap,
  type LucideIcon,
} from 'lucide-react'
import type { UseField } from '@openmathesis/pack-sdk'

const ICONS: Record<UseField, LucideIcon> = {
  home: House,
  money: Wallet,
  sport: Trophy,
  games: Gamepad2,
  travel: TrainFront,
  nature: Leaf,
  construction: HardHat,
  'wood-metal': Hammer,
  food: ChefHat,
  health: HeartPulse,
  retail: Package,
  farming: Tractor,
  technical: Zap,
  beauty: Scissors,
  office: Briefcase,
  computing: Laptop,
  science: FlaskConical,
  design: PencilRuler,
}

export function FieldIcon({ field, size = 22 }: { field: UseField; size?: number }) {
  const Icon = ICONS[field]
  return <Icon size={size} aria-hidden="true" />
}
