/**
 * The Rechenblatt on its own (PLAN.md section 12): the list of the profile's
 * sheets (`#/rechenblatt`), and one sheet on the full screen
 * (`#/rechenblatt/<id>`). A new sheet gets its id at once but is stored only
 * once something is written on it.
 */
import { ArrowLeft, FilePlus2, Files, Pencil, Trash2 } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Button, IconButton } from '@openmathesis/ui'
import { Link } from '../components/Link.tsx'
import { Page, TopBar } from '../components/Page.tsx'
import { Redirect } from '../components/Redirect.tsx'
import type { SheetRecord } from '../data/model.ts'
import { useApp } from '../data/StoreProvider.tsx'
import { selectSheetOwner } from '../data/store.ts'
import { useLocale, useT } from '../i18n/I18nProvider.tsx'
import { formatDay } from '../learning/dates.ts'
import { localDay } from '../learning/engine.ts'
import { randomId } from '../platform/index.ts'
import { goBack, navigate } from '../router.ts'
import { SheetEditor } from './SheetEditor.tsx'
import { DeleteDialog, RenameDialog } from './SheetDialogs.tsx'
import { sheetTitle, useSheet } from './useSheet.ts'
import styles from './Rechenblatt.module.css'

const openNewSheet = () => navigate({ name: 'sheet', id: randomId() })

/** The first lines that have something written, as a one-line preview. */
function preview(sheet: SheetRecord): string {
  return sheet.lines
    .map((l) => l.text.trim())
    .filter(Boolean)
    .slice(0, 3)
    .join('   ')
}

export function SheetListScreen() {
  const t = useT()
  const locale = useLocale()
  const owner = useApp(selectSheetOwner)
  const list = useApp((s) => s.sheets)
  const save = useApp((s) => s.saveSheet)
  const remove = useApp((s) => s.deleteSheet)
  const [sheets, setSheets] = useState<SheetRecord[] | undefined>()
  const [renaming, setRenaming] = useState<SheetRecord | undefined>()
  const [deleting, setDeleting] = useState<SheetRecord | undefined>()

  useEffect(() => {
    let alive = true
    if (owner) {
      void list(owner).then((found) => {
        if (alive) setSheets(found)
      })
    }
    return () => {
      alive = false
    }
  }, [owner, list])

  const rename = (sheet: SheetRecord, title: string) => {
    const changed = { ...sheet, title }
    setSheets((all) => all?.map((s) => (s.id === sheet.id ? changed : s)))
    void save(changed)
  }

  const destroy = (sheet: SheetRecord) => {
    setSheets((all) => all?.filter((s) => s.id !== sheet.id))
    void remove(sheet.id)
  }

  return (
    <Page width="narrow">
      <TopBar
        start={
          <IconButton
            label={t('common.back')}
            icon={<ArrowLeft aria-hidden="true" />}
            onClick={() => goBack()}
          />
        }
      />
      <div className={styles.column} data-sheet-list>
        <header className={styles.intro}>
          <h1>{t('rechenblatt.title')}</h1>
          <p className={styles.tagline}>{t('rechenblatt.tagline')}</p>
        </header>
        <div>
          <Button
            size="lg"
            icon={<FilePlus2 aria-hidden="true" />}
            onClick={openNewSheet}
            data-new-sheet
          >
            {t('rechenblatt.new')}
          </Button>
        </div>
        <section className={styles.listSection} aria-labelledby="sheets-title">
          <h2 id="sheets-title" className={styles.listTitle}>
            {t('rechenblatt.sheets')}
          </h2>
          {sheets === undefined ? null : sheets.length === 0 ? (
            <p className={styles.empty}>{t('rechenblatt.none')}</p>
          ) : (
            <ul role="list" className={styles.sheetList}>
              {sheets.map((sheet) => {
                const name = sheetTitle(sheet, t, locale)
                const nameId = `sheet-name-${sheet.id}`
                const written = sheet.lines.filter((l) => l.text.trim()).length
                return (
                  <li key={sheet.id} className={styles.sheetItem} data-sheet={sheet.id}>
                    <Link className={styles.sheetLink} route={{ name: 'sheet', id: sheet.id }}>
                      <span id={nameId} className={styles.sheetName}>
                        {name}
                      </span>
                      <span className={styles.sheetPreview}>{preview(sheet)}</span>
                      <span className={styles.sheetMeta}>
                        {t('rechenblatt.updated', {
                          date: formatDay(localDay(sheet.updatedAt), locale),
                        })}
                        {' · '}
                        {t('rechenblatt.lines', { count: written })}
                      </span>
                    </Link>
                    <IconButton
                      label={t('rechenblatt.rename')}
                      aria-describedby={nameId}
                      icon={<Pencil aria-hidden="true" />}
                      onClick={() => setRenaming(sheet)}
                      data-rename
                    />
                    <IconButton
                      label={t('rechenblatt.delete')}
                      aria-describedby={nameId}
                      icon={<Trash2 aria-hidden="true" />}
                      onClick={() => setDeleting(sheet)}
                      data-delete
                    />
                  </li>
                )
              })}
            </ul>
          )}
        </section>
      </div>
      <RenameDialog
        open={renaming !== undefined}
        title={renaming?.title ?? ''}
        onClose={() => setRenaming(undefined)}
        onSave={(title) => renaming && rename(renaming, title)}
      />
      <DeleteDialog
        name={deleting ? sheetTitle(deleting, t, locale) : undefined}
        onClose={() => setDeleting(undefined)}
        onDelete={() => deleting && destroy(deleting)}
      />
    </Page>
  )
}

export function SheetScreen({ id }: { id: string }) {
  const t = useT()
  const locale = useLocale()
  const { status, sheet, change, saved } = useSheet(id)
  const [renaming, setRenaming] = useState(false)
  if (status === 'foreign') return <Redirect route={{ name: 'rechenblatt' }} />
  const title = sheet ? sheetTitle(sheet, t, locale) : ''

  return (
    <Page>
      <TopBar
        start={
          <IconButton
            label={t('common.back')}
            icon={<ArrowLeft aria-hidden="true" />}
            onClick={() => goBack({ name: 'rechenblatt' })}
          />
        }
        end={
          <>
            <Button
              variant="ghost"
              icon={<FilePlus2 aria-hidden="true" />}
              onClick={openNewSheet}
              data-new-sheet
            >
              {t('rechenblatt.new')}
            </Button>
            <IconButton
              label={t('rechenblatt.sheets')}
              icon={<Files aria-hidden="true" />}
              onClick={() => navigate({ name: 'rechenblatt' })}
              data-all-sheets
            />
          </>
        }
      />
      {sheet ? (
        <div className={styles.column} data-sheet={sheet.id} data-saved={saved}>
          <header className={styles.head}>
            <h1 className={styles.title}>{title}</h1>
            <IconButton
              label={t('rechenblatt.rename')}
              icon={<Pencil aria-hidden="true" />}
              onClick={() => setRenaming(true)}
              data-rename
            />
          </header>
          <p className={styles.help}>{t('rechenblatt.help')}</p>
          <div className={styles.paper}>
            <SheetEditor
              lines={sheet.lines}
              onChange={(lines) => change((s) => ({ ...s, lines }))}
              label={title}
              autoFocus
            />
          </div>
          <RenameDialog
            open={renaming}
            title={sheet.title}
            onClose={() => setRenaming(false)}
            onSave={(name) => change((s) => ({ ...s, title: name }))}
          />
        </div>
      ) : null}
    </Page>
  )
}
