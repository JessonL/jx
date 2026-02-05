import Vue from 'vue';
import axios from 'axios';

window.hDeps = {};
Vue.prototype.dyImportFormRender = function () {
  return () => import('hussar-form-render');
};

Vue.prototype.dyImportAreaJson = function (area) {
  //  return import(`@hussar/assets/json/echarts5/${area}.json`);
  const staticService = process.env.VUE_APP_STATIC_JSON_BACK_PATH || '';
  return axios({ method: 'get', url: `${staticService}/json/echarts5/${area}.json` }).then((res) => res.data);
};
Vue.prototype.dyVm = function () {
  return import(`./vmImportDy`);
};

Vue.prototype.dyEcharts5 = function () {
  return import('echarts5');
};
Vue.prototype.dyWangEditor4 = function () {
  return import('wangeditor/dist/wangEditor');
};
Vue.prototype.dyBpmShowWorkFlow = function () {
  return import(
    /* webpackChunkName: "BpmShowWorkflow" */
    /* webpackMode: "lazy" */
    /* webpackInclude: /BpmShowWorkflow/ */
    'BpmShowWorkflow').then(res => {
      window.hDeps.BpmShowWorkflow = res;
      return res;
    });
};
Vue.prototype.dyHtml2canvas1 = function () {
  return import('html2canvas1');
};
Vue.prototype.dyHtml2canvas = function () {
  return import('html2canvas');
};
function dyImportHussarPinyinPro() {
  return import(
    /* webpackChunkName: "BpmShowWorkflow" */
    /* webpackMode: "lazy" */
    'hussar-pinyin-pro').then(res => {
      window.hDeps.hussarPinyinPro = res;
      return res;
    });
}
Vue.prototype.dyHussarPinyinPro = dyImportHussarPinyinPro;
window.dyHussarPinyinPro = dyImportHussarPinyinPro;
function dyImportFlexSearch() {
  return import('flexsearch').then(res => {
    window.hDeps.flexsearch = res;
    return res;
  });
}
Vue.prototype.dyFlexSearch = dyImportFlexSearch;
window.dyFlexSearch = dyImportFlexSearch;
// window.dyPrintUtilsDepImport = function() {
//   return import('./dependenciesImport/printUtilsDepImport');
// };
// window.dyPrintUtilsDepImport().then(res => {
//   console.log('dyPrintUtilsDepImport', res);
// });
// Vue.prototype.dyBpmShowWorkFlow().then(res => {
// 使用例子
//   console.log('bpmshowworkflow', res);
// })
Vue.prototype.dyZHussarManagement = function () {
  return import('@hussar/app-management');
};
