/**
 * Running a built pack file the way the app does: its generators in the
 * QuickJS sandbox (`@openmathesis/pack-host`) or from its pre-generated
 * instances. Used by `omp validate --sandbox`, `omp pack check` and the MCP
 * server.
 */
import { performance } from 'node:perf_hooks'
import { DEFAULT_LIMITS, loadQuickJS, PackSandbox } from '@openmathesis/pack-host'
import { type PackDef, type PackFile } from '@openmathesis/pack-sdk'
import { packFromFile, pregenRuntime, type GeneratorRuntime } from '@openmathesis/pack-host'

export interface HostedPack {
  readonly pack: PackDef
  dispose(): void
}

/** The file as a `PackDef` whose generators run like on a device: code in the sandbox, else pregen. */
export async function hostPack(file: PackFile): Promise<HostedPack> {
  let runtime: GeneratorRuntime
  let dispose = () => {}
  if (file.code) {
    const sandbox = new PackSandbox(
      await loadQuickJS(),
      file.code,
      () => performance.now(),
      DEFAULT_LIMITS,
      file.messages,
    )
    runtime = sandbox
    dispose = () => sandbox.dispose()
  } else if (file.pregen) {
    runtime = pregenRuntime(file.pregen)
  } else {
    runtime = {
      generate: () => {
        throw new Error('the pack has no generator code')
      },
      call: () => {
        throw new Error('the pack has no generator code')
      },
    }
  }
  return { pack: packFromFile(file, runtime), dispose }
}
