/**
 * The part of Vite's `import.meta.glob` the widgets use (pictures/pictureUrl.ts).
 * The app's own type-check reads the full types from `vite/client` instead.
 */
interface ImportMeta {
  readonly glob: <T>(
    pattern: string,
    options: { readonly query: '?url'; readonly import: 'default'; readonly eager: true },
  ) => Record<string, T>
}
