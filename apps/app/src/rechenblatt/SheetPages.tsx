/**
 * A sheet's two pages (user feedback 2026-12-05): typed lines that compute
 * (SheetEditor) and a handwritten page to write on with a pen or a finger.
 * The handwriting is stored with the sheet but never read, counted or
 * exported. The page opened first is the one the sheet was last used with.
 */
import { Keyboard, PenLine } from 'lucide-react'
import { useState, type ReactNode } from 'react'
import { Scratchpad } from '@openmathesis/widgets'
import type { SheetRecord } from '../data/model.ts'
import { useLocale, useT } from '../i18n/I18nProvider.tsx'
import { SheetEditor } from './SheetEditor.tsx'
import styles from './Rechenblatt.module.css'

type Page = 'typed' | 'pen'

export function SheetPages({
  sheet,
  change,
  label,
  autoFocus = false,
}: {
  sheet: SheetRecord
  change: (update: (sheet: SheetRecord) => SheetRecord) => void
  label: string
  autoFocus?: boolean
}) {
  const t = useT()
  const locale = useLocale()
  const [page, setPage] = useState<Page>(() => sheet.page ?? 'typed')
  const open = (next: Page) => {
    setPage(next)
    change((s) => ({ ...s, page: next }))
  }
  const tab = (value: Page, icon: ReactNode, text: string) => (
    <button
      type="button"
      className={styles.pageTab}
      aria-pressed={page === value}
      onClick={() => open(value)}
      data-sheet-page={value}
    >
      {icon}
      {text}
    </button>
  )
  return (
    <div className={styles.pages}>
      <div className={styles.pageTabs} role="group" aria-label={t('rechenblatt.pages')}>
        {tab('typed', <Keyboard aria-hidden="true" />, t('rechenblatt.typed'))}
        {tab('pen', <PenLine aria-hidden="true" />, t('rechenblatt.handwritten'))}
      </div>
      {page === 'typed' ? (
        <SheetEditor
          lines={sheet.lines}
          onChange={(lines) => change((s) => ({ ...s, lines }))}
          label={label}
          autoFocus={autoFocus}
        />
      ) : (
        <Scratchpad
          locale={locale}
          ink={sheet.ink ?? []}
          onChange={(ink) => change((s) => ({ ...s, ink: [...ink] }))}
          className={styles.handwritten}
        />
      )}
    </div>
  )
}
