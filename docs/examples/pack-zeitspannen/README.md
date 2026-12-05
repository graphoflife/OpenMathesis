# Zeitspannen

An OpenMathesis content pack (made with `omp init`).

This example was written entirely through the MCP server (`create_pack`, `add_topic`, `write_theory`,
`add_skill`, `scaffold_topic`, `write_*`, `validate_pack`, `build_pack`); `packages/mcp/src/server.test.ts`
repeats that run, and `apps/app/e2e/packs.spec.ts` imports the built file into the app. It extends the
mathematics pack: the topic sits in its area "quantities" and the skills build on its skills.
Two skills: hours and minutes into minutes (`zeit.hmin`) and the time span between two clock times
(`zeit.spanne`). Build it with `pnpm omp pack build docs/examples/pack-zeitspannen`.

1. Add areas, topics and skills to `src/pack.json`.
2. Write each topic's theory note first: `topics/<folder>/theory.md`
   (format: docs/authoring/theory-template.md in the OpenMathesis repository).
3. `omp scaffold <this folder> <topic id>` writes the topic's code files; fill in every TODO.
4. `omp validate <this folder> --third-party` until there are no errors.
5. `omp pack build <this folder>` writes the pack file to load in the app
   (Settings → Packs → "Paket laden").

Guide: docs/authoring/packs.md.
