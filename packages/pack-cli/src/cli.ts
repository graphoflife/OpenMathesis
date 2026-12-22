#!/usr/bin/env node
/**
 * omp: the pack command line (PLAN.md section 13).
 *
 *   omp validate <pack-dir> [<pack-dir> …] [--seeds 500] [--locale de-CH,fr-CH] [--generator id,id]
 *                           [--topic id|folder] [--third-party] [--strict] [--json]
 *   omp scaffold <pack-dir> <topic-id>
 *   omp sample <pack-dir> <generator> [--level 0,2] [--seed s] [--count 3]
 *                           [--locale de-CH|all] [--no-steps]
 *   omp review-sheet <pack-dir> --locale fr-CH|all [--compare de-CH] [--seed s]
 *                           [--ui <dir with <locale>.json>] [--out file.html|dir]
 *   omp init <dir> --id <id> --subject <subject> --name <name> [--extends math-ch] [--license CC0-1.0]
 *   omp pack build <pack-dir> [--out file] [--pregen N] [--no-code]
 *   omp outline <pack-dir> [<pack-dir> …] [--out <file.ts>]
 *                           (the generators' and decks' outline, so the app starts without them;
 *                           default file: <pack-dir>/src/outline-generators.ts)
 *   omp pack check <file.ompack>                   (structure, then every generator in the sandbox)
 *   omp validate … --sandbox                       (builds, then validates the sandboxed generators)
 *   omp theme validate <theme-dir|theme-file>
 *   omp world validate|coverage <world-dir> [--packs math-ch] [--seeds N]
 *   omp theme build <theme-dir> [--out <file>]      (default: <id>.theme.json in the folder)
 *
 * `validate` exits with 1 if a pack has errors (with --strict also on warnings).
 */
import { UsageError, type Command } from './commands/command.ts'
import { initCommand } from './commands/init.ts'
import { outlineCommand } from './commands/outline.ts'
import { packCommand } from './commands/pack.ts'
import { reviewSheetCommand } from './commands/review-sheet.ts'
import { sampleCommand } from './commands/sample.ts'
import { scaffoldCommand } from './commands/scaffold.ts'
import { themeCommand } from './commands/theme.ts'
import { validateCommand } from './commands/validate.ts'
import { worldCommand } from './commands/world.ts'

const COMMANDS: ReadonlyMap<string, Command> = new Map([
  ['validate', validateCommand],
  ['sample', sampleCommand],
  ['scaffold', scaffoldCommand],
  ['init', initCommand],
  ['pack', packCommand],
  ['outline', outlineCommand],
  ['review-sheet', reviewSheetCommand],
  ['theme', themeCommand],
  ['world', worldCommand],
])

async function main([name, ...args]: string[]): Promise<number> {
  const command = COMMANDS.get(name ?? '')
  if (!command) {
    console.log(['usage:', ...[...COMMANDS.values()].map((c) => `  ${c.usage}`)].join('\n'))
    return name === undefined || name === 'help' ? 0 : 1
  }
  try {
    return await command.run(args)
  } catch (error) {
    if (error instanceof UsageError) console.error(`usage: ${command.usage}`)
    else console.error(error instanceof Error ? error.message : error)
    return 1
  }
}

process.exitCode = await main(process.argv.slice(2))
