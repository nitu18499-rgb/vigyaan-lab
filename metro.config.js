// Metro (the JS bundler). allowOptionalDependencies lets the app start even if an optional package
// (expo-notifications) is missing: the require() in src/services/notify.js is wrapped in try/catch.
const { getDefaultConfig } = require('expo/metro-config');

const config = getDefaultConfig(__dirname);
config.transformer = { ...config.transformer, allowOptionalDependencies: true };

module.exports = config;
