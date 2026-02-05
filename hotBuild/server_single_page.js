const path = require('path');
const interpret = require('interpret');
const rechoir = require('rechoir');
const webpack = require('webpack');
const fs = require('fs');
const DependencyGraphAnalyzerPlugin = require('./DependencyGraphAnalyzerPlugin');
const express = require('express');
const bodyParser = require('body-parser');
const multer = require('multer');
const glob = require('glob');
const schedule = require('node-schedule');
const semver = require('semver');
const packageJsonPath = '../package.json';
const pkg = require(packageJsonPath);
/** ******************************* 全局配置 **********************************/
function checkIsWebpack4 () {
  return semver.minVersion(pkg.devDependencies.webpack).major === 4;
}
if (!checkIsWebpack4()) {
  console.log('当前webpack版本是5 请先执行下面命令 回退webpack相关版本与配置：');
  console.log('npm run rollback:webpack4');
  console.log('npm run clean');
  console.log('yarn install 或者 npm install');
  return;
}
let DefaultOutputPath;
let port = 8989;
const entry = 'hotBuild/webpack.config.js';
// 编译队列
function ArrayQueue() {
  let arr = [];
  // 入队操作
  this.push = function(element) {
    arr.push(element);
    return true;
  };
  // 出队操作
  this.pop = function() {
    return arr.shift();
  };
  // 获取队首
  this.getFront = function() {
    return arr[0];
  };
  // 获取队尾
  this.getRear = function() {
    return arr[arr.length - 1];
  };
  // 清空队列
  this.clear = function() {
    arr = [];
  };
  // 获取队长
  this.size = function() {
    return arr.length;
  };
  // 获取队列中的全部数据
  this.getAll = function() {
    return arr;
  };
}
global.compilationInit = {};
global.myQueue = new ArrayQueue();
// 编译标识符
global.compilerFlag = false;
// 编译状态记录
const records = {
  latest: undefined,
  status: {}
};

/** ******************************* 编译服务 **********************************/

/* build server */
const app = express();
const upload = multer(); // for parsing multipart/form-data
app.use(bodyParser.json()); // for parsing application/json
app.use(bodyParser.urlencoded({ extended: true })); // for parsing application/x-www-form-urlencoded
const rawArgv = process.argv.slice(2);
const args = require('minimist')(rawArgv, {});
if (args.port) {
  port = args.port;
}
if (args.output) {
  DefaultOutputPath = path.resolve(__dirname, args.output);
}
app.listen(port, () => console.log(`singlePage Server listening on port ${port}!`));

/** ******************************* hussar-front 和应用 初始化 **********************************/

