import { text } from '../check.ts'
import { ASKED, type TreeNode, type TreeScene } from '../types.ts'
import type { SceneKind } from './kind.ts'

export const tree: SceneKind<TreeScene> = {
  check(scene, add) {
    const walk = (node: TreeNode, depth: number) => {
      if (depth > 5) {
        add('more than 5 levels')
        return
      }
      add(text(node.label, 'label'))
      const kids = node.children ?? []
      if (kids.length !== 0 && kids.length !== 2) add('a node has 0 or 2 children')
      if (scene.kind === 'calc' && kids.length > 0 && !node.op) add('a joining node needs op')
      kids.forEach((k) => walk(k, depth + 1))
    }
    walk(scene.root, 1)
  },
  concealed(scene, { w }) {
    return w.tree[scene.kind === 'factor' ? 0 : 1]
  },
  describe(scene, { w, field, op }) {
    const name = w.tree[scene.kind === 'factor' ? 0 : 1]
    const lines: string[] = []
    const marked: string[] = []
    const visit = (node: TreeNode) => {
      const [a, b] = node.children ?? []
      if (node.tone && node.label !== null && node.label !== ASKED) marked.push(node.label)
      if (!a || !b) return
      const joined = `${field(a.label)} ${op(node.op ?? '·')} ${field(b.label)}`
      if (scene.kind === 'factor') {
        lines.push(`${field(node.label)} = ${joined}`)
        visit(a)
        visit(b)
      } else {
        visit(a)
        visit(b)
        lines.push(`${joined} = ${field(node.label)}`)
      }
    }
    visit(scene.root)
    if (!lines.length) lines.push(field(scene.root.label))
    return (
      `${name}${w.colon}${lines.join(w.semi)}` +
      (marked.length ? `${w.semi}${w.marked}${w.colon}${marked.join(', ')}` : '')
    )
  },
}
