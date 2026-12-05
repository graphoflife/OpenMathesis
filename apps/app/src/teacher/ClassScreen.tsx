/**
 * A class's dashboard (PLAN.md 10.1): the grid of students × topics sorted by
 * who needs the teacher, what the class needs (topics where several are
 * stuck, misconceptions, skills on several attention lists), and groups.
 * Scan, open files, save a CSV table, rename and delete. All data stays on
 * this device.
 */
import { useMemo, useState } from 'react'
import {
  AlertTriangle,
  ArrowLeft,
  FileUp,
  Flag,
  LifeBuoy,
  Moon,
  Pencil,
  ScanLine,
  Table,
  Trash2,
} from 'lucide-react'
import {
  classCsv,
  classGrid,
  classView,
  groupSuggestions,
  type ClassGrid,
  type ScannedStudent,
} from '@openmathesis/engine'
import { RichText } from '@openmathesis/widgets'
import { Button, ChoiceGroup, Dialog, IconButton, TextField, cx, useToast } from '@openmathesis/ui'
import { LevelIcon, levelLabel } from '../components/LevelBadge.tsx'
import { Link } from '../components/Link.tsx'
import { Page, TopBar } from '../components/Page.tsx'
import { Redirect } from '../components/Redirect.tsx'
import { useApp } from '../data/StoreProvider.tsx'
import { CLASS_NAME_MAX } from '../data/store.ts'
import { useLocale, useT } from '../i18n/I18nProvider.tsx'
import type { MessageKey } from '../i18n/catalogs.ts'
import { dayToIso, formatDay } from '../learning/dates.ts'
import { localDay } from '../learning/engine.ts'
import { getCodecIndex } from '../learning/exportCode.ts'
import { platform } from '../platform/index.ts'
import { goBack, navigate, type ClassViewName } from '../router.ts'
import { misconceptionExample } from './misconceptions.ts'
import { skillName, topicName } from './names.ts'
import { codesIn, readExportCode } from './readCode.ts'
import styles from './Teacher.module.css'
import { useClass } from './useClass.ts'

export const REASON_KEYS = {
  parked: 'reason.parked',
  stuck: 'reason.stuck',
  shaky: 'reason.shaky',
  misconception: 'reason.misconception',
} as const satisfies Record<string, MessageKey>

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

      <Dialog
        open={dialog === 'rename'}
        onClose={() => setDialog(undefined)}
        title={t('class.rename')}
        closeLabel={t('common.close')}
        actions={
          <>
            <Button variant="secondary" onClick={() => setDialog(undefined)}>
              {t('common.cancel')}
            </Button>
            <Button onClick={() => void rename()} disabled={!newName.trim()}>
              {t('class.save')}
            </Button>
          </>
        }
      >
        <TextField
          label={t('classes.name')}
          value={newName}
          maxLength={CLASS_NAME_MAX}
          onChange={(e) => setNewName(e.target.value)}
        />
      </Dialog>
      <Dialog
        open={dialog === 'delete'}
        onClose={() => setDialog(undefined)}
        title={t('class.delete')}
        closeLabel={t('common.close')}
        actions={
          <>
            <Button variant="secondary" onClick={() => setDialog(undefined)}>
              {t('common.cancel')}
            </Button>
            <Button
              icon={<Trash2 aria-hidden="true" />}
              onClick={() => void remove()}
              data-confirm-delete
            >
              {t('common.delete')}
            </Button>
          </>
        }
      >
        <p>{t('class.deleteConfirm', { name })}</p>
      </Dialog>
    </Page>
  )
}

