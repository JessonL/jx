const {
  CachedSource,
  ConcatSource,
  PrefixSource,
  RawSource
} = require('webpack-sources');
const AsyncDependenciesBlock = require('webpack/lib/AsyncDependenciesBlock');
const ChunkGroup = require('webpack/lib/ChunkGroup');
const ContextElementDependency = require('webpack/lib/dependencies/ContextElementDependency');
const GraphHelpers = require('webpack/lib/GraphHelpers');
const chunk = require('webpack/lib/Chunk');
const Module = require('webpack/lib/Module');
const appList = require('./appList.json');
const fs = require('fs');
class singlePagePlugin {
  constructor() {
    this.lost = '';
    this.ids = '';
    this.temp = '';
    this.modules = {};
    this.appList = appList;
    this.appParse = false;
  }

  apply(compiler) {
    const chunk_group = {};
    let spChunkList = new Map();
    const syncSpChunkList = new Map();

    function load(json) {
      return JSON.parse(json, function (key, value) {
        if (Array.isArray(value)) {
          return new Set(value);
        } else if (value && typeof value === 'object') {
          return new Map(Object.entries(value));
        } else {
          return value;
        }
      });
    }

    function dump(graph) {
      return JSON.stringify(graph, function (key, value) {
        if (value instanceof Map) {
          const obj = {};
          for (const [k, v] of value.entries()) {
            obj[k] = v;
          }
          return obj;
        } else if (value instanceof Set) {
          const ary = [];
          for (const v of value) {
            ary.push(v);
          }
          return ary;
        } else {
          return value;
        }
      });
    }

    compiler.hooks.contextModuleFactory.tap('singlePagePlugin', cmf => {
      cmf.hooks.contextModuleFiles.tap('singlePagePlugin', files => {
        // 去除租户编码下的代码目录
        const app_list = this.appList.appName;
        const parseFlag = this.appParse;
        for (const app of app_list) {
          if (files.indexOf(app) >= 0 && !parseFlag) {
            const app_index = files.indexOf(app);
            // 将包含在租户编码下的应用去除
            // delete files[app_index]
            files.splice(app_index, 1);
            this.appParse = true;
          }
        }
        return files;
      });
    });

    compiler.hooks.compilation.tap('singlePagePlugin', (compilation, params, callback) => {
      // 获取预编译的产物
      if (compilation.compiler.isChild()) {
        // console.log("\n子编译器")
      } else {
        // console.log("\n主编译器")
      }

      compilation.hooks.beforeChunks.tap(
        'singlePagePlugin',
        () => {
          if (compilation.compiler.initCompilation) {
            // 初始化读取应用信息
            if (fs.existsSync('hotBuild/spChunk.json') && !compilation.compiler.isFirstStart) {
              const spChunkJson = JSON.parse(fs.readFileSync('hotBuild/spChunk.json', 'utf-8'));
              spChunkList = load(JSON.stringify(spChunkJson));
            }
            console.log('init chunkGroup');
            // 往原先的compilation中插入chunkGroup
            const compilation_server = compilation.compiler.initCompilation;
            for (const preparedEntrypoint of compilation._preparedEntrypoints) {
              const module = preparedEntrypoint.module;
              const name = preparedEntrypoint.name;
              const groupOptions = { name: name };
              const loc = { start: null, end: null };
              const chunkGroup = new ChunkGroup(groupOptions);
              if (module) chunkGroup.addOrigin(module, loc, preparedEntrypoint.request);
              chunk_group[name] = chunkGroup;

              // chunkGroup作新增或替换
              chunkGroup.spname = name;
              for (let chunkGroup_ of compilation_server.chunkGroups) {
                if (chunkGroup_.spname && chunkGroup_.spname === name) {
                  chunkGroup_ = chunkGroup;
                  chunkGroup.isreplace = true;
                }
                // 处理应用同步
                if (chunkGroup_.spname) {
                  for (const [key, value] of spChunkList) {
                    if (key === chunkGroup_.spname) {
                      // 已插入的应用不需要同步,打上标记
                      value.unSync = true;
                    }
                  }
                }
              }
              if (!chunkGroup.isreplace) {
                compilation_server.chunkGroups.push(chunkGroup);
                if (spChunkList.get(name)) {
                  // 新插入的应用不需要同步，打上标记
                  spChunkList.get(name).unSync = true;
                }
              }
            }
            for (const [key, value] of spChunkList) {
              if (!value.unSync) {
                // 只对没有保存在内存中的应用做同步处理
                syncSpChunkList.set(key, value);
                const module_ = new Module('ContextModule');
                module_.id = value.get('module');
                const groupOptions = { name: value.get('name') };
                const loc = { start: null, end: null };
                const chunkGroup = new ChunkGroup(groupOptions);
                chunk_group[value.get('name')] = chunkGroup;
                chunkGroup.addOrigin(module_, loc, value.get('request'));
                compilation_server.chunkGroups.push(chunkGroup);
              }
            }
            console.log('push chunkGroup');
          }
        });

      compilation.hooks.afterChunks.tap('singlePagePlugin', () => {
        if (compilation.compiler.initCompilation) {
          const chunkGroups = compilation.chunkGroups;
          for (const chunkGroup of chunkGroups) {
            const chunks = chunkGroup.chunks;
            for (const chunk of chunks) {
              const key = chunk.name;
              if (chunk_group[key]) {
                GraphHelpers.connectChunkGroupAndChunk(chunk_group[key], chunk);
              }
            }
          }
          // 做同步处理
          for (const [key, value] of syncSpChunkList) {
            const chunk_ = new chunk(value.get('name'));
            const module_css = new Module('css/mini-extract');
            chunk_.addModule(module_css);
            chunk_.contentHash['css/mini-extract'] = value.get('contentHash');
            GraphHelpers.connectChunkGroupAndChunk(chunk_group[value.get('name')], chunk_);
          }
          console.log('connect chunk with chunkGroup ');
        }
      }
      );

      // 将入口文件包装为依赖文件进行输出
      compilation.mainTemplate.hooks.render.tap('singlePagePlugin', (bootstrapSource, chunk, hash, moduleTemplate, dependencyTemplates) => {
        // 判断是否为单独处理的编译
        if (compilation.compiler.initCompilation) {
          // 处理输出代码的包装
          const key = chunk.id;
          if (chunk_group[key]) {
            const jsonpFunction = moduleTemplate.runtimeTemplate.outputOptions.jsonpFunction;
            const globalObject = moduleTemplate.runtimeTemplate.outputOptions.globalObject;
            // const filename = moduleTemplate.runtimeTemplate.outputOptions.filename.split('.js')[0]
            const source = new ConcatSource();
            source.add(
              `(${globalObject}[${JSON.stringify(
                jsonpFunction
              )}] = ${globalObject}[${JSON.stringify(
                jsonpFunction
              )}] || []).push([${JSON.stringify([key])},`
            );
            source.add(
              compilation.mainTemplate.hooks.modules.call(
                new RawSource(''),
                chunk,
                hash,
                moduleTemplate,
                dependencyTemplates
              )
            );
            source.add('])');
            return source;
          }
        }
      });
    });

    // 官方plugin示例代码，功能为进行输出文件信息整理
    // emit is asynchronous hook, tapping into it using tapAsync, you can use tapPromise/tap(synchronous) as well
    compiler.hooks.emit.tapAsync('singlePagePlugin', (compilation, callback) => {
      // 判断是否为单独处理的编译
      if (compilation.compiler.initCompilation) {
        // 将原先的compilation产物再输出一遍
        const chunks = compilation.compiler.initCompilation.chunks;
        for (const chunk of chunks) {
          if (chunk.id === 'index') {
            for (const [key, value] of compilation.entrypoints) {
              if (chunk_group[key]) {
                // 将chunk_group挂载到index的chunk_child中
                for (const chunkGroup of chunk.groupsIterable) {
                  // 判断是否重复
                  if (chunk_group[key].isreplace) {
                    for (const chunkGroup_ of chunkGroup.childrenIterable) {
                      if (chunkGroup_.spname && chunkGroup_.spname === key) {
                        // 移除掉重复依赖
                        chunkGroup.removeChild(chunkGroup_);
                      }
                    }
                  }
                  GraphHelpers.connectChunkGroupParentAndChild(chunkGroup, chunk_group[key]);
                  // 做同步处理
                  for (const [key, value] of syncSpChunkList) {
                    GraphHelpers.connectChunkGroupParentAndChild(chunkGroup, chunk_group[value.get('name')]);
                  }
                }
              }
            }
          }
        }
        const modules = compilation.compiler.initCompilation.modules;
        for (const module of modules) {
          const isViewPath = /pages[/\\]index[/\\]views/.test(module.context);
          const isModulesviewPath = /pages[/\\]index[/\\]modules/.test(module.context);

          if (module.constructor.name === 'ContextModule') {
            if (isViewPath) { // 处理windows和linux路径
              console.log('put block in module_index_views');
              calcModule(compilation, chunk_group, syncSpChunkList, module, calcViewsName);
            } else if (isModulesviewPath) { // 处理windows和linux路径
              console.log('put block in index_modules_modulesviews');
              calcModule(compilation, chunk_group, syncSpChunkList, module, calcModulesviewName);
            }
          }
        }
        // 重新组织index.js输出
        compilation.compiler.initCompilation.createChunkAssets();
        // 输出新的js文件

        // 编译代码注入
        const index_js = 'index.js';
        const index_ori = compilation.compiler.initCompilation.assets['static/js/' + index_js].source();
        // const index_chunk_js = 'index_chunk.js';
        // const index_chunk_ori = compilation.compiler.initCompilation.assets['static/js/' + index_chunk_js].source();
        // 根据输出，插入css和js
        const assets = compilation.assetsInfo;
        for (const [key, value] of assets) {
          if (key.indexOf('.css') > 0) {
            // 组织css输出
            const css_ori = compilation.assets[key].source();
            const css_name = '../css/' + key;
            compilation.assets[css_name] = {
              source: function() {
                return css_ori;
              },
              size: function() {
                return css_ori.length;
              }
            };
            // 删除原css文件输出
            delete compilation.assets[key];
          } else if (key.indexOf('.js') > 0) {
            // 插入js文件
          }
        }
        // 插入index.js
        compilation.assets[index_js] = {
          source: function() {
            return index_ori;
          },
          size: function() {
            return index_ori.length;
          }
        };
        // 插入index_chunk.js
        // compilation.assets[index_chunk_js] = {
        //   source: function() {
        //     return index_chunk_ori;
        //   },
        //   size: function() {
        //     return index_chunk_ori.length;
        //   }
        // };
      }
      callback();
    });

    compiler.hooks.afterEmit.tapAsync('singlePagePlugin', (compilation, callback) => {
      // 判断是否为单独处理的编译
      if (compilation.compiler.initCompilation) {
        // 记录单次编译的产出文件
        for (const [key, value] of compilation.entrypoints) {
          const chunks = value.chunks;
          const spChunk = {};
          for (const chunk of chunks) {
            spChunk.name = chunk.name;
            if (chunk.contentHash['css/mini-extract']) {
              spChunk.contentHash = chunk.contentHash['css/mini-extract'];
            }
            let module_vue;
            if (chunk.name.indexOf('modulesviews~') >= 0) {
              module_vue = spChunk.name.replace('modulesviews~', './').replace('-vue', '.vue');
              module_vue = module_vue.split('~').join('/');
            } else if (chunk.name.indexOf('views~') >= 0) {
              module_vue = spChunk.name.replace('views~', './').replace('-vue', '.vue');
              module_vue = module_vue.split('-').join('/');
            }
            spChunk.request = module_vue;
            spChunk.module = chunk.entryModule.id;
          }
          spChunkList.set(key, spChunk);
          fs.writeFileSync('hotBuild/spChunk.json', dump(spChunkList));
        }
      }
      callback();
    });
  }
}
function calcViewsName(key) {
  let name_vue = key;
  if (key.indexOf('modulesviews~') < 0 && key.indexOf('views~') >= 0) {
    name_vue = key.replace('views~', './').replace('-vue', '.vue');
    name_vue = name_vue.split('-').join('/');
  }
  return name_vue;
}
function calcModulesviewName(key) {
  let name_vue = key;
  if (key.indexOf('modulesviews~') >= 0) {
    name_vue = key.replace('modulesviews~', './').replace('-vue', '.vue');
    name_vue = name_vue.split('~').join('/');
  }
  return name_vue;
}
function calcModule(compilation, chunk_group, syncSpChunkList, module, nameFunction) {
  for (const [key, value] of compilation.entrypoints) {
    if (chunk_group[key]) {
      const contextElementDependency = new ContextElementDependency();
      contextElementDependency.module = compilation.entrypoints.get(key).runtimeChunk.entryModule;
      const name_vue = nameFunction(key);

      // let name_vue = compilation.compiler.options.entry[key].replace(compilation.compiler.appPath,".");
      contextElementDependency.loc = { name: name_vue };
      contextElementDependency.userRequest = name_vue;
      const block = new AsyncDependenciesBlock(
        key,
        null,
        contextElementDependency.loc,
        contextElementDependency.userRequest
      );
      block.chunkGroup = chunk_group[key];

      chunk_group[key].chunks[0].id = key;
      chunk_group[key].chunks[0].userRequest = key;
      block.addDependency(contextElementDependency);
      // 标记插入的block，进行新增或替换
      block.spname = key;
      for (let block_ of module.blocks) {
        if (block_.spname && block_.spname === key) {
          block_ = block;
          block.isreplace = true;
        }
      }
      if (!block.isreplace) {
        module.addBlock(block);
      }
    }
    // 做同步处理
    for (const [key, value] of syncSpChunkList) {
      const value_name = value.get('name');
      const value_request = value.get('request');
      const value_module = value.get('module');
      const contextElementDependency = new ContextElementDependency();
      const module_ = new Module('ContextModule');
      module_.buildMeta = { exportsType: 'namespace' };
      module_.id = value_module;
      contextElementDependency.module = module_;
      contextElementDependency.loc = { name: value_request };
      contextElementDependency.userRequest = value_request;
      const block = new AsyncDependenciesBlock(
        value_name,
        null,
        contextElementDependency.loc,
        contextElementDependency.userRequest
      );
      block.chunkGroup = chunk_group[value_name];

      chunk_group[value_name].chunks[0].id = value_name;
      chunk_group[value_name].chunks[0].userRequest = value_name;
      block.addDependency(contextElementDependency);
      module.addBlock(block);
    }
  }
}
module.exports = singlePagePlugin;
