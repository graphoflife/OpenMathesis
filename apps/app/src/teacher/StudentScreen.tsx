/**
 * A student's sheet on the teacher's device (PLAN.md 10.1): activity, help
 * usage in words, strengths, struggles, topics still being learned, the
 * skills on the attention list, and what changed since the scan before.
 * Single answers stay on the student's device.
 */
import { useMemo, useState } from 'react'
import { AlertTriangle, ArrowLeft, ArrowRight, Info, Trash2 } from 'lucide-react'
import { studentSheet, type StudentSheet } from '@openmathesis/engine'
import { RichText } from '@openmathesis/widgets'
import { Button, IconButton } from '@openmathesis/ui'
import { LevelBadge } from '../components/LevelBadge.tsx'
import { Page, TopBar } from '../components/Page.tsx'
import { ConfirmDialog } from '../components/ConfirmDialog.tsx'
import { Redirect } from '../components/Redirect.tsx'
import { useApp } from '../data/StoreProvider.tsx'
import { useLocale, useT } from '../i18n/I18nProvider.tsx'
import type { MessageKey } from '../i18n/catalogs.ts'
import { formatDay } from '../learning/dates.ts'
import { getCodecIndex } from '../learning/exportCode.ts'
import { goBack, navigate } from '../router.ts'
import { REASON_KEYS } from './ClassViews.tsx'
import { misconceptionExample } from './misconceptions.ts'
import { skillName, topicName } from './names.ts'
import { SkipRules } from './SkipRules.tsx'
import styles from './Teacher.module.css'
import { useClass } from './useClass.ts'

/** Rate buckets of 5 % in words: up to 10 % rarely, up to 30 % sometimes, more often. */
function rateWord(bucket: number): MessageKey {
  if (bucket < 2) return 'howILearn.rare'
  if (bucket < 6) return 'howILearn.sometimes'
  return 'howILearn.often'
}

export function StudentScreen({ classId, student }: { classId: string; student: string }) {
  const t = useT()
  const handle = useClass(classId)
  const deleteStudent = useApp((s) => s.deleteStudent)
  const [confirm, setConfirm] = useState(false)
  const scanned = handle.students.find((s) => s.id === student)
  const sheet = useMemo(
    () => (scanned ? studentSheet(getCodecIndex(), scanned) : undefined),
    [scanned],
  )

  if (handle.status === 'missing') return <Redirect route={{ name: 'classes' }} />
  if (handle.status === 'ready' && !sheet)
    return <Redirect route={{ name: 'class', id: classId }} />

  async function remove() {
    await deleteStudent(classId, student)
    navigate({ name: 'class', id: classId }, { replace: true })
  }

  return (
    <Page width="narrow">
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
      {sheet ? <SheetView sheet={sheet} /> : null}
      {sheet && handle.record ? (
        <SkipRules
          record={handle.record}
          student={student}
          name={sheet.name}
          skipRate={sheet.latest.rates.skip ?? 0}
        />
      ) : null}
      <div className={styles.danger}>
        <Button
          variant="secondary"
          icon={<Trash2 aria-hidden="true" />}
          onClick={() => setConfirm(true)}
          data-delete-student
        >
          {t('student.delete')}
        </Button>
      </div>
      <ConfirmDialog
        open={confirm}
        onClose={() => setConfirm(false)}
        title={t('student.delete')}
        confirm={t('common.delete')}
        onConfirm={() => void remove()}
        marker="data-confirm-delete"
      >
        <p>{t('student.deleteConfirm', { name: sheet?.name ?? '' })}</p>
      </ConfirmDialog>
    </Page>
  )
}

function TopicList({ ids, empty }: { ids: readonly string[]; empty: string }) {
  const locale = useLocale()
  if (!ids.length) return <p className={styles.hint}>{empty}</p>
  return (
    <ul role="list" className={styles.names}>
      {ids.map((id) => (
        <li key={id} className={styles.name}>
          {topicName(id, locale)}
        </li>
      ))}
    </ul>
  )
}

function SheetView({ sheet }: { sheet: StudentSheet }) {
  const t = useT()
  const locale = useLocale()
  const data = sheet.latest
  const nothing = t('student.nothing')
  return (
    <>
      <h1 className={styles.title} data-student-name>
        {sheet.name}
      </h1>
      <p className={styles.meta}>
        <span>{t('student.lastScan', { date: formatDay(data.day, locale) })}</span>
        <span>
          {t('student.scans', { count: sheet.scans, date: formatDay(sheet.firstDay, locale) })}
        </span>
      </p>

      {!sheet.readable ? (
        <p className={styles.notice}>
          <AlertTriangle aria-hidden="true" />
          <span>{t('student.otherVersion')}</span>
        </p>
      ) : null}

      <section className={styles.section}>
        <p data-activity>
          {sheet.active7 > 0
            ? t('student.active', { count: sheet.active7, minutes: data.minutes7 })
            : t('student.inactive')}
        </p>
        <p className={styles.hint}>
          {t('student.helpRates', {
            hint: t(rateWord(data.rates.hint)),
            solution: t(rateWord(data.rates.solution)),
            guess: t(rateWord(data.rates.guess)),
          })}
        </p>
      </section>

      {sheet.readable ? (
        <>
          <section className={styles.section} data-struggles>
            <h2 className={styles.subTitle}>{t('student.struggles')}</h2>
            <TopicList ids={sheet.struggles} empty={nothing} />
          </section>

          <section className={styles.section} data-attention>
            <h2 className={styles.subTitle}>{t('student.attention')}</h2>
            {sheet.attention.length ? (
              <ul role="list" className={styles.list}>
                {sheet.attention.map((a) => {
                  const example = a.bug ? misconceptionExample(a.skill, a.bug, locale) : undefined
                  return (
                    <li key={a.skill} className={styles.item}>
                      <span className={styles.itemTitle}>{skillName(a.skill, locale)}</span>
                      <span className={styles.itemLine}>{t(REASON_KEYS[a.reason])}</span>
                      {example ? (
                        <div className={styles.example}>
                          <span>{t('needs.example')}</span>
                          <RichText text={example.text} as="p" />
                        </div>
                      ) : null}
                    </li>
                  )
                })}
              </ul>
            ) : (
              <p className={styles.hint}>{nothing}</p>
            )}
          </section>

          <section className={styles.section}>
            <h2 className={styles.subTitle}>{t('student.notYet')}</h2>
            <TopicList ids={sheet.notYet} empty={nothing} />
          </section>

          <section className={styles.section}>
            <h2 className={styles.subTitle}>{t('student.strengths')}</h2>
            <TopicList ids={sheet.strengths} empty={nothing} />
          </section>

          {sheet.changes.length ? (
            <section className={styles.section}>
              <h2 className={styles.subTitle}>{t('student.changes')}</h2>
              <ul role="list" className={styles.list}>
                {sheet.changes.map((c) => (
                  <li key={c.topic} className={styles.item}>
                    <span className={styles.itemTitle}>{topicName(c.topic, locale)}</span>
                    <span className={styles.legendItem}>
                      <LevelBadge level={c.from} />
                      <ArrowRight size={16} aria-hidden="true" />
                      <LevelBadge level={c.to} />
                    </span>
                  </li>
                ))}
              </ul>
            </section>
          ) : null}
        </>
      ) : null}

      <p className={styles.notice}>
        <Info aria-hidden="true" />
        <span>{t('student.together')}</span>
      </p>
    </>
  )
}
