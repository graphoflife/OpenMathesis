import styles from './Avatar.module.css'
import { cx } from '../cx.ts'

export interface AvatarProps {
  name: string
  color: string
  size?: 'sm' | 'md' | 'lg' | 'xl'
  className?: string
}

/** Placeholder avatar: the first letter of the name on a coloured disc. Replaced by the avatar builder in phase 7. */
export function Avatar({ name, color, size = 'md', className }: AvatarProps) {
  const initial = Array.from(name.trim())[0]?.toLocaleUpperCase() ?? '?'
  return (
    <span
      className={cx(styles.avatar, styles[size], className)}
      style={{ background: color }}
      aria-hidden="true"
    >
      {initial}
    </span>
  )
}
