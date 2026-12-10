/**
 * Theory notes (`<topic folder>/theory.md`, parsed by `../theory.ts`): one per
 * topic, listing its skills; their mistake tags and the tags the generators
 * produce must match.
 */
import { parseTheoryNote, theoryFolder } from '../theory.ts'
import { skillFromTag, type Ctx } from './context.ts'

export function checkTheoryNotes(ctx: Ctx, withGenerator: ReadonlySet<string>) {
  if (!ctx.options.theory) return
  const { c, skills, codeTags } = ctx
  const { notes, required } = ctx.options.theory
  const noteTags = new Set<string>()
  const folders = new Set<string>()
  for (const topic of ctx.pack.topics) {
    const folder = theoryFolder(topic.id)
    folders.add(folder)
    const W = `theory ${folder}/theory.md`
    const text = notes.get(folder)
    if (text === undefined) {
      c.missing(required ? 'error' : 'warning', W, `topic ${topic.id} has no theory note`)
      continue
    }
    const note = parseTheoryNote(text)
    for (const problem of note.problems) c.error(W, problem)
    if (note.front['topic'] !== topic.id) c.error(W, `front matter topic is not ${topic.id}`)
    if (!['draft', 'reviewed'].includes(String(note.front['status'])))
      c.error(W, 'status must be draft or reviewed')
    const listed = note.front['skills']
    const noteSkills = new Set<string>(typeof listed === 'object' ? listed : [])
    for (const id of noteSkills) if (!skills.has(id)) c.error(W, `names unknown skill ${id}`)
    for (const id of topic.skills) if (!noteSkills.has(id)) c.warn(W, `does not list skill ${id}`)
    for (const tag of note.tags) {
      noteTags.add(tag)
      if (!skillFromTag(ctx, tag)) c.error(W, `mistake tag ${tag} names no known skill`)
    }
  }
  for (const folder of notes.keys()) {
    if (!folders.has(folder))
      c.warn(`theory ${folder}/theory.md`, 'belongs to no topic of the pack')
  }
  for (const tag of codeTags) {
    if (!noteTags.has(tag))
      c.missing('warning', `tag ${tag}`, 'is not described in any theory note')
  }
  if (ctx.only) return
  for (const tag of noteTags) {
    const skill = skillFromTag(ctx, tag)
    if (skill && withGenerator.has(skill) && !codeTags.has(tag)) {
      c.warn(`tag ${tag}`, `is listed in a theory note, but no generator of ${skill} produces it`)
    }
  }
}
