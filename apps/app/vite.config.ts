import react from '@vitejs/plugin-react'
import { defineConfig, type Plugin } from 'vite'
import { VitePWA } from 'vite-plugin-pwa'
import pkg from './package.json' with { type: 'json' }

/**
 * Content Security Policy for production builds: the app may only load its own
 * files and may not contact any server (PLAN.md principle 2). Not applied in
 * dev, because Vite's hot reload needs a websocket. Checked by e2e/offline.spec.ts.
 */
export const CONTENT_SECURITY_POLICY = [
  "default-src 'self'",
  // The QR reader (zxing-wasm, only where the browser has no BarcodeDetector) compiles its own
  // WebAssembly file; this allows WebAssembly only, not eval of JavaScript.
  "script-src 'self' 'wasm-unsafe-eval'",
  "style-src 'self'",
  // MathLive lays out its formula with style attributes; style elements and scripts stay 'self'.
  "style-src-attr 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self'",
  "connect-src 'self'",
  "worker-src 'self'",
  "manifest-src 'self'",
  "object-src 'none'",
  "base-uri 'none'",
  "form-action 'none'",
].join('; ')

function contentSecurityPolicy(): Plugin {
  return {
    name: 'openmathesis:csp',
    apply: 'build',
    transformIndexHtml: () => [
      {
        tag: 'meta',
        attrs: { 'http-equiv': 'Content-Security-Policy', content: CONTENT_SECURITY_POLICY },
        injectTo: 'head-prepend',
      },
    ],
  }
}

/**
 * Path the app is served under. `/` locally and in the e2e tests; the GitHub
 * Pages workflow sets BASE_PATH=/OpenMathesis/. Hash routing means no other
 * server configuration is needed.
 */
const BASE = process.env.BASE_PATH ?? '/'

export default defineConfig({
  base: BASE,
  define: {
    __APP_VERSION__: JSON.stringify(pkg.version),
    // Prototypes (the village world) are off everywhere unless VITE_PROTOTYPES=1 (src/prototypes.ts).
    __PROTOTYPES__: JSON.stringify(process.env.VITE_PROTOTYPES === '1'),
  },
  build: {
    target: 'es2022',
    sourcemap: true,
    // Small KaTeX fonts would be inlined as data: URLs, which the CSP (font-src 'self') blocks.
    assetsInlineLimit: (file) => (/\.(woff2?|ttf|otf)$/.test(file) ? false : undefined),
  },
  plugins: [
    react(),
    contentSecurityPolicy(),
    VitePWA({
      registerType: 'prompt',
      injectRegister: false,
      includeAssets: ['icons/icon.svg', 'icons/apple-touch-icon.png'],
      manifest: {
        id: BASE,
        name: 'OpenMathesis',
        short_name: 'OpenMathesis',
        description: 'Learning app for Swiss schools. Works offline.',
        lang: 'de-CH',
        start_url: BASE,
        scope: BASE,
        display: 'standalone',
        orientation: 'any',
        background_color: '#f7f5f2',
        theme_color: '#f7f5f2',
        categories: ['education'],
        icons: [
          { src: 'icons/icon-192.png', sizes: '192x192', type: 'image/png' },
          { src: 'icons/icon-512.png', sizes: '512x512', type: 'image/png' },
          {
            src: 'icons/icon-maskable-512.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'maskable',
          },
        ],
      },
      workbox: {
        // Plus the exam font: the PDF writer needs WOFF 1.0 (KaTeX's .woff copies are not needed).
        globPatterns: ['**/*.{js,css,html,svg,png,woff2,webmanifest,wasm}', 'assets/andika-*.woff'],
        navigateFallback: 'index.html',
        cleanupOutdatedCaches: true,
        // The app must work fully offline, so every file is precached; the content packs make the
        // main script larger than workbox's default limit of 2 MiB.
        maximumFileSizeToCacheInBytes: 16 * 1024 * 1024,
      },
    }),
  ],
})
