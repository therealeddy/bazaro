const filesWithoutLogic = ['src/**/types.ts', 'src/**/*.d.ts'];

const MINIMUM_COVERAGE = 90;

const REPOSITORY_ROOT = '../..';

export function coverageConfig({ exclude = [] } = {}) {
  return {
    provider: 'v8',
    include: ['src/**/*.{ts,tsx}'],
    exclude: [...filesWithoutLogic, ...exclude],
    reporter: ['text', 'html', ['lcov', { projectRoot: REPOSITORY_ROOT }]],
    thresholds: {
      statements: MINIMUM_COVERAGE,
      branches: MINIMUM_COVERAGE,
      functions: MINIMUM_COVERAGE,
      lines: MINIMUM_COVERAGE,
    },
  };
}
