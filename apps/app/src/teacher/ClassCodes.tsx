/**
 * The teacher's codes for a class (PLAN.md 10.1, 8.9, 8.10): the class code
 * (label, school year, starting point, signing key), a class session with its
 * short code, goals from the year plan, and a playlist for the board. Every
 * code is shown with its check animal.
 */
import { useEffect, useMemo, useState } from 'react'
import { ArrowLeft } from 'lucide-react'
import { localize, SCHOOL_YEAR_CHOICES, schoolYearLabel } from '@openmathesis/core'
import {
  sessionShortCode,
  validAmount,
  type SessionMode,
  type TeacherCode,
} from '@openmathesis/engine'
import { ChoiceGroup, IconButton } from '@openmathesis/ui'
import { Page, TopBar } from '../components/Page.tsx'
import { Redirect } from '../components/Redirect.tsx'
import type { ClassRecord } from '../data/model.ts'
import { useApp } from '../data/StoreProvider.tsx'
import { useLocale, useT } from '../i18n/I18nProvider.tsx'
import { subjectContent } from '../learning/engine.ts'
import { getCodecIndex } from '../learning/exportCode.ts'
import { goBack, navigate, type CodesTab } from '../router.ts'
import { CodeDisplay } from './CodeDisplay.tsx'
import { codeContext, makeCode, type CodeContext } from './codes.ts'
import styles from './Codes.module.css'
import { PlaylistBoard } from './PlaylistBoard.tsx'
import { TopicPicker } from './TopicPicker.tsx'
import { useClass } from './useClass.ts'
import { YearPlan } from './YearPlan.tsx'

export function ClassCodes({ classId, tab }: { classId: string; tab: CodesTab }) {
  const t = useT()
  const handle = useClass(classId)
  const device = useApp((s) => s.device)
  const updateClass = useApp((s) => s.updateClass)
  const saveTeacherKey = useApp((s) => s.saveTeacherKey)
  const [ctx, setCtx] = useState<CodeContext | undefined>()
  const record = handle.record

  useEffect(() => {
    if (!record || ctx) return
    void codeContext(record, device, updateClass, saveTeacherKey).then(setCtx)
  }, [record, device, ctx, updateClass, saveTeacherKey])

  if (handle.status === 'missing') return <Redirect route={{ name: 'classes' }} />

  return (
    <Page>
      <TopBar
        start={
          <IconButton
            label={t('common.back')}
            icon={<ArrowLeft aria-hidden="true" />}
            variant="surface"
            onClick={() => goBack({ name: 'class', id: classId })}
          />
        }
      />
      <h1 className={styles.title}>
        {t('codes.title')}
        {record ? ` · ${record.name}` : ''}
      </h1>
      <p className={styles.intro}>{t('codes.intro')}</p>
      <div className={styles.tabs}>
        <ChoiceGroup<CodesTab>
          label={t('codes.tabs')}
          hideLabel
          value={tab}
          onChange={(v) => navigate({ name: 'classCodes', classId, tab: v }, { replace: true })}
          choices={[
            { value: 'class', label: t('codes.tab.class') },
            { value: 'session', label: t('codes.tab.session') },
            { value: 'goals', label: t('codes.tab.goals') },
            { value: 'board', label: t('codes.tab.board') },
          ]}
        />
      </div>
      {record && ctx ? (
        <>
          {tab === 'class' ? (
            <ClassPanel record={record} ctx={ctx} onChange={() => void handle.reload()} />
          ) : null}
          {tab === 'session' ? <SessionPanel ctx={ctx} /> : null}
          {tab === 'goals' ? (
            <YearPlan record={record} ctx={ctx} onChange={() => void handle.reload()} />
          ) : null}
          {tab === 'board' ? <PlaylistBoard ctx={ctx} /> : null}
        </>
      ) : null}
    </Page>
  )
}

