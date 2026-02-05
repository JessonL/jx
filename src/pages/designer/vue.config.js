const path = require('path');
const MonacoWebpackPlugin = require('monaco-editor-esm-webpack-plugin');
const webpack = require('webpack');

function resolve(dir) {
  return path.join(__dirname, dir);
}
const publicPath = './';
const assetsCDN = {
  externals: {
    vue: 'Vue',
    'vue-router': 'VueRouter',
    vuex: 'Vuex',
    LayoutCore: 'LayoutCore'
  },
  assets: {
    js: [`vue2.7.14${process.env.NODE_ENV === 'production' ? '.min' : ''}.js`, `vuex.min.js`, `vue-router.min.js`],
  }
};

module.exports = {
  lintOnSave: process.env.NODE_ENV !== 'production',
  configureWebpack: (config) => {
    // config.devtool = 'source-map';
    config.module.rules
      .filter((rule) => rule.test.toString().indexOf('scss') !== -1)
      .forEach((item) => {
        item.oneOf.forEach((oneOfRule) => {
          oneOfRule.use.splice(oneOfRule.use.indexOf(require.resolve('sass-loader')), 0, { loader: require.resolve('css-unicode-loader') });
        });
      });
    config.resolve = {
      fallback: {
        path: require.resolve('path-browserify'),
        process: require.resolve('process/browser'),
      },
      extensions: ['.js', '.vue', '.css', '.scss', '.json', '.jsx'],
      enforceExtension: false,
    };
  },
  productionSourceMap: false,
  publicPath,
  outputDir: '../../../dist/hussarNoCode/',
  devServer: {
    port: 8088,
    compress: false,
    historyApiFallback: false,
    client: {
      overlay: false,
    },
    hot: 'only',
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
      '/hussarNoCode': {
        target: process.env.VUE_APP_URL_TARGET,
        ws: true,
        changeOrigin: true,
        pathRewrite: {
          '^/hussarNoCode': '',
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
      '/public_release': {
        target: process.env.VUE_APP_URL_TARGET,
        ws: true,
        changeOrigin: true,
        pathRewrite: {
          '^/public_release': '/public_release',
        },
      },
      '/dash_public_release': {
        target: process.env.VUE_APP_URL_TARGET,
        ws: true,
        changeOrigin: true,
        pathRewrite: {
          '^/dash_public_release': '/dash_public_release',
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
  transpileDependencies: ['@hussar/components', '@hussar/app-core-components', '@hussar/board-designer', '@wchbrad/vue-easy-tree', 'postcss-scopify', 'chalk', 'support-color'],

  chainWebpack(config) {
    config.plugin('monaco').use(new MonacoWebpackPlugin());

    config.plugin('provide').use(new webpack.ProvidePlugin({
      process: 'process/browser',
    }));

    config.module
      .rule('monaco-editor')
      .test(/\.js/)
      .enforce('pre')
      .include
      .add(/node_modules[\\/]monaco-editor[\\/]esm/)
      .end()
      .use('monaco-loader')
      .loader(MonacoWebpackPlugin.loader)
      .end();
    config.plugins.delete('preload');
    config.plugins.delete('prefetch');
    config.externals(assetsCDN.externals);
    config.plugin('html').tap((args) => {
      args[0].cdn = assetsCDN.assets;
      return args;
    });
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
  },
};
