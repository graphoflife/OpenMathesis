/** Rename and delete a Rechenblatt sheet; deleting always asks first. */
import { useState } from 'react'
import { Button, Dialog, TextField } from '@openmathesis/ui'
import { ConfirmDialog } from '../components/ConfirmDialog.tsx'
import { useT } from '../i18n/I18nProvider.tsx'
import styles from './Rechenblatt.module.css'

/** Long enough for "Brüche, Aufgaben 12 bis 20"; lists shorten it on screen. */
const TITLE_MAX = 60

export function RenameDialog({
  open,
  title,
  onClose,
  onSave,
}: {
  open: boolean
  /** The current name (empty while it has none). */
  title: string
  onClose: () => void
  onSave: (title: string) => void
}) {
  const t = useT()
  return (
    <Dialog
      open={open}
      onClose={onClose}
      title={t('rechenblatt.renameTitle')}
      closeLabel={t('common.close')}
    >
      {/* Mounted while open, so every opening starts from the current name. */}
      {open ? <RenameForm title={title} onClose={onClose} onSave={onSave} /> : null}
    </Dialog>
  )
}

function RenameForm({
  title,
  onClose,
  onSave,
}: {
  title: string
  onClose: () => void
  onSave: (title: string) => void
}) {
  const t = useT()
  const [value, setValue] = useState(title)
  return (
    <form
      className={styles.dialogForm}
      onSubmit={(e) => {
        e.preventDefault()
        onSave(Array.from(value.trim()).slice(0, TITLE_MAX).join(''))
        onClose()
      }}
    >
      <TextField
        label={t('rechenblatt.nameLabel')}
        value={value}
        maxLength={TITLE_MAX}
        autoComplete="off"
        autoFocus
        onChange={(e) => setValue(e.target.value)}
        data-title-input
      />
      <div className={styles.dialogActions}>
        <Button variant="secondary" onClick={onClose}>
          {t('common.cancel')}
        </Button>
        <Button type="submit" data-save-title>
          {t('rechenblatt.save')}
        </Button>
      </div>
    </form>
  )
}

export function DeleteDialog({
  name,
  onClose,
  onDelete,
}: {
  /** The sheet's name; undefined while closed. */
  name: string | undefined
  onClose: () => void
  onDelete: () => void
}) {
  const t = useT()
  return (
    <ConfirmDialog
      open={name !== undefined}
      onClose={onClose}
      title={t('rechenblatt.deleteTitle')}
      confirm={t('rechenblatt.delete')}
      onConfirm={() => {
        onClose()
        onDelete()
      }}
      marker="data-confirm-delete"
    >
      <p>{t('rechenblatt.deleteBody', { name: name ?? '' })}</p>
    </ConfirmDialog>
  )
}
