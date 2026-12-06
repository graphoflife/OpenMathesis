/**
 * Prototypes (the village world) run in local builds and the dev server but
 * not on the published site: the Pages build sets `VITE_PUBLIC_SITE=1`
 * (user's decision, 2026-12-06). Use `__PROTOTYPES__` directly where a lazy
 * import must disappear from the published bundle: the bundler folds the
 * replaced literal only in the module where it appears.
 */
export const PROTOTYPES: boolean = __PROTOTYPES__
