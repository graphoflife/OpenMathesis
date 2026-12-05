/**
 * Draws an avatar from its numbers (packs/themes-default avatar.ts). Paints
 * map to the --avatar-* colour tokens (packages/ui avatar.css); the figure
 * is clipped to its disc. Decorative: the name next to it says who it is.
 */
import { useId } from 'react'
import {
  avatarFromSeed,
  avatarLayers,
  type AvatarPaint,
  type AvatarSpec,
} from '@openmathesis/pack-themes-default'
import { cx } from '@openmathesis/ui'
import type { Profile } from '../data/model.ts'
import styles from './Personal.module.css'

function paintOf(paint: AvatarPaint, spec: AvatarSpec): string {
  switch (paint) {
    case 'skin':
      return `var(--avatar-skin-${spec.skin})`
    case 'hair':
      return `var(--avatar-hair-${spec.hairColor})`
    case 'shirt':
      return `var(--avatar-shirt-${spec.shirtColor})`
    case 'accent':
      return `var(--avatar-accent-${spec.accessoryColor})`
    default:
      return `var(--avatar-${paint})`
  }
}

export type AvatarSize = 'sm' | 'md' | 'lg' | 'xl' | 'xxl'

export function AvatarFigure({
  spec,
  size = 'md',
  className,
}: {
  spec: AvatarSpec
  size?: AvatarSize
  className?: string
}) {
  const clip = useId()
  return (
    <svg
      viewBox="0 0 100 100"
      className={cx(styles.avatar, styles[`avatar-${size}`], className)}
      aria-hidden="true"
      data-avatar
    >
      <clipPath id={clip}>
        <circle cx="50" cy="50" r="50" />
      </clipPath>
      <g clipPath={`url(#${clip})`}>
        <rect width="100" height="100" fill={`var(--avatar-background-${spec.background})`} />
        {avatarLayers(spec).map((shape, i) => {
          const color = paintOf(shape.paint, spec)
          return (
            <path
              key={i}
              d={shape.d}
              fill={shape.stroke ? 'none' : color}
              stroke={shape.stroke ? color : undefined}
              strokeWidth={shape.stroke}
              strokeLinecap="round"
              strokeLinejoin="round"
              opacity={shape.opacity}
            />
          )
        })}
      </g>
    </svg>
  )
}

/** A profile's figure: the one built, or the one its id gives. */
export function profileAvatar(profile: Pick<Profile, 'id' | 'avatar'>): AvatarSpec {
  return profile.avatar ?? avatarFromSeed(profile.id)
}

export function ProfileAvatar({
  profile,
  size,
  className,
}: {
  profile: Pick<Profile, 'id' | 'avatar'>
  size?: AvatarSize
  className?: string
}) {
  return (
    <AvatarFigure
      spec={profileAvatar(profile)}
      {...(size ? { size } : {})}
      {...(className ? { className } : {})}
    />
  )
}
