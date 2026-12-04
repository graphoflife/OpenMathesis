import { defineConfig } from 'vitest/config'

export default defineConfig({
  test: {
    projects: [
      {
        test: {
          name: 'pure',
          environment: 'node',
          include: [
            'packages/*/src/**/*.test.ts',
            'packs/*/src/**/*.test.ts',
            'packs/*/test/**/*.test.ts',
            'tools/*/src/**/*.test.ts',
          ],
        },
      },
      'packages/ui',
      'packages/widgets',
      'apps/app',
    ],
  },
})
