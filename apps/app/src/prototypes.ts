/**
 * Prototypes (the village world) are switched off everywhere unless the build
 * sets `VITE_PROTOTYPES=1` (user's decision, 2026-12-10; vite.config.ts). Use `__PROTOTYPES__` directly where a lazy
 * import must disappear from the published bundle: the bundler folds the
 * replaced literal only in the module where it appears.
 */
export const PROTOTYPES: boolean = __PROTOTYPES__
