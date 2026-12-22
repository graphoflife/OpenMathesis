/** Tools for the pack itself: its folder, areas, topics and skills (src/pack.json). */
import { LOCALES, type Locale } from '@openmathesis/core'
import { readPackJson, runInit, topicDir, writePackJson } from '@openmathesis/pack-cli'
import {
  AREA_ID,
  DOTTED_ID,
  PACK_ID,
  PACK_LICENSES,
  SKILL_KINDS,
  TIERS,
  TOPIC_ICONS,
} from '@openmathesis/pack-sdk'
import type { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js'
import { z } from 'zod'
import { guard, text, type Workspace } from './workspace.ts'

const Localized = z
  .object(
    Object.fromEntries(LOCALES.map((l) => [l, z.string().min(1)])) as Record<Locale, z.ZodString>,
  )
  .describe('The same text in de-CH, fr-CH, it-CH, en and rm (Swiss spelling: never ß)')

export function registerPackTools(server: McpServer, { inRoot }: Workspace): void {
  server.registerTool(
    'create_pack',
    {
      title: 'Create a pack folder',
      description:
        'Creates a new content pack folder (like `omp init`). Use extends "math-ch" for a ' +
        'mathematics chapter: its areas and skills can then be used as areas and prerequisites.',
      inputSchema: {
        dir: z.string().describe('Folder to create, relative to the working folder'),
        id: z.string().regex(PACK_ID),
        names: Localized,
        subject: z.string().default('math'),
        extends: z.enum(['math-ch']).optional(),
        license: z.enum(PACK_LICENSES).default('CC0-1.0'),
        author: z.string().optional(),
      },
    },
    guard(async (a) => {
      const dir = inRoot(a.dir)
      const files = await runInit(dir, {
        id: a.id,
        subject: a.subject,
        names: a.names,
        license: a.license,
        ...(a.author ? { author: a.author } : {}),
        extends: a.extends,
      })
      return text(
        `Created ${files.join(', ')} in ${a.dir}. Next: add_topic, then write_theory for it, ` +
          'then add_skill, scaffold_topic and the write_* tools. Read omp://docs/guide-packs first.',
      )
    }),
  )

  server.registerTool(
    'add_area',
    {
      title: 'Add an area',
      description:
        'Adds an area (a large part of a subject, an LP21 area) to the pack. Not needed when extending math-ch.',
      inputSchema: {
        dir: z.string(),
        id: z.string().regex(AREA_ID),
        code: z.string().describe('LP21 code, e.g. "MA.1"'),
        icon: z.string().default('area-numbers'),
        names: Localized,
      },
    },
    guard((a) => {
      const dir = inRoot(a.dir)
      const json = readPackJson(dir)
      if (json.areas.some((x) => x.id === a.id)) throw new Error(`area ${a.id} exists`)
      json.areas.push({ id: a.id, code: a.code, icon: a.icon, names: a.names })
      writePackJson(dir, json)
      return text(`Added area ${a.id}.`)
    }),
  )

  server.registerTool(
    'add_topic',
    {
      title: 'Add a topic',
      description:
        'Adds a topic (a unit a teacher would name, 2–8 skills) to src/pack.json. Write its ' +
        'theory note next (write_theory), before any code.',
      inputSchema: {
        dir: z.string(),
        id: z.string().regex(DOTTED_ID),
        area: z.string().describe('An area of this pack or of math-ch (numbers, shapes, measures)'),
        names: Localized,
        icon: z.enum(TOPIC_ICONS),
        years: z.tuple([z.number(), z.number()]),
        lp21: z.array(z.string()).optional(),
      },
    },
    guard((a) => {
      const dir = inRoot(a.dir)
      const json = readPackJson(dir)
      if (json.topics.some((t) => t.id === a.id)) throw new Error(`topic ${a.id} exists`)
      json.topics.push({
        id: a.id,
        area: a.area,
        names: a.names,
        icon: a.icon,
        years: a.years,
        skills: [],
        ...(a.lp21 ? { lp21: a.lp21 } : {}),
      })
      writePackJson(dir, json)
      return text(`Added topic ${a.id}. Next: write_theory (${topicDir('', a.id)}/theory.md).`)
    }),
  )

  server.registerTool(
    'add_skill',
    {
      title: 'Add a skill',
      description:
        'Adds a skill to a topic. The index is assigned automatically. Prerequisites may be ' +
        'skills of this pack or of math-ch (see omp://math/skills).',
      inputSchema: {
        dir: z.string(),
        id: z.string().regex(DOTTED_ID),
        topic: z.string(),
        names: Localized,
        year: z.number().min(1).max(13.9),
        tier: z.enum(TIERS),
        kind: z.enum(SKILL_KINDS),
        prerequisites: z.array(z.string()).default([]),
        lp21: z.array(z.string()).optional(),
      },
    },
    guard((a) => {
      const dir = inRoot(a.dir)
      const json = readPackJson(dir)
      const topic = json.topics.find((t) => t.id === a.topic)
      if (!topic) throw new Error(`unknown topic ${a.topic}; add_topic first`)
      if (json.skills.some((s) => s.id === a.id)) throw new Error(`skill ${a.id} exists`)
      const index = json.skills.reduce((m, s) => Math.max(m, s.index + 1), 0)
      json.skills.push({
        id: a.id,
        index,
        topic: a.topic,
        names: a.names,
        year: a.year,
        tier: a.tier,
        kind: a.kind,
        prerequisites: a.prerequisites,
        ...(a.lp21 ? { lp21: a.lp21 } : {}),
      })
      json.topics = json.topics.map((t) =>
        t.id === a.topic ? { ...t, skills: [...t.skills, a.id] } : t,
      )
      writePackJson(dir, json)
      return text(`Added skill ${a.id} (index ${index}) to ${a.topic}.`)
    }),
  )
}
