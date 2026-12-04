/**
 * Saving a file the user asked for (PLAN.md 5: FilePort). The web version
 * hands the browser a download; Tauri and Capacitor builds will open a save
 * dialog or the share sheet. Nothing is sent anywhere.
 */
export interface FilePort {
  /** Offers `text` as a file named `name`. */
  save: (name: string, mime: string, text: string) => Promise<void>
}

export const webFiles: FilePort = {
  save(name, mime, text) {
    const url = URL.createObjectURL(new Blob([text], { type: mime }))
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
}
