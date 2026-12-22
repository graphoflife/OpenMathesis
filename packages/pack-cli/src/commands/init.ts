/** `omp init`: a new pack folder. */
import { parseArgs } from 'node:util'
import { LOCALES, type Locale } from '@openmathesis/core'
import { runInit } from '../run.ts'
import { type Command, UsageError } from './command.ts'

export const initCommand: Command = {
  usage: 'omp init <dir> --id <id> --name <name> [--subject math] [--extends math-ch]',
  async run(args) {
    const { values, positionals } = parseArgs({
      args,
      allowPositionals: true,
      options: {
        id: { type: 'string' },
        subject: { type: 'string', default: 'math' },
        name: { type: 'string' },
        extends: { type: 'string' },
        license: { type: 'string', default: 'CC0-1.0' },
        author: { type: 'string' },
      },
    })
    const dir = positionals[0]
    if (!dir || !values.id || !values.name) throw new UsageError()
    const files = await runInit(dir, {
      id: values.id,
      subject: values.subject,
      names: Object.fromEntries(LOCALES.map((l) => [l, values.name!])) as Record<Locale, string>,
      license: values.license,
      ...(values.author ? { author: values.author } : {}),
      extends: values.extends,
    })
    console.log(`Wrote ${files.join(', ')} in ${dir}. Next: docs/authoring/packs.md`)
    return 0
  },
}
