/** @format */

'use strict';
const { defineConfig } = require('@vue/cli-service');
const path = require('path');
require('events').EventEmitter.defaultMaxListeners = 0;
const webpack = require('webpack');
/* 调试时使用，不可删除 */
const MomentLocalesPlugin = require('moment-locales-webpack-plugin');
const searchMultiPages = require('./config/multiplePages');
const Webpackbar = require('webpackbar');

const MonacoWebpackPlugin = require('monaco-editor-esm-webpack-plugin');

const assetsCDN = {
  externals: {
    vue: 'Vue',
    'vue-router': 'VueRouter',
    vuex: 'Vuex',
    LayoutCore: 'LayoutCore',
  },
  assets: {
    js: [`/vue2.7.14${process.env.NODE_ENV === 'production' ? '.min' : ''}.js`, `/vuex.min.js`, `/vue-router.min.js`],
  },
};

const { getOutPut, hussarConfig, searchDllReferences, CopyStaticPublic } = require('./config/vueConfigSetting');
const { resolve } = require('./config/common');
const StartLogPlugin = require('./config/startLogPlugin');
const setupMiddlewares = require('./config/setupMiddlewares.js');
const pages = searchMultiPages();

const { name, dependencies } = require('./package');
let alldeps = [];
alldeps.push(/[/\\]node_modules[/\\]/);

const startPage = process.env.VUE_APP_START_PAGE;
const startPages = startPage ? startPage.split(',') : [];
const buildConsole = process.argv.includes('console') && process.argv.includes('--envType');
console.log(pages, 'pages');
const startDesigner = startPages.includes('designer');

const rawArgv = process.argv.slice(2);
const args = require('minimist')(rawArgv, {});
const ignoreCopyList = args.ignoreStaticCopyList ? args.ignoreStaticCopyList.split(',') : [];

const isOpenSupportMode = process.env.VUE_APP_SUPPORT_FIREFOX51 && process.env.VUE_APP_SUPPORT_FIREFOX51 === 'yes';
// 默认不兼容，开启影响编译性能
if (!isOpenSupportMode) {
  alldeps = [];
}

