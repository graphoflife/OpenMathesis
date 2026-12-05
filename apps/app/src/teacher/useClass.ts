/**
 * A class from the teacher's database with its students and their exports,
 * reloaded after every change (scans, deletes, renames).
 */
import { useCallback, useEffect, useState } from 'react'
import type { ScannedStudent } from '@openmathesis/engine'
import type { ClassRecord } from '../data/model.ts'
import { useApp } from '../data/StoreProvider.tsx'

export interface ClassHandle {
  readonly status: 'loading' | 'ready' | 'missing'
  readonly record?: ClassRecord
  readonly students: readonly ScannedStudent[]
  readonly reload: () => Promise<void>
}

export function useClass(id: string): ClassHandle {
  const classes = useApp((s) => s.classes)
  const classStudents = useApp((s) => s.classStudents)
  const [state, setState] = useState<Omit<ClassHandle, 'reload'>>({
    status: 'loading',
    students: [],
  })

  const reload = useCallback(async () => {
    const [list, students] = await Promise.all([classes(), classStudents(id)])
    const record = list.find((c) => c.id === id)
    setState(record ? { status: 'ready', record, students } : { status: 'missing', students: [] })
  }, [classes, classStudents, id])

  useEffect(() => {
    void reload()
  }, [reload])

  return { ...state, reload }
}

/** All classes with the number of students in each. */
export function useClasses() {
  const classes = useApp((s) => s.classes)
  const classStudents = useApp((s) => s.classStudents)
  const [list, setList] = useState<{ record: ClassRecord; students: number }[] | undefined>()

  const reload = useCallback(async () => {
    const records = await classes()
    const counts = await Promise.all(records.map((r) => classStudents(r.id)))
    setList(records.map((record, i) => ({ record, students: counts[i]!.length })))
  }, [classes, classStudents])

  useEffect(() => {
    void reload()
  }, [reload])

  return { list, reload }
}
