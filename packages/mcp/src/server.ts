/**
 * The OpenMathesis MCP server (PLAN.md section 13; docs/architecture/mcp.md):
 * a thin wrapper over `omp` so an AI agent can write a content pack or a
 * theme, check its own work and build the file a teacher loads onto the
 * students' devices.
 *
 * Every folder an agent names is resolved inside the server's root (the
 * folder it was started in, or `--root`); nothing outside it is read or written.
 */
import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js'
import { registerCheckTools } from './check-tools.ts'
import { registerPackTools } from './pack-tools.ts'
import { registerPrompts } from './prompts.ts'
import { registerResources } from './resources.ts'
import { registerThemeTools } from './theme-tools.ts'
import { registerTopicTools } from './topic-tools.ts'
import { createWorkspace } from './workspace.ts'

export interface ServerOptions {
  /** Folder the agent works in; every path is resolved inside it. */
  readonly root: string
}

export function createServer(options: ServerOptions): McpServer {
  const workspace = createWorkspace(options.root)
  const server = new McpServer({ name: 'openmathesis', version: '1.0.0' })
  registerResources(server)
  registerPackTools(server, workspace)
  registerTopicTools(server, workspace)
  registerCheckTools(server, workspace)
  registerThemeTools(server, workspace)
  registerPrompts(server)
  return server
}