module.exports = defineConfig({
  lintOnSave: process.env.NODE_ENV !== 'production',
  pages,
  assetsDir: 'static',
  publicPath: process.env.VUE_APP_LOCAL_UNRESTART === 'yes' ? '/' : './',
  outputDir: buildConsole ? 'dist/console' : 'dist',
  devServer: {
    client: {
      overlay: false,
    },
    port: process.env.VUE_APP_HUSSAR_FRONT_PORT || 8081,
    historyApiFallback: false,
    proxy: require('./config/devToolsProxy').proxies,
    headers: {
      'Access-Control-Allow-Origin': '*',
    },
    compress: false,
    hot: 'only',
    setupMiddlewares,
  },
  configureWebpack: (config) => {
    const sassLoader = require.resolve('sass-loader');
    config.module.rules
      .filter((rule) => {
        return rule.test.toString().indexOf('scss') !== -1;
      })
      .forEach((rule) => {
        rule.oneOf.forEach((oneOfRule) => {
          const sassLoaderIndex = oneOfRule.use.findIndex((item) => item.loader === sassLoader);
          oneOfRule.use.splice(sassLoaderIndex, 0, {
            loader: require.resolve('css-unicode-loader'),
          });
        });
      });
    let plugins = [
      new Webpackbar({ name: 'HUSSAR' }),
      new webpack.ProvidePlugin({
        $: 'jquery',
        jQuery: 'jquery',
        'windows.jQuery': 'jquery',
        process: 'process/browser',
      }), // 剥离除 “en” 以外的所有语言环境。
      new MomentLocalesPlugin(), // dll编译优化配置
      new StartLogPlugin(), // 项目启动时打印console端地址
      ...hussarConfig(),
      // ...vfgConfig(),
      // ...themeConfig(),
      // ...bpmConfig(),
      // ...hussarNoCodeConfig(), // 处理零代码 hussarAppFrame 和 hussarNoCode  public 下资源文件复制 到对应文件夹下
    ];
    if (process.env.NODE_ENV === 'production') {
      plugins = [
        ...plugins,
        ...searchDllReferences(), // 单独处理hussar-config包中的图片
      ];
      if (!buildConsole) {
        plugins.push(
          ...CopyStaticPublic(ignoreCopyList),
        );
      }
    } else {
      plugins = [...plugins];
    }
    return {
      // provide the app's title in webpack's name field, so that
      // it can be accessed in index.html to inject the correct title.
      name,
      output: getOutPut(name),
      devtool: !process.env.VUE_APP_APP_TYPE && process.env.NODE_ENV === 'development' ? 'eval-cheap-source-map' : false,
      watchOptions: {
        aggregateTimeout: 3000,
        poll: false,
      },
      cache: {
        type: 'filesystem',
        cacheDirectory: path.resolve(__dirname, 'node_modules/.cache/webpack'),
      },
      resolve: {
        alias: {
          '@': resolve('src'),
        },
        plugins: [require('./config/dynamicAlias')],
        fallback: {
          path: require.resolve('path-browserify'),
          process: require.resolve('process/browser'),
          stream: false,
          zlib: false,
        },
        enforceExtension: false,
      },
      plugins,
      optimization: {
        runtimeChunk: false,
      },
    };
  },
  productionSourceMap: false,
  transpileDependencies: [
    '@hussar/components',
    '@hussar/app-core-components',
    ...alldeps
  ],
  // transpileDependencies: [/[/\\]node_modules[/\\]/],
  css: {
    // extract: true,
    loaderOptions: {
      sass: {
        additionalData: `@import "~@/assets/theme/themeMixin.scss";`,
      },
    },
  },
  chainWebpack(config) {
    config.plugins.delete('eslint');
    config.plugins.delete('preload-index'); // TODO: need test
    config.plugins.delete('preload-console');
    config.plugins.delete('prefetch-console'); // TODO: need test
    config.plugins.delete('prefetch-index');
    config.externals(assetsCDN.externals);
    if (buildConsole) {
      config.plugin('html-console').tap((args) => {
        args[0].cdn = assetsCDN.assets;
        return args;
      });
    } else {
      config.plugin('html-index').tap((args) => {
        args[0].cdn = assetsCDN.assets;
        return args;
      });
    }

    /**
     * 处理CDN静态文件
     * start -------
     */
    config.externals(assetsCDN.externals);
    if (buildConsole) {
      config.plugin('html-console').tap((args) => {
        args[0].cdn = assetsCDN.assets;
        return args;
      });
    } else {
      config.plugin('html-index').tap((args) => {
        args[0].cdn = assetsCDN.assets;
        return args;
      });
    }

    // 本地多入口配置
    if (process.env.NODE_ENV !== 'production') {
      startPages.forEach((page) => {
        config.plugins.delete(`preload-${page}`);
        config.plugins.delete(`prefetch-${page}`);
        config.plugin(`html-${page}`).tap((args) => {
          args[0].cdn = assetsCDN.assets;
          return args;
        });
      });
    }
    /**
     * end -------
     */
    if (startDesigner) {
      config.plugin('monaco').use(new MonacoWebpackPlugin());
      config.module
        .rule('monaco-editor')
        .test(/\.js/)
        .enforce('pre')
        .include.add(/node_modules[\\/]monaco-editor[\\/]esm/)
        .end()
        .use('monaco-loader')
        .loader(MonacoWebpackPlugin.loader)
        .end();
    }

    // set svg-sprite-loader
    config.module.rule('svg').exclude.add(resolve('src/icons')).end();

    config.module
      .rule('bmp')
      .test(/\.bmp$/)
      .exclude.add(path.resolve(__dirname, 'node_modules')) // 排除node_modules
      .end()
      .use('url-loader')
      .loader('url-loader')
      .end();
    config.module
      .rule('icons')
      .test(/\.svg$/)
      .include.add(resolve('src/icons'))
      .end()
      .use('svg-sprite-loader')
      .loader('svg-sprite-loader')
      .options({
        symbolId: 'icon-[name]',
      })
      .end();

    // set preserveWhitespace
    config.module
      .rule('vue')
      .use('vue-loader')
      .loader('vue-loader')
      .tap((options) => {
        options.compilerOptions.preserveWhitespace = true;
        return options;
      })
      .end();

    // file templating
    config.module
      .rule('mjs')
      .test(/\.m?js$/)
      .resolve.set('fullySpecified', false)
      .end();

    config.module
      .rule('template-multiplex')
      .exclude.add(path.resolve(__dirname, 'node_modules')) // 排除node_modules
      .end()
      .test(/\.template\.\w+$/)
      .use(resolve('config/TemplateMultiplexLoader'))
      .loader(resolve('config/TemplateMultiplexLoader'))
      .end();

    // DevServer open browser
    config.when(
      process.env.NODE_ENV === 'development' && process.env.VUE_APP_DEV_SERVER_OPEN != null && process.env.VUE_APP_APP_TYPE !== 'child',
      (config) => config.devServer.open(process.env.VUE_APP_DEV_SERVER_OPEN || true),
      // .openPage(process.env.VUE_APP_DEV_SERVER_OPEN_PAGE || '')
    );
    config.when(
      process.env.NODE_ENV === 'development',
      (config) => {
        config.optimization.splitChunks({
          cacheGroups: {
            default: false,
            common: {
              name: 'chunk-common', // 打包后的文件名
              chunks: 'all', //
              minChunks: Object.keys(pages).length,
              maxInitialRequests: 5,
              minSize: 0,
              priority: 1,
              reuseExistingChunk: true,
            },
          },
        });
      }
    );
    config.when(
      process.env.NODE_ENV !== 'development',
      (config) => {
        // config.plugin('extract-css').use(MiniCssExtractPlugin);
        // config.plugin('extract-css').tap(() => [
        //   {
        //     ignoreOrder: true,
        //     filename: 'static/css/[name].css',
        //     chunkFilename: 'static/css/[name].css',
        //   },
        // ]);
        config.optimization.splitChunks({
          cacheGroups: {
            default: false
          }
        });
        config.optimization.runtimeChunk('single');
        config.optimization.minimizer('terser').tap((args) => {
          args[0].terserOptions.output = {
            comments: false,
          };
          return args;
        });
      }, // runtime文件设置共享
    );
    // config.optimization.minimize(false);  // 默认开启代码压缩
    // Define the rule for handling ESM files
    config.module
      .rule('esm') // Give the rule a descriptive name
      .exclude.add(path.resolve(__dirname, 'node_modules')) // 排除node_modules
      .end()
      .test(/\.esm\.js$/) // Specify the file type to match (ESM files)
      .use('babel-loader') // Use the desired loader (babel-loader in this case)
      .loader('babel-loader') // Specify the loader again (optional for clarity)
      .end();
  },
});
