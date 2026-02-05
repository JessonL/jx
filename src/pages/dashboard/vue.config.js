const path = require('path');
const webpack = require('webpack');

function resolve(dir) {
  return path.join(__dirname, dir);
}
const publicPath = './';
const assetsCDN = {
  externals: {
    vue: 'Vue',
    'vue-router': 'VueRouter',
    vuex: 'Vuex'
  },
  assets: {
    js: [`vue2.7.14${process.env.NODE_ENV === 'production' ? '.min' : ''}.js`, `vuex.min.js`, `vue-router.min.js`],
  }
};

module.exports = {
  lintOnSave: process.env.NODE_ENV !== 'production',
  productionSourceMap: false,
  publicPath,
  outputDir: '../../../dist/hussarDashboard/',
  devServer: {
    hot: 'only',
    port: 9000,
    compress: false,
    historyApiFallback: false,
    client: {
      overlay: false,
    },
    // 解决跨域
    proxy: {
      '/hussarvfg': {
        target: process.env.VUE_APP_URL_TARGET,
        ws: true,
        changeOrigin: true,
        pathRewrite: {
          '^/hussarvfg': '',
        },
      },
      '/hussarDashboard': {
        target: process.env.VUE_APP_URL_TARGET,
        ws: true,
        changeOrigin: true,
        pathRewrite: {
          '^/hussarDashboard': '',
        },
      },
      '/api': {
        target: process.env.VUE_APP_URL_TARGET,
        ws: true,
        changeOrigin: true,
        pathRewrite: {
          '^/api': '',
        },
      },
    },
  },
  css: {
    loaderOptions: {
      sass: {
        sassOptions: {
          outputStyle: 'expanded',
        },
      },
    },
  },
  transpileDependencies: ['@hussar/components', '@hussar/app-core-components', '@hussar/board-designer'],
  configureWebpack: {
    resolve: {
      extensions: ['.js', '.vue', '.css', '.scss', '.json', '.jsx'],
      enforceExtension: false,
      fallback: {
        path: require.resolve('path-browserify'),
        process: require.resolve('process/browser'),
      },
    },
  },
  chainWebpack(config) {
    config.plugins.delete('preload');
    config.plugins.delete('prefetch');
    config.externals(assetsCDN.externals);
    config.plugin('html').tap((args) => {
      args[0].cdn = assetsCDN.assets;
      return args;
    });
    config.plugin('provide').use(new webpack.ProvidePlugin({
      process: 'process/browser',
    }));
    // set svg-sprite-loader
    config.module.rule('svg').exclude.add(resolve('src/icons')).end();
    config.module
      .rule('icons')
      .test(/\.svg$/)
      .include.add(resolve('src/icons'))
      .end()
      .use('svg-sprite-loader')
      .loader('svg-sprite-loader')
      .options({
        symbolId: '[name]',
      })
      .end();
    // Define the rule for handling ESM files
    config.module
      .rule('esm') // Give the rule a descriptive name
      .test(/\.esm\.js$/) // Specify the file type to match (ESM files)
      .use('babel-loader') // Use the desired loader (babel-loader in this case)
      .loader('babel-loader') // Specify the loader again (optional for clarity)
      .end();
  },
};
