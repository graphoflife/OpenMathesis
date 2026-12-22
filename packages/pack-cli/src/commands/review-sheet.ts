/** `omp review-sheet`: a pack in one language beside another, for native reviewers. */
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { parseArgs } from 'node:util'
import { isLocale, LOCALES } from '@openmathesis/core'
import { loadPack } from '../load.ts'
import { reviewSheet } from '../review.ts'
import { type Command, UsageError, localesOf } from './command.ts'

export const reviewSheetCommand: Command = {
  usage: 'omp review-sheet <pack-dir> --locale <locale|all>',
  async run(args) {
    const { values, positionals } = parseArgs({
      args,
      allowPositionals: true,
      options: {
        locale: { type: 'string' },
        compare: { type: 'string' },
        seed: { type: 'string' },
        ui: { type: 'string' },
        out: { type: 'string' },
      },
    })
    const dir = positionals[0]
    const compare = values.compare
    if (!dir || !values.locale) throw new UsageError()
    if (compare !== undefined && !isLocale(compare)) throw new Error(`unknown locale ${compare}`)
    const all = values.locale === 'all'
    if (all && !values.out) throw new Error('--locale all needs --out <dir>')
    const pack = await loadPack(dir)
    const catalog = (l: string) =>
      JSON.parse(readFileSync(join(values.ui!, `${l}.json`), 'utf8')) as Record<string, string>
    for (const locale of localesOf(values.locale, LOCALES)) {
      const other = compare ?? (locale === 'de-CH' ? 'en' : 'de-CH')
      const html = reviewSheet(pack, {
        locale,
        compare: other,
        ...(values.seed ? { seed: values.seed } : {}),
        ...(values.ui ? { ui: { locale: catalog(locale), compare: catalog(other) } } : {}),
      })
      if (all) {
        mkdirSync(values.out!, { recursive: true })
        writeFileSync(join(values.out!, `${locale}.html`), html)
      } else if (values.out) writeFileSync(values.out, html)
      else console.log(html)
    }
    return 0
  },
}