// 初始化应用信息
function appInit() {
  // 初始化应用appList.json
  const systemAppList = require('./systemAppList.json').List;
  const appList = { appName: [] };
  const app_list = appList.appName;
  for (const file of fs.readdirSync('src/pages/index/views')) {
    if (systemAppList.indexOf(file) < 0) {
      // 租户编码写入
      app_list.push(file);
    }
  }
  for (const file of fs.readdirSync('src/pages/index/modules')) {
    if (systemAppList.indexOf(file) < 0) {
      // 租户编码写入
      const ingorelist = ['.gitkeep'];
      if (ingorelist.indexOf(file) < 0) {
        app_list.push(file);
      }
    }
  }
  fs.writeFileSync('hotBuild/appList.json', JSON.stringify(appList));
}
appInit();
// global.compilerModuleRule = {}
/* hussar-front init */
/* webpack环境初始化 */
function build (args, api, options) {
  const validateWebpackConfig = require('@vue/cli-service/lib/util/validateWebpackConfig');
  if (args.dest) {
    // Override outputDir before resolving webpack config as config relies on it (#2327)
    options.outputDir = args.dest;
  }
  // resolve raw webpack config
  let webpackConfig;
  webpackConfig = require('@vue/cli-service/lib/commands/build/resolveAppConfig')(api, args, options);
  // check for common config errors
  if (webpackConfig.entry.index === undefined) {
    webpackConfig.optimization.minimize = false;
  }
  const singlePagePlugin = require('./singlePagePlugin');
  webpackConfig.plugins.push(new singlePagePlugin());
  webpackConfig.plugins.push(new DependencyGraphAnalyzerPlugin());
  validateWebpackConfig(webpackConfig, api, options, args.target);
  // const defaultsDeep = require('lodash.defaultsdeep')
  // global.compilerModule = defaultsDeep(webpackConfig.module)
  // global.compilerPlugins = defaultsDeep(webpackConfig.plugins)
  return webpack(webpackConfig);
}
function init_hussar(outputPath) {
  const defaultsArgs = {
    clean: true,
    target: 'app',
    formats: 'commonjs,umd,umd-min',
    'unsafe-inline': true
  };
  const Service = require('@vue/cli-service/lib/Service');
  const service = new Service(process.env.VUE_CLI_CONTEXT || process.cwd());
  process.argv.push('--mode');
  process.argv.push('production');
  process.env.BUILD_ENTRY = 'index';
  const rawArgv = process.argv.slice(2);
  const args = require('minimist')(rawArgv, {
    boolean: [
      // build
      'modern',
      'report',
      'report-json',
      'inline-vue',
      'watch',
      // serve
      'open',
      'copy',
      'https',
      // inspect
      'verbose'
    ]
  });
  const PluginAPI = require('@vue/cli-service/lib/PluginAPI');
  const { defaults } = require('@vue/cli-service/lib/options');
  const defaultsDeep = require('lodash.defaultsdeep');
  const name = 'build';
  const mode = args.mode || (name === 'build' && args.watch ? 'development' : service.modes[name]);
  service.setPluginsToSkip(args);
  service.init(mode);
  args._ = args._ || [];
  args._.shift();
  rawArgv.shift();
  for (const key in defaultsArgs) {
    if (args[key] == null) {
      args[key] = defaultsArgs[key];
    }
  }
  args.entry = args.entry || args._[0];
  // process.env.VUE_CLI_BUILD_TARGET = args.target
  const api = new PluginAPI('built-in:commands/build', service);
  const userOptions = service.loadUserOptions();
  const options = defaultsDeep(userOptions, defaults());
  const compiler = build(args, api, options);
  compiler.outputPath = outputPath;
  console.log('hussar-front compiler');
  return compiler;
}
const compilerInit = init_hussar(DefaultOutputPath);
console.log('hussar-front init start ......');
compilerInit.run(
  (err, stats) => {
    if (err) {
      console.log(err);
    }
    console.log('hussar-front init finished');
    console.log('app init start ......');
    // 初始化记录compilation
    global.compilationInit = stats.compilation;
    // 初始化租户编码下的应用
    const appList = require('./appList.json').appName;
    if (appList.length > 0) {
      const app_compiler = initList(entry, appList);
      if (app_compiler) {
        app_compiler.isFirstStart = true;
        app_compiler.outputPath = path.resolve(DefaultOutputPath, './static/js');
        app_compiler.run((err, stats) => {
          const compilation = stats.compilation;
          if (err || (compilation && compilation.errors.length > 0)) {
            if (err) {
              console.log(err);
            } else {
              console.log(compilation.errors.toString());
            }
          } else {
            console.log('app init finished');
          }
        });
      } else {
        console.log('app init error: 编译器创建异常');
      }
    } else {
      console.log('no app found');
    }
  }
);

/** ******************************* 编译器相关方法 **********************************/

