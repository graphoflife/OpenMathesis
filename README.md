# OpenMathesis

An adaptive, fully offline learning app for Swiss schools, grades 1–9, starting with mathematics. It
works in German, French, Italian, English and Romansh, without accounts, network access or tracking.
Students practise in a feed of generated problems that adapts to them; teachers see where the class
stands by scanning QR codes from the students' devices. Content comes from packs, so new chapters,
subjects and themes can be added, also by AI agents through an MCP interface.

**Try it:** https://graphoflife.github.io/OpenMathesis/ (installable as an app; works offline after the
first visit).

**Status:** phase 1 of the [roadmap](PLAN.md#14-roadmap) is in progress. Phase 0 built the app shell
(languages, profiles, subject tiles, settings, offline PWA); exercises come with phase 1. Progress:
[docs/progress.md](docs/progress.md).

## Run it

Requires Node 24 and pnpm 12.

```bash
pnpm install
```

```bash
pnpm dev
```

Production build and end-to-end tests (uses the installed Google Chrome):

```bash
pnpm build && pnpm e2e
```

All commands: [docs/architecture/tooling.md](docs/architecture/tooling.md).

## Documentation

- [PLAN.md](PLAN.md): decisions, architecture, learning engine, roadmap.
- [docs/README.md](docs/README.md): index of all documentation.

## Contributing

New chapters, subjects, themes and add-ons are welcome, also from teachers working with an AI agent. How
content is built: [PLAN.md](PLAN.md) sections 7 and 13 and [docs/authoring/](docs/authoring/).

## License

[MIT](LICENSE). You may use, change and share OpenMathesis freely, and build add-ons and learning packs
under any license. Third-party dependencies, fonts and assets are all under permissive licenses (checked by
`pnpm check-licenses`).
