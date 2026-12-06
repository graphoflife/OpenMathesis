/// <reference types="vite/client" />
/// <reference types="vite-plugin-pwa/react" />

/** App version from package.json, injected at build time. */
declare const __APP_VERSION__: string
/** False in the published build (VITE_PUBLIC_SITE=1): see prototypes.ts. */
declare const __PROTOTYPES__: boolean
