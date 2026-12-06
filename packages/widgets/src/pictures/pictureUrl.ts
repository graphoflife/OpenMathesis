/**
 * Picture names to URLs (docs/architecture/pictures.md). The picture set
 * (`@openmathesis/pictures`) is plain data; the files are bundled here, so
 * every picture is a file of the app (precached for offline use) and is shown
 * with <img> or SVG <image>, where scripts never run.
 */
const FILES = import.meta.glob<string>('../../../pictures/svg/*.svg', {
  query: '?url',
  import: 'default',
  eager: true,
})

const URLS: ReadonlyMap<string, string> = new Map(
  Object.entries(FILES).map(([path, url]) => [path.slice(path.lastIndexOf('/') + 1, -4), url]),
)

/** The URL of a picture by name, or undefined when the set has none of that name. */
export function pictureUrl(name: string): string | undefined {
  return URLS.get(name)
}

/** Names that have a file (for tests: every name of the set should). */
export function bundledPictures(): readonly string[] {
  return [...URLS.keys()]
}
