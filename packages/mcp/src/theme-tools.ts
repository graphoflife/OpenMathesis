/** The tool for themes. */
import { mkdirSync, writeFileSync } from 'node:fs'
import { basename, join, relative } from 'node:path'
import { buildTheme } from '@openmathesis/pack-cli'
import type { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js'
import { z } from 'zod'
import { fail, guard, text, type Workspace } from './workspace.ts'

export function registerThemeTools(server: McpServer, { root, inRoot }: Workspace): void {
  server.registerTool(
    'create_theme',
    {
      title: 'Create or update a theme',
      description:
        'Writes a theme folder (theme.json and SVG pictures), validates it (contrast, licence, ' +
        'SVG) and builds <id>.theme.json when there are no errors. Format: omp://docs/spec-theme-pack.',
      inputSchema: {
        dir: z.string(),
        theme: z.record(z.string(), z.unknown()).describe('theme.json without "files"'),
        svgs: z.record(z.string(), z.string()).default({}).describe('file name → SVG text'),
      },
    },
    guard((a) => {
      const dir = inRoot(a.dir)
      mkdirSync(dir, { recursive: true })
      writeFileSync(join(dir, 'theme.json'), `${JSON.stringify(a.theme, null, 2)}\n`)
      for (const [name, svg] of Object.entries(a.svgs)) {
        if (basename(name) !== name || !name.endsWith('.svg'))
          throw new Error(`bad file name ${name}`)
        writeFileSync(join(dir, name), svg)
      }
      const { report, json } = buildTheme(dir)
      const lines = report.issues.map(
        (i) =>
          `${i.level === 'error' ? 'ERROR' : 'warn '} ${i.code}${i.where ? ` (${i.where})` : ''}: ${i.message}`,
      )
      if (!json) return fail(['Not built:', ...lines].join('\n'))
      const id = (report.theme as { id: string }).id
      const out = join(dir, `${id}.theme.json`)
      writeFileSync(out, json)
      return text([`Built ${relative(root, out)}.`, ...lines].join('\n'))
    }),
  )
}
