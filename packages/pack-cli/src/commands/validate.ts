/** `omp validate`: packs checked; exits with 1 on errors (with --strict also on warnings). */
import { performance } from 'node:perf_hooks'
import { parseArgs } from 'node:util'
import { LOCALES } from '@openmathesis/core'
import type { Report } from '../validate/index.ts'
import { reportSummary, runValidate } from '../run.ts'
import { type Command, UsageError, localesOf } from './command.ts'

export const validateCommand: Command = {
  usage: 'omp validate <pack-dir> [<pack-dir> …]',
  async run(args) {
    const { values, positionals } = parseArgs({
      args,
      allowPositionals: true,
      options: {
        seeds: { type: 'string', default: '500' },
        locale: { type: 'string' },
        generator: { type: 'string' },
        topic: { type: 'string' },
        'third-party': { type: 'boolean', default: false },
        strict: { type: 'boolean', default: false },
        json: { type: 'boolean', default: false },
        sandbox: { type: 'boolean', default: false },
      },
    })
    if (positionals.length === 0) throw new UsageError()
    const reports: Record<string, Report> = {}
    let failed = false
    for (const dir of positionals) {
      const started = performance.now()
      const report = await runValidate(dir, {
        sandbox: values.sandbox,
        seeds: Number(values.seeds),
        locales: localesOf(values.locale, LOCALES),
        ...(values.topic ? { topic: values.topic } : {}),
        ...(values.generator ? { generators: values.generator.split(',') } : {}),
        thirdParty: values['third-party'],
        now: () => performance.now(),
      })
      const seconds = (performance.now() - started) / 1000
      reports[dir] = report
      if (!values.json) {
        if (positionals.length > 1) console.log(`\n===== ${dir} =====`)
        console.log(reportSummary(report, seconds))
      }
      if (report.issues.some((i) => i.level === 'error' || values.strict)) failed = true
    }
    // One pack: its report; several: the reports by folder.
    if (values.json)
      console.log(
        JSON.stringify(positionals.length === 1 ? reports[positionals[0]!] : reports, null, 2),
      )
    return failed ? 1 : 0
  },
}
