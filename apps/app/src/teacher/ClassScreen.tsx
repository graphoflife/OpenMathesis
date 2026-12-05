/**
 * A class's dashboard (PLAN.md 10.1): the grid of students × topics sorted by
 * who needs the teacher, what the class needs (topics where several are
 * stuck, misconceptions, skills on several attention lists), and groups.
 * Scan, open files, save a CSV table, rename and delete. All data stays on
 * this device. The three views are in ClassViews.tsx.
 */
import { useMemo, useState } from 'react'
import { ArrowLeft, FileUp, Pencil, QrCode, ScanLine, Table, Trash2 } from 'lucide-react'
import { classCsv, classGrid } from '@openmathesis/engine'
import { Button, ChoiceGroup, IconButton, TextField, useToast } from '@openmathesis/ui'
import { levelLabel } from '../components/LevelBadge.tsx'
import { Page, TopBar } from '../components/Page.tsx'
import { ConfirmDialog } from '../components/ConfirmDialog.tsx'
import { Redirect } from '../components/Redirect.tsx'
import { useApp } from '../data/StoreProvider.tsx'
import { CLASS_NAME_MAX } from '../data/store.ts'
import { useLocale, useT } from '../i18n/I18nProvider.tsx'
import { dayToIso, formatDay } from '../learning/dates.ts'
import { localDay } from '../learning/engine.ts'
import { getCodecIndex } from '../learning/exportCode.ts'
import { platform } from '../platform/index.ts'
import { goBack, navigate, type ClassViewName } from '../router.ts'
import { GridView, GroupsView, NeedsView } from './ClassViews.tsx'
import { topicName } from './names.ts'
import { codesIn, readExportCode } from './readCode.ts'
import styles from './Teacher.module.css'
import { useClass } from './useClass.ts'

