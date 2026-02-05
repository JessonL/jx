const webpack = require('webpack');
const path = require('path');
const VueLoaderPlugin = require('vue-loader/lib/plugin');
const MiniCssExtractPlugin = require('mini-css-extract-plugin');
const singlePagePlugin = require('./singlePagePlugin');
const DependencyGraphAnalyzerPlugin = require('./DependencyGraphAnalyzerPlugin');
const DefinePlugin = require('webpack/lib/DefinePlugin');
const HashedModuleIdsPlugin = require('webpack/lib/HashedModuleIdsPlugin');
const {
  searchDllReferences,
} = require('../config/vueConfigSetting');
function resolve(dir) {
  return path.join(__dirname, '../', dir);
}
// 获取dll文件的manifest
function getDllManifest () {
  const plugins = [];
  if (process.env.VUE_APP_ENABLE_DLL !== 'yes') {
    return plugins;
  }
  Object.keys({
    base: [
      'vue-router/dist/vue-router.esm.js',
      'vuex/dist/vuex.esm.js',
      'axios',
      'crypto-js',
      'js-md5',
      'core-js',
      'js-base64',
      'nprogress',
      'vue-lunar-full-calendar',
      'sortablejs',
      'BpmShowWorkflow',
      'vue-i18n/dist/vue-i18n.esm.js',
      'fuse.js/dist/fuse.min.js',
      'numeral',
      'v-click-outside',
      'lodash',
      '@/utils/jsencrypt.js'
    ],
    elementUI: [
      'element-ui',
      'element-ui/lib/locale/lang/en.js',
      // "@/styles/element-variables.scss",
      // '@/styles/index.scss',
      // "@/pages/index/views/403.vue",
      // "@/pages/index/views/404.vue",
      // "@/icons",
      // "@/pages/index/views/login/casLogin.vue",
      // "@/pages/index/views/login/toLogin.vue",
      // "@/pages/index/views/redirect/index.vue"
    ],
    echarts: ['echarts'],
    moment: ['moment'],
    vxeTable: ['vxe-table', 'xe-utils'],
    jquery: ['jquery'],
  }).forEach((name) => {
    plugins.push(
      new webpack.DllReferencePlugin({
        context: process.cwd(), // 这里的context必须与DllPlugin中的context保持一致
        manifest: path.resolve(process.cwd(), './public/vendor/[name]-manifest.json').replace(/\[name\]/gi, name)
      })
    );
  });
  return plugins;
}
// 加载生产环境变量
function resolveClientEnv () {
  const prefixRE = /^VUE_APP_/;
  const env = {};
  require('dotenv').config({ path: '.env.production' });
  Object.keys(process.env).forEach(key => {
    if (prefixRE.test(key) || key === 'NODE_ENV') {
      env[key] = process.env[key];
    }
  });

  for (const key in env) {
    env[key] = JSON.stringify(env[key]);
  }
  return {
    'process.env': env
  };
}
module.exports = {
  entry: {
    // 'views~mk1-pageFolder-ym1-vue': '@/pages/index/test/mk1/pageFolder/ym1.vue',
    // 'views~mk1-pageFolder-ym2-vue': '@/pages/index/test/mk1/pageFolder/ym2.vue',
  },
  // target: 'async-node',
  output: {
    filename: `[name].js`, // 文件名
    // path: path.resolve(__dirname, 'C:\\Users\\mi\\Desktop\\nginx-1.18.0\\html\\static\\js'),  // 输出文件夹
    chunkFilename: `[name].js`, // chunk文件名
    // library: 'yemian1',
    // libraryTarget: 'umd'
  },
  mode: 'production',
  // devtool: 'source-map',
  module: {
    rules: [
      {
        test: /\.js$/,
        use: 'babel-loader', // ?cacheDirectory 缓存loader执行结果 发现打包速度已经明显提升了
        exclude: [
          path.join(__dirname, './node_modules'),
          // path.join(__dirname,"./src/utils"),
          // path.join(__dirname,"./src/pages/index/utils"),
          // path.join(__dirname,"./public")
        ],
        include: [resolve('./src')]
      },
      {
        test: /\.scss$/,
        use: [
          MiniCssExtractPlugin.loader,
          // {
          //     loader: MiniCssExtractPlugin.loader,
          //     options: {
          //         outputPath: 'static/css/'
          //     }
          // },
          'css-loader', 'postcss-loader', 'sass-loader'],
        exclude: path.join(__dirname, './node_modules'),
        include: resolve('./src')
      },
      {
        test: /\.css$/,
        use: [MiniCssExtractPlugin.loader, 'css-loader'], // style-loader 把css插入到header标签中
        // use: ['vue-style-loader',"css-loader"]
        // exclude: /node_modules/,
        // include: resolve('../src')
      },
      {
        test: /\.less$/,
        use: [
          MiniCssExtractPlugin.loader,
          'css-loader',
          'postcss-loader',
          'less-loader'
        ], // style-loader 把css插入到header标签中
        exclude: path.join(__dirname, './node_modules'),
        include: resolve('./src')
      },
      {
        // https://github.com/crlang/easy-webpack-4/blob/master/webpack.config.js 处理图片和CSS加载资源路径
        // https://segmentfault.com/q/1010000013910511
        test: /\.(gif|jpg|png|woff|svg|eot|ttf|otf)\??.*$/,
        use: [{
          loader: 'url-loader',
          options: {
            name: '[name].[ext]',
            encoding: 'utf8',
            publicPath: '../img/',
            outputPath: '../img/', // 输出文件目录
            limit: 8192 // 大于该字节采用图片输出否则输出base64
          }
        }],
        exclude: [path.join(__dirname, './node_modules'), resolve('./src/icons')],
        include: resolve('./src')
      },
      {
        test: /\.vue$/,
        loader: 'vue-loader',
        // exclude: [
        //     path.join(__dirname,"./node_modules"),
        //     // path.join(__dirname,"./src/pages/index/router")
        // ],
        // include: resolve('./src')
      },
      {
        test: /\.(woff2?|eot|ttf|otf)(\?.*)?$/i,
        use: [
          {
            loader: 'url-loader',
            options: {
              limit: 4096,
              fallback: {
                loader: 'file-loader',
                options: {
                  name: 'static/fonts/[name].[hash:8].[ext]'
                }
              }
            }
          }
        ]
      },
      {
        test: /\.svg$/,
        include: resolve('./src/icons'),
        use: [
          {
            loader: 'svg-sprite-loader',
            options: {
              symbolId: 'icon-[name]'
            }
          }
        ]
      }
    ]
  },
  plugins: [
    new webpack.ProvidePlugin({
      $: 'jquery',
      jQuery: 'jquery',
      'windows.jQuery': 'jquery'
    }),
    new VueLoaderPlugin(),
    ...searchDllReferences(), // 单独处理hussar-config包中的图片
    // ...getDllManifest(),
    new MiniCssExtractPlugin({
      filename: '[name].css',
      chunkFilename: '[name].css'
    }),
    new singlePagePlugin(),
    new DependencyGraphAnalyzerPlugin(),
    new DefinePlugin(resolveClientEnv()),
    new HashedModuleIdsPlugin({
      hashDigestLength: 32,
      hashDigest: 'hex'
    })
  ],
  optimization: {
    minimize: false,
    moduleIds: 'hashed', // 输出产物中module的名称"xxx":(function(module,exports){})
    chunkIds: 'named', // 输出产物中chunk的名称(window["webpackJsonp"] = window["webpackJsonp"] || []).push([["xxx"],{
    usedExports: false // 解决因tree shaking导致的编译结果不一致
  },
  resolve: {
    alias: {
      '@': resolve('src')
    },
    extensions: ['.js', '.vue'], // 添加vue文件进入文件解析类型
    plugins: [require('../config/dynamicAlias')]
  }
};
