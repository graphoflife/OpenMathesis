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
 * Usage: node tools/check-licenses.mjs
 */
import { execFileSync } from 'node:child_process'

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

const prodProblems = check(list(true), PERMISSIVE, 'shipped dependencies')
const devProblems = check(list(false), new Set([...PERMISSIVE, ...DEV_ONLY]), 'all dependencies')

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
