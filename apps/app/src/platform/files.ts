/**
 * Saving a file the user asked for (PLAN.md 5: FilePort). The web version
 * hands the browser a download; Tauri and Capacitor builds will open a save
 * dialog or the share sheet. Nothing is sent anywhere.
 */
export interface FilePort {
  /** Offers `content` (text, or bytes such as a PDF) as a file named `name`. */
  save: (name: string, mime: string, content: string | ArrayBuffer) => Promise<void>
  /**
   * Lets the user pick text files; resolves to their contents (empty when
   * cancelled). Files over `maxBytes` (default 1 MB) are left out.
   */
  open: (
    accept: string,
    multiple: boolean,
    maxBytes?: number,
  ) => Promise<{ name: string; text: string }[]>
}

/** Text files larger than this are not read (an export file is one line). */
const OPEN_MAX_BYTES = 1_000_000

export const webFiles: FilePort = {
  save(name, mime, content) {
    const url = URL.createObjectURL(new Blob([content], { type: mime }))
    const link = document.createElement('a')
    link.href = url
    link.download = name
    link.rel = 'noopener'
    document.body.append(link)
    link.click()
    link.remove()
    // Give the browser time to start the download before the URL goes.
    setTimeout(() => URL.revokeObjectURL(url), 10_000)
    return Promise.resolve()
  },

  open(accept, multiple, maxBytes = OPEN_MAX_BYTES) {
    return new Promise((resolve) => {
      const input = document.createElement('input')
      input.type = 'file'
      input.accept = accept
      input.multiple = multiple
      input.addEventListener('change', () => {
        const files = Array.from(input.files ?? []).filter((f) => f.size <= maxBytes)
        void Promise.all(files.map(async (f) => ({ name: f.name, text: await f.text() }))).then(
          resolve,
        )
      })
      input.addEventListener('cancel', () => resolve([]))
      input.click()
    })
  },
}
