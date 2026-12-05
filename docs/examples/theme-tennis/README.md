# Example theme pack: Tennis

A theme pack "in the style of" a clay tennis court, made outside the app (CC0). Build and check it:

```bash
pnpm omp theme build docs/examples/theme-tennis --out tennis.theme.json
```

Then load `tennis.theme.json` in the app: Settings → Designs → "Design laden". The format is in
[docs/specs/theme-pack.md](../../specs/theme-pack.md), the guide in
[docs/authoring/themes.md](../../authoring/themes.md). The end-to-end test `personal.spec.ts` builds
and imports this folder.
