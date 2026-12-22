/**
 * What the database keeps besides the app's state: sheets, classes, playlists, packs, handwriting
 * samples. Screens read them with `useLiveQuery`, which follows the database, so nothing here is
 * held in memory; the state every screen needs at once is the store (store.ts).
 */
import type { ExportData, ScannedStudent } from '@openmathesis/engine'
import type { AppDatabase } from './db.ts'
import {
  SCANS_PER_STUDENT,
  type ClassRecord,
  type InkSampleRecord,
  type PackRecord,
  type PlaylistRecord,
  type SheetRecord,
} from './model.ts'

export interface RecordsDeps {
  db: AppDatabase
  now: () => number
  newId: () => string
}

export interface Sheets {
  /** Rechenblatt sheets of a profile (or TEACHER_SHEETS), most recently changed first. */
  readonly of: (owner: string) => Promise<SheetRecord[]>
  readonly get: (id: string) => Promise<SheetRecord | undefined>
  /** Saves a sheet, stamped with the time; a blank sheet (no text, no title) is removed instead. */
  readonly save: (sheet: SheetRecord) => Promise<void>
  readonly delete: (id: string) => Promise<void>
}

/** The teacher's classes with their students and the codes read from them. */
export interface Classes {
  /** The teacher's classes, newest first. */
  readonly all: () => Promise<ClassRecord[]>
  readonly save: (input: { id?: string; name: string }) => Promise<ClassRecord>
  /** Changes a class's code settings, year plan or school year. */
  readonly update: (id: string, patch: ClassPatch) => Promise<ClassRecord | undefined>
  /** Deletes a class with its students and their codes. */
  readonly delete: (id: string) => Promise<void>
  /** The students of a class with their exports, oldest first. */
  readonly students: (classId: string) => Promise<ScannedStudent[]>
  /**
   * Stores a read export code. `same`: this exact code is already stored (read twice);
   * `new`: a student the class did not have; `updated`: a newer code of a known student.
   */
  readonly addScan: (
    classId: string,
    code: string,
    data: ExportData,
  ) => Promise<'new' | 'updated' | 'same'>
  readonly deleteStudent: (classId: string, studentId: string) => Promise<void>
}

export interface Playlists {
  /** A profile's playlists, newest first. */
  readonly of: (profileId: string) => Promise<PlaylistRecord[]>
  readonly get: (id: string) => Promise<PlaylistRecord | undefined>
  readonly save: (playlist: PlaylistRecord) => Promise<void>
  readonly delete: (id: string) => Promise<void>
}

/** Imported content packs: whole files, read at the next start (main.tsx). */
export interface Packs {
  /** Stores a checked content pack; a pack with the same id is replaced. Takes effect on the next start. */
  readonly install: (file: PackRecord['file']) => Promise<void>
  readonly remove: (id: string) => Promise<void>
}

/** Collected handwriting samples. */
export interface InkSamples {
  readonly add: (record: InkSampleRecord) => Promise<void>
  readonly all: () => Promise<InkSampleRecord[]>
  readonly clear: () => Promise<void>
}

export interface Records {
  readonly sheets: Sheets
  readonly classes: Classes
  readonly playlists: Playlists
  readonly packs: Packs
  readonly inkSamples: InkSamples
}

export type ClassPatch = Partial<Pick<ClassRecord, 'code' | 'schoolYear' | 'start' | 'plan'>>

/** Class names are short labels such as "5b" or "Mathe Gruppe 2". */
export const CLASS_NAME_MAX = 40

export function cleanClassName(name: string): string {
  return Array.from(name.trim().replace(/\s+/g, ' ')).slice(0, CLASS_NAME_MAX).join('')
}

/** A sheet with no text and no name is not kept: opening a new sheet and leaving it leaves nothing. */
export function isBlankSheet(sheet: Pick<SheetRecord, 'title' | 'lines' | 'ink'>): boolean {
  return (
    sheet.title.trim() === '' &&
    sheet.lines.every((line) => line.text.trim() === '') &&
    !sheet.ink?.length
  )
}

