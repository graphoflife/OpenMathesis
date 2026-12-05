#!/usr/bin/env node
/**
 * omp-mcp: the OpenMathesis MCP server over stdio.
 *
 *   node packages/mcp/src/main.ts [--root <folder>]
 *
 * The agent may read and write only inside the root (default: the current folder).
 */
import { parseArgs } from 'node:util'
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js'
import { createServer } from './server.ts'

const { values } = parseArgs({ options: { root: { type: 'string', default: process.cwd() } } })
await createServer({ root: values.root }).connect(new StdioServerTransport())
