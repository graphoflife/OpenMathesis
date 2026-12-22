/** `omp world validate` and `omp world coverage`. */
import { performance } from 'node:perf_hooks'
import { parseArgs } from 'node:util'
import { LOCALES } from '@openmathesis/core'
import { loadBasePacks } from '../build.ts'
import { loadWorld, validateWorldPack, worldCoverage } from '../world.ts'
import { checkLatex } from '../latex.ts'
import { formatIssue } from '../run.ts'
import { type Command, UsageError, localesOf } from './command.ts'

export const worldCommand: Command = {
  usage: 'omp world validate|coverage <world-dir> [--packs math-ch] [--seeds N]',
  async run(args) {
    const { values, positionals } = parseArgs({
      args,
      allowPositionals: true,
      options: {
        seeds: { type: 'string', default: '500' },
        locale: { type: 'string' },
        packs: { type: 'string', default: 'math-ch' },
        json: { type: 'boolean', default: false },
      },
    })
    const [action, dir] = positionals
    if ((action !== 'validate' && action !== 'coverage') || !dir) throw new UsageError()
    const world = await loadWorld(dir)
    const subjects = await loadBasePacks(dir, {
      license: '',
      requires: values.packs.split(',').map((id) => ({ id, version: '0.0.0' })),
    })
    if (action === 'coverage') {
      const rows = worldCoverage([world], subjects)
      const native = rows.filter((r) => r.situations.length > 0)
      if (values.json) console.log(JSON.stringify(rows, null, 2))
      else {
        for (const r of rows)
          console.log(
            `${r.situations.length ? 'native ' : 'generic'}  ${r.skill}  ${r.situations.join(', ')}`,
          )
        console.log(
          `\n${rows.length} skills reachable (school board: any skill), ${native.length} with native situations`,
        )
      }
      return 0
    }
    const started = performance.now()
    const report = validateWorldPack(world, subjects, {
      seeds: Number(values.seeds),
      locales: localesOf(values.locale, LOCALES),
      checkLatex,
      now: () => performance.now(),
    })
    const all = [...report.structure.map((i) => ({ ...i, count: 1 })), ...report.situations]
    for (const i of all.sort((a, b) => (a.level === b.level ? 0 : a.level === 'error' ? -1 : 1)))
      console.log(formatIssue(i))
    const errors = all.filter((i) => i.level === 'error').length
    console.log(
      `\n${world.regions.length} regions, ${world.places.length} places, ${world.situations.length} situations, ` +
        `${world.quests.length} quests; ${((performance.now() - started) / 1000).toFixed(1)} s`,
    )
    console.log(`${errors} errors, ${all.length - errors} warnings`)
    return errors ? 1 : 0
  },
}
