/**
 * Recorded phrases of the language packs (docs/architecture/dutch.md 5): a voice that does not
 * depend on the device. The files are part of the app (`packs/<pack>/voice/<lang>/`, made by
 * tools/voice) and come from its own address, but they are not precached: `prepare` fetches them
 * when a student opens the subject and keeps them in the browser's cache, so that from then on they
 * play offline and a student who never opens it does not store them.
 */
import { recordingLookup, type Clip, type RecordingIndex } from '@openmathesis/pack-sdk'
import { audio } from './sound.ts'

export interface Recordings {
  /** Whether the app has recordings for this language (perhaps not on the device yet). */
  exist: (lang: string) => boolean
  /** Whether they can be used: false after the index could not be loaded (no connection yet). */
  usable: (lang: string) => boolean
  /** Loads the index, then keeps every file for offline use. Safe to call often. */
  prepare: (lang: string) => Promise<void>
  /** The clips of a phrase; undefined when it is not recorded or the index is not loaded. */
  find: (text: string, lang: string) => readonly Clip[] | undefined
  /** Plays clips one after the other until `signal` aborts; false when they could not be played. */
  play: (clips: readonly Clip[], lang: string, signal: AbortSignal) => Promise<boolean>
  subscribe: (listener: () => void) => () => void
}

/** The files of one language: the index and the parts in order. */
export interface VoiceFiles {
  readonly index: string
  readonly parts: readonly string[]
}

const CACHE = 'openmathesis-voice'
/** Parts (1 MB each) kept in memory. */
const PARTS_IN_MEMORY = 6

/** `…/voice/nl-NL/part-000.ogg` → address, sorted by language. */
export function voiceFiles(urls: Readonly<Record<string, string>>): Map<string, VoiceFiles> {
  const found = new Map<string, { index: string; parts: string[] }>()
  for (const path of Object.keys(urls).sort()) {
    const [, lang, file] = /\/voice\/([^/]+)\/([^/]+)$/.exec(path) ?? []
    if (!lang || !file) continue
    const files = found.get(lang) ?? { index: '', parts: [] }
    if (file === 'index.json') files.index = urls[path]!
    else files.parts.push(urls[path]!)
    found.set(lang, files)
  }
  return found
}

const BUNDLED = voiceFiles(
  import.meta.glob<string>('../../../../packs/*/voice/*/*.{json,ogg}', {
    query: '?url',
    import: 'default',
    eager: true,
  }),
)

/** The cache, or undefined where the browser has none (an insecure address). */
const openCache = async () =>
  'caches' in globalThis ? caches.open(CACHE).catch(() => undefined) : undefined

/** A file from the cache, else from the app's address (and then kept). */
async function load(url: string): Promise<Response> {
  const cache = await openCache()
  const kept = await cache?.match(url)
  if (kept) return kept
  const response = await fetch(url)
  if (!response.ok) throw new Error(`${url}: ${response.status}`)
  // A full disk must not stop the sound.
  await cache?.put(url, response.clone()).catch(() => undefined)
  return response
}

/** A clip as sound: by the browser, else by the app's own decoder (Safari before 18.4). */
async function decode(ctx: AudioContext, clip: ArrayBuffer): Promise<AudioBuffer> {
  try {
    // The browser empties the buffer it gets; the clip is still needed when it refuses.
    return await ctx.decodeAudioData(clip.slice(0))
  } catch {
    const { decodeOggOpus } = await import('./oggOpus.ts')
    const { samples, sampleRate } = await decodeOggOpus(clip)
    const buffer = ctx.createBuffer(1, samples.length, sampleRate)
    buffer.copyToChannel(samples, 0)
    return buffer
  }
}

export function createRecordings(
  files: ReadonlyMap<string, VoiceFiles> = BUNDLED,
  loadFile: (url: string) => Promise<Response> = load,
): Recordings {
  const listeners = new Set<() => void>()
  const lookups = new Map<string, ReturnType<typeof recordingLookup>>()
  const loading = new Map<string, Promise<void>>()
  const failed = new Set<string>()
  const memory = new Map<string, Promise<ArrayBuffer>>()
  const notify = () => listeners.forEach((l) => l())

  const part = (url: string): Promise<ArrayBuffer> => {
    const bytes = memory.get(url) ?? loadFile(url).then((r) => r.arrayBuffer())
    // Most recently used last; a failed load is tried again.
    memory.delete(url)
    memory.set(url, bytes)
    bytes.catch(() => memory.delete(url))
    if (memory.size > PARTS_IN_MEMORY) memory.delete(memory.keys().next().value!)
    return bytes
  }

  /** Every part into the cache, one after the other; files of an older version go. */
  const keepAll = async () => {
    const cache = await openCache()
    if (!cache) return
    const current = new Set([...files.values()].flatMap((f) => [f.index, ...f.parts]))
    const address = (url: string) => new URL(url, location.href).href
    const wanted = new Set([...current].map(address))
    for (const request of await cache.keys()) {
      if (!wanted.has(request.url)) await cache.delete(request)
    }
    for (const [lang, f] of files) {
      if (!lookups.has(lang)) continue
      for (const url of f.parts) if (!(await cache.match(url))) await loadFile(url)
    }
  }

  const prepare = (lang: string): Promise<void> => {
    const f = files.get(lang)
    if (!f) return Promise.resolve()
    const running = loading.get(lang)
    if (running) return running
    const started = loadFile(f.index)
      .then(async (r) => {
        lookups.set(lang, recordingLookup((await r.json()) as RecordingIndex))
        failed.delete(lang)
        // In the background; what is missing when it stops is fetched next time.
        void keepAll().catch(() => undefined)
      })
      .catch(() => {
        failed.add(lang)
        loading.delete(lang)
      })
      .finally(notify)
    loading.set(lang, started)
    return started
  }

  return {
    exist: (lang) => files.has(lang),
    usable: (lang) => files.has(lang) && !failed.has(lang),
    prepare,
    find: (text, lang) => lookups.get(lang)?.(text),
    play: async (clips, lang, signal) => {
      const ctx = audio()
      const urls = files.get(lang)?.parts
      if (!ctx || !urls) return false
      try {
        const buffers = await Promise.all(
          clips.map(async (c) => decode(ctx, (await part(urls[c.part]!)).slice(c.start, c.end))),
        )
        // Without a tap on the page yet the browser keeps sound off: do not queue it for later.
        await Promise.race([ctx.resume(), new Promise((r) => setTimeout(r, 300))])
        if (ctx.state !== 'running') return false
        for (const buffer of buffers) {
          if (signal.aborted) return true
          await new Promise<void>((resolve) => {
            const source = ctx.createBufferSource()
            source.buffer = buffer
            source.connect(ctx.destination)
            source.onended = () => resolve()
            signal.addEventListener(
              'abort',
              () => {
                source.stop()
                resolve()
              },
              { once: true },
            )
            source.start()
          })
        }
        return true
      } catch {
        return false
      }
    },
    subscribe: (listener) => {
      listeners.add(listener)
      return () => listeners.delete(listener)
    },
  }
}
