module.exports = {
  preset: '@vue/cli-plugin-unit-jest/presets/no-babel',
  testMatch: ['**/tests/unit/**/*.spec.[jt]s?(x)'],
  transform: {
    '^.+\\.vue$': 'vue-jest',
    '^.+\\.(js|jsx)$': 'babel-jest',
  },
  moduleNameMapper: {
    '^@/(.*)$': '<rootDir>/src/$1',
    // Mock de archivos estáticos
    '\\.(jpg|jpeg|png|gif|webp|svg)$': '<rootDir>/src/tests/__mocks__/fileMock.js',
    '\\.(css|scss)$': '<rootDir>/src/tests/__mocks__/styleMock.js',
  },
  testEnvironment: 'jsdom',
  coverageDirectory: 'coverage',
  collectCoverageFrom: [
    'src/components/**/*.{vue,js}',
    'src/store/**/*.js',
    'src/views/**/*.vue',
    '!src/main.js',
  ],
}
