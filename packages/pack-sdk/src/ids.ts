/**
 * Every naming and format rule of a pack in one place (PLAN.md 18 E): the validator, the pack
 * file check and the MCP tools import these, so an id that passes one passes all of them.
 */

/** A pack id: a lowercase word with digits and hyphens, 2–40 characters (`math-ch`). */
export const PACK_ID = /^[a-z][a-z0-9-]{1,39}$/

/** An area id: a lowercase word with digits and hyphens (`numbers`). */
export const AREA_ID = /^[a-z][a-z0-9-]*$/

/** Skill, topic and use ids: dotted lowercase words (`frac.add.unlike`, `nl.colours`). */
export const DOTTED_ID = /^[a-z][a-z0-9]*(\.[a-z0-9]+(-[a-z0-9]+)*)+$/

/** A content pack's version: `x.y.z`. */
export const PACK_VERSION = /^\d+\.\d+\.\d+$/

/** A theme pack's version: `x.y` or `x.y.z`. */
export const THEME_VERSION = /^\d+\.\d+(\.\d+)?$/

/** The language a language pack teaches, as a tag (`nl-NL`). */
export const LANG_TAG = /^[a-z]{2,3}(-[A-Za-z0-9]{2,8})*$/

/** What kind of knowledge a skill is (PLAN.md 7). */
export const SKILL_KINDS = ['concept', 'procedure', 'fact'] as const

/** Basic and extended requirements of the curriculum. */
export const TIERS = ['basic', 'extended'] as const

/** Licences a content pack may carry (permissive only, PLAN.md principle 9). */
export const PACK_LICENSES = [
  'MIT',
  'Apache-2.0',
  'BSD-2-Clause',
  'BSD-3-Clause',
  'ISC',
  '0BSD',
  'CC0-1.0',
  'CC-BY-4.0',
  'Unlicense',
] as const
