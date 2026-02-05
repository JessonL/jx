'use strict';
require('events').EventEmitter.defaultMaxListeners = 0;
// const StatoscopeWebpackPlugin = require('@statoscope/webpack-plugin').default;
// aaa
const webpack = require('webpack');
const defaultSettings = require('./src/config/settings.js');
/* 调试时使用，不可删除*/
const MomentLocalesPlugin = require('moment-locales-webpack-plugin');
const searchMultiPages = require('./config/multiplePages.js');
const MiniCssExtractPlugin = require('mini-css-extract-plugin');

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

const {
  getOutPut,
  hussarConfig,
  searchDllReferences,
  vfgConfig,
  themeConfig,
  noCodeConfig,
  appConfig,
  bpmConfig,
  hussarNoCodeConfig,
  consoleConfig,
  CopyStaticPublic
} = require('./config/vueConfigSetting.js');
const { resolve } = require('./config/common.js');
const StartLogPlugin = require('./config/startLogPlugin.js');

const pages = searchMultiPages();
const { name, dependencies } = require('./package');
const alldeps = Object.keys(dependencies);
alldeps.push('@wangeditor');
alldeps.push('hussar-pinyin-pro');
// alldeps.push('hussar-workstation-config');
alldeps.push('copy-text-to-clipboard');
alldeps.push('vue-grid-layout');
alldeps.push('cli-plugin-babel');
alldeps.push('hussar-layout');

