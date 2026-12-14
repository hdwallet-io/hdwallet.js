// SPDX-License-Identifier: MIT

module.exports = {
  preset: 'ts-jest',
  testEnvironment: 'node',
  transform: {
    '^.+\.tsx?$': ['ts-jest', { tsconfig: 'tsconfig.common.json' }],
    '^.+\.jsx?$': ['ts-jest', { tsconfig: 'tsconfig.common.json' }],
  },
  transformIgnorePatterns: [
    '/node_modules/(?!(?:@stablelib|@noble|cbor2|@cto\.af)/)'
  ],
  moduleFileExtensions: [
    'ts', 'tsx', 'js', 'jsx', 'mjs', 'cjs', 'json'
  ],
  moduleNameMapper: {
    '^(\.{1,2}/.*)\.js$': '$1'
  },
  collectCoverageFrom: [
    'src/**/*.ts',
    '!src/**/index.ts'
  ],
  coverageDirectory: 'coverage',
  coverageReporters: [
    'text', 'lcov', 'html'
  ],
  testPathIgnorePatterns: [
    '/node_modules/',
    '/lib.cjs/',
    '/lib.esm/'
  ]
};
