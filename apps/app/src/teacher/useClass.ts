/**
 * A class from the teacher's database with its students and their exports. Both hooks follow the
 * database (`useLiveQuery`): a scan, delete or rename shows without a reload.
 */
import type { ScannedStudent } from '@openmathesis/engine'
import type { ClassRecord } from '../data/model.ts'
import { useApp } from '../data/StoreProvider.tsx'
import { useLiveQuery } from '../data/useQuery.ts'

export interface ClassHandle {
  readonly status: 'loading' | 'ready' | 'missing'
  readonly record?: ClassRecord
  readonly students: readonly ScannedStudent[]
}

export function useClass(id: string): ClassHandle {
  const classes = useApp((s) => s.classes)
  const classStudents = useApp((s) => s.classStudents)
  const loaded = useLiveQuery(`class:${id}`, async () => {
    const [list, students] = await Promise.all([classes(), classStudents(id)])
    return { record: list.find((c) => c.id === id), students }
  })
  if (!loaded) return { status: 'loading', students: [] }
  const { record, students } = loaded
  return record ? { status: 'ready', record, students } : { status: 'missing', students: [] }
}

/** All classes with the number of students in each. */
export function useClasses() {
  const classes = useApp((s) => s.classes)
  const classStudents = useApp((s) => s.classStudents)
  const list = useLiveQuery('classes', async () => {
    const records = await classes()
    const counts = await Promise.all(records.map((r) => classStudents(r.id)))
    return records.map((record, i) => ({ record, students: counts[i]!.length }))
  })
  return { list }
}
