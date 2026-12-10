/**
 * Themes (phase 7): Standard, the built-in themes and imported packs as
 * tiles with a colour preview; "Import a theme" reads a theme pack file,
 * runs the validator (contrast, files, licence; SVG sanitized) and shows its
 * report before anything is stored. Spec: docs/specs/theme-pack.md.
 */
import {
  BASE_TOKENS,
  themeFileUrl,
  themeModes,
  themeName,
  validateTheme,
  type ThemeIssue,
  type ThemeMode,
  type ThemePack,
  type ThemeReport,
  type ThemeToken,
} from '@openmathesis/pack-sdk/theme'
import { useState } from 'react'
import { ArrowLeft, Check, FileUp, Trash2 } from 'lucide-react'
import { BUILTIN_THEMES } from '@openmathesis/pack-themes-default'
import { Button, Card, IconButton, useToast } from '@openmathesis/ui'
import { ConfirmDialog } from '../components/ConfirmDialog.tsx'
import { Page, TopBar } from '../components/Page.tsx'
import { useApp } from '../data/StoreProvider.tsx'
import { selectSettings } from '../data/store.ts'
import { useLocale, useT } from '../i18n/I18nProvider.tsx'
import { platform } from '../platform/index.ts'
import { goBack } from '../router.ts'
import { DEFAULT_THEME, themeEntries, type ThemeEntry } from './catalog.ts'
import styles from './Personal.module.css'

/** Theme files can hold pictures: up to the validator's total plus base64 overhead. */
const THEME_FILE_MAX = 5 * 1024 * 1024

function currentMode(): ThemeMode {
  return document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light'
}

/** The colours a tile shows: the theme's own, filled from Standard. */
function previewColors(pack: ThemePack | undefined, mode: ThemeMode) {
  const modes = pack ? themeModes(pack) : []
  const m = modes.length === 1 ? modes[0]! : mode
  const tokens = { ...BASE_TOKENS[m], ...(pack?.colors[m] ?? {}) }
  const c = (t: ThemeToken) => tokens[t]
  return { c }
}

function Preview({ pack }: { pack: ThemePack | undefined }) {
  const { c } = previewColors(pack, currentMode())
  return (
    <span className={styles.preview} style={{ background: c('color-bg') }} aria-hidden="true">
      <span className={styles.previewBar} style={{ background: c('color-accent') }} />
      <span className={styles.previewBar} style={{ background: c('color-surface') }} />
      <span className={styles.previewDots}>
        {(['tone-a', 'tone-b', 'tone-c', 'color-success'] as const).map((t) => (
          <span key={t} className={styles.previewDot} style={{ background: c(t) }} />
        ))}
      </span>
    </span>
  )
}

