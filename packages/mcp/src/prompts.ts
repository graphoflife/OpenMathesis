/** Ready-made tasks: a new chapter, a new theme. */
import type { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js'
import { z } from 'zod'

export function registerPrompts(server: McpServer): void {
  server.registerPrompt(
    'new-chapter',
    {
      title: 'A new mathematics chapter',
      description: 'Write a chapter (one topic with its skills) as a pack that extends math-ch',
      argsSchema: {
        subject: z.string().describe('What the chapter is about, e.g. "Rechnen mit Zeitspannen"'),
        years: z.string().describe('School years, e.g. "4–5"'),
        dir: z.string().describe('Folder for the pack'),
      },
    },
    (a) => ({
      messages: [
        {
          role: 'user',
          content: {
            type: 'text',
            text: [
              `Write an OpenMathesis content pack in the folder "${a.dir}" with one new mathematics topic: ${a.subject}, for school years ${a.years}.`,
              'Work in this order, and do not skip a step:',
              '1. Read omp://docs/guide-packs, omp://docs/theory-template, omp://docs/spec-problem-contract and omp://examples/topic. Look at omp://math/skills to find prerequisites and to avoid duplicating an existing topic.',
              '2. create_pack with extends "math-ch"; add_topic (area: one of math-ch\'s areas); write_theory — the full theory note — before any code; add_skill for each skill in the note.',
              '3. scaffold_topic, then replace every TODO with write_generator, write_message, write_lesson, write_summary and write_use. Five languages, Swiss spelling (never ß), French spacing rules.',
              '4. validate_pack until there are no errors; sample_problems in de-CH and one other language and read them as a teacher would; fix what reads badly.',
              '5. build_pack. Report the file name and anything you were unsure about.',
            ].join('\n'),
          },
        },
      ],
    }),
  )

  server.registerPrompt(
    'new-theme',
    {
      title: 'A new theme',
      description: 'Make a theme pack "in the style of" something',
      argsSchema: {
        style: z.string().describe('e.g. "a clay tennis court", "autumn forest"'),
        dir: z.string(),
      },
    },
    (a) => ({
      messages: [
        {
          role: 'user',
          content: {
            type: 'text',
            text: [
              `Make an OpenMathesis theme "in the style of" ${a.style}, in the folder "${a.dir}".`,
              'Read omp://docs/guide-themes, omp://docs/spec-theme-pack and omp://examples/theme-tennis first.',
              'Draw every picture yourself as simple flat SVG; no logos, characters or copied artwork. Names in five languages. Licence CC0-1.0.',
              'Call create_theme and fix every reported problem (usually contrast) until it builds.',
            ].join('\n'),
          },
        },
      ],
    }),
  )
}
