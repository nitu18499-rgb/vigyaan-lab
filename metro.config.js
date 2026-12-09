// Metro (the JS bundler). allowOptionalDependencies lets the app start even if an optional package
// is missing (kept as a safety net).
const { getDefaultConfig } = require('expo/metro-config');

const config = getDefaultConfig(__dirname);
config.transformer = { ...config.transformer, allowOptionalDependencies: true };

module.exports = config;
