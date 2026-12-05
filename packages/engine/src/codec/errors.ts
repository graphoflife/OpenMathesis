/**
 * Why a code was refused. The app turns the reason into a calm message ("This is
 * not an OpenMathesis code", "Made with another version of the app", …).
 */
export type CodecErrorReason =
  /** Does not start with `OM1:` and a known kind letter. */
  | 'prefix'
  /** The kind letter is not the one expected here (a goal code in the export scanner). */
  | 'kind'
  /** Longer than one QR code may carry. */
  | 'length'
  /** Characters outside Base45 or an impossible group. */
  | 'base45'
  /** The checksum does not match: misread or changed. */
  | 'crc'
  /** A payload version this app does not know. */
  | 'version'
  /** Fields out of range or the payload ends early. */
  | 'format'
  /** A signed code whose signature does not match the class key. */
  | 'signature'

export class CodecError extends Error {
  readonly reason: CodecErrorReason

  constructor(reason: CodecErrorReason) {
    super(`code refused: ${reason}`)
    this.reason = reason
    this.name = 'CodecError'
  }
}
