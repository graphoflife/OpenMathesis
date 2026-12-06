/**
 * Reading theory notes (PLAN.md 7.8, format: docs/authoring/theory-template.md):
 * front matter, the eleven fixed headings and the mistake tags of section 6.
 */

export const THEORY_HEADINGS = [
  '1. The mathematics',
  '2. Place in the curriculum',
  '3. How understanding develops',
  '4. Models and representations',
  '5. Strategies and procedures',
  '6. Typical mistakes',
  '7. Good problems',
  '8. Ways to explain it',
  '9. Vocabulary',
  '10. Open questions and sources',
  // Required since phase 4 (the "Wozu?" cards, PLAN.md section 12).
  '11. Where it is used',
] as const

/** Other names a heading may have: language packs write about the language. */
const HEADING_ALIASES: Readonly<Record<string, readonly string[]>> = {
  '1. The mathematics': ['1. The language'],
}

export interface TheoryNote {
  readonly front: Readonly<Record<string, string | readonly string[]>>
  readonly headings: readonly string[]
  /** Tags in the first column of the section 6 table. */
  readonly tags: readonly string[]
  readonly problems: readonly string[]
}

function parseValue(raw: string): string | string[] {
  const value = raw.trim()
  if (value.startsWith('[') && value.endsWith(']')) {
    return value
      .slice(1, -1)
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean)
  }
  return value
}

export function parseTheoryNote(text: string): TheoryNote {
  const problems: string[] = []
  const front: Record<string, string | string[]> = {}
  const lines = text.replace(/\r\n/g, '\n').split('\n')
  let body = lines
  if (lines[0] === '---') {
    const end = lines.indexOf('---', 1)
    if (end < 0) problems.push('front matter is not closed')
    else {
      for (const line of lines.slice(1, end)) {
        const m = /^([A-Za-z_][\w-]*):\s*(.*)$/.exec(line)
        if (m) front[m[1]!] = parseValue(m[2]!)
      }
      body = lines.slice(end + 1)
    }
  } else problems.push('no front matter')

  const headings = body.filter((l) => l.startsWith('## ')).map((l) => l.slice(3).trim())
  let at = 0
  for (const heading of THEORY_HEADINGS) {
    const names = [heading, ...(HEADING_ALIASES[heading] ?? [])]
    const found = headings.findIndex((h, i) => i >= at && names.includes(h))
    if (found < 0) problems.push(`heading "## ${heading}" is missing or out of order`)
    else at = found + 1
  }

  const tags: string[] = []
  const start = body.findIndex((l) => l.trim() === '## 6. Typical mistakes')
  if (start >= 0) {
    for (const line of body.slice(start + 1)) {
      if (line.startsWith('## ')) break
      const m = /^\|\s*`([^`]+)`\s*\|/.exec(line)
      if (m) tags.push(m[1]!)
    }
  }
  return { front, headings, tags, problems }
}

/** Folder of a topic's note: the topic id with dots replaced by hyphens. */
export function theoryFolder(topicId: string): string {
  return topicId.replaceAll('.', '-')
}
