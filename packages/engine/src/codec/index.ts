/**
 * QR codes between student and teacher devices (PLAN.md 10.1). Spec:
 * docs/specs/export-codec.md. What the app imports; the codec's modules import each other directly.
 */
export { decodeBase45 } from './base45.ts'
export { CodecError } from './errors.ts'
export { CODE_PREFIX, QR_ECC, QR_MAX_VERSION, kindOf } from './frame.ts'
export { hash16 } from './hash.ts'
export {
  buildExport,
  codecIndex,
  decodeExport,
  encodeExport,
  type CodecIndex,
  type ExportData,
} from './export.ts'
export {
  classCsv,
  classGrid,
  classView,
  groupSuggestions,
  isReadable,
  studentSheet,
  type ClassGrid,
  type ScannedStudent,
  type StudentSheet,
} from './dashboard.ts'
export {
  CLASS_GOAL_PICTURES,
  DIFFICULTIES,
  ENTRY_COUNT_MAX,
  GOALS_MAX,
  GOAL_SKILLS_MAX,
  GOAL_TOPICS_MAX,
  PLAYLIST_ENTRIES_MAX,
  checkAnimal,
  codeAnimalKey,
  decodeTeacherCode,
  encodeTeacherCode,
  playlistAnimalKey,
  readSessionShortCode,
  sessionShortCode,
  teacherMessage,
  validAmount,
  type CheckAnimal,
  type Difficulty,
  type PlaylistEntry,
  type QuestCode,
  type TeacherCode,
} from './teacher.ts'