function GridView({ classId, grid }: { classId: string; grid: ClassGrid }) {
  const t = useT()
  const locale = useLocale()
  return (
    <section className={styles.section} data-view="grid">
      <p className={styles.hint}>{t('grid.sorted')}</p>
      <div className={styles.gridWrap}>
        <table className={styles.grid}>
          <caption>{t('grid.caption')}</caption>
          <thead>
            <tr>
              <th scope="col">{t('class.reportName')}</th>
              {grid.topics.map((topic) => (
                <th key={topic} scope="col" title={topicName(topic, locale)}>
                  <span className={styles.topicHead}>{topicName(topic, locale)}</span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {grid.rows.map((row) => (
              <tr key={row.id} data-row={row.name}>
                <th scope="row">
                  <Link
                    className={styles.rowLink}
                    route={{ name: 'classStudent', classId, student: row.id }}
                  >
                    <span>{row.name}</span>
                    <span className={styles.marks}>
                      {row.attention > 0 ? (
                        <Flag
                          size={16}
                          aria-label={t('grid.attention', { count: row.attention })}
                          role="img"
                        />
                      ) : null}
                      {row.inactive ? (
                        <Moon size={16} aria-label={t('grid.inactive')} role="img" />
                      ) : null}
                      {!row.readable ? (
                        <AlertTriangle size={16} aria-label={t('grid.otherVersion')} role="img" />
                      ) : null}
                    </span>
                  </Link>
                </th>
                {grid.topics.map((topic) => {
                  const cell = row.topics[topic]
                  if (!cell) {
                    return (
                      <td key={topic}>
                        <span className={styles.hint} aria-label={t('grid.notInCode')}>
                          ·
                        </span>
                      </td>
                    )
                  }
                  const struggling = cell.success === 1
                  const help = cell.help === 3
                  const words = [
                    levelLabel(t, { level: cell.level, inferred: cell.inferred }),
                    struggling ? t('grid.struggling') : '',
                    help ? t('grid.help') : '',
                  ].filter(Boolean)
                  return (
                    <td key={topic}>
                      <span
                        className={cx(
                          styles.cell,
                          styles[cell.level],
                          cell.inferred && styles.inferred,
                          (struggling || help) && styles.struggling,
                        )}
                        role="img"
                        aria-label={`${topicName(topic, locale)}: ${words.join(', ')}`}
                        title={words.join(', ')}
                        data-level={cell.level}
                      >
                        <LevelIcon level={cell.level} size={16} />
                        {struggling || help ? (
                          <span className={styles.flag} aria-hidden="true">
                            {help ? <LifeBuoy size={10} /> : <AlertTriangle size={10} />}
                          </span>
                        ) : null}
                      </span>
                    </td>
                  )
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className={styles.legend}>
        <span className={styles.legendItem}>
          <Flag size={16} aria-hidden="true" /> {t('student.attention')}
        </span>
        <span className={styles.legendItem}>
          <AlertTriangle size={16} aria-hidden="true" /> {t('grid.struggling')}
        </span>
        <span className={styles.legendItem}>
          <LifeBuoy size={16} aria-hidden="true" /> {t('grid.help')}
        </span>
        <span className={styles.legendItem}>
          <Moon size={16} aria-hidden="true" /> {t('grid.inactive')}
        </span>
      </p>
    </section>
  )
}

function Names({ ids, students }: { ids: readonly string[]; students: readonly ScannedStudent[] }) {
  const byId = new Map(students.map((s) => [s.id, s.name]))
  return (
    <ul role="list" className={styles.names}>
      {ids.map((id) => (
        <li key={id} className={styles.name}>
          {byId.get(id) ?? id}
        </li>
      ))}
    </ul>
  )
}

function NeedsView({ students }: { students: readonly ScannedStudent[] }) {
  const t = useT()
  const locale = useLocale()
  const view = useMemo(() => classView(getCodecIndex(), students), [students])
  return (
    <>
      <section className={styles.section} data-view="needs">
        <h2 className={styles.sectionTitle}>{t('needs.title')}</h2>
        <p className={styles.hint}>{t('needs.intro')}</p>
        {view.topics.length ? (
          <ul role="list" className={styles.list}>
            {view.topics.map((need) => (
              <li key={need.topic} className={styles.item} data-need={need.topic}>
                <span className={styles.itemTitle}>{topicName(need.topic, locale)}</span>
                <span className={styles.itemLine}>
                  {[
                    need.struggling.length
                      ? t('needs.struggling', { count: need.struggling.length })
                      : '',
                    need.help.length ? t('needs.help', { count: need.help.length }) : '',
                    t('needs.notYet', { count: need.notYet, total: need.students }),
                  ]
                    .filter(Boolean)
                    .join(' · ')}
                </span>
                <Names ids={[...new Set([...need.struggling, ...need.help])]} students={students} />
              </li>
            ))}
          </ul>
        ) : (
          <p className={styles.empty}>{t('needs.none')}</p>
        )}
      </section>

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>{t('needs.misconceptions')}</h2>
        {view.misconceptions.length ? (
          <ul role="list" className={styles.list}>
            {view.misconceptions.map((m) => {
              const example = misconceptionExample(m.skill, m.bug, locale)
              return (
                <li key={`${m.skill}|${m.bug}`} className={styles.item}>
                  <span className={styles.itemTitle}>{skillName(m.skill, locale)}</span>
                  {example ? (
                    <div className={styles.example}>
                      <span>{t('needs.example')}</span>
                      <RichText text={example.text} as="p" />
                    </div>
                  ) : null}
                  <Names ids={m.students} students={students} />
                </li>
              )
            })}
          </ul>
        ) : (
          <p className={styles.empty}>{t('needs.noMisconceptions')}</p>
        )}
      </section>

      {view.skills.length ? (
        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>{t('needs.skills')}</h2>
          <ul role="list" className={styles.list}>
            {view.skills.map((s) => (
              <li key={s.skill} className={styles.item}>
                <span className={styles.itemTitle}>{skillName(s.skill, locale)}</span>
                <span className={styles.itemLine}>
                  {s.reasons.map((r) => t(REASON_KEYS[r])).join(' · ')}
                </span>
                <Names ids={s.students} students={students} />
              </li>
            ))}
          </ul>
        </section>
      ) : null}
    </>
  )
}

function GroupsView({ students }: { students: readonly ScannedStudent[] }) {
  const t = useT()
  const locale = useLocale()
  const groups = useMemo(() => groupSuggestions(getCodecIndex(), students), [students])
  return (
    <section className={styles.section} data-view="groups">
      <h2 className={styles.sectionTitle}>{t('groups.title')}</h2>
      <p className={styles.hint}>{t('groups.intro')}</p>
      {groups.length ? (
        <ul role="list" className={styles.list}>
          {groups.map((g) => (
            <li key={`${g.kind}|${g.id}`} className={styles.item} data-group={g.id}>
              <span className={styles.itemTitle}>
                {g.kind === 'skill' ? skillName(g.id, locale) : topicName(g.id, locale)}
              </span>
              <Names ids={g.students} students={students} />
            </li>
          ))}
        </ul>
      ) : (
        <p className={styles.empty}>{t('groups.none')}</p>
      )}
    </section>
  )
}
