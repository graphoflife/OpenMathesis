/**
 * Making the teacher's codes (PLAN.md 10.1): every class gets a random class
 * id the first time a code is shown, the device gets its signing key once,
 * and every code is signed when the browser can (learning/signing.ts).
 */
import {
  checkAnimal,
  codeAnimalKey,
  decodeTeacherCode,
  encodeTeacherCode,
  playlistAnimalKey,
  teacherMessage,
  type CheckAnimal,
  type TeacherCode,
} from '@openmathesis/engine'
import type { ClassRecord, DeviceState } from '../data/model.ts'
import type { ClassPatch } from '../data/records.ts'
import { getCodecIndex } from '../learning/exportCode.ts'
import { newKeyPair, sign, type KeyPair } from '../learning/signing.ts'

export interface CodeContext {
  readonly classId: number
  readonly key?: KeyPair
}

/** The class id and the device key, made on first use. */
export async function codeContext(
  record: ClassRecord,
  device: DeviceState,
  updateClass: (id: string, patch: ClassPatch) => Promise<unknown>,
  saveTeacherKey: (key: KeyPair) => Promise<void>,
): Promise<CodeContext> {
  let classId = record.code
  if (classId === undefined) {
    classId = crypto.getRandomValues(new Uint32Array(1))[0]!
    await updateClass(record.id, { code: classId })
  }
  let key: KeyPair | undefined = device.teacherKey
  if (!key) {
    key = await newKeyPair()
    if (key) await saveTeacherKey(key)
  }
  return { classId, ...(key ? { key } : {}) }
}

/** The code text, signed with the device key when there is one. */
export async function makeCode(code: TeacherCode, key: KeyPair | undefined): Promise<string> {
  const index = getCodecIndex()
  if (!key) return encodeTeacherCode(code, index)
  const signature = await sign(key, teacherMessage(code, index))
  try {
    return encodeTeacherCode(code, index, signature)
  } catch {
    // Too large with a signature (the composers keep codes smaller than this).
    return encodeTeacherCode(code, index)
  }
}

/** The check animal of a code: a playlist's from its entries, any other from its content. */
export function animalOf(text: string): CheckAnimal {
  const read = decodeTeacherCode(text, getCodecIndex())
  return checkAnimal(
    read.code.kind === 'P' ? playlistAnimalKey(read.code.entries) : codeAnimalKey(read),
  )
}
