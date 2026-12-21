// Packages shipped as ESM (via their "react-native" export condition) that must
// be transpiled by Babel before Jest can run them.
const esmModules = [
  'react-native',
  '@react-native',
  '@react-native-community',
  'react-native-reanimated',
  'react-native-gesture-handler',
  'react-native-keyboard-controller',
  'react-native-screens',
  'react-native-svg',
  'react-native-mmkv',
  '@react-navigation',
  '@shopify/restyle',
  'react-redux',
  'redux',
  'redux-persist',
  '@reduxjs/toolkit',
  'immer',
  'reselect',
  'redux-thunk',
].join('|');

module.exports = {
  preset: '@react-native/jest-preset',
  setupFilesAfterEnv: ['./jest.setup.js'],
  transformIgnorePatterns: [`node_modules/(?!(?:jest-)?(${esmModules})/)`],
  // Gate coverage on the logic worth unit-testing (domain, data, store,
  // view-models, utils); presentational screens/components are excluded by
  // omission. Barrels and type-only files carry no logic to cover.
  collectCoverageFrom: [
    'src/application/**/*.ts',
    'src/data/**/*.ts',
    'src/presentation/store/**/*.ts',
    'src/presentation/features/**/use*.ts',
    'src/shared/utils/**/*.ts',
    '!src/**/index.ts',
    '!src/**/*.d.ts',
    '!src/**/*.test.ts',
  ],
  // Branch coverage is the real gate: it proves both sides of each decision
  // (Monday-vs-fallback, stored-year-vs-default, the empty-student guards) are
  // exercised — the strongest correctness signal for this logic. The other
  // metrics keep a looser backstop against a coverage cliff.
  coverageThreshold: {
    global: {
      branches: 70,
      statements: 60,
      functions: 60,
      lines: 60,
    },
  },
};
