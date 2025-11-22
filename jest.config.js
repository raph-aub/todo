module.exports = {
  preset: 'ts-jest',
  testEnvironment: 'node',
  roots: ['<rootDir>/packages', '<rootDir>/backend', '<rootDir>/frontend'],
  collectCoverageFrom: [
    'packages/*/src/**/*.{ts,tsx}',
    'backend/src/**/*.{ts,tsx}',
    'frontend/src/**/*.{ts,tsx}',
    '!**/*.d.ts',
    '!**/*.config.{ts,js}',
    '!**/node_modules/**',
    '!**/dist/**',
    '!**/build/**',
    '!**/coverage/**',
  ],
  testMatch: [
    '<rootDir>/packages/*/tests/**/*.{ts,tsx}',
    '<rootDir>/backend/tests/**/*.{ts,tsx}',
    '<rootDir>/frontend/tests/**/*.{ts,tsx}',
    '**/__tests__/**/*.{ts,tsx}',
    '**/*.(test|spec).{ts,tsx}',
  ],
  testPathIgnorePatterns: [
    '/node_modules/',
    '/dist/',
    '/build/',
    '/coverage/',
    '/frontend/tests/e2e/',
  ],
  transform: {
    '^.+\\.(ts|tsx)$': 'ts-jest',
  },
  setupFilesAfterEnv: ['<rootDir>/jest.setup.js'],
  moduleNameMapping: {
    '^@todo/common$': '<rootDir>/packages/common/src',
    '^@todo/common/(.*)$': '<rootDir>/packages/common/src/$1',
    '^@backend/(.*)$': '<rootDir>/backend/src/$1',
    '^@frontend/(.*)$': '<rootDir>/frontend/src/$1',
    '^@/(.*)$': '<rootDir>/frontend/src/$1',
  },
  projects: [
    {
      displayName: 'common',
      testMatch: ['<rootDir>/packages/common/tests/**/*.{ts,tsx}'],
      testEnvironment: 'node',
    },
    {
      displayName: 'backend',
      testMatch: ['<rootDir>/backend/tests/**/*.{ts,tsx}'],
      testEnvironment: 'node',
      setupFilesAfterEnv: ['<rootDir>/backend/tests/setup.ts'],
    },
    {
      displayName: 'frontend',
      testMatch: ['<rootDir>/frontend/tests/**/*.{ts,tsx}'],
      testEnvironment: 'jsdom',
      setupFilesAfterEnv: ['<rootDir>/frontend/tests/setup.ts', '@testing-library/jest-dom'],
      moduleNameMapping: {
        '\\.(css|less|scss|sass)$': 'identity-obj-proxy',
        '\\.(jpg|jpeg|png|gif|eot|otf|webp|svg|ttf|woff|woff2|mp4|webm|wav|mp3|m4a|aac|oga)$':
          '<rootDir>/frontend/tests/__mocks__/fileMock.js',
      },
    },
  ],
  coverageReporters: ['text', 'lcov', 'html'],
  coverageDirectory: 'coverage',
  coverageThreshold: {
    global: {
      branches: 80,
      functions: 80,
      lines: 80,
      statements: 80,
    },
  },
};
