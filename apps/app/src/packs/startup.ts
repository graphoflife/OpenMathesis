/**
 * Starting the imported content packs before the app's screens load: read
 * them from the database, start each one's generators (sandbox or pregen) and
 * register them (content.ts). A pack that fails to start is listed with its
 * error and left out, so one broken pack never stops the app.
 */
import { type PackDef } from '@openmathesis/pack-sdk'
import { packFromFile } from '@openmathesis/pack-host/file'
import { registerImportedPacks, type ImportedPackInfo } from '../content.ts'
import type { PackRecord } from '../data/model.ts'
import { runtimeFor } from './runtime.ts'

export function packInfo(record: Pick<PackRecord, 'file'>, error?: string): ImportedPackInfo {
  const f = record.file
  return {
    id: f.id,
    version: f.version,
    names: f.names,
    subject: f.subject,
    license: f.license,
    ...(f.author ? { author: f.author } : {}),
    hasCode: typeof f.code === 'string',
    topics: f.topics.length,
    skills: f.skills.length,
    ...(error ? { error } : {}),
  }
}

export async function startImportedPacks(records: readonly PackRecord[]): Promise<void> {
  const packs: PackDef[] = []
  const about: ImportedPackInfo[] = []
  for (const record of records.toSorted((a, b) => a.installedAt - b.installedAt)) {
    try {
      packs.push(packFromFile(record.file, await runtimeFor(record.file)))
      about.push(packInfo(record))
    } catch (e) {
      about.push(packInfo(record, e instanceof Error ? e.message : String(e)))
    }
  }
  registerImportedPacks(packs, about)
}
