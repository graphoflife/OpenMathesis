/** `omp theme validate` and `omp theme build`. */
import { writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { parseArgs } from 'node:util'
import { buildTheme, printThemeReport } from '../theme.ts'
import { type Command, UsageError } from './command.ts'

export const themeCommand: Command = {
  usage: 'omp theme validate|build <theme-dir> [--out file]',
  run(args) {
    const { values, positionals } = parseArgs({
      args,
      allowPositionals: true,
      options: { out: { type: 'string' } },
    })
    const [action, path] = positionals
    if ((action !== 'validate' && action !== 'build') || !path) {
      throw new UsageError()
    }
    const { report, json } = buildTheme(path)
    printThemeReport(report)
    if (!json) return 1
    if (action === 'build') {
      const out = values.out ?? join(path, `${report.theme!.id}.theme.json`)
      writeFileSync(out, json)
      console.log(`Wrote ${out}`)
    }
    return 0
  },
}
