/**
 * 门户公共组件包引入，主应用、子应用、不重启页面都需要引入
 */
import internetBaseUiComponent from 'InternetBaseUIComponent';
import 'InternetBaseUIComponent/dist/theme/index.css';

import HussarBaseUIComponent from 'HussarBaseUIComponent';
import 'HussarBaseUIComponent/dist/theme/index.css';

import ExtendBaseUIComponent from 'ExtendBaseUIComponent';
import 'ExtendBaseUIComponent/dist/theme/index.css';

import EchartsBaseUIComponent from 'EchartsBaseUIComponent';

import CorePcPlugin from '@hussar/app-core-pc';

import Vue from 'vue';
// import('HussarBaseUIComponent').then(module => {
//   Vue.use(module.default);
// });
// import('InternetBaseUIComponent').then(module => {
//   Vue.use(module.default);
// });
// import('ExtendBaseUIComponent').then(module => {
//   Vue.use(module.default);
// });
// import('EchartsBaseUIComponent').then(module => {
//   Vue.use(module.default);
// });
// 互联网风格组件
Vue.use(internetBaseUiComponent);
Vue.use(HussarBaseUIComponent);
Vue.use(ExtendBaseUIComponent);
Vue.use(EchartsBaseUIComponent);
Vue.use(CorePcPlugin);
