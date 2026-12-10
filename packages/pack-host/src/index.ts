/**
 * @openmathesis/pack-host: runs an imported pack's generators in a sandbox
 * (PLAN.md section 13; spec: docs/specs/pack-format.md).
 *
 * The pack's script runs in QuickJS compiled to WebAssembly. It sees nothing
 * of the host: no DOM, no network, no storage, no timers, no `console`, and
 * `Math.random` and the clock are switched off (generators get the seeded RNG
 * of the pack SDK, bundled into the script). One JSON string goes in, one
 * comes out (`guestDispatch`). Memory, stack and time per call are limited.
 * The same host runs in Node, so `omp validate --sandbox` tests a pack under
 * the conditions of the app.
 */
import type { Locale } from '@openmathesis/core'
import {
  readGuestReply,
  stableKey,
  type GuestRequest,
  type Messages,
  type RemoteMethod,
} from '@openmathesis/pack-sdk'
import {
  newQuickJSWASMModuleFromVariant,
  newVariant,
  type QuickJSContext,
  type QuickJSHandle,
  type QuickJSRuntime,
  type QuickJSWASMModule,
} from 'quickjs-emscripten-core'
import releaseSync from '@jitl/quickjs-wasmfile-release-sync'
import type { GeneratorRuntime } from './file.ts'

export * from './file.ts'

export interface SandboxLimits {
  /** Heap of the sandbox. */
  readonly memoryBytes: number
  readonly stackBytes: number
  /** Time for loading the script. */
  readonly loadMs: number
  /** Time for one call (generate, render, explain …). */
  readonly callMs: number
}

export const DEFAULT_LIMITS: SandboxLimits = {
  memoryBytes: 64 * 1024 * 1024,
  stackBytes: 512 * 1024,
  loadMs: 5000,
  callMs: 500,
}

/**
 * Loads QuickJS. `wasm` gives the module's bytes or URL where the default
 * lookup does not work (the app passes the URL its bundler gives the file).
 */
export function loadQuickJS(
  wasm?: { readonly url: string } | { readonly bytes: ArrayBuffer },
): Promise<QuickJSWASMModule> {
  const variant = !wasm
    ? releaseSync
    : 'url' in wasm
      ? newVariant(releaseSync, { wasmLocation: wasm.url })
      : newVariant(releaseSync, { wasmBinary: wasm.bytes })
  return newQuickJSWASMModuleFromVariant(variant)
}

/** Runs before the pack's script: what a generator must not use. */
const PRELUDE = `
(() => {
  const no = (what) => () => { throw new Error(what + ' is not available to packs: generators get a seeded rng') }
  Math.random = no('Math.random')
  const D = Date
  globalThis.Date = function () { throw new Error('Date is not available to packs') }
  globalThis.Date.now = no('Date.now')
  globalThis.Date.UTC = D.UTC
})()
`

export class SandboxError extends Error {}

/** One pack's script in its own QuickJS runtime. */
export class PackSandbox implements GeneratorRuntime {
  private readonly runtime: QuickJSRuntime
  private readonly vm: QuickJSContext
  private readonly entry: QuickJSHandle
  private deadline = 0
  private readonly cache = new Map<string, unknown>()
  private disposed = false
  private readonly now: () => number
  private readonly limits: SandboxLimits
  private readonly messages: Messages | undefined
  private readonly sent = new Set<Locale>()

  /**
   * Loads `code` (a script that sets `globalThis.__omp`, built by
   * `omp pack build`). `now` is the clock for the time limits. `messages` are
   * the file's message catalogs: the script does not carry them, so each
   * locale's catalog goes into the sandbox before the first request in it.
   */
  constructor(
    module: QuickJSWASMModule,
    code: string,
    now: () => number,
    limits: SandboxLimits = DEFAULT_LIMITS,
    messages?: Messages,
  ) {
    this.now = now
    this.limits = limits
    this.messages = messages
    this.runtime = module.newRuntime()
    this.runtime.setMemoryLimit(limits.memoryBytes)
    this.runtime.setMaxStackSize(limits.stackBytes)
    this.runtime.setInterruptHandler(() => this.now() > this.deadline)
    this.vm = this.runtime.newContext()
    try {
      this.deadline = now() + limits.loadMs
      this.run(PRELUDE, 'prelude.js')
      this.run(code, 'pack.js')
      const entry = this.vm.getProp(this.vm.global, '__omp')
      if (this.vm.typeof(entry) !== 'function') {
        entry.dispose()
        throw new SandboxError(
          'the pack script does not define __omp (build it with omp pack build)',
        )
      }
      this.entry = entry
    } catch (e) {
      this.vm.dispose()
      this.runtime.dispose()
      throw e instanceof SandboxError ? e : new SandboxError(message(e))
    }
  }

  private run(code: string, file: string) {
    const result = this.vm.evalCode(code, file)
    if (result.error) {
      const error: unknown = this.vm.dump(result.error)
      result.error.dispose()
      throw new SandboxError(message(error))
    }
    result.value.dispose()
  }

  /** One request to the pack's dispatcher; throws the pack's error. */
  request(request: GuestRequest): unknown {
    if (this.disposed) throw new SandboxError('the sandbox is closed')
    const vm = this.vm
    if (request.locale) this.sendMessages(request.locale)
    this.deadline = this.now() + this.limits.callMs
    const arg = vm.newString(JSON.stringify(request))
    const result = vm.callFunction(this.entry, vm.undefined, arg)
    arg.dispose()
    if (result.error) {
      const error: unknown = vm.dump(result.error)
      result.error.dispose()
      throw new SandboxError(message(error))
    }
    const reply = vm.typeof(result.value) === 'string' ? vm.getString(result.value) : ''
    result.value.dispose()
    if (!reply) throw new SandboxError('the pack returned no reply')
    return readGuestReply(reply)
  }

  /** One locale's catalog into `globalThis.__ompMessages` (read by `guestDispatch`). */
  private sendMessages(locale: Locale) {
    const catalog = this.messages?.[locale]
    if (!catalog || this.sent.has(locale)) return
    this.sent.add(locale)
    this.deadline = this.now() + this.limits.loadMs
    const text = this.vm.newString(JSON.stringify(catalog))
    this.vm.setProp(this.vm.global, '__ompCatalog', text)
    text.dispose()
    this.run(
      `(globalThis.__ompMessages ??= {})[${JSON.stringify(locale)}] = JSON.parse(globalThis.__ompCatalog); delete globalThis.__ompCatalog`,
      'messages.js',
    )
  }

  generate(generator: string, level: number, seed: string): unknown {
    return this.request({ generator, method: 'generate', level, seed })
  }

  call(generator: string, method: RemoteMethod, data: unknown, locale: Locale, arg?: unknown) {
    const key = `${generator}|${method}|${locale}|${String(arg)}|${stableKey(data)}`
    if (this.cache.has(key)) return this.cache.get(key)
    const value = this.request({ generator, method, data, locale, arg })
    if (this.cache.size > 2000) this.cache.clear()
    this.cache.set(key, value)
    return value
  }

  dispose() {
    if (this.disposed) return
    this.disposed = true
    this.entry.dispose()
    this.vm.dispose()
    this.runtime.dispose()
  }
}

function message(e: unknown): string {
  if (e instanceof Error) return e.message
  if (typeof e === 'object' && e !== null && 'message' in e) {
    const m = e.message
    if (typeof m === 'string') return m
  }
  if (typeof e === 'string') return e
  return JSON.stringify(e)
}