/** Shows `code` once it is made (signing is asynchronous). */
function useCode(code: TeacherCode, ctx: CodeContext): string | undefined {
  const [made, setMade] = useState<{ key: string; text: string } | undefined>()
  // The code is compared by its content.
  const key = JSON.stringify(code, (_, v: unknown) => (v instanceof Uint8Array ? Array.from(v) : v))
  useEffect(() => {
    let cancelled = false
    void makeCode(code, ctx.key).then((text) => {
      if (!cancelled) setMade({ key, text })
    })
    return () => {
      cancelled = true
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key, ctx.key])
  return made?.key === key ? made.text : undefined
}

const START_YEARS = [1, 2, 3, 4, 5, 6, 7, 8, 9]

function ClassPanel({
  record,
  ctx,
  onChange,
}: {
  record: ClassRecord
  ctx: CodeContext
  onChange: () => void
}) {
  const t = useT()
  const locale = useLocale()
  const updateClass = useApp((s) => s.updateClass)
  const schoolYear = record.schoolYear ?? 0
  const start = record.start ?? {}
  const code: TeacherCode = {
    kind: 'C',
    classId: ctx.classId,
    label: record.name,
    schoolYear,
    ...(ctx.key ? { publicKey: Uint8Array.from(ctx.key.publicKey) } : {}),
    start,
  }
  const text = useCode(code, ctx)
  const save = async (patch: Partial<ClassRecord>) => {
    await updateClass(record.id, patch)
    onChange()
  }

  return (
    <section className={styles.panel} data-panel="class">
      <p className={styles.hint}>{t('codes.class.intro')}</p>
      {text ? <CodeDisplay text={text} label={t('codes.tab.class')} /> : null}
      {!ctx.key ? <p className={styles.note}>{t('codes.unsigned')}</p> : null}
      <ChoiceGroup
        label={t('codes.class.year')}
        layout="grid"
        value={String(schoolYear)}
        onChange={(y) => void save({ schoolYear: Number(y) })}
        choices={SCHOOL_YEAR_CHOICES.map((year) => ({
          value: String(year),
          label: schoolYearLabel(year, locale),
        }))}
      />
      <div className={styles.startList}>
        <h2 className={styles.sectionTitle}>{t('codes.class.start')}</h2>
        <p className={styles.hint}>{t('codes.class.startHint')}</p>
        {subjectContent('math').map(({ area }) => {
          const g = start[area.id]
          return (
            <label key={area.id} className={styles.startRow}>
              <span>{localize(area.names, locale)}</span>
              <select
                value={g === undefined ? '' : String(Math.floor(g))}
                onChange={(e) => {
                  const { [area.id]: _old, ...rest } = start
                  void save({
                    start: e.target.value
                      ? { ...rest, [area.id]: Number(e.target.value) + 0.5 }
                      : rest,
                  })
                }}
                data-start={area.id}
              >
                <option value="">{t('codes.class.startNone')}</option>
                {START_YEARS.map((y) => (
                  <option key={y} value={y}>
                    {schoolYearLabel(y, locale)}
                  </option>
                ))}
              </select>
            </label>
          )
        })}
      </div>
    </section>
  )
}

const MINUTES = [10, 15, 20, 30, 45]
const ROUNDS = [5, 10, 15, 20, 30]

function SessionPanel({ ctx }: { ctx: CodeContext }) {
  const t = useT()
  const [mode, setMode] = useState<SessionMode>('timed')
  const [amount, setAmount] = useState(20)
  const [exportAtEnd, setExportAtEnd] = useState(true)
  const [topics, setTopics] = useState<string[]>([])
  const fixed =
    mode === 'endless' ? 0 : validAmount(mode, amount) ? amount : mode === 'timed' ? 20 : 10
  const session = { mode, amount: fixed, exportAtEnd, topics }
  const code: TeacherCode = { kind: 'S', classId: ctx.classId, ...session }
  const text = useCode(code, ctx)
  const short = useMemo(
    () => sessionShortCode(session, getCodecIndex()),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [mode, fixed, exportAtEnd, topics],
  )
  const amounts = mode === 'timed' ? MINUTES : ROUNDS

  return (
    <section className={styles.panel} data-panel="session">
      <p className={styles.hint}>{t('codes.session.intro')}</p>
      {text ? (
        <CodeDisplay text={text} label={t('codes.tab.session')} {...(short ? { short } : {})} />
      ) : null}
      {!short ? <p className={styles.note}>{t('codes.session.noShort')}</p> : null}
      <ChoiceGroup<SessionMode>
        label={t('codes.session.mode')}
        value={mode}
        onChange={(m) => {
          setMode(m)
          setAmount(m === 'timed' ? 20 : 10)
        }}
        choices={[
          { value: 'timed', label: t('codes.session.timed') },
          { value: 'rounds', label: t('codes.session.rounds') },
          { value: 'endless', label: t('codes.session.endless') },
        ]}
      />
      {mode !== 'endless' ? (
        <ChoiceGroup
          label={mode === 'timed' ? t('codes.session.minutes') : t('codes.session.problems')}
          layout="grid"
          value={String(fixed)}
          onChange={(v) => setAmount(Number(v))}
          choices={amounts.map((a) => ({ value: String(a), label: String(a) }))}
        />
      ) : null}
      <label className={styles.toggle}>
        <input
          type="checkbox"
          checked={exportAtEnd}
          onChange={(e) => setExportAtEnd(e.target.checked)}
        />
        {t('codes.session.export')}
      </label>
      <TopicPicker
        value={topics}
        onChange={setTopics}
        max={15}
        legend={t('codes.session.topics')}
      />
    </section>
  )
}
