# The open platform: `@openmathesis/pack-host` and `@openmathesis/mcp`

Phase 8 (PLAN.md section 13). Packs from outside the repository reach a device as one file
([specs/pack-format.md](../specs/pack-format.md)); their code runs in a sandbox; an AI agent writes
them through an MCP server. Guide for authors: [authoring/packs.md](../authoring/packs.md).

**Status:** phase 8. Verified by `packages/pack-cli/src/build.test.ts` (the math pack built, run in
the sandbox and compared with in-process results; the sandbox blocks `Math.random`, `Date`, endless
loops, `fetch` and `require`; pre-generated packs), `packages/mcp/src/server.test.ts` (an MCP client
builds the example pack from nothing and a theme), `pnpm validate:sandbox` in CI (the whole math pack
inside the sandbox) and `apps/app/e2e/packs.spec.ts` (import, practise, export, remove).

## `@openmathesis/pack-host`

`src/index.ts`. The pack's script runs in QuickJS compiled to WebAssembly
(`quickjs-emscripten-core` with the synchronous release build `@jitl/quickjs-wasmfile-release-sync`,
both MIT).

| Export | |
|---|---|
| `loadQuickJS(wasm?)` | Loads the WASM module; the app passes the URL its bundler gives the file. |
| `PackSandbox` | `new PackSandbox(module, code, now, limits?)`: one runtime and context per pack. Implements the SDK's `GeneratorRuntime` (`generate`, `call`), so `packFromFile(file, sandbox)` gives a normal `PackDef`. `dispose()` frees it. |
| `DEFAULT_LIMITS` | 64 MB memory, 512 KB stack, 5 s to load, 500 ms per call. |
| `SandboxError` | Thrown when the guest throws, runs out of time or memory, or replies with something that is not JSON. |
| `GeneratorRuntime`, `packFromFile`, `pregenerate`, `pregenRuntime`, `checkPackFile`, `PackFileIssue` | `src/file.ts`, also as `@openmathesis/pack-host/file` (no QuickJS, so the app imports it eagerly): reading a file back into a `PackDef` whose generators are `HostedGenerator`s, pre-generated instances at build time and their runtime, and the structural check before a file is stored. Round trip: `file.test.ts`. |

How it isolates: the context has only the ECMAScript built-ins (QuickJS has no DOM, network, file or
timer API); a prelude replaces `Math.random` and `Date` with functions that throw; the interrupt
handler stops a call when the injected clock passes the deadline; memory and stack limits are set on
the runtime. Requests and replies are JSON strings, so no host object ever reaches the guest. Results
are cached by request (up to 2000 entries), because the app renders the same instance several times.

Calls are synchronous. The app's practice screen calls generators synchronously, so the sandbox runs
on the main thread; one call takes well under a millisecond for the math pack, and the 500 ms limit
bounds the worst case (decision log, 2026-12-05).

## In the app

- `src/packs/runtime.ts`: `runtimeFor(file)`: a sandbox for a file with code (pack-host is a lazy
  chunk, loaded only when a pack is installed), else the pre-generated instances.
- `src/packs/startup.ts`: `startImportedPacks(records)` runs before the app module is imported
  (`main.tsx`), so the content registry (`src/content.ts`) is complete when the engine reads it. A pack
  that fails to start is listed with its error and left out.
- `src/packs/PacksScreen.tsx` (`#/packs`, from Settings → Lernpakete): the built-in pack, the imported
  ones, "Paket laden" (check, trial run, report, install), remove with confirmation. Installing or
  removing reloads the app.
- Storage: Dexie version 8, table `packs` (`{id, version, file, installedAt}`).
- `subjectContent` merges areas of the same id across packs, so a pack that extends mathematics adds
  its topics to the math overview.

## `@openmathesis/pack-cli` additions

`init`, `pack build`, `pack check`, `validate --sandbox`: [pack-cli.md](pack-cli.md).

## `@openmathesis/mcp`

An MCP server (`@modelcontextprotocol/sdk` 1.32, MIT; schemas with `zod` 4, MIT) over stdio:

```bash
pnpm mcp --root <working folder>
```

For Claude Code or another client: command `node`, arguments
`["<repo>/packages/mcp/src/main.ts", "--root", "<working folder>"]`, with Node 24 on the `PATH`.

The agent reads and writes only inside the root: every path is resolved and refused if it leaves it
(`workspace.ts`, which every group of tools gets). `server.ts` only puts the groups together:
`resources.ts`, `pack-tools.ts`, `topic-tools.ts`, `check-tools.ts`, `theme-tools.ts`, `prompts.ts`.

**Resources.** `omp://docs/<name>` (the authoring guide, the theory template, the problem contract,
answers, scene catalog, young learners, content pipeline, the pack and theme formats, the themes
guide), `omp://math/skills` (the math skill graph as JSON), `omp://math/theory/{folder}` (the math
theory notes), `omp://examples/topic` (a complete math topic), `omp://examples/theme-tennis`,
`omp://lists` (topic icons, licences, locales).

**Tools.**

| Tool | Does |
|---|---|
| `create_pack` | `omp init` in a new folder; `extends: "math-ch"` links the math pack. |
| `add_area`, `add_topic`, `add_skill` | Edit `src/pack.json`, with the same checks as the validator's curriculum part. |
| `write_theory` | Writes `theory.md` and parses it (headings, front matter). |
| `scaffold_topic` | `omp scaffold`, then rewrites `src/topics.ts`. |
| `write_generator`, `write_message`, `write_lesson`, `write_summary`, `write_use` | Replace one topic file. |
| `read_file` | Any file inside the root. |
| `validate_pack` | `omp validate --third-party` (optionally one topic, `sandbox: true`). |
| `sample_problems`, `render_preview` | What a student sees, as text or as the problem data. |
| `build_pack` | `omp pack build`: the file check and a sandbox run (`runBuild`). |
| `create_theme` | Writes a theme folder, validates and builds it. |

**Prompts.** `new-chapter` (theory first, then the steps of the guide) and `new-theme`.

**Fresh modules.** Node caches imported ES modules for the life of a thread, and the agent edits the
pack between calls. Every tool that loads pack code (`jobs.ts`: scaffold, validate, sample, preview,
build) therefore runs in a new worker thread (`worker.ts`) and returns text. Validate and build call
the same operations as `omp` (`runValidate`, `runBuild` in pack-cli `run.ts`); the tools' id, licence,
tier and kind schemas use pack-sdk `ids.ts`.
