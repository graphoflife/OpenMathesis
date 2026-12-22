/** `omp pack build` and `omp pack check`: the .ompack file. */
import { readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { parseArgs } from 'node:util'
import type { PackFile } from '@openmathesis/pack-sdk'
import { checkPackFile } from '@openmathesis/pack-host'
import { loadBasePacks } from '../build.ts'
import { checkHosted, formatIssue, runBuild, SANDBOX_SEEDS } from '../run.ts'
import { type Command, UsageError } from './command.ts'

export const packCommand: Command = {
  usage: 'omp pack build <pack-dir> | omp pack check <file.ompack>',
  async run(args) {
    const { values, positionals } = parseArgs({
      args,
      allowPositionals: true,
      options: {
        out: { type: 'string' },
        pregen: { type: 'string' },
        'no-code': { type: 'boolean', default: false },
      },
    })
    const [sub, target] = positionals
    if (sub === 'build' && target) {
      const { file, text, issues, sandbox, ok } = await runBuild(target, {
        ...(values.pregen ? { pregen: Number(values.pregen) } : {}),
        noCode: values['no-code'],
      })
      for (const i of issues) console.log(formatIssue(i))
      for (const i of sandbox) console.log(`${formatIssue(i)} (in the sandbox)`)
      if (!ok) return 1
      const out = values.out ?? join(target, `${file.id}-${file.version}.ompack`)
      writeFileSync(out, text)
      console.log(`Wrote ${out} (${(text.length / 1024).toFixed(0)} KB)`)
      return 0
    }
    if (sub === 'check' && target) {
      const text = readFileSync(target, 'utf8')
      const file = JSON.parse(text) as PackFile
      const base = await loadBasePacks('.', { license: '', requires: file.requires ?? [] })
      const issues = checkPackFile(file, base, text.length)
      for (const i of issues) console.log(formatIssue(i))
      if (issues.some((i) => i.level === 'error')) return 1
      const errors = await checkHosted(file, base)
      for (const i of errors) console.log(formatIssue(i))
      console.log(`${errors.length} errors in the sandbox run (${SANDBOX_SEEDS} seeds per level)`)
      return errors.length ? 1 : 0
    }
    throw new UsageError()
  },
}