export function createRecords({ db, now, newId }: RecordsDeps): Records {
  return {
    sheets: {
      async of(owner) {
        const list = await db.sheets.where('profileId').equals(owner).toArray()
        return list.sort((a, b) => b.updatedAt - a.updatedAt)
      },
      async get(id) {
        return db.sheets.get(id)
      },
      async save(sheet) {
        if (isBlankSheet(sheet)) await db.sheets.delete(sheet.id)
        else await db.sheets.put({ ...sheet, updatedAt: now() })
      },
      async delete(id) {
        await db.sheets.delete(id)
      },
    },
    classes: {
      async all() {
        const list = await db.classes.toArray()
        return list.sort((a, b) => b.createdAt - a.createdAt)
      },
      async save({ id, name }) {
        const time = now()
        const existing = id ? await db.classes.get(id) : undefined
        const record: ClassRecord = existing
          ? { ...existing, name: cleanClassName(name), updatedAt: time }
          : { id: id ?? newId(), name: cleanClassName(name), createdAt: time, updatedAt: time }
        await db.classes.put(record)
        return record
      },
      async update(id, patch) {
        const existing = await db.classes.get(id)
        if (!existing) return undefined
        const record: ClassRecord = { ...existing, ...patch, updatedAt: now() }
        await db.classes.put(record)
        return record
      },
      async delete(id) {
        await db.transaction('rw', [db.classes, db.classStudents, db.scans], async () => {
          await db.scans.where('classId').equals(id).delete()
          await db.classStudents.where('classId').equals(id).delete()
          await db.classes.delete(id)
        })
      },
      async students(classId) {
        const [students, scans] = await Promise.all([
          db.classStudents.where('classId').equals(classId).toArray(),
          db.scans.where('classId').equals(classId).toArray(),
        ])
        return students
          .map((s) => ({
            id: s.studentId,
            name: s.name,
            exports: scans
              .filter((x) => x.studentId === s.studentId)
              .sort((a, b) => a.data.day - b.data.day || a.at - b.at)
              .map((x) => x.data),
          }))
          .filter((s) => s.exports.length > 0)
          .sort((a, b) => a.name.localeCompare(b.name))
      },
      async addScan(classId, code, data) {
        return db.transaction('rw', [db.classStudents, db.scans], async () => {
          const key = `${classId}|${data.id}`
          const scans = await db.scans
            .where('[classId+studentId]')
            .equals([classId, data.id])
            .toArray()
          if (scans.some((x) => x.code === code)) return 'same' as const
          const time = now()
          const existing = await db.classStudents.get(key)
          await db.classStudents.put({
            key,
            classId,
            studentId: data.id,
            name: data.name,
            createdAt: existing?.createdAt ?? time,
            updatedAt: time,
          })
          // One code per day: a newer code of the same day replaces the earlier one.
          const sameDay = scans.filter((x) => x.data.day === data.day).map((x) => x.id!)
          await db.scans.bulkDelete(sameDay)
          await db.scans.add({ classId, studentId: data.id, code, data, at: time })
          const kept = scans
            .filter((x) => x.data.day !== data.day)
            .sort((a, b) => b.data.day - a.data.day)
            .slice(SCANS_PER_STUDENT - 1)
          await db.scans.bulkDelete(kept.map((x) => x.id!))
          return existing ? ('updated' as const) : ('new' as const)
        })
      },
      async deleteStudent(classId, studentId) {
        await db.transaction('rw', [db.classStudents, db.scans], async () => {
          await db.scans.where('[classId+studentId]').equals([classId, studentId]).delete()
          await db.classStudents.delete(`${classId}|${studentId}`)
        })
      },
    },
    playlists: {
      async of(profileId) {
        const list = await db.playlists.where('profileId').equals(profileId).toArray()
        return list.sort((a, b) => b.createdAt - a.createdAt)
      },
      async get(id) {
        return db.playlists.get(id)
      },
      async save(playlist) {
        await db.playlists.put({ ...playlist, updatedAt: now() })
      },
      async delete(id) {
        await db.playlists.delete(id)
      },
    },
    packs: {
      async install(file) {
        await db.packs.put({ id: file.id, version: file.version, file, installedAt: now() })
      },
      async remove(id) {
        await db.packs.delete(id)
      },
    },
    inkSamples: {
      async add(record) {
        await db.inkSamples.add(record)
      },
      async all() {
        return db.inkSamples.orderBy('createdAt').toArray()
      },
      async clear() {
        await db.inkSamples.clear()
      },
    },
  }
}
