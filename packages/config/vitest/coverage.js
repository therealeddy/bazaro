const filesWithoutLogic = ['src/**/index.ts', 'src/**/types.ts', 'src/**/*.d.ts'];

export function coverageConfig({ exclude = [] } = {}) {
  return {
    provider: 'v8',
    include: ['src/**/*.{ts,tsx}'],
    exclude: [...filesWithoutLogic, ...exclude],
    reporter: ['text', 'html', 'lcov'],
  };
}
