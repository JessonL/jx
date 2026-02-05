import Vue from 'vue';

// 初始化全局依赖对象
window.hDeps = {};

// 封装动态导入方法，并处理全局存储
function dynamicImport(moduleName, propName, { isJson }) {
  if(isJson){
    const staticService = process.env.VUE_APP_STATIC_JSON_BACK_PATH || '';
    return axios({ method: 'get', url: `${staticService}/json/echarts5/${moduleName}.json` })
    .then((res) => {
        // 如果提供了propName，则将模块存储在window.hDeps中
        if (propName) {
          window.hDeps[propName] = res.data;
        }
        return res.data;
    })
    .catch(err => {
     // 错误处理，例如打印错误或者抛出异常
     console.error(`Failed to dynamically import ${moduleName}`, err);
     throw err;
   });;
  }
  return import(moduleName)
    .then(res => {
      // 如果提供了propName，则将模块存储在window.hDeps中
      if (propName) {
        window.hDeps[propName] = res;
      }
      return res;
    })
    .catch(err => {
      // 错误处理，例如打印错误或者抛出异常
      console.error(`Failed to dynamically import ${moduleName}`, err);
      throw err;
    });
}

// Vue原型上的动态导入方法
Vue.prototype.dyImport = {
  formRender: () => dynamicImport('hussar-form-render'),
  areaJson: area => dynamicImport(area, null, { isJson: true }),
  vm: () => dynamicImport('./vmImportDy'),
  echarts5: () => dynamicImport('echarts5'),
  wangEditor4: () => dynamicImport('wangeditor/dist/wangEditor'),
  bpmShowWorkFlow: () => dynamicImport(
    /* webpackChunkName: "BpmShowWorkflow" */
    /* webpackMode: "lazy" */
    /* webpackInclude: /BpmShowWorkflow/ */
    'BpmShowWorkflow',
    'BpmShowWorkflow'
  ),
  html2canvas: () => dynamicImport('html2canvas'), // 移除html2canvas1
  hussarPinyinPro: () => dynamicImport(
    /* webpackChunkName: "HussarPinyinPro" */ // 不同的chunk名称，以便于webpack分块
    'hussar-pinyin-pro',
    'hussarPinyinPro'
  ),
  flexSearch: () => dynamicImport('flexsearch', 'flexsearch'),
  printUtilsDep: () => dynamicImport('./dependenciesImport/printUtilsDepImport'),
};

// 独立的动态导入函数，也用于全局存储
function dyImportHussarPinyinPro() {
  return dynamicImport('hussar-pinyin-pro', 'hussarPinyinPro');
}
Vue.prototype.dyHussarPinyinPro = dyImportHussarPinyinPro;
window.dyHussarPinyinPro = dyImportHussarPinyinPro;

function dyImportFlexSearch() {
  return dynamicImport('flexsearch', 'flexsearch');
}
Vue.prototype.dyFlexSearch = dyImportFlexSearch;
window.dyFlexSearch = dyImportFlexSearch;

// 示例用法（如果需要）
// Vue.prototype.dyImport.bpmShowWorkFlow().then(res => {
//   console.log('bpmshowworkflow', res);
// });
