/**
 * Learning packs (phase 8, PLAN.md section 13): the built-in mathematics pack
 * and the imported ones, "Load a pack" with a check before anything is stored
 * (the file's structure, then a trial run of every generator in the sandbox),
 * and removing a pack. Installing or removing restarts the app, because the
 * packs are read once at start (packs/startup.ts). Spec: docs/specs/pack-format.md.
 */
import { useState } from 'react'
import { ArrowLeft, Check, FileUp, ShieldCheck, Trash2 } from 'lucide-react'
import { LOCALES, type Locale } from '@openmathesis/core'
import {
  explainInstance,
  generateInstance,
  packToolkit,
  problemOf,
  type PackFile,
} from '@openmathesis/pack-sdk'
import { checkPackFile, packFromFile, type PackFileIssue } from '@openmathesis/pack-host/file'
import { Button, Card, IconButton } from '@openmathesis/ui'
import { ConfirmDialog } from '../components/ConfirmDialog.tsx'
import { Page, TopBar } from '../components/Page.tsx'
import {
  BUILT_IN_IDS,
  contentOutlines,
  importedPackInfo,
  type ImportedPackInfo,
} from '../content.ts'
import { useApp } from '../data/StoreProvider.tsx'
import { useLocale, useT } from '../i18n/I18nProvider.tsx'
import { platform } from '../platform/index.ts'
import { goBack } from '../router.ts'
import { runtimeFor } from './runtime.ts'
import { packInfo } from './startup.ts'
import styles from './Packs.module.css'

/** The largest pack file the app reads (the format's own limit). */
const PACK_FILE_MAX = 12 * 1024 * 1024
/** Seeds per level in the trial run. */
const TRIAL_SEEDS = 2

interface Report {
  readonly file: string
  readonly pack?: PackFile
  readonly issues: readonly PackFileIssue[]
  /** Problems made in the trial run. */
  readonly tried: number
}

const nameOf = (names: Partial<Record<Locale, string>>, locale: Locale) =>
  names[locale] ?? names['de-CH'] ?? names.en ?? Object.values(names)[0] ?? '?'

/** Every generator, every level, a few seeds, in every language: generate, render, explain. */
async function trialRun(file: PackFile): Promise<{ tried: number; error?: string }> {
  let tried = 0
  try {
    const pack = packFromFile(file, await runtimeFor(file))
    const toolkits = LOCALES.map((l) => packToolkit(pack, l))
    for (const gen of pack.generators) {
      for (let level = 0; level < gen.levels.length; level++) {
        for (let s = 0; s < TRIAL_SEEDS; s++) {
          const instance = generateInstance(gen, level, `trial-${s}`)
          for (const t of toolkits) {
            problemOf(gen, instance, t)
            explainInstance(gen, instance, t)
          }
          tried++
        }
      }
    }
    return { tried }
  } catch (e) {
    return { tried, error: e instanceof Error ? e.message : String(e) }
  }
}

