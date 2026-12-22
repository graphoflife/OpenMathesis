/**
 * Limiting skips for one student (PLAN.md 8.4): the teacher sees how often the
 * student skips (from the export) and can show a personal code that only this
 * student's device applies. The student does not see the limit as a setting.
 */
import { useEffect, useState } from 'react'
import { SKIP_LIMITS, type SkipLimit, type TeacherCode } from '@openmathesis/engine'
import { Button, ChoiceGroup } from '@openmathesis/ui'
import type { ClassRecord } from '../data/model.ts'
import { useApp, useRecords } from '../data/StoreProvider.tsx'
import { useT } from '../i18n/I18nProvider.tsx'
import { CodeDisplay } from './CodeDisplay.tsx'
import { codeContext, makeCode, type CodeContext } from './codes.ts'
import styles from './Teacher.module.css'

export function SkipRules({
  record,
  student,
  name,
  skipRate,
}: {
  record: ClassRecord
  student: string
  name: string
  /** Bucket of 5 % (0–7) from the latest export. */
  skipRate: number
}) {
  const t = useT()
  const device = useApp((s) => s.device)
  const updateClass = useRecords().classes.update
  const saveTeacherKey = useApp((s) => s.saveTeacherKey)
  const [ctx, setCtx] = useState<CodeContext | undefined>()
  const [limit, setLimit] = useState<SkipLimit>(1)
  const [code, setCode] = useState<string | undefined>()

  useEffect(() => {
    if (ctx) return
    void codeContext(record, device, updateClass, saveTeacherKey).then(setCtx)
  }, [record, device, ctx, updateClass, saveTeacherKey])

  const show = async () => {
    if (!ctx) return
    const rules: TeacherCode = { kind: 'R', classId: ctx.classId, student, skipLimit: limit }
    setCode(await makeCode(rules, ctx.key))
  }

  return (
    <section className={styles.section} data-skip-rules>
      <h2 className={styles.subTitle}>{t('skip.teacherTitle')}</h2>
      <p data-skip-rate>
        {skipRate < 2
          ? t('skip.rateRare')
          : skipRate < 6
            ? t('skip.rateSometimes')
            : t('skip.rateOften')}
      </p>
      <p className={styles.hint}>{t('skip.teacherHint', { name })}</p>
      <ChoiceGroup
        label={t('skip.limit')}
        value={String(limit)}
        onChange={(v) => {
          setLimit(Number(v) as SkipLimit)
          setCode(undefined)
        }}
        choices={SKIP_LIMITS.map((l) => ({ value: String(l), label: t(`skip.limit.${l}`) }))}
      />
      <div>
        <Button variant="secondary" onClick={() => void show()} disabled={!ctx} data-skip-code>
          {t('skip.showCode')}
        </Button>
      </div>
      {code ? <CodeDisplay text={code} label={t('skip.teacherTitle')} /> : null}
    </section>
  )
}
