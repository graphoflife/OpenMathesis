/**
 * The exam font for the PDF: Andika (SIL, Open Font License), made for
 * children learning to read (a single-storey a, distinct 1 I l). The app bundles
 * its WOFF files; the PDF writer needs TrueType, so this unpacks WOFF 1.0 (the
 * tables are zlib-compressed one by one) into a plain TTF with the browser's
 * DecompressionStream. No network.
 */
import regularUrl from '@fontsource/andika/files/andika-latin-400-normal.woff?url'
import boldUrl from '@fontsource/andika/files/andika-latin-700-normal.woff?url'

export interface ExamFonts {
  /** TTF bytes as binary strings, the form jsPDF's file system takes. */
  readonly regular: string
  readonly bold: string
}

async function inflate(bytes: Uint8Array): Promise<Uint8Array> {
  const stream = new Blob([bytes as Uint8Array<ArrayBuffer>])
    .stream()
    .pipeThrough(new DecompressionStream('deflate'))
  return new Uint8Array(await new Response(stream).arrayBuffer())
}

/** WOFF 1.0 to TrueType (or CFF in OpenType), tables in their original order. */
export async function woffToSfnt(woff: ArrayBuffer): Promise<Uint8Array> {
  const view = new DataView(woff)
  if (view.getUint32(0) !== 0x774f4646) throw new Error('not a WOFF 1.0 file')
  const flavor = view.getUint32(4)
  const count = view.getUint16(12)
  const tables: { tag: number; checksum: number; data: Uint8Array }[] = []
  for (let i = 0; i < count; i++) {
    const at = 44 + i * 20
    const offset = view.getUint32(at + 4)
    const compLength = view.getUint32(at + 8)
    const origLength = view.getUint32(at + 12)
    const raw = new Uint8Array(woff, offset, compLength)
    const data = compLength < origLength ? await inflate(raw) : raw.slice()
    tables.push({ tag: view.getUint32(at), checksum: view.getUint32(at + 16), data })
  }
  const pad = (n: number) => (n + 3) & ~3
  const headerSize = 12 + 16 * count
  const size = tables.reduce((sum, t) => sum + pad(t.data.length), headerSize)
  const out = new Uint8Array(size)
  const w = new DataView(out.buffer)
  let power = 1
  let log = 0
  while (power * 2 <= count) {
    power *= 2
    log++
  }
  w.setUint32(0, flavor)
  w.setUint16(4, count)
  w.setUint16(6, power * 16)
  w.setUint16(8, log)
  w.setUint16(10, count * 16 - power * 16)
  let offset = headerSize
  tables.forEach((t, i) => {
    const at = 12 + i * 16
    w.setUint32(at, t.tag)
    w.setUint32(at + 4, t.checksum)
    w.setUint32(at + 8, offset)
    w.setUint32(at + 12, t.data.length)
    out.set(t.data, offset)
    offset += pad(t.data.length)
  })
  return out
}

function binaryString(bytes: Uint8Array): string {
  let out = ''
  const CHUNK = 0x8000
  for (let i = 0; i < bytes.length; i += CHUNK) {
    out += String.fromCharCode(...bytes.subarray(i, i + CHUNK))
  }
  return out
}

async function load(url: string): Promise<string> {
  const response = await fetch(url)
  return binaryString(await woffToSfnt(await response.arrayBuffer()))
}

let fonts: Promise<ExamFonts> | undefined

/** The fonts, loaded once (from the app's own files, precached for offline use). */
export function examFonts(): Promise<ExamFonts> {
  fonts ??= Promise.all([load(regularUrl), load(boldUrl)]).then(([regular, bold]) => ({
    regular,
    bold,
  }))
  return fonts
}
