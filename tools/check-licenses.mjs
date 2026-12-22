#!/usr/bin/env node
/**
 * License gate (PLAN.md section 15, CLAUDE.md "only permissive licenses").
 *
 * Shipped dependencies (everything that ends up in the app bundle) may only use
 * permissive licenses. Development tools may additionally use MPL-2.0 (file-level
 * copyleft, e.g. lightningcss) and CC-BY-4.0 (data, e.g. caniuse-lite), because
 * they never ship to students' devices.
 *
 * Fails on anything else, including GPL, AGPL, LGPL, SSPL, non-commercial
 * licenses and packages without a license field.
 *
 * Also checks the picture set (packages/pictures, assets rather than a
 * dependency): every picture has a permissive license and its file, there are
 * no files without an entry, and no file can run code or load anything.
 *
 * Usage: node tools/check-licenses.mjs
 */
import { execFileSync } from 'node:child_process'
import { globSync, readdirSync, readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { PICTURE_SOURCES, PICTURES } from '../packages/pictures/src/pictures.ts'

const PERMISSIVE = new Set([
  'MIT',
  'MIT-0',
  'ISC',
  'BSD-2-Clause',
  'BSD-3-Clause',
  '0BSD',
  'Apache-2.0',
  'BlueOak-1.0.0',
  'CC0-1.0',
  'Unlicense',
  'Zlib',
  'Python-2.0',
  'OFL-1.1', // fonts
])

const DEV_ONLY = new Set(['MPL-2.0', 'CC-BY-4.0', 'CC-BY-3.0'])

/** Packages whose metadata is wrong or missing, checked by hand. Keep empty if possible. */
const REVIEWED = new Map([
  // ['package-name', 'reason and the license found in the repository'],
])

function list(prodOnly) {
  const args = ['-r', 'licenses', 'list', '--json']
  if (prodOnly) args.push('--prod')
  const out = execFileSync('pnpm', args, { encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 })
  return JSON.parse(out)
}

/** True if an SPDX expression is satisfied by the allowed set (OR: any, AND: all). */
function allowed(expression, allowedSet) {
  const expr = expression.trim().replace(/^\((.*)\)$/, '$1')
  if (/\sOR\s/i.test(expr)) return expr.split(/\sOR\s/i).some((part) => allowed(part, allowedSet))
  if (/\sAND\s/i.test(expr))
    return expr.split(/\sAND\s/i).every((part) => allowed(part, allowedSet))
  return allowedSet.has(expr)
}

function check(groups, allowedSet, label) {
  const problems = []
  let count = 0
  for (const [license, packages] of Object.entries(groups)) {
    for (const pkg of packages) {
      count += 1
      if (REVIEWED.has(pkg.name)) continue
      if (!license || license === 'Unknown' || !allowed(license, allowedSet)) {
        problems.push(`  ${pkg.name}@${pkg.versions.join(',')}: ${license || 'no license'}`)
      }
    }
  }
  console.log(`${label}: ${count} packages checked`)
  return problems
}

/** Problems with the picture set: licences, files, and anything active inside an SVG. */
function checkPictures() {
  const dir = join(dirname(fileURLToPath(import.meta.url)), '../packages/pictures/svg')
  const problems = []
  const files = new Set(readdirSync(dir).filter((f) => f.endsWith('.svg')))
  for (const picture of PICTURES) {
    const source = PICTURE_SOURCES[picture.source]
    if (!source) problems.push(`  ${picture.name}: unknown source ${picture.source}`)
    if (!allowed(picture.license, PERMISSIVE))
      problems.push(`  ${picture.name}: ${picture.license || 'no license'}`)
    const file = `${picture.name}.svg`
    if (!files.delete(file)) {
      problems.push(`  ${picture.name}: svg/${file} is missing`)
      continue
    }
    const svg = readFileSync(join(dir, file), 'utf8')
    const outside = svg.replace(/xmlns(:\w+)?="[^"]*"/g, '')
    if (/<script|\son[a-z]+\s*=|javascript:|<foreignObject|<iframe|<image|@import/i.test(svg))
      problems.push(`  ${picture.name}: active content (script, event handler, embedded document)`)
    if (/(?:xlink:)?href\s*=\s*["'](?!#)|url\((?!#)|https?:\/\//i.test(outside))
      problems.push(`  ${picture.name}: refers to something outside the file`)
  }
  for (const file of files) problems.push(`  svg/${file}: not in the picture set`)
  console.log(`picture set: ${PICTURES.length} pictures checked`)
  return problems
}

/** Recorded voices of language packs (packs/<pack>/voice/<lang>): CC0 or CC BY only. */
function checkVoices() {
  const root = join(dirname(fileURLToPath(import.meta.url)), '..')
  const problems = []
  for (const file of globSync('packs/*/voice/*/index.json', { cwd: root })) {
    const { voice, license } = JSON.parse(readFileSync(join(root, file), 'utf8'))
    if (!voice || !['CC0-1.0', 'CC-BY-4.0'].includes(license))
      problems.push(`  ${file}: voice "${voice}", license ${license}`)
    else console.log(`recorded voice: ${voice}, ${license}`)
  }
  return problems
}

const prodProblems = check(list(true), PERMISSIVE, 'shipped dependencies')
const devProblems = check(list(false), new Set([...PERMISSIVE, ...DEV_ONLY]), 'all dependencies')
const pictureProblems = checkPictures()
const voiceProblems = checkVoices()

if (voiceProblems.length > 0) {
  console.error('\nRecorded voices without a source or a permissive license:')
  console.error(voiceProblems.join('\n'))
  process.exit(1)
}

if (pictureProblems.length > 0) {
  console.error(
    '\nPictures with a license that is not permissive, a missing file or active content:',
  )
  console.error(pictureProblems.join('\n'))
  console.error('\nSee packages/pictures/svg/NOTICE.md and docs/architecture/pictures.md.')
  process.exit(1)
}

if (prodProblems.length > 0 || devProblems.length > 0) {
  if (prodProblems.length > 0) {
    console.error('\nShipped dependencies with a license that is not permissive:')
    console.error(prodProblems.join('\n'))
  }
  if (devProblems.length > 0) {
    console.error('\nDevelopment dependencies with a license that is not allowed:')
    console.error(devProblems.join('\n'))
  }
  console.error(
    '\nSee CLAUDE.md: only permissive licenses. Replace the package or review it by hand.',
  )
  process.exit(1)
}
console.log('All licenses are allowed.')