// 按照views路径初始化编译器
function init(entry, appPath) {
  const argv = {
    env: { WEBPACK_BUNDLE: true, WEBPACK_BUILD: true },
    config: [entry]
  };
  const options = {
    argv,
    config: [entry]
  };
  const ext = path.extname(entry);
  const interpreted = Object.keys(interpret.jsVariants).find((variant) => variant === ext);
  let config;
  const configPath = path.resolve(entry);
  if (interpreted) {
    try {
      rechoir.prepare(interpret.extensions, configPath);
      config = require(configPath);
    } catch (error) {
      console.log(error);
      console.log(`Unable load '${configPath}'`);
      // process.exit(2);
    }
  }
  // config = cli.buildConfig(config, options);
  let compiler;
  // 初始化entry
  config.entry = {};
  const app_vue_path = appPath + '/**/*.vue';
  try {
    // 根据路径参数重新配置entry信息
    glob.sync(app_vue_path).forEach(item => {
      // 根据路径转换输出名
      const views_path = './src/pages/index/views/';
      const moduls_views_path = './src/pages/index/modules/';
      let vue_name = '';
      if (item.indexOf(moduls_views_path) > 0) {
        vue_name = item.replace(moduls_views_path, 'modulesviews~').replace('.vue', '-vue');
        vue_name = vue_name.split('/').join('~');
      } else {
        vue_name = item.replace(views_path, 'views~').replace('.vue', '-vue');
        vue_name = vue_name.split('/').join('-');
      }
      config.entry[vue_name] = item;
    });
  } catch (e) {
    console.log(e);
  }
  try {
    compiler = webpack(
      config
    );
    compiler.initCompilation = global.compilationInit;
    // compiler.appPath = appPath;
  } catch (error) {
    console.log(error);
    // process.exit(2);
  }
  return compiler;
}
// 按照依赖关系初始化编译器
function initGraph(entry, graph) {
  const argv = {
    env: { WEBPACK_BUNDLE: true, WEBPACK_BUILD: true },
    config: [entry]
  };
  const options = {
    argv,
    config: [entry]
  };
  const ext = path.extname(entry);
  const interpreted = Object.keys(interpret.jsVariants).find((variant) => variant === ext);
  let config;
  const configPath = path.resolve(entry);
  if (interpreted) {
    try {
      rechoir.prepare(interpret.extensions, configPath);
      console.log('aaaaa', configPath);

      config = require(configPath);
    } catch (error) {
      console.log(error);
      console.log(`Unable load '${configPath}'`);
      console.log(`webpack.config.js文件加载异常`);
      compiler = undefined;
      return compiler;
      // process.exit(2);
    }
  }
  // config = cli.buildConfig(config, options);
  let compiler;
  // 初始化entry
  config.entry = {};
  // 根据路径转换输出名
  const views_path = './src/pages/index/views/';
  const modulesviews_path = './src/pages/index/modules/';
  for (let key of graph.keys()) {
    // 判断是否为vue文件,同时要求是在views下的文件
    if (key.indexOf('.vue') >= 0 && /pages[/\\]index[/\\]views/.test(key)) {
      key = key.trim(); // 去掉前后可能存在的空格
      let vue_name = key.replace(views_path, 'views~').replace('.vue', '-vue');
      vue_name = vue_name.split('/').join('-');
      config.entry[vue_name] = key;
    } else if (key.indexOf('.vue') >= 0 && /pages[/\\]index[/\\]modules/.test(key)) {
      key = key.trim(); // 去掉前后可能存在的空格
      let vue_name = key.replace(modulesviews_path, 'modulesviews~').replace('.vue', '-vue');
      vue_name = vue_name.split('/').join('~');
      config.entry[vue_name] = key;
    }
  }
  console.log('graph output:');
  if (JSON.stringify(config.entry) === '{}') {
    console.log('应用包前台文件解析结果为空');
    compiler = undefined;
    return compiler;
  } else {
    console.log(config.entry);
  }
  try {
    compiler = webpack(
      config
    );
    compiler.initCompilation = global.compilationInit;
    // compiler.appPath = appPath;
  } catch (error) {
    console.log(error);
    console.log('编译器创建异常');
    compiler = undefined;
    // process.exit(2);
  }
  return compiler;
}
// 根据应用列表初始化编译器
function initList(entry, appPathList) {
  const argv = {
    env: { WEBPACK_BUNDLE: true, WEBPACK_BUILD: true },
    config: [entry]
  };
  const options = {
    argv,
    config: [entry]
  };
  const ext = path.extname(entry);
  const interpreted = Object.keys(interpret.jsVariants).find((variant) => variant === ext);
  let config;
  const configPath = path.resolve(entry);
  if (interpreted) {
    try {
      rechoir.prepare(interpret.extensions, configPath);
      config = require(configPath);
    } catch (error) {
      console.log(error);
      console.log(`Unable load '${configPath}'`);
      console.log(`webpack.config.js文件加载异常`);
      compiler = undefined;
      return compiler;
      // process.exit(2);
    }
  }
  // config = cli.buildConfig(config, options);
  let compiler;
  // 初始化entry
  config.entry = {};
  for (const appPath of appPathList) {
    const views_path = './src/pages/index/views/';
    const modulesviews_path = './src/pages/index/modules/';
    const app_vue_path = views_path + appPath + '/**/*.vue';
    const app_modules_vue_path = modulesviews_path + appPath + '/**/*.vue';
    try {
      // 根据路径参数重新配置entry信息
      glob.sync(app_vue_path).forEach(item => {
        // 根据路径转换输出名
        let vue_name = item.replace(views_path, 'views~').replace('.vue', '-vue');
        vue_name = vue_name.split('/').join('-');
        config.entry[vue_name] = item;
      });
      // 根据路径参数重新配置entry信息
      glob.sync(app_modules_vue_path).forEach(item => {
        // 根据路径转换输出名
        let vue_name = item.replace(modulesviews_path, 'modulesviews~').replace('.vue', '-vue');
        vue_name = vue_name.split('/').join('~');
        config.entry[vue_name] = item;
      });
    } catch (e) {
      console.log(e);
    }
  }
  try {
    compiler = webpack(
      config
    );
    compiler.initCompilation = global.compilationInit;
    // compiler.appPath = appPath;
  } catch (error) {
    console.log(error);
    console.log('编译器创建异常');
    compiler = undefined;
    // process.exit(2);
  }
  return compiler;
}