export function PacksScreen() {
  const t = useT()
  const locale = useLocale()
  const installPack = useApp((s) => s.installPack)
  const removePack = useApp((s) => s.removePack)
  const [report, setReport] = useState<Report | undefined>()
  const [checking, setChecking] = useState(false)
  const [removing, setRemoving] = useState<ImportedPackInfo | undefined>()
  const imported = importedPackInfo()

  const importFile = async () => {
    const [chosen] = await platform.files.open(
      '.ompack,.json,application/json',
      false,
      PACK_FILE_MAX,
    )
    if (!chosen) return
    setChecking(true)
    setReport(undefined)
    let parsed: unknown
    try {
      parsed = JSON.parse(chosen.text)
    } catch {
      parsed = undefined
    }
    const id = (parsed as { id?: unknown } | undefined)?.id
    // A new version replaces an imported pack of the same id; a built-in pack is never replaced.
    const others = contentOutlines().filter((p) => !(p.id === id && !BUILT_IN_IDS.has(p.id)))
    const issues: PackFileIssue[] = [...checkPackFile(parsed, others, chosen.text.length)]
    if (typeof id === 'string' && BUILT_IN_IDS.has(id))
      issues.push({ level: 'error', where: 'id', message: 'the id of a built-in pack' })
    const ok = !issues.some((i) => i.level === 'error')
    const pack = ok ? (parsed as PackFile) : undefined
    let tried = 0
    if (pack) {
      const trial = await trialRun(pack)
      tried = trial.tried
      if (trial.error) issues.push({ level: 'error', where: 'trial run', message: trial.error })
    }
    setChecking(false)
    setReport({ file: chosen.name, ...(pack ? { pack } : {}), issues, tried })
  }

  const install = async (file: PackFile) => {
    await installPack(file)
    window.location.reload()
  }

  const ok = report?.pack && !report.issues.some((i) => i.level === 'error')

  return (
    <Page width="narrow">
      <TopBar
        start={
          <IconButton
            label={t('common.back')}
            icon={<ArrowLeft aria-hidden="true" />}
            variant="surface"
            onClick={() => goBack({ name: 'settings' })}
          />
        }
      />
      <h1 className={styles.title}>{t('packs.title')}</h1>
      <p className={styles.intro}>{t('packs.intro')}</p>

      <ul className={styles.list} aria-label={t('packs.title')}>
        <li className={styles.item} data-pack-item="math-ch">
          <span className={styles.name}>{t('packs.math')}</span>
          <span className={styles.meta}>{t('packs.builtIn')}</span>
        </li>
        {imported.map((p) => (
          <li key={p.id} className={styles.item} data-pack-item={p.id}>
            <span className={styles.name}>{nameOf(p.names, locale)}</span>
            <span className={styles.meta}>{metaLine(p, t)}</span>
            {p.error ? (
              <span className={styles.error}>{t('packs.broken', { error: p.error })}</span>
            ) : null}
            <Button
              variant="ghost"
              icon={<Trash2 aria-hidden="true" />}
              onClick={() => setRemoving(p)}
              data-pack-remove={p.id}
            >
              {t('packs.remove')}
            </Button>
          </li>
        ))}
      </ul>
      {imported.length === 0 ? <p className={styles.note}>{t('packs.none')}</p> : null}

      <div className={styles.actions}>
        <Button
          variant="secondary"
          icon={<FileUp aria-hidden="true" />}
          onClick={() => void importFile()}
          disabled={checking}
          data-pack-import
        >
          {checking ? t('packs.checking') : t('packs.import')}
        </Button>
      </div>
      <p className={styles.note}>{t('packs.importHint')}</p>

      {report ? (
        <Card padding="lg" className={styles.report} data-pack-report={ok ? 'ok' : 'error'}>
          <h2 className={styles.reportTitle}>
            {report.pack
              ? nameOf(report.pack.names, locale)
              : t('packs.reportTitle', { file: report.file })}
          </h2>
          {report.pack ? (
            <>
              <p className={styles.meta}>{metaLine(packInfo({ file: report.pack }), t)}</p>
              <p className={styles.safety}>
                <ShieldCheck aria-hidden="true" />
                {report.pack.code ? t('packs.code') : t('packs.noCode')}
              </p>
              {ok ? (
                <p className={styles.note}>
                  {t('packs.checked', { n: report.tried })}
                  {imported.some((p) => p.id === report.pack!.id) ? ` ${t('packs.replaces')}` : ''}
                </p>
              ) : null}
            </>
          ) : (
            <p className={styles.error}>{t('packs.failed')}</p>
          )}
          {report.issues.length ? (
            <>
              <p className={styles.note}>{t('packs.issues')}</p>
              <ul className={styles.issues} data-pack-issues>
                {report.issues.map((issue, i) => (
                  <li
                    key={i}
                    className={issue.level === 'error' ? styles.error : styles.warning}
                    data-issue-level={issue.level}
                  >
                    {issue.where}: {issue.message}
                  </li>
                ))}
              </ul>
            </>
          ) : null}
          <div className={styles.actions}>
            {ok ? (
              <Button
                icon={<Check aria-hidden="true" />}
                onClick={() => void install(report.pack!)}
                data-pack-install
              >
                {t('packs.install')}
              </Button>
            ) : null}
            <Button variant="ghost" onClick={() => setReport(undefined)}>
              {t('common.cancel')}
            </Button>
          </div>
        </Card>
      ) : null}

      <ConfirmDialog
        open={removing !== undefined}
        title={t('packs.removeTitle', { name: removing ? nameOf(removing.names, locale) : '' })}
        confirm={t('packs.remove')}
        onClose={() => setRemoving(undefined)}
        onConfirm={() => {
          if (!removing) return
          void removePack(removing.id).then(() => window.location.reload())
        }}
        marker="data-confirm-remove"
      >
        <p>{t('packs.removeText')}</p>
      </ConfirmDialog>
    </Page>
  )
}

function metaLine(p: ImportedPackInfo, t: ReturnType<typeof useT>): string {
  return [
    t('packs.topics', { n: p.topics }),
    t('packs.skills', { n: p.skills }),
    p.author ? t('packs.author', { author: p.author }) : '',
    t('packs.license', { license: p.license }),
    t('packs.version', { version: p.version }),
  ]
    .filter(Boolean)
    .join(' · ')
}