alldeps.push('HussarBaseUIComponent');
alldeps.push('@hussar/ckeditor5');
alldeps.push('@vue/cli-plugin-babel');
alldeps.push('flexsearch');
module.exports = {
  lintOnSave: process.env.NODE_ENV !== 'production',
  pages,
  assetsDir: 'static',
  publicPath: process.env.VUE_APP_LOCAL_UNRESTART === 'yes' ? '/' : './',
  outputDir: 'dist',
  devServer: {
    overlay: {
      // 暂时关闭此配置，可视化设计器生成的页面存在警告
      // warnings: true,
      errors: false
    },
    port: process.env.VUE_APP_HUSSAR_FRONT_PORT || 8081,
    disableHostCheck: true,
    historyApiFallback: false,
    proxy: require('./config/devToolsProxy.js').proxies,
    watchOptions: {
      aggregateTimeout: 3000
    },
    headers: {
      'Access-Control-Allow-Origin': '*'
    },
    compress: true,
    contentBase: './static-vfg',
    contentBasePublicPath: '/hussarvfg',
    watchContentBase: false
  },
  configureWebpack: (config) => {
    const sassLoader = require.resolve('sass-loader');
    config.module.rules
      .filter((rule) => {
        return rule.test.toString().indexOf('scss') !== -1;
      })
      .forEach((rule) => {
        rule.oneOf.forEach((oneOfRule) => {
          const sassLoaderIndex = oneOfRule.use.findIndex(
            (item) => item.loader === sassLoader
          );
          oneOfRule.use.splice(sassLoaderIndex, 0, {
            loader: require.resolve('css-unicode-loader')
          });
        });
      });
    return {
      // provide the app's title in webpack's name field, so that
      // it can be accessed in index.html to inject the correct title.
      name,
      output: getOutPut(name),
      devtool:
        !process.env.VUE_APP_APP_TYPE && process.env.NODE_ENV === 'development'
          ? 'eval-cheap-module-source-map'
          : false,
      resolve: {
        alias: {
          '@': resolve('src')
        },
        plugins: [require('./config/dynamicAlias.js')]
      },
      plugins: [
        new webpack.ProvidePlugin({
          $: 'jquery',
          jQuery: 'jquery',
          'windows.jQuery': 'jquery'
        }), // 剥离除 “en” 以外的所有语言环境。
        new MomentLocalesPlugin(), // dll编译优化配置
        new StartLogPlugin(), // 项目启动时打印console端地址
        ...searchDllReferences(), // 单独处理hussar-config包中的图片
        ...hussarConfig(),
        // ...vfgConfig(),
        // ...themeConfig(),
        // ...noCodeConfig(),
        // ...appConfig(),
        // ...bpmConfig(),
        // ...hussarNoCodeConfig(), // 处理零代码 hussarAppFrame 和 hussarNoCode  public 下资源文件复制 到对应文件夹下
        // ...consoleConfig(),
        ...CopyStaticPublic()
      ],
      optimization: {
        runtimeChunk: false
      }
    };
  },
  productionSourceMap: false,
  transpileDependencies: [
    'hussar-nocode-app',
    '@hussar/components',
    '@hussar/app-core-components',
    // ...alldeps
    // 'supports-color',
    // 'path-browserify'
  ],
  css: {
    // extract: true,
    loaderOptions: {
      sass: {
        additionalData: `@import "~@/assets/theme/themeMixin.scss";`
      }
    }
  },
  chainWebpack(config) {
    config.plugins.delete('preload-index'); // TODO: need test
    config.plugins.delete('preload-console');
    config.plugins.delete('prefetch-console'); // TODO: need test
    config.plugins.delete('prefetch-index');

    // config.plugin('extract-css').tap(() => [
    //   {
    //     ignoreOrder: true
    //   }
    // ]);

    /**
     * 处理CDN静态文件
     * start -------
     */
    config.externals(assetsCDN.externals);
    // config.plugin('html-console').tap((args) => {
    //   args[0].cdn = assetsCDN.assets;
    //   return args;
    // });
    config.plugin('html-index').tap((args) => {
      args[0].cdn = assetsCDN.assets;
      return args;
    });
    // 本地多入口配置
    if (process.env.NODE_ENV !== 'production') {
      const startPage = process.env.VUE_APP_START_PAGE;
      const startPages = startPage ? startPage.split(',') : [];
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

    // set svg-sprite-loader
    config.module.rule('svg').exclude.add(resolve('src/icons')).end();
    config.module
      .rule('jfif')
      .test(/\.jfif$/)
      .use('url-loader')
      .loader('url-loader')
      .end();
    config.module
      .rule('ico')
      .test(/\.ico$/)
      .use('url-loader')
      .loader('url-loader')
      .end();
    config.module
      .rule('bmp')
      .test(/\.bmp$/)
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
        symbolId: 'icon-[name]'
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
      .rule('template-multiplex')
      .test(/\.template\.\w+$/)
      .use(resolve('config/TemplateMultiplexLoader'))
      .loader(resolve('config/TemplateMultiplexLoader'))
      .end();

    // DevServer open browser
    config.when(
      process.env.NODE_ENV === 'development' &&
        process.env.VUE_APP_DEV_SERVER_OPEN != null &&
        process.env.VUE_APP_APP_TYPE !== 'child',
      (config) =>
        config.devServer
          .open(process.env.VUE_APP_DEV_SERVER_OPEN || true)
          .openPage(process.env.VUE_APP_DEV_SERVER_OPEN_PAGE || '')
    );

    config
      // https://webpack.js.org/configuration/devtool/#development
      .when(process.env.NODE_ENV === 'development', (config) =>
        config.devtool('cheap-source-map')
      );
    config.optimization.splitChunks({
      cacheGroups: {
        default: false
      }
    });
    config.when(
      process.env.NODE_ENV !== 'development',
      (config) => {
        config.plugin('extract-css').use(MiniCssExtractPlugin);
        config.plugin('extract-css').tap(() => [
          {
            ignoreOrder: true,
            filename: 'static/css/[name].css',
            chunkFilename: 'static/css/[name].css'
          }
        ]);
        config.optimization.runtimeChunk('single');
        config.optimization.minimizer('terser').tap((args) => {
          args[0].terserOptions.output = {
            comments: false
          };
          return args;
        });
      } // runtime文件设置共享
    );
    // config.optimization.minimize(false);  // 默认开启代码压缩
    // Define the rule for handling ESM files
    config.module
      .rule('esm') // Give the rule a descriptive name
      .test(/\.esm\.js$/) // Specify the file type to match (ESM files)
      .use('babel-loader') // Use the desired loader (babel-loader in this case)
      .loader('babel-loader') // Specify the loader again (optional for clarity)
      .end();
  }
};
