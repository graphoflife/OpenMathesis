/**
 * Where an imported pack's generators run on this device (PLAN.md section 13):
 * its script in the QuickJS sandbox, loaded only when a pack with code is
 * installed, or its pre-generated instances.
 */
import type { PackFile } from '@openmathesis/pack-sdk'
import { type GeneratorRuntime, pregenRuntime } from '@openmathesis/pack-host/file'
import type * as HostApi from '@openmathesis/pack-host'
import wasmUrl from '@jitl/quickjs-wasmfile-release-sync/wasm?url'

type Host = typeof HostApi
let host: Promise<{ api: Host; module: Awaited<ReturnType<Host['loadQuickJS']>> }> | undefined

function quickjs() {
  host ??= import('@openmathesis/pack-host').then(async (api) => ({
    api,
    module: await api.loadQuickJS({ url: wasmUrl }),
  }))
  return host
}

/** A runtime for the file's generators; throws when the script does not load. */
export async function runtimeFor(file: PackFile): Promise<GeneratorRuntime> {
  if (file.code) {
    const { api, module } = await quickjs()
    return new api.PackSandbox(
      module,
      file.code,
      () => performance.now(),
      api.DEFAULT_LIMITS,
      file.messages,
    )
  }
  if (file.pregen) return pregenRuntime(file.pregen)
  return {
    generate: () => {
      throw new Error('this pack has no generators')
    },
    call: () => {
      throw new Error('this pack has no generators')
    },
  }
}
