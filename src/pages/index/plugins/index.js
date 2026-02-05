/**
 * 本文件为门户的入口文件中引入 hussar-front/src/pages/index/index.js
 */
// 引入指令文件
import directives from '@/directives/directives';
// 引入Base组件库
import './modules/components';
// 引入公共实例方法
// import './modules/vmMethods';

export default {
  install(Vue) {
    Vue.use(directives);
  }
};