function pack(entry, appPath, outputPath, compileId) {
  let compiler;
  console.log('singePage pack start');
  compiler = init(entry, appPath);
  compiler.outputPath = path.resolve(__dirname, outputPath);
  if (compiler) {
    return new Promise((resolve, reject) => {
      const time = new Date();
      compiler.run((err, stats) => {
        const compilation = stats ? stats.compilation : undefined;
        const finishTime = new Date();
        if (err || (compilation && compilation.errors.length > 0)) {
          let msg = '';
          if (err) {
            console.log(err);
            msg = String(err);
          } else {
            console.log(compilation.errors.toString());
            msg = String(compilation.errors.toString());
          }
          records.latest = records.status[compileId] = { succeed: false, code: 500, msg, data: null };
        } else {
          records.latest = records.status[compileId] = { succeed: true, code: 200, msg: null, data: null };
        }
        // 判断应用是否在appList中
        const app_path_list = appPath.split('/');
        const app_path = app_path_list[app_path_list.indexOf('views') + 1];
        const appList = require('./appList.json');
        const app_list = appList.appName;
        if (app_list.indexOf(app_path) < 0) {
          // 租户编码写入
          app_list.push(app_path);
          fs.writeFileSync('hotBuild/appList.json', JSON.stringify(appList));
        }
        console.log('finish:' + String(finishTime - time));
      });
    });
  } else {
    return null;
  }
}

/** ******************************* 服务接口 **********************************/

