import Vue from 'vue';
export async function loadDeps() {
  const dyVmPromise = Vue.prototype.dyVm;
  const dyEcharts5Promise = Vue.prototype.dyEcharts5;
  const dyHussarPinyinProPromise = Vue.prototype.dyHussarPinyinPro;
  return await Promise.all([dyVmPromise(), dyEcharts5Promise(), dyHussarPinyinProPromise()]);
}
