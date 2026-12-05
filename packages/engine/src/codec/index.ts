/**
 * QR codes between student and teacher devices (PLAN.md 10.1). Spec:
 * docs/specs/export-codec.md.
 */
export { BitReader, BitWriter, widthFor } from './bits.ts'
export { BASE45_ALPHABET, decodeBase45, encodeBase45 } from './base45.ts'
export { CodecError, type CodecErrorReason } from './errors.ts'
export {
  CODE_KINDS,
  CODE_PREFIX,
  MAX_CODE_CHARS,
  QR_ECC,
  QR_MAX_VERSION,
  frame,
  kindOf,
  unframe,
  type CodeKind,
} from './frame.ts'
export { crc16, fnv1a, hash16 } from './hash.ts'
export { truncateUtf8, utf8Decode, utf8Encode } from './utf8.ts'
export {
  ACTIVE_DAYS,
  ATTENTION_MAX,
  BAND_ABOVE,
  BAND_BELOW,
  EXPORT_NAME_BYTES,
  EXPORT_VERSION,
  SUCCESS_MIN_ATTEMPTS,
  attentionList,
  buildExport,
  codecIndex,
  decodeExport,
  encodeExport,
  exportBand,
  type AttentionItem,
  type AttentionReason,
  type CodecIndex,
  type ExportData,
  type ExportInput,
  type ExportTopic,
  type HelpBucket,
  type SuccessBucket,
} from './export.ts'
export {
  activeDayCount,
  classCsv,
  classGrid,
  classView,
  groupSuggestions,
  isReadable,
  isStruggling,
  leansOnHelp,
  notSecureYet,
  studentSheet,
  type ClassGrid,
  type ClassView,
  type GridRow,
  type GroupSuggestion,
  type MisconceptionCount,
  type ScannedStudent,
  type StudentSheet,
  type TopicChange,
  type TopicNeed,
} from './dashboard.ts'
