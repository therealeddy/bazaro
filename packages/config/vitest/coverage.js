const filesWithoutLogic = ['src/**/types.ts', 'src/**/*.d.ts'];

const MINIMUM_COVERAGE = 90;

export function coverageConfig({ exclude = [] } = {}) {
  return {
    provider: 'v8',
    include: ['src/**/*.{ts,tsx}'],
    exclude: [...filesWithoutLogic, ...exclude],
    reporter: ['text', 'html', 'lcov'],
    thresholds: {
      statements: MINIMUM_COVERAGE,
      branches: MINIMUM_COVERAGE,
      functions: MINIMUM_COVERAGE,
      lines: MINIMUM_COVERAGE,
    },
  };
}
