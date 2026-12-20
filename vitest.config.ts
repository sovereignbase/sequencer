import { defineConfig as define_config } from 'vitest/config'
import { playwright } from '@vitest/browser-playwright'
import { fileURLToPath } from 'node:url'
import { reportDirectory, testBuild } from './test/.runWith/configuration.ts'

/**
 * Runs the Projection, invariant, and generative stress suites against
 * the current source tree while publishing test and V8 coverage reports.
 */
export default define_config({
  cacheDir: 'temp/vite-cache',
  // Frozen test trees share dependencies outside their own root.
  server: {
    fs: {
      allow: [
        fileURLToPath(new URL('.', import.meta.url)),
        fileURLToPath(
          new URL('.', import.meta.resolve('@vitest/coverage-v8/browser'))
        ),
      ],
    },
  },
  test: {
    projects: [
      {
        extends: true,
        test: {
          name: 'Projection',
          sequence: { groupOrder: 0 },
          include: ['test/Projection/**/*.test.ts'],
          environment: 'node',
        },
      },
      {
        extends: true,
        test: {
          name: 'invariants',
          sequence: { groupOrder: 1 },
          include: [
            'test/invariants/**/test.ts',
            'test/invariants/**/*.test.ts',
          ],
          browser: {
            enabled: true,
            headless: true,
            provider: playwright(),
            instances: [{ browser: 'chromium' }],
          },
        },
      },
      {
        extends: true,
        test: {
          name: 'stress',
          sequence: { groupOrder: 2 },
          include: [
            'test/stress/**/*.test.ts',
            'test/integration/**/test.ts',
            'test/validation/**/test.ts',
          ],
          environment: 'node',
        },
      },
    ],
    environment: 'node',
    fileParallelism: false,
    testTimeout: testBuild === 'sanitizers' ? 300_000 : 30_000,
    hookTimeout: testBuild === 'sanitizers' ? 300_000 : 30_000,
    setupFiles: ['test/.runWith/setup.ts'],
    sequence: { hooks: 'stack' },
    reporters: [
      'default',
      ['html', { outputDir: `${reportDirectory}/vitest` }],
      'json',
    ],
    outputFile: {
      json: `${reportDirectory}/vitest-results.json`,
    },
    coverage: {
      enabled: true,
      thresholds: {
        statements: 100,
        branches: 100,
        functions: 100,
        lines: 100,
      },
      provider: 'v8',
      include: ['src/typescript/**/*.ts'],
      exclude: [
        'src/typescript/wasm/raw/**',
        'src/typescript/helpers/serializers/**',
      ],
      reporter: ['text', 'html', 'json-summary', 'lcov'],
      reportsDirectory: `${reportDirectory}/coverage`,
      reportOnFailure: true,
    },
  },
})
