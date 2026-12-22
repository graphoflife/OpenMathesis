/** `omp outline`: the generators' and decks' outline, so the app starts without them. */
import { writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { parseArgs } from 'node:util'
import { outlineOf, type DeckOutline, type GeneratorOutline } from '@openmathesis/pack-sdk'
import { loadPack } from '../load.ts'
import { type Command, UsageError } from './command.ts'

/** The TS module `omp outline` writes (`pnpm outline` formats it with prettier). */
export function outlineModule(
  generators: readonly GeneratorOutline[],
  decks?: readonly DeckOutline[],
  lessons?: readonly string[],
): string {
  return [
    '/**',
    ' * The outline of every generator (levels, answer format), so the app starts without loading them.',
    ...(decks
      ? [' * And the card ids of every deck, for the overview pages (cards collected).']
      : []),
    ...(lessons ? [' * And the skills with a lesson, shown before their first item.'] : []),
    ' * Written by `pnpm outline`; do not edit. test/outline.test.ts checks it against the generators.',
    ' */',
    `import type { ${decks ? 'DeckOutline, ' : ''}GeneratorOutline } from '@openmathesis/pack-sdk'`,
    '',
    `export const GENERATOR_OUTLINE: readonly GeneratorOutline[] = ${JSON.stringify(generators, null, 2)}`,
    ...(decks
      ? [
          '',
          `export const DECK_OUTLINE: readonly DeckOutline[] = ${JSON.stringify(decks, null, 2)}`,
        ]
      : []),
    ...(lessons
      ? ['', `export const LESSON_SKILLS: readonly string[] = ${JSON.stringify(lessons, null, 2)}`]
      : []),
    '',
  ].join('\n')
}

export const outlineCommand: Command = {
  usage: 'omp outline <pack-dir> [--out <file.ts>] | omp outline <pack-dir> …',
  async run(args) {
    const { values, positionals } = parseArgs({
      args,
      allowPositionals: true,
      options: { out: { type: 'string' } },
    })
    if (positionals.length === 0 || (values.out && positionals.length > 1)) throw new UsageError()
    for (const dir of positionals) {
      const out = values.out ?? join(dir, 'src', 'outline-generators.ts')
      const { generators, decks, lessons } = outlineOf(await loadPack(dir))
      writeFileSync(out, outlineModule(generators, decks, lessons))
      console.log(`Wrote ${out} (${generators.length} generators)`)
    }
    return 0
  },
}
