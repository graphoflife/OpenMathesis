import { fileURLToPath } from 'node:url'
import { performance } from 'node:perf_hooks'
import { DEFAULT_LIMITS, PackSandbox, loadQuickJS } from '@openmathesis/pack-host'
import {
  generateInstance,
  stableKey,
  createToolkit,
  type PackDef,
  type PackFile,
} from '@openmathesis/pack-sdk'
import { checkPackFile, packFromFile, pregenRuntime } from '@openmathesis/pack-host'
import { beforeAll, describe, expect, it } from 'vitest'
import { buildPackFile, emptyCatalogs } from './build.ts'
import { loadPack } from './load.ts'

const MATH = fileURLToPath(new URL('../../../packs/math-ch', import.meta.url))

describe('omp pack build', () => {
  let file: PackFile
  let pack: PackDef
  beforeAll(async () => {
    file = await buildPackFile(MATH)
    pack = await loadPack(MATH)
  }, 120_000)

  it('writes a file that passes the structure check', () => {
    const text = JSON.stringify(file)
    expect(
      checkPackFile(JSON.parse(text), [], text.length).filter((i) => i.level === 'error'),
    ).toEqual([])
    expect(file.lessons.length).toBe(pack.lessons.length)
    expect(file.lessons[0]!.cards.rm.length).toBeGreaterThan(0)
    expect(Object.keys(file.theory ?? {}).length).toBeGreaterThan(10)
  })

  it('carries the messages once: as data, not in the script', () => {
    expect(JSON.stringify(file.messages)).toContain('Dreiecksprisma')
    expect(file.code).not.toContain('Dreiecksprisma')
  })

  it('a messages module keeps its export names, as empty catalogs', () => {
    const code = emptyCatalogs(
      "const A = 'x'\nexport const messages = { en: { a: A } }\nexport function unitName() {}",
      'messages.ts',
    )
    expect(code).toContain('export const messages = {"de-CH":{}')
    expect(code).toContain('export function unitName()')
    expect(() => emptyCatalogs('export { a }', 'messages.ts')).toThrow()
  })

  it('the sandboxed generators give the same instances, prompts and steps', async () => {
    const quickjs = await loadQuickJS()
    const sandbox = new PackSandbox(
      quickjs,
      file.code!,
      () => performance.now(),
      DEFAULT_LIMITS,
      file.messages,
    )
    const remote = packFromFile(file, sandbox)
    const t = createToolkit('fr-CH', pack.messages)
    for (const gen of pack.generators.filter((_, i) => i % 7 === 0)) {
      const twin = remote.generators.find((g) => g.id === gen.id)!
      for (let level = 0; level < gen.levels.length; level++) {
        const a = generateInstance(gen, level, 'x1')
        const b = generateInstance(twin, level, 'x1')
        expect(stableKey(b.data)).toBe(stableKey(a.data))
        expect(twin.render(b.data, t)).toEqual(gen.render(a.data, t))
        expect(twin.explain(b.data, t)).toEqual(gen.explain(a.data, t))
        expect(twin.answer(b.data)).toEqual(gen.answer(a.data))
      }
    }
    sandbox.dispose()
  }, 120_000)

  it('the sandbox has no clock, no Math.random and a time limit', async () => {
    const quickjs = await loadQuickJS()
    const probe = (body: string) =>
      new PackSandbox(quickjs, `globalThis.__omp = (r) => { ${body} }`, () => performance.now(), {
        memoryBytes: 8 << 20,
        stackBytes: 256 << 10,
        loadMs: 1000,
        callMs: 100,
      })
    const call = (s: PackSandbox) => s.request({ generator: 'g', method: 'generate' })
    expect(() => call(probe('return JSON.stringify({ ok: Math.random() })'))).toThrow(/Math.random/)
    expect(() => call(probe('return JSON.stringify({ ok: Date.now() })'))).toThrow(/Date/)
    expect(() => call(probe('while (true) {}'))).toThrow(/interrupted/i)
    expect(() =>
      call(probe('return JSON.stringify({ ok: typeof fetch + typeof require })')),
    ).not.toThrow()
    expect(call(probe('return JSON.stringify({ ok: typeof fetch + typeof require })'))).toBe(
      'undefinedundefined',
    )
  })

  it('pre-generated instances work without running code', async () => {
    const small = { ...pack, generators: pack.generators.slice(0, 3) }
    const { pregenerate } = await import('@openmathesis/pack-host')
    const pregen = pregenerate(small, 5)
    const remote = packFromFile(
      { ...file, generators: file.generators.slice(0, 3), pregen },
      pregenRuntime(pregen),
    )
    const t = createToolkit('de-CH', pack.messages)
    for (const gen of remote.generators) {
      const inst = generateInstance(gen, 0, 'abc')
      const prompt = gen.render(inst.data, t)
      expect(prompt.text.length).toBeGreaterThan(0)
      expect(gen.explain(inst.data, t).length).toBeGreaterThan(0)
    }
  })
})
