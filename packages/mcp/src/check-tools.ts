/** Tools to check a pack: validate, samples, preview, and building its file. */
import { LOCALES } from '@openmathesis/core'
import type { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js'
import { z } from 'zod'
import { guard, runJob, type Workspace } from './workspace.ts'

export function registerCheckTools(server: McpServer, { root, inRoot }: Workspace): void {
  server.registerTool(
    'validate_pack',
    {
      title: 'Validate a pack',
      description:
        'Runs the validator (omp validate): structure, every generator for many seeds in five ' +
        'languages, answers, mistakes, steps, texts, lessons, theory notes. Fix every ERROR.',
      inputSchema: {
        dir: z.string(),
        topic: z.string().optional(),
        seeds: z.number().int().min(1).max(500).default(50),
        sandbox: z
          .boolean()
          .default(false)
          .describe('Run the generators in the sandbox, as on a device'),
      },
    },
    guard((a) => runJob('validate', { ...a, dir: inRoot(a.dir), root })),
  )

  server.registerTool(
    'sample_problems',
    {
      title: 'Sample problems',
      description:
        'Shows generated problems as a student would get them: prompt, spoken text, pictures, ' +
        'answer, typical mistakes with feedback, hints and the steps. Read them critically.',
      inputSchema: {
        dir: z.string(),
        generator: z.string(),
        levels: z.array(z.number().int()).optional(),
        count: z.number().int().min(1).max(10).default(3),
        locale: z.enum([...LOCALES, 'all']).default('de-CH'),
      },
    },
    guard((a) => runJob('sample', { ...a, dir: inRoot(a.dir), root })),
  )

  server.registerTool(
    'render_preview',
    {
      title: 'Preview one problem as data',
      description:
        'The exact prompt (with scenes), answer spec, mistakes and steps of one instance as JSON, ' +
        'the way the app receives them.',
      inputSchema: {
        dir: z.string(),
        generator: z.string(),
        level: z.number().int().default(0),
        seed: z.string().default('preview'),
        locale: z.enum(LOCALES).default('de-CH'),
      },
    },
    guard((a) => runJob('preview', { ...a, dir: inRoot(a.dir), root })),
  )

  server.registerTool(
    'build_pack',
    {
      title: 'Build the pack file',
      description:
        'Builds <id>-<version>.ompack in the pack folder, checks its structure and runs every ' +
        'generator in the sandbox. This file is what a teacher loads in the app.',
      inputSchema: {
        dir: z.string(),
        pregen: z
          .number()
          .int()
          .min(1)
          .max(200)
          .optional()
          .describe('Also pre-generate instances per level'),
      },
    },
    guard((a) => runJob('build', { ...a, dir: inRoot(a.dir), root })),
  )
}