// 编译接口
app.post('/singlePageBuild', upload.array(), (req, res) => {
  // 接收请求参数
  const appFileListStr = req.body.appFileList;
  const appFileList = JSON.parse(appFileListStr);
  const outputPath = req.body.outputPath;
  const compileId = req.body.compileId != null ? req.body.compileId : `anonymous-${Number(new Date())}`;

  records.latest = records.status[compileId] = null;
  const param = { compileId, entry, appFileList, outputPath, time: new Date() };
  // let build = pack(entry, appPath, outputPath, compileId);
  // 加入编译队列
  console.log('param:', param);
  global.myQueue.push(param);
  global.compilerFlag = true;
  const data = { succeed: true, code: 200 };
  res.json(data);
});
// 生产环境导入操作的编译轮询
app.post('/compilingCheck', upload.array(), (req, res) => {
  // 查找任务结果
  let result;
  const compileId = req.body.compileId;
  if (compileId == null) {
    result = records.latest;
  } else {
    result = records.status[compileId];
  }

  let data;
  if (result === undefined) {
    // 任务不存在
    data = { succeed: false, code: 500, data: { finished: false, msg: null }};
  } else if (result === null) {
    // 任务未结束
    data = { succeed: false, code: 200, data: { finished: false, msg: null }};
  } else if (result.succeed) {
    // 任务成功
    data = { succeed: true, code: 200, data: { finished: true, msg: null }};
  } else {
    // 任务失败
    data = { succeed: false, code: 200, data: { finished: true, msg: result.msg }};
  }
  res.json(data);
});

// 定时器相关
const scheduleCronstyle = () => {
  // 每分钟的第30秒定时执行一次:
  schedule.scheduleJob('* * * * * *', () => {
    // console.log("check..."+global.compilerFlag)
    if (global.compilerFlag) {
      const param = global.myQueue.getFront();
      global.compilerFlag = false;
      let compiler;
      console.log('singePage pack start');
      // 依赖计算
      const change = param.appFileList;
      const changeGraph = new DependencyGraphAnalyzerPlugin().influencedBy(change);
      console.log('changeGraph:', changeGraph);
      try {
        compiler = initGraph(param.entry, changeGraph);
      } catch (e) {
        records.latest = records.status[param.compileId] = { succeed: false, code: 500, msg: String(e), data: null };
      }
      // if (param.outputPath){
      //     compiler.outputPath = path.resolve(__dirname, param.outputPath);
      // }
      if (compiler && param.outputPath) {
        compiler.outputPath = path.resolve(__dirname, param.outputPath);
        return new Promise((resolve, reject) => {
          const time = param.time;
          compiler.run((err, stats) => {
            const compilation = stats.compilation;
            const finishTime = new Date();
            if (err || (compilation && compilation.errors.length > 0)) {
              let msg = '';
              if (err) {
                console.log(err);
                msg = String(err);
              } else {
                console.log(compilation.errors.toString());
                msg = String(compilation.errors.toString());
              }
              records.latest = records.status[param.compileId] = { succeed: false, code: 500, msg, data: null };
            } else {
              records.latest = records.status[param.compileId] = { succeed: true, code: 200, msg: null, data: null };
            }
            // 判断应用是否在appFileList中
            // for(const appFile of param.appFileList){
            //     const app_path_list = appFile.split("/");
            //     const app_path = app_path_list[app_path_list.indexOf("views")+1];
            //     const appList = require("./appList.json")
            //     let app_list = appList.appName;
            //     if (app_list.indexOf(app_path)<0){
            //         // 租户编码写入
            //         app_list.push(app_path)
            //         fs.writeFileSync("hotBuild/appList.json", JSON.stringify(appList))
            //     }
            // }
            console.log('finish:' + String(finishTime - time));
            global.compilerSucceed = true;
            compiler = undefined;
            global.myQueue.pop();
            if (global.myQueue.size() > 0) {
              global.compilerFlag = true;
            }
          });
        });
      } else {
        // 错误处理
        records.latest = records.status[param.compileId] = { succeed: false, code: 500, msg: 'compiler init error: 编译器初始化失败', data: null };
        const finishTime = new Date();
        console.log('compiler init error: 编译器初始化失败');
        console.log('finish:' + String(finishTime - param.time));
        global.compilerSucceed = true;
        global.myQueue.pop();
        if (global.myQueue.size() > 0) {
          global.compilerFlag = true;
        }
      }
    }
  });
};
scheduleCronstyle();
