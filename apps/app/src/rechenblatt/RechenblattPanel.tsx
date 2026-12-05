/**
 * The Rechenblatt beside a problem (PLAN.md section 12): a side panel on wide
 * screens, a sheet from the bottom on phones and tablets. It is closed until
 * the student opens it, and the practice page makes room for it, so it never
 * hides the problem's input by itself. It writes on the profile's practice
 * sheet ("Beim Üben"). Nothing done here reaches the learning engine: using the
 * Rechenblatt is never counted against the student.
 */
import { X } from 'lucide-react'
import { useId, type KeyboardEvent } from 'react'
import { IconButton } from '@openmathesis/ui'
import { useApp } from '../data/StoreProvider.tsx'
import { selectSheetOwner } from '../data/store.ts'
import { useT } from '../i18n/I18nProvider.tsx'
import { SheetEditor } from './SheetEditor.tsx'
import { scratchId, useSheet } from './useSheet.ts'
import styles from './Rechenblatt.module.css'

export function RechenblattPanel({
  onClose,
  autoFocus,
}: {
  onClose: () => void
  /** Focus the sheet on open (with a keyboard; not on touch, where it would pop up the keys). */
  autoFocus: boolean
}) {
  const t = useT()
  const titleId = useId()
  const owner = useApp(selectSheetOwner) ?? ''
  const { sheet, change, saved } = useSheet(scratchId(owner), true)

  const escape = (event: KeyboardEvent) => {
    if (event.key !== 'Escape') return
    event.stopPropagation()
    onClose()
  }

  return (
    <aside
      className={styles.panel}
      aria-labelledby={titleId}
      onKeyDown={escape}
      data-rechenblatt-panel
      data-saved={saved}
    >
      <div className={styles.panelHead}>
        <h2 id={titleId} className={styles.panelTitle}>
          {t('rechenblatt.title')}
        </h2>
        <IconButton label={t('common.close')} icon={<X aria-hidden="true" />} onClick={onClose} />
      </div>
      <div className={styles.panelBody}>
        <p className={styles.panelNote}>{t('rechenblatt.panelNote')}</p>
        {sheet ? (
          <SheetEditor
            lines={sheet.lines}
            onChange={(lines) => change((s) => ({ ...s, lines }))}
            label={t('rechenblatt.title')}
            autoFocus={autoFocus}
          />
        ) : null}
      </div>
    </aside>
  )
}
