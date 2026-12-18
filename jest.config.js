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
  transformIgnorePatterns: [
    `node_modules/(?!(?:jest-)?(${esmModules})/)`,
  ],
};
