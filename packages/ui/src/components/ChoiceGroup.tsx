import { useId, type CSSProperties, type ReactNode } from 'react'
import styles from './ChoiceGroup.module.css'
import { cx } from '../cx.ts'

export interface Choice<T extends string> {
  value: T
  label: ReactNode
  /** Extra line under the label. */
  description?: ReactNode
  icon?: ReactNode
  /** Accessible name when the label is not text (e.g. a colour swatch). */
  ariaLabel?: string
  /** Colour of a swatch option (layout `swatches`). */
  swatch?: string
}

export interface ChoiceGroupProps<T extends string> {
  /** Visible group label. */
  label: string
  /** Hide the label visually but keep it for screen readers. */
  hideLabel?: boolean
  value: T | undefined
  onChange: (value: T) => void
  choices: readonly Choice<T>[]
  /** `tiles`: small cards with the icon above the label (e.g. pattern previews). */
  layout?: 'row' | 'grid' | 'list' | 'swatches' | 'tiles'
  size?: 'md' | 'lg'
  /** Name of the radio inputs (default: a generated id); also how tests find a group. */
  name?: string
}

/**
 * Single choice from a few options, rendered as tappable cards or chips.
 * Built on native radio inputs, so keyboard and screen readers work as expected.
 */
export function ChoiceGroup<T extends string>({
  label,
  hideLabel = false,
  value,
  onChange,
  choices,
  layout = 'row',
  size = 'md',
  name: givenName,
}: ChoiceGroupProps<T>) {
  const generated = useId()
  const name = givenName ?? generated
  return (
    <fieldset className={styles.group}>
      <legend className={cx(styles.legend, hideLabel && 'visually-hidden')}>{label}</legend>
      <div className={cx(styles.options, styles[layout])}>
        {choices.map((choice) => {
          const checked = choice.value === value
          return (
            <label
              key={choice.value}
              className={cx(styles.option, styles[size], checked && styles.checked)}
              style={choice.swatch ? ({ '--swatch': choice.swatch } as CSSProperties) : undefined}
            >
              <input
                type="radio"
                className="visually-hidden"
                name={name}
                value={choice.value}
                checked={checked}
                aria-label={choice.ariaLabel}
                onChange={() => onChange(choice.value)}
              />
              {choice.icon ? <span className={styles.icon}>{choice.icon}</span> : null}
              {layout === 'swatches' ? null : (
                <span className={styles.text}>
                  <span className={styles.label}>{choice.label}</span>
                  {choice.description ? (
                    <span className={styles.description}>{choice.description}</span>
                  ) : null}
                </span>
              )}
            </label>
          )
        })}
      </div>
    </fieldset>
  )
}
