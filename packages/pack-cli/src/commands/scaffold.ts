/** `omp scaffold`: the code files of a topic whose theory note is written. */
import { existsSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { isInitPack, writeTopicIndex } from '../init.ts'
import { loadPack } from '../load.ts'
import { scaffoldTopic, topicFolder } from '../scaffold.ts'
import { type Command, UsageError } from './command.ts'

export const scaffoldCommand: Command = {
  usage: 'omp scaffold <pack-dir> <topic-id>',
  async run(args) {
    const [dir, topic] = args
    if (!dir || !topic) throw new UsageError()
    const folder = join(dir, 'topics', topicFolder(topic))
    if (!existsSync(join(folder, 'theory.md'))) {
      throw new Error(
        `write ${join(folder, 'theory.md')} first (docs/authoring/theory-template.md)`,
      )
    }
    const files = scaffoldTopic(await loadPack(dir), topic)
    for (const name of Object.keys(files)) {
      const path = join(folder, name)
      if (existsSync(path)) throw new Error(`${path} exists; scaffold only writes new folders`)
    }
    for (const [name, text] of Object.entries(files)) writeFileSync(join(folder, name), text)
    if (isInitPack(dir)) {
      writeTopicIndex(dir)
      console.log(
        `Wrote ${Object.keys(files).join(', ')} in ${folder} and listed it in src/topics.ts.\n` +
          `Then: omp validate ${dir} --topic ${topic} --third-party`,
      )
      return 0
    }
    const id = topicFolder(topic).replace(/-(\w)/g, (_, c: string) => c.toUpperCase())
    console.log(
      `Wrote ${Object.keys(files).join(', ')} in ${folder}.\n` +
        `Register it in src/index.ts:\n` +
        `  import { content as ${id} } from '../topics/${topicFolder(topic)}/content.ts'\n` +
        `  and add ${id} to CONTENT.\n` +
        `Then: pnpm exec prettier --write ${folder} && pnpm omp validate ${dir} --topic ${topic}`,
    )
    return 0
  },
}
