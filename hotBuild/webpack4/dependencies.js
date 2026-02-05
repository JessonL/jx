const dependenciesChangeVersion = {
  postcss: '7.0.39',
  '@vue/babel-preset-app': '4.5.19',
  '@vue/cli-plugin-babel': '4.5.19',
  '@vue/cli-plugin-eslint': '4.5.19',
  '@vue/cli-plugin-router': '4.5.19',
  '@vue/cli-plugin-unit-jest': '4.5.19',
  '@vue/cli-plugin-unit-mocha': '3.12.1',
  '@vue/cli-plugin-vuex': '4.5.19',
  '@vue/cli-service': '4.5.19',
  'cache-loader': '2.0.1',
  'compression-webpack-plugin': '3.1.0',
  'copy-webpack-plugin': '4.6.0',
  'css-loader': '1.0.1',
  'html-webpack-plugin': '^3.2.0',
  'mini-css-extract-plugin': '^0.9.0',
  'postcss-loader': '3.0.0',
  'postcss-scss': '^2.0.0',
  'sass-loader': '10.4.1',
  'url-loader': '1.1.2',
  webpack: '4.46.0',
  'webpack-cli': '4.10.0',
};
const dependenciesDelete = {
  resolutions: {
    'mini-css-extract-plugin': '2.9.1',
    // '@wchbrad/vue-easy-tree': '1.0.13'
  },
  devDependencies: {
    '@module-federation/enhanced': '^0.0.15',
    '@module-federation/runtime': '0.1.2',
    'node-libs-browser': '^2.2.1',
    'speed-measure-webpack-plugin': '1.5.0',
    webpackbar: '6.0.1'
  }
};
const dependenciesAdd = {
  dependencies: {
    'path-browserify': '^1.0.1',
  }
};
module.exports = {
  dependenciesChangeVersion,
  dependenciesDelete,
  dependenciesAdd
};
