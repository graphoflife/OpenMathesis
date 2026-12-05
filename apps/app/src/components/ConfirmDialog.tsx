import type { ReactNode } from 'react'
import { Trash2 } from 'lucide-react'
import { Button, Dialog, type ButtonProps } from '@openmathesis/ui'
import { useT } from '../i18n/I18nProvider.tsx'

/**
 * A dialog with "Cancel" and one confirming action: deleting, renaming,
 * starting afresh. `marker` is a data attribute on the confirm button for the
 * end-to-end tests (`data-confirm-delete`).
 */
export function ConfirmDialog({
  open,
  title,
  confirm,
  onConfirm,
  onClose,
  icon = <Trash2 aria-hidden="true" />,
  variant,
  disabled,
  marker,
  children,
}: {
  open: boolean
  title: string
  /** Label of the confirm button. */
  confirm: string
  onConfirm: () => void
  onClose: () => void
  /** Icon of the confirm button (a bin by default); `null` for none. */
  icon?: ReactNode
  variant?: ButtonProps['variant']
  disabled?: boolean
  marker?: `data-${string}`
  children: ReactNode
}) {
  const t = useT()
  return (
    <Dialog
      open={open}
      onClose={onClose}
      title={title}
      closeLabel={t('common.close')}
      actions={
        <>
          <Button variant="secondary" onClick={onClose}>
            {t('common.cancel')}
          </Button>
          <Button
            {...(variant ? { variant } : {})}
            {...(icon ? { icon } : {})}
            {...(marker ? { [marker]: true } : {})}
            disabled={disabled}
            onClick={onConfirm}
          >
            {confirm}
          </Button>
        </>
      }
    >
      {children}
    </Dialog>
  )
}