export function ClassScreen({ id, view = 'grid' }: { id: string; view?: ClassViewName }) {
  const t = useT()
  const locale = useLocale()
  const toast = useToast()
  const handle = useClass(id)
  const addScan = useApp((s) => s.addScan)
  const saveClass = useApp((s) => s.saveClass)
  const deleteClass = useApp((s) => s.deleteClass)
  const [dialog, setDialog] = useState<'rename' | 'delete' | undefined>()
  const [newName, setNewName] = useState('')
  const index = getCodecIndex()
  const grid = useMemo(() => classGrid(index, handle.students), [index, handle.students])

  if (handle.status === 'missing') return <Redirect route={{ name: 'classes' }} />
  const record = handle.record
  const name = record?.name ?? ''

  async function importFiles() {
    const files = await platform.files.open('.txt,text/plain', true)
    let read = 0
    let failed = 0
    for (const file of files) {
      const codes = codesIn(file.text)
      let ok = false
      for (const code of codes) {
        const result = readExportCode(code)
        if (!result.ok) continue
        await addScan(id, result.code, result.data)
        ok = true
        read++
      }
      if (!ok) failed++
    }
    await handle.reload()
    if (read) toast.show(t('class.imported', { count: read }))
    if (failed) toast.show(t('class.importFailed', { count: failed }))
  }

  async function saveReport() {
    const csv = classCsv(grid, {
      topic: (topic) => topicName(topic, locale),
      level: (level) => levelLabel(t, { level }),
      header: {
        name: t('class.reportName'),
        day: t('class.reportDay'),
        attention: t('class.reportAttention'),
      },
      day: (day) => formatDay(day, locale),
    })
    const safe = name.replace(/[^\p{L}\p{N}]+/gu, '-').replace(/^-|-$/g, '') || 'class'
    // A byte order mark, so spreadsheet programs read the file as UTF-8.
    await platform.files.save(
      `openmathesis-${safe}-${dayToIso(localDay(Date.now()))}.csv`,
      'text/csv',
      `\uFEFF${csv}`,
    )
  }

  async function rename() {
    if (!newName.trim()) return
    await saveClass({ id, name: newName })
    setDialog(undefined)
    await handle.reload()
  }

  async function remove() {
    await deleteClass(id)
    navigate({ name: 'classes' }, { replace: true })
  }

  const empty = handle.status === 'ready' && handle.students.length === 0
  const lastDay = Math.max(0, ...handle.students.map((s) => s.exports.at(-1)!.day))

  return (
    <Page>
      <TopBar
        start={
          <IconButton
            label={t('common.back')}
            icon={<ArrowLeft aria-hidden="true" />}
            variant="surface"
            onClick={() => goBack({ name: 'classes' })}
          />
        }
        end={
          <IconButton
            label={t('class.rename')}
            icon={<Pencil aria-hidden="true" />}
            variant="surface"
            onClick={() => {
              setNewName(name)
              setDialog('rename')
            }}
          />
        }
      />
      <h1 className={styles.title} data-class-title>
        {name}
      </h1>
      <p className={styles.meta}>
        <span>{t('classes.students', { count: handle.students.length })}</span>
        {lastDay > 0 ? (
          <span>{t('student.lastScan', { date: formatDay(lastDay, locale) })}</span>
        ) : null}
      </p>
      <div className={styles.actions}>
        <Button
          icon={<ScanLine aria-hidden="true" />}
          onClick={() => navigate({ name: 'scan', classId: id })}
          data-scan
        >
          {t('class.scan')}
        </Button>
        <Button
          variant="secondary"
          icon={<QrCode aria-hidden="true" />}
          onClick={() => navigate({ name: 'classCodes', classId: id, tab: 'session' })}
          data-codes
        >
          {t('class.codes')}
        </Button>
        <Button
          variant="secondary"
          icon={<FileUp aria-hidden="true" />}
          onClick={() => void importFiles()}
          data-import
        >
          {t('class.import')}
        </Button>
        {!empty ? (
          <Button
            variant="secondary"
            icon={<Table aria-hidden="true" />}
            onClick={() => void saveReport()}
            data-report
          >
            {t('class.report')}
          </Button>
        ) : null}
      </div>

      {empty ? <p className={styles.empty}>{t('class.empty')}</p> : null}

      {!empty && handle.status === 'ready' ? (
        <>
          <div className={styles.section}>
            <ChoiceGroup<ClassViewName>
              label={t('class.views')}
              value={view}
              onChange={(v) => navigate({ name: 'class', id, view: v }, { replace: true })}
              choices={[
                { value: 'grid', label: t('class.view.grid') },
                { value: 'needs', label: t('class.view.needs') },
                { value: 'groups', label: t('class.view.groups') },
              ]}
            />
          </div>
          {view === 'grid' ? <GridView classId={id} grid={grid} /> : null}
          {view === 'needs' ? <NeedsView students={handle.students} /> : null}
          {view === 'groups' ? <GroupsView students={handle.students} /> : null}
        </>
      ) : null}

      <div className={styles.danger}>
        <Button
          variant="secondary"
          icon={<Trash2 aria-hidden="true" />}
          onClick={() => setDialog('delete')}
          data-delete-class
        >
          {t('class.delete')}
        </Button>
      </div>

      <ConfirmDialog
        open={dialog === 'rename'}
        onClose={() => setDialog(undefined)}
        title={t('class.rename')}
        confirm={t('class.save')}
        icon={null}
        disabled={!newName.trim()}
        onConfirm={() => void rename()}
      >
        <TextField
          label={t('classes.name')}
          value={newName}
          maxLength={CLASS_NAME_MAX}
          onChange={(e) => setNewName(e.target.value)}
        />
      </ConfirmDialog>
      <ConfirmDialog
        open={dialog === 'delete'}
        onClose={() => setDialog(undefined)}
        title={t('class.delete')}
        confirm={t('common.delete')}
        onConfirm={() => void remove()}
        marker="data-confirm-delete"
      >
        <p>{t('class.deleteConfirm', { name })}</p>
      </ConfirmDialog>
    </Page>
  )
}
