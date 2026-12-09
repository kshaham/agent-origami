module.exports = {
  testEnvironment: 'jsdom',

  // Transform files with Babel
  transform: {
    '^.+\\.(js|jsx|ts|tsx)$': 'babel-jest',
  },

  // Module name mapping for path aliases
  moduleNameMapper: {
    '^@/(.*)$': '<rootDir>/client/src/$1',
    '^@components/(.*)$': '<rootDir>/client/src/components/$1',
    '^@lib/(.*)$': '<rootDir>/client/src/lib/$1',
    '^@hooks/(.*)$': '<rootDir>/client/src/hooks/$1',
    '^@pages/(.*)$': '<rootDir>/client/src/pages/$1',
    '^@data/(.*)$': '<rootDir>/client/src/data/$1',
    '^@shared/(.*)$': '<rootDir>/shared/$1',
    '^@assets/(.*)$': '<rootDir>/attached_assets/$1',
    '\\.(css|less|scss|sass)$': 'identity-obj-proxy',
  },

  // Setup files
  setupFilesAfterEnv: ['<rootDir>/jest.setup.cjs'],

  // Test patterns
  testMatch: ['**/__tests__/**/*.test.js', '**/__tests__/**/*.test.jsx'],

  // Ignore patterns
  testPathIgnorePatterns: ['/node_modules/', '/dist/', '/build/', '/e2e/'],

  // Coverage
  collectCoverageFrom: [
    'client/src/**/*.{js,jsx}',
    'server/**/*.js',
    'shared/**/*.js',
    '!**/node_modules/**',
    '!**/dist/**',
    '!**/coverage/**',
    '!**/*.config.js',
    '!**/e2e/**',
    '!client/src/components/examples/**',
    '!client/src/components/ui/chart.jsx',
    '!client/src/components/ui/command.jsx',
    '!client/src/components/ui/drawer.jsx',
    '!client/src/components/ui/form.jsx',
    '!client/src/components/ui/pagination.jsx',
    '!client/src/components/ui/resizable.jsx',
    '!client/src/components/ui/sidebar.jsx',
    '!client/src/components/ui/table.jsx',
  ],

  coverageDirectory: 'coverage',
  coverageReporters: ['text', 'lcov', 'html'],

  // Reporters
  reporters: [
    'default',
    [
      'jest-junit',
      {
        outputDirectory: 'build/test-results/test',
        outputName: 'test-results.xml',
      },
    ],
  ],

  // Timeouts
  testTimeout: 5000,

  // Clear mocks between tests
  clearMocks: true,
  restoreMocks: true,

  // Verbose output
  verbose: false,
};
