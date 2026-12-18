import { defineConfig as define_config } from 'vitest/config'
import { playwright } from '@vitest/browser-playwright'

/**
 * Runs the Projection, convergence, and generative stress suites against
 * the current source tree while publishing test and V8 coverage reports.
 */
export default define_config({
  test: {
    projects: [
      {
        extends: true,
        test: {
          name: 'Projection',
          include: ['test/Projection/**/*.test.ts'],
          environment: 'node',
        },
      },
      {
        extends: true,
        test: {
          name: 'convergence',
          include: ['test/convergence/**/test.ts'],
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
    testTimeout: 30_000,
    reporters: [
      'default',
      ['html', { outputDir: 'docs/tests/vitest' }],
      'json',
    ],
    outputFile: {
      json: 'docs/tests/vitest-results.json',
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
      reportsDirectory: 'docs/tests/coverage',
      reportOnFailure: true,
    },
  },
})
