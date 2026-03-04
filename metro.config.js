const { getDefaultConfig, mergeConfig } = require('@react-native/metro-config');

const config = {
  resolver: {
    assetExts: ['glb','gltf','obj','mtl','png','jpg','jpeg']
  }
};

module.exports = mergeConfig(getDefaultConfig(__dirname), config);