/** `omp sample`: generated problems as a student would get them, as text. */
import { parseArgs } from 'node:util'
import { LOCALES } from '@openmathesis/core'
import { loadPack } from '../load.ts'
import { sampleText } from '../sample.ts'
import { type Command, UsageError, localesOf } from './command.ts'

export const sampleCommand: Command = {
  usage: 'omp sample <pack-dir> <generator>',
  async run(args) {
    const { values, positionals } = parseArgs({
      args,
      allowPositionals: true,
      options: {
        level: { type: 'string' },
        seed: { type: 'string' },
        count: { type: 'string', default: '3' },
        locale: { type: 'string', default: 'de-CH' },
        'no-steps': { type: 'boolean', default: false },
      },
    })
    const [dir, generator] = positionals
    if (!dir || !generator) throw new UsageError()
    const pack = await loadPack(dir)
    const seeds = values.seed
      ? [values.seed]
      : Array.from({ length: Number(values.count) }, (_, i) => `sample-${i}`)
    console.log(
      sampleText(pack, generator, {
        levels: values.level?.split(',').map(Number),
        seeds,
        locales: localesOf(values.locale, LOCALES),
        steps: !values['no-steps'],
      }),
    )
    return 0
  },
}
