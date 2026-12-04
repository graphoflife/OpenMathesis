/**
 * LaTeX check with KaTeX, the renderer the app uses: anything KaTeX cannot
 * render in strict mode is an error.
 */
import katex from 'katex'

const cache = new Map<string, string | undefined>()

export function checkLatex(latex: string): string | undefined {
  if (cache.has(latex)) return cache.get(latex)
  let problem: string | undefined
  try {
    katex.renderToString(latex, { throwOnError: true, strict: 'error', output: 'html' })
  } catch (error) {
    problem =
      error instanceof Error ? error.message.replace(/^KaTeX parse error: /, '') : String(error)
  }
  if (cache.size > 20000) cache.clear()
  cache.set(latex, problem)
  return problem
}
