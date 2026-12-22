const path = require('path');
const { getDefaultConfig } = require('expo/metro-config');

const libraryRoot = path.resolve(__dirname, '..');
const exampleModules = path.join(__dirname, 'node_modules');

/**
 * Runs the example against the library source in ../lib instead of a published
 * copy, so changes to the library show up with Fast Refresh.
 */
const config = getDefaultConfig(__dirname);

config.watchFolders = [path.join(libraryRoot, 'lib')];
config.resolver.extraNodeModules = {
  react: path.join(exampleModules, 'react'),
  'react-native': path.join(exampleModules, 'react-native'),
};
const defaultResolveRequest = config.resolver.resolveRequest;
config.resolver.resolveRequest = (context, moduleName, platform) => {
  if (moduleName === '@mahesh-antroliya/react-native-shimmer-placeholder') {
    return {
      type: 'sourceFile',
      filePath: path.join(libraryRoot, 'lib', 'ShimmerPlaceholder.js'),
    };
  }
  return (defaultResolveRequest || context.resolveRequest)(context, moduleName, platform);
};

module.exports = config;
