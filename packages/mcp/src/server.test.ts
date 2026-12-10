/**
 * The MCP server end to end (phase 8 done-when): an agent client builds the
 * example pack (docs/examples/pack-zeitspannen) from nothing through the
 * tools only, validates and builds it, and makes a theme. Also: every path
 * stays inside the root, and every documentation resource can be read.
 */
import { checkPackFile } from '@openmathesis/pack-host/file'
import { existsSync, mkdtempSync, readdirSync, readFileSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { afterAll, beforeAll, describe, expect, it } from 'vitest'
import { Client } from '@modelcontextprotocol/sdk/client/index.js'
import { InMemoryTransport } from '@modelcontextprotocol/sdk/inMemory.js'
import { loadPack } from '@openmathesis/pack-cli'
import { createServer } from './server.ts'

const EXAMPLE = fileURLToPath(new URL('../../../docs/examples/pack-zeitspannen', import.meta.url))
const TOPIC = join(EXAMPLE, 'topics/zeit-spannen')
const THEME = fileURLToPath(new URL('../../../docs/examples/theme-tennis', import.meta.url))

const L = (de: string, fr: string, it: string, en: string, rm: string) => ({
  'de-CH': de,
  'fr-CH': fr,
  'it-CH': it,
  en,
  rm,
})

let root: string
let client: Client

async function call(name: string, args: Record<string, unknown>): Promise<string> {
  const r = (await client.callTool({ name, arguments: args })) as {
    content: { type: string; text: string }[]
    isError?: boolean
  }
  const out = r.content.map((c) => c.text).join('\n')
  if (r.isError) throw new Error(`${name}: ${out}`)
  return out
}

beforeAll(async () => {
  root = mkdtempSync(join(tmpdir(), 'omp-mcp-'))
  const [a, b] = InMemoryTransport.createLinkedPair()
  await createServer({ root }).connect(a)
  client = new Client({ name: 'test', version: '1' })
  await client.connect(b)
})

afterAll(async () => {
  await client.close()
  rmSync(root, { recursive: true, force: true })
})

describe('MCP server', () => {
  it('serves every documentation resource', async () => {
    const { resources } = await client.listResources()
    expect(resources.length).toBeGreaterThan(5)
    for (const r of resources) {
      const { contents } = await client.readResource({ uri: r.uri })
      expect(
        contents[0] && 'text' in contents[0] ? contents[0].text.length : 0,
        r.uri,
      ).toBeGreaterThan(50)
    }
  }, 20_000) // one request per document; the docs keep growing

  it('refuses paths outside the root', async () => {
    await expect(call('read_file', { path: '../../etc/passwd' })).rejects.toThrow(
      /outside the working folder/,
    )
  })

  it('builds the example pack through the tools alone', { timeout: 300_000 }, async () => {
    const read = (f: string) => readFileSync(join(TOPIC, f), 'utf8')
    const dir = 'zeit'
    const names = L('Zeitspannen', 'Les durées', 'Le durate', 'Time spans', 'Duradas')
    await call('create_pack', {
      dir,
      id: 'zeitspannen',
      extends: 'math-ch',
      author: 'Test',
      license: 'CC0-1.0',
      names,
    })
    await call('add_topic', {
      dir,
      id: 'zeit.spannen',
      area: 'quantities',
      icon: 'clock',
      years: [3, 4],
      lp21: ['MA.3.A.1.c', 'MA.3.A.1.d'],
      names,
    })
    await call('write_theory', { dir, topic: 'zeit.spannen', markdown: read('theory.md') })
    await call('add_skill', {
      dir,
      id: 'zeit.hmin',
      topic: 'zeit.spannen',
      year: 3.7,
      tier: 'basic',
      kind: 'procedure',
      prerequisites: ['num.mul.tens', 'num.add100.cross'],
      names: L(
        'Stunden und Minuten in Minuten',
        'Heures et minutes en minutes',
        'Ore e minuti in minuti',
        'Hours and minutes into minutes',
        'Uras e minutas en minutas',
      ),
    })
    await call('add_skill', {
      dir,
      id: 'zeit.spanne',
      topic: 'zeit.spannen',
      year: 3.8,
      tier: 'basic',
      kind: 'procedure',
      prerequisites: ['num.missing100', 'num.sub100.cross'],
      names: L(
        'Zeitspanne zwischen zwei Uhrzeiten',
        'Durée entre deux heures',
        'Durata tra due orari',
        'Time span between two clock times',
        'Durada tranter duas uras',
      ),
    })
    await call('scaffold_topic', { dir, topic: 'zeit.spannen' })
    await call('write_generator', { dir, topic: 'zeit.spannen', source: read('generators.ts') })
    await call('write_message', { dir, topic: 'zeit.spannen', source: read('messages.ts') })
    await call('write_lesson', { dir, topic: 'zeit.spannen', source: read('lessons.ts') })
    await call('write_summary', { dir, topic: 'zeit.spannen', source: read('summary.ts') })
    await call('write_use', { dir, topic: 'zeit.spannen', source: read('uses.ts') })

    const report = await call('validate_pack', { dir, seeds: 20 })
    expect(report).toMatch(/0 errors/)

    const sample = await call('sample_problems', {
      dir,
      generator: 'zeit.spanne.basic',
      levels: [1],
      count: 1,
      locale: 'fr-CH',
    })
    expect(sample).toMatch(/min/)

    await call('build_pack', { dir })
    const file = readdirSync(join(root, dir)).find((f) => f.endsWith('.ompack'))
    expect(file).toBeDefined()
    const text = readFileSync(join(root, dir, file!), 'utf8')
    const pack = JSON.parse(text) as { id: string; skills: unknown[]; code?: string }
    expect(pack.id).toBe('zeitspannen')
    expect(pack.skills).toHaveLength(2)
    expect(pack.code).toBeTruthy()
    const math = await loadPack(fileURLToPath(new URL('../../../packs/math-ch', import.meta.url)))
    expect(checkPackFile(pack, [math], text.length).filter((i) => i.level === 'error')).toEqual([])
  })

  it('makes a theme (the tennis example)', async () => {
    const theme = JSON.parse(readFileSync(join(THEME, 'theme.json'), 'utf8')) as Record<
      string,
      unknown
    >
    delete theme.files
    const svgs = Object.fromEntries(
      readdirSync(THEME)
        .filter((f) => f.endsWith('.svg'))
        .map((f) => [f, readFileSync(join(THEME, f), 'utf8')]),
    )
    const out = await call('create_theme', { dir: 'tennis', theme, svgs })
    expect(out).toMatch(/Built/)
    expect(existsSync(join(root, 'tennis', `${String(theme.id)}.theme.json`))).toBe(true)
  })
})
