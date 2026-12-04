// Renders the PNG app icons from public/icons/icon.svg using the installed Chrome.
// Run after changing the logo:  pnpm --filter @openmathesis/app exec node scripts/render-icons.mjs
import { readFile } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import { chromium } from '@playwright/test'

const iconsDir = fileURLToPath(new URL('../public/icons/', import.meta.url))
const svg = await readFile(`${iconsDir}icon.svg`, 'utf8')
const BACKGROUND = '#f7f5f2'

/** name, size in px, background (null = transparent), logo size as a share of the icon */
const ICONS = [
  ['icon-192.png', 192, null, 1],
  ['icon-512.png', 512, null, 1],
  // Maskable icons must keep their content inside the central 80 % circle.
  ['icon-maskable-512.png', 512, BACKGROUND, 0.62],
  // iOS fills transparency with black, so the touch icon gets a background.
  ['apple-touch-icon.png', 180, BACKGROUND, 0.78],
]

const browser = await chromium.launch({ channel: 'chrome' })
const page = await browser.newPage({ deviceScaleFactor: 1 })
for (const [name, size, background, share] of ICONS) {
  const logo = Math.round(size * share)
  await page.setViewportSize({ width: size, height: size })
  await page.setContent(
    `<html><body style="margin:0;width:${size}px;height:${size}px;display:grid;place-items:center;background:${background ?? 'transparent'}">
      <div style="width:${logo}px;height:${logo}px">${svg.replace('<svg ', `<svg width="${logo}" height="${logo}" `)}</div>
    </body></html>`,
  )
  await page.screenshot({ path: `${iconsDir}${name}`, omitBackground: background === null })
  console.log(`wrote ${name}`)
}
await browser.close()
