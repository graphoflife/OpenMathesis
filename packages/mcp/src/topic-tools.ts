/** Tools for one topic: its theory note, the skeleton of its code, and its files. */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { basename, join } from 'node:path'
import { parseTheoryNote, topicDir } from '@openmathesis/pack-cli'
import type { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js'
import { z } from 'zod'
import { guard, runJob, text, type Workspace } from './workspace.ts'

/** The code files of a topic, in the order they are written. */
export const TOPIC_FILES = [
  'generators.ts',
  'messages.ts',
  'lessons.ts',
  'summary.ts',
  'uses.ts',
] as const

export function registerTopicTools(server: McpServer, { root, inRoot }: Workspace): void {
  server.registerTool(
    'write_theory',
    {
      title: 'Write a theory note',
      description:
        "Writes the topic's theory note (topics/<folder>/theory.md) in the format of " +
        'omp://docs/theory-template, and reports format problems. Write it before the code.',
      inputSchema: { dir: z.string(), topic: z.string(), markdown: z.string() },
    },
    guard((a) => {
      const folder = topicDir(inRoot(a.dir), a.topic)
      mkdirSync(folder, { recursive: true })
      writeFileSync(join(folder, 'theory.md'), a.markdown)
      const note = parseTheoryNote(a.markdown)
      return text(
        note.problems.length
          ? `Written, with problems:\n${note.problems.join('\n')}`
          : `Written ${basename(folder)}/theory.md (${note.tags.length} misconception tags).`,
      )
    }),
  )

  server.registerTool(
    'scaffold_topic',
    {
      title: 'Write the skeleton of a topic',
      description:
        "Writes the topic's code files (generators, messages, lessons, summary, uses) as a " +
        'skeleton that loads; every placeholder starts with TODO and fails validation until ' +
        'replaced. Needs the topic, its skills and its theory note. Returns the files.',
      inputSchema: { dir: z.string(), topic: z.string() },
    },
    guard((a) => runJob('scaffold', { ...a, dir: inRoot(a.dir), root })),
  )

  const writeTopicFile = (file: (typeof TOPIC_FILES)[number], what: string) =>
    server.registerTool(
      `write_${file.replace('.ts', '').replace(/s$/, '')}`,
      {
        title: `Write ${file}`,
        description: `Replaces topics/<folder>/${file} of a topic (${what}). TypeScript using only @openmathesis/core and @openmathesis/pack-sdk.`,
        inputSchema: { dir: z.string(), topic: z.string(), source: z.string() },
      },
      guard((a) => {
        const folder = topicDir(inRoot(a.dir), a.topic)
        if (!existsSync(join(folder, 'content.ts'))) throw new Error('scaffold_topic first')
        if (/\bimport\b[^;]*from\s+['"](?!@openmathesis\/(core|pack-sdk)['"]|\.\/)/.test(a.source))
          throw new Error(
            'only @openmathesis/core, @openmathesis/pack-sdk and ./ files may be imported',
          )
        writeFileSync(join(folder, file), a.source)
        return text(
          `Wrote ${basename(folder)}/${file}. Check it with validate_pack (topic ${a.topic}).`,
        )
      }),
    )
  writeTopicFile('generators.ts', 'the generators: generate, answer, bugs, render, explain, hints')
  writeTopicFile('messages.ts', 'every text in five languages')
  writeTopicFile('lessons.ts', 'the lessons, at least one per skill')
  writeTopicFile('summary.ts', 'the theory to look at')
  writeTopicFile('uses.ts', 'the "Wozu?" cards')

  server.registerTool(
    'read_file',
    {
      title: 'Read a file of a pack',
      description: 'Reads a text file inside the working folder (to review your own work).',
      inputSchema: { path: z.string() },
    },
    guard((a) => text(readFileSync(inRoot(a.path), 'utf8'))),
  )
}