export function ThemeScreen() {
  const t = useT()
  const locale = useLocale()
  const toast = useToast()
  const settings = useApp(selectSettings)
  const installed = useApp((s) => s.themes)
  const updateSettings = useApp((s) => s.updateSettings)
  const installTheme = useApp((s) => s.installTheme)
  const removeTheme = useApp((s) => s.removeTheme)
  const [report, setReport] = useState<{ file: string; report: ThemeReport } | undefined>()
  const [removing, setRemoving] = useState<ThemeEntry | undefined>()

  const entries = themeEntries(installed)
  const nameOf = (entry: ThemeEntry) =>
    entry.pack ? themeName(entry.pack.names, locale) : t('themes.standard')

  const choose = (id: string) => void updateSettings({ themePack: id })

  const importFile = async () => {
    const [file] = await platform.files.open('.json,application/json', false, THEME_FILE_MAX)
    if (!file) return
    let parsed: unknown
    try {
      parsed = JSON.parse(file.text)
    } catch {
      parsed = undefined
    }
    let result = validateTheme(parsed)
    if (result.theme && BUILTIN_THEMES.some((b) => b.id === result.theme!.id)) {
      result = {
        ok: false,
        issues: [
          ...result.issues,
          { level: 'error', code: 'id', where: 'id', message: 'id of a built-in theme' },
        ],
      }
    }
    setReport({ file: file.name, report: result })
  }

  const install = async (pack: ThemePack) => {
    await installTheme(pack)
    await updateSettings({ themePack: pack.id })
    setReport(undefined)
    toast.show(t('themes.installed', { name: themeName(pack.names, locale) }))
  }

  const issueText = (issue: ThemeIssue) =>
    issue.code === 'contrast'
      ? t('themes.issue.contrast', {
          where: issue.where,
          ratio: issue.ratio ?? 0,
          min: issue.min ?? 0,
        })
      : t(`themes.issue.${issue.code}`, { where: issue.where })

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
      <h1 className={styles.title}>{t('themes.title')}</h1>
      <p className={styles.intro}>{t('themes.intro')}</p>

      <ul className={styles.themes} aria-label={t('themes.title')}>
        {entries.map((entry) => {
          const active = settings.themePack === entry.id
          return (
            <li key={entry.id}>
              <button
                type="button"
                className={styles.themeTile}
                aria-pressed={active}
                onClick={() => choose(entry.id)}
                data-theme-tile={entry.id}
              >
                <span className={styles.themeName}>
                  {nameOf(entry)}
                  {active ? <Check aria-hidden="true" /> : null}
                </span>
                <Preview pack={entry.pack} />
                {entry.imported ? (
                  <span className={styles.themeMeta}>{t('themes.imported')}</span>
                ) : null}
              </button>
              {entry.imported ? (
                <Button
                  variant="ghost"
                  icon={<Trash2 aria-hidden="true" />}
                  onClick={() => setRemoving(entry)}
                  data-theme-remove={entry.id}
                >
                  {t('themes.remove')}
                </Button>
              ) : null}
            </li>
          )
        })}
      </ul>

      <div className={styles.actions}>
        <Button
          variant="secondary"
          icon={<FileUp aria-hidden="true" />}
          onClick={() => void importFile()}
          data-theme-import
        >
          {t('themes.import')}
        </Button>
      </div>
      <p className={styles.note}>{t('themes.importHint')}</p>

      {report ? (
        <Card
          padding="lg"
          className={styles.report}
          data-theme-report={report.report.ok ? 'ok' : 'error'}
        >
          <h2 className={styles.trayTitle}>
            {report.report.theme
              ? themeName(report.report.theme.names, locale)
              : t('themes.reportTitle', { file: report.file })}
          </h2>
          {report.report.theme ? (
            <ReportDetails
              pack={report.report.theme}
              installed={installed.some((r) => r.id === report.report.theme!.id)}
            />
          ) : (
            <p className={styles.error}>{t('themes.failed')}</p>
          )}
          {report.report.issues.length ? (
            <ul className={styles.issues} data-theme-issues>
              {report.report.issues.map((issue, i) => (
                <li
                  key={i}
                  className={issue.level === 'error' ? styles.error : styles.warning}
                  data-issue={issue.code}
                >
                  {issueText(issue)}
                </li>
              ))}
            </ul>
          ) : null}
          <div className={styles.actions}>
            {report.report.theme ? (
              <Button
                icon={<Check aria-hidden="true" />}
                onClick={() => void install(report.report.theme!)}
                data-theme-install
              >
                {t('themes.install')}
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
        title={t('themes.removeTitle', { name: removing ? nameOf(removing) : '' })}
        confirm={t('themes.remove')}
        onClose={() => setRemoving(undefined)}
        onConfirm={() => {
          if (!removing) return
          if (settings.themePack === removing.id) void updateSettings({ themePack: DEFAULT_THEME })
          void removeTheme(removing.id)
          setRemoving(undefined)
        }}
        marker="data-confirm-remove"
      >
        <p>{t('themes.removeText')}</p>
      </ConfirmDialog>
    </Page>
  )
}

function ReportDetails({ pack, installed }: { pack: ThemePack; installed: boolean }) {
  const t = useT()
  const locale = useLocale()
  return (
    <>
      <Preview pack={pack} />
      <p className={styles.themeMeta}>
        {[
          pack.inStyleOf ? t('themes.inStyleOf', { style: pack.inStyleOf }) : '',
          pack.author ? t('themes.author', { author: pack.author }) : '',
          t('themes.license', { license: pack.license }),
          t('themes.version', { version: pack.version }),
        ]
          .filter(Boolean)
          .join(' · ')}
      </p>
      {pack.stickers?.length ? (
        <div className={styles.stickerRow}>
          {pack.stickers.map((s) => {
            const file = pack.files[s.file]
            return file ? (
              <img key={s.id} src={themeFileUrl(file)} alt={themeName(s.names, locale)} />
            ) : null
          })}
        </div>
      ) : null}
      <p className={styles.note}>{installed ? t('themes.replaces') : t('themes.checked')}</p>
    </>
  )
}
