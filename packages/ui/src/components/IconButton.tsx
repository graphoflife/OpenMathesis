import type { ButtonHTMLAttributes, ReactNode } from 'react'
import styles from './IconButton.module.css'
import { cx } from '../cx.ts'

export interface IconButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'> {
  /** Accessible name; required because the button shows only an icon. */
  label: string
  icon: ReactNode
  variant?: 'plain' | 'surface' | 'onColor'
}

export function IconButton({
  label,
  icon,
  variant = 'plain',
  className,
  type = 'button',
  ...rest
}: IconButtonProps) {
  return (
    <button
      type={type}
      aria-label={label}
      title={label}
      className={cx(styles.iconButton, styles[variant], className)}
      {...rest}
    >
      {icon}
    </button>
  )
}
