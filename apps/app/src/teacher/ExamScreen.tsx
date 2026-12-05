/**
 * Exams and worksheets (PLAN.md 10.2): topics with a difficulty, a number of
 * problems and points each; variants A, B, C with the same structure and other
 * numbers; a solution key with or without short steps; any of the five
 * languages. The seed in the footer reproduces the exam: typed in here with
 * the same topics, it gives the same problems. The PDF writer (jsPDF,
 * MathJax) is its own chunk, loaded on the first "PDF speichern".
 */
import { useMemo, useState } from 'react'
import { ArrowLeft, ArrowUp, Dices, FileDown, Trash2 } from 'lucide-react'
import { LOCALES, type Locale } from '@openmathesis/core'
import {
  composeExam,
  examDocument,
  packCatalog,
  parseSeedText,
  seedText,
  type ExamEntry,
} from '@openmathesis/exam'
import { mathPack } from '@openmathesis/pack-math-ch'
import { packToolkit } from '@openmathesis/pack-sdk'
import { Button, IconButton, TextField } from '@openmathesis/ui'
import { RichText } from '@openmathesis/widgets'
import { DifficultyDots, EntryForm, entryName } from '../components/PlaylistEditor.tsx'
import { Page, TopBar } from '../components/Page.tsx'
import { useLocale, useT } from '../i18n/I18nProvider.tsx'
import { createTranslator } from '../i18n/translator.ts'
import { platform } from '../platform/index.ts'
import { CONTENT_PACKS } from '../learning/engine.ts'
import { goBack } from '../router.ts'
import styles from './Exam.module.css'

const catalog = packCatalog(CONTENT_PACKS)
const POINTS = [1, 2, 3, 4, 5, 6, 8, 10]
const ENTRIES_MAX = 12
const LANGUAGE_NAMES: Record<Locale, string> = {
  'de-CH': 'Deutsch',
  'fr-CH': 'Français',
  'it-CH': 'Italiano',
  en: 'English',
  rm: 'Rumantsch',
}

const newSeed = () => crypto.getRandomValues(new Uint32Array(1))[0]!

