const fs = require('fs');
const contextify = require('webpack/lib/util/identifier').contextify;

const PATTERN_CONTEXT_MODULE_ID = / (?:sync|eager|weak|async-weak|lazy|lazy-once)/;

class DependencyGraphAnalyzerPlugin {
  constructor() {
    /**
         * 当前 Compiler 的项目路径
         *
         * @type {string?}
         */
    this.context = null;

    /**
         * 当前 Compiler 的源码依赖关系图
         *
         * @type {Map<string, Set<string>>}
         */
    this.graph = new Map();
  }

  /**
     * 注册插件
     *
     * @param {webpack.compiler} compiler
     */
  apply(compiler) {
    if (this.context && this.context !== compiler.options.context) { throw new Error(`mismatched compiler context: ${this.context} != ${compiler.options.context}`); }
    this.context = compiler.options.context;

    compiler.hooks.compilation.tap(
      'DependencyGraphAnalyzerPlugin',
      (compilation, options) => {
        if (compilation.compiler.isChild()) return;
        compilation.hooks.finishModules.tap('DependencyGraphAnalyzerPlugin', (modules, err) => {
          if (err) return;
          let isFirstStart = true;
          if (compilation.compiler.initCompilation) {
            isFirstStart = false;
          }
          this.update(modules, isFirstStart);
          // console.debug('graph:', this.graph);
        });
      }
    );
  }

  /**
     * 清空源码依赖关系
     */
  clear() {
    this.graph.clear();
  }

  /**
     * 通过 make 阶段得到的模块列表，更新部分源码的依赖关系图
     *
     * @param {Array<webpack.module>} modules
     */
  update(modules, isFirstStart) {
    const delta = new Map();
    for (const module of modules) {
      // 忽略 MultiModule 入口模块
      if (moduleTypeOf(module) === 'MultiModule') continue;

      // 获取所有依赖的 Module
      const group = this.groupOf(module);
      const depModules = new Set([]
        .concat(
          module.dependencies,
          [].concat(...module.blocks.map(block => block.dependencies))
        )
        .filter(Boolean)
        .map(dep => dep.module)
        .filter(Boolean));

      // 更新源码间依赖关系
      const depGroups = delta.get(group) || new Set();
      for (const depModule of depModules) {
        const depGroup = this.groupOf(depModule);
        if (depGroup !== group) {
          depGroups.add(depGroup);
        }
      }
      delta.set(group, depGroups);
    }

    // 初始化数据
    if (fs.existsSync('hotBuild/appGraph.json') && !isFirstStart) {
      // const graphLocal = require("./appGraph.json");
      const graphLocal = JSON.parse(fs.readFileSync('hotBuild/appGraph.json', 'utf-8'));
      const graph_ = load(JSON.stringify(graphLocal));
      this.graph = graph_;
    }
    // 将最终计算结果替换到源码依赖关系图
    for (const [group, depGroups] of delta.entries()) {
      this.graph.set(group, depGroups);
    }
    // 输出到文件中
    const graphStr = dump(this.graph);
    fs.writeFileSync('hotBuild/appGraph.json', graphStr);
  }

  /**
     * 根据文件修改列表，查询已知关系图中受影响的源码列表。
     *
     * @param {Iterable<string>} changes
     * @returns {Set<string>}
     */
  influencedBy(changes) {
    // 初始化加载graph
    if (fs.existsSync('hotBuild/appGraph.json')) {
      // const graphLocal = require("./appGraph.json");
      const graphLocal = JSON.parse(fs.readFileSync('hotBuild/appGraph.json', 'utf-8'));
      const graph_ = load(JSON.stringify(graphLocal));
      this.graph = graph_;
    }
    // 计算逆向依赖关系图
    const reversedGraph = new Map();
    for (const [group, depGroups] of this.graph.entries()) {
      for (const depGroup of depGroups) {
        const groups = reversedGraph.get(depGroup) || new Set();
        groups.add(group);
        reversedGraph.set(depGroup, groups);
      }
    }

    // 三色标记法计算依赖，-1 未遍历、0 正在遍历、1 已遍历
    const markedGroups = new Map();
    const changeSet = new Set(changes);
    for (const group of this.graph.keys()) { markedGroups.set(group, changeSet.has(group) ? 0 : -1); }
    for (const file of changeSet) { markedGroups.set(file, 0); }
    while (true) {
      let stillSearching = false;
      for (const depGroup of markedGroups.keys()) {
        if (markedGroups.get(depGroup) !== 0) continue;
        stillSearching = true;
        for (const group of reversedGraph.get(depGroup) || new Set()) {
          if (markedGroups.get(group) !== -1) continue;
          markedGroups.set(group, 0);
        }
        markedGroups.set(depGroup, 1);
      }
      if (!stillSearching) break;
    }

    const influencedGroups = new Set();
    for (const [group, mark] of markedGroups.entries()) {
      if (mark === 1) {
        influencedGroups.add(group);
      }
    }
    return influencedGroups;
  }

  /**
     * 通过模块计算模块的组划分，即源码文件名或特殊模块标识符
     *
     * @param {string} module
     * @returns string
     */
  groupOf(module) {
    const type = moduleTypeOf(module);
    let group = module.identifier();
    if (module.libIdent && type !== 'ConcatenatedModule') {
      // 处理 NormalModule 和 ContextModule
      group = module.libIdent({
        context: this.context,
      });
      if (type === 'ContextModule') {
        const index = group.search(PATTERN_CONTEXT_MODULE_ID);
        if (index >= 0) {
          group = group.slice(0, index);
        }
      }
      group = stripRequest(group);
      if (type === 'ContextModule') {
        group = `require-context ${group}`;
      }
    } else if (type === 'CssModule') {
      // 处理 CssModule
      const request = stripRequest(module._identifier);
      group = this.contextify(request);
    } else if (type === 'MultiModule') {
      // 处理 MultiModule
      group = `multi ${module.dependencies.map(dep => stripRequest(this.contextify(dep.request))).join(' ')}`;
    }

    // node_modules 全部归为一类
    if (group.indexOf('node_modules') >= 0) {
      const index = group.indexOf('node_modules');
      group = `vendors ${group.slice(0, index + 'node_modules'.length)}`;
    }
    return group;
  }

  /**
     * 计算当前 Compiler 下的 request 相对路径，但不去除 loader 和 query
     *
     * @param {string} request
     * @returns string
     */
  contextify(request) {
    return contextify(this.context, request);
  }
}

/**
 * 获取模块类型
 *
 * @param {webpack.module} module
 * @returns {string?}
 */
function moduleTypeOf(module) {
  return Object.getPrototypeOf(module) ? Object.getPrototypeOf(module).constructor.name : null;
}

/**
 * 去除 request 路径中的 loader 和 query 部分
 *
 * @param {string} request
 * @returns {string}
 */
function stripRequest(request) {
  if (request.indexOf('!') >= 0) {
    request = request.slice(request.lastIndexOf('!') + 1);
  }
  if (request.indexOf('?') >= 0) {
    request = request.slice(0, request.indexOf('?'));
  }
  return request;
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

module.exports = DependencyGraphAnalyzerPlugin;
