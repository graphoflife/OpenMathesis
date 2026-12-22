/**
 * Decodes a short Ogg Opus clip without the browser's help: Safari reads this format only since
 * 18.4 (2025). Loaded on the first clip the browser refuses, so other devices never fetch it. The
 * decoder is libopus as WebAssembly (`opus-decoder`, MIT); the Ogg container is read here, because
 * the ready-made reader is LGPL.
 */
import { OpusDecoder } from 'opus-decoder'

/** The packets of an Ogg stream, in order; a packet may run over several segments and pages. */
export function oggPackets(bytes: Uint8Array): Uint8Array[] {
  const packets: Uint8Array[] = []
  let open: number[] = []
  let at = 0
  while (at + 27 <= bytes.length) {
    if (String.fromCharCode(...bytes.subarray(at, at + 4)) !== 'OggS')
      throw new Error(`no Ogg page at ${at}`)
    const segments = bytes[at + 26]!
    const lengths = bytes.subarray(at + 27, at + 27 + segments)
    at += 27 + segments
    for (const length of lengths) {
      open.push(...bytes.subarray(at, at + length))
      at += length
      // A segment shorter than 255 ends its packet.
      if (length < 255) {
        packets.push(Uint8Array.from(open))
        open = []
      }
    }
  }
  return packets
}

export interface Sound {
  readonly samples: Float32Array<ArrayBuffer>
  readonly sampleRate: number
}

/** Decodes a mono clip as tools/voice writes it. */
export async function decodeOggOpus(clip: ArrayBuffer): Promise<Sound> {
  const [head, , ...frames] = oggPackets(new Uint8Array(clip))
  if (!head || String.fromCharCode(...head.subarray(0, 8)) !== 'OpusHead')
    throw new Error('not an Ogg Opus file')
  const decoder = new OpusDecoder({
    channels: 1,
    // Samples the encoder needs to settle, to be dropped (little-endian).
    preSkip: head[10]! + head[11]! * 256,
  })
  try {
    await decoder.ready
    const { channelData, sampleRate } = decoder.decodeFrames(frames)
    return { samples: Float32Array.from(channelData[0]!), sampleRate }
  } finally {
    decoder.free()
  }
}