export function ExamScreen() {
  const t = useT()
  const uiLocale = useLocale()
  const [title, setTitle] = useState('')
  const [entries, setEntries] = useState<ExamEntry[]>([])
  const [variants, setVariants] = useState(1)
  const [steps, setSteps] = useState(true)
  const [worksheet, setWorksheet] = useState(false)
  const [locale, setLocale] = useState<Locale>(uiLocale)
  const [seed, setSeed] = useState(newSeed)
  const [seedInput, setSeedInput] = useState(() => seedText(seed))
  const [busy, setBusy] = useState(false)
  const [failed, setFailed] = useState(false)

  const pdfT = useMemo(() => createTranslator(locale), [locale])
  const name = title.trim() || pdfT(worksheet ? 'exam.defaultWorksheet' : 'exam.defaultTitle')
  const spec = { title: name, seed, variants, entries }
  const doc = useMemo(
    () =>
      entries.length
        ? examDocument(composeExam(spec, catalog), catalog, packToolkit(mathPack, locale), {
            steps,
            worksheet,
          })
        : undefined,
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [name, seed, variants, entries, locale, steps, worksheet],
  )

  const reseed = (value: number) => {
    setSeed(value)
    setSeedInput(seedText(value))
  }

  const save = async () => {
    if (!doc) return
    setBusy(true)
    setFailed(false)
    try {
      const { examPdf } = await import('../exam/pdf.ts')
      const bytes = await examPdf(doc, {
        name: pdfT('exam.pdf.name'),
        className: pdfT('exam.pdf.class'),
        date: pdfT('exam.pdf.date'),
        points: pdfT('exam.pdf.points'),
        problemPoints: (points) => pdfT('exam.pdf.problemPoints', { count: points }),
        variant: (label) => pdfT('exam.pdf.variant', { label }),
        solutions: (label) =>
          label ? pdfT('exam.pdf.solutionsOf', { label }) : pdfT('exam.pdf.solutions'),
        page: (page, total) => pdfT('theory.page', { page, total }),
        footer: `OpenMathesis · ${mathPack.id} ${mathPack.version} · ${pdfT('exam.seed')} ${seedText(seed)}`,
      })
      const file = name.replace(/[^\p{L}\p{N} _-]+/gu, '').trim() || 'exam'
      await platform.files.save(`${file} ${seedText(seed)}.pdf`, 'application/pdf', bytes)
    } catch (error) {
      console.error(error)
      setFailed(true)
    } finally {
      setBusy(false)
    }
  }

  const problems = doc?.variants[0]?.problems ?? []

  return (
    <Page width="narrow">
      <TopBar
        start={
          <IconButton
            label={t('common.back')}
            icon={<ArrowLeft aria-hidden="true" />}
            variant="surface"
            onClick={() => goBack({ name: 'home' })}
          />
        }
      />
      <h1 className={styles.title}>{t('exam.title')}</h1>
      <p className={styles.intro}>{t('exam.intro')}</p>

      <fieldset className={styles.kind}>
        <legend className={styles.label}>{t('exam.kind')}</legend>
        {([false, true] as const).map((ws) => (
          <label key={String(ws)} className={styles.choice}>
            <input
              type="radio"
              name="kind"
              checked={worksheet === ws}
              onChange={() => setWorksheet(ws)}
            />
            {t(ws ? 'exam.kind.worksheet' : 'exam.kind.exam')}
          </label>
        ))}
      </fieldset>

      <TextField
        label={t('exam.name')}
        value={title}
        placeholder={name}
        maxLength={60}
        onChange={(e) => setTitle(e.target.value)}
      />

      <EntryForm
        disabled={entries.length >= ENTRIES_MAX}
        onAdd={(entry) => setEntries([...entries, { ...entry, points: 1 }])}
      />

      {entries.length ? (
        <ol className={styles.entries} data-exam-entries>
          {entries.map((entry, i) => (
            <li key={i} className={styles.entry} data-entry={entry.id}>
              <span className={styles.entryName}>{entryName(entry.id, uiLocale)}</span>
              <DifficultyDots difficulty={entry.difficulty} />
              <span className={styles.count}>{t('board.problems', { count: entry.count })}</span>
              {worksheet ? null : (
                <label className={styles.points}>
                  <span>{t('exam.points')}</span>
                  <select
                    value={entry.points}
                    onChange={(e) =>
                      setEntries(
                        entries.map((x, j) =>
                          j === i ? { ...x, points: Number(e.target.value) } : x,
                        ),
                      )
                    }
                    data-exam-points
                  >
                    {POINTS.map((p) => (
                      <option key={p} value={p}>
                        {p}
                      </option>
                    ))}
                  </select>
                </label>
              )}
              <span className={styles.tools}>
                <IconButton
                  label={t('board.up')}
                  icon={<ArrowUp aria-hidden="true" />}
                  disabled={i === 0}
                  onClick={() => {
                    const next = [...entries]
                    ;[next[i - 1], next[i]] = [next[i]!, next[i - 1]!]
                    setEntries(next)
                  }}
                />
                <IconButton
                  label={t('board.remove')}
                  icon={<Trash2 aria-hidden="true" />}
                  onClick={() => setEntries(entries.filter((_, j) => j !== i))}
                />
              </span>
            </li>
          ))}
        </ol>
      ) : (
        <p className={styles.note}>{t('exam.empty')}</p>
      )}

      <div className={styles.options}>
        <fieldset className={styles.kind}>
          <legend className={styles.label}>{t('exam.variants')}</legend>
          {[1, 2, 3].map((n) => (
            <label key={n} className={styles.choice}>
              <input
                type="radio"
                name="variants"
                checked={variants === n}
                onChange={() => setVariants(n)}
              />
              {t(`exam.variants.${n as 1 | 2 | 3}`)}
            </label>
          ))}
        </fieldset>
        <label className={styles.field}>
          <span className={styles.label}>{t('exam.language')}</span>
          <select
            value={locale}
            onChange={(e) => setLocale(e.target.value as Locale)}
            data-exam-locale
          >
            {LOCALES.map((l) => (
              <option key={l} value={l}>
                {LANGUAGE_NAMES[l]}
              </option>
            ))}
          </select>
        </label>
        <label className={styles.choice}>
          <input type="checkbox" checked={steps} onChange={(e) => setSteps(e.target.checked)} />
          {t('exam.steps')}
        </label>
        <div className={styles.seed}>
          <TextField
            label={t('exam.seed')}
            value={seedInput}
            hint={t('exam.seedHint')}
            onChange={(e) => {
              setSeedInput(e.target.value)
              const parsed = parseSeedText(e.target.value)
              if (parsed !== undefined) setSeed(parsed)
            }}
            data-exam-seed
          />
          <Button
            variant="ghost"
            icon={<Dices aria-hidden="true" />}
            onClick={() => reseed(newSeed())}
          >
            {t('exam.newSeed')}
          </Button>
        </div>
      </div>

      {doc ? (
        <section className={styles.preview} aria-label={t('exam.preview')} data-exam-preview>
          <h2 className={styles.previewTitle}>
            {doc.title}
            {doc.labelled ? ` · ${pdfT('exam.pdf.variant', { label: 'A' })}` : ''}
          </h2>
          {!doc.worksheet ? (
            <p className={styles.note}>{t('exam.total', { count: doc.points })}</p>
          ) : null}
          <ol className={styles.problems}>
            {problems.map((p) => (
              <li key={p.n} lang={locale}>
                {p.lead ? <RichText text={p.lead} /> : null}
                {p.math ? <RichText text={`$${p.math}$`} /> : null}
              </li>
            ))}
          </ol>
        </section>
      ) : null}

      <div className={styles.actions}>
        <Button
          size="lg"
          icon={<FileDown aria-hidden="true" />}
          disabled={!doc || busy}
          onClick={() => void save()}
          data-exam-save
        >
          {busy ? t('exam.writing') : t('exam.save')}
        </Button>
        {failed ? <p className={styles.error}>{t('exam.failed')}</p> : null}
      </div>
    </Page>
  )
}
