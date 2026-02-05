import './urlPrefix.init';
// 临时动态加载方案
import './utils/dyImportUtil';
import Vue from 'vue';
import ElementUI from 'element-ui';
import 'element-ui/lib/theme-chalk/index.css';
import './utils/brand-setup.js';
import './utils/i18n-setup.js';
import locale from 'element-ui/lib/locale/lang/zh-CN'; // lang i18n
import HChartRendererPlugin from '@hussar/chart-renderer';
import router from './router';
import store from './store';
import './assets/css/index.scss';
import './assets/css/base.scss';
import './assets/css/common.scss';
import './assets/css/theme.scss';
import './utils/environmentSetup';
import './utils/initAxiosConfig';
import './icons/index';
import App from './App.vue';
import confirmMe from './utils/confirmMe';
import { InitThemeVars } from 'ThemeBase';
import HussarBaseUIComponent from 'HussarBaseUIComponent';
import 'HussarBaseUIComponent/dist/theme/index.css';

import VueAwesomeSwiper from 'vue-awesome-swiper';
import format from 'vue-text-format';
import '../../../../setLocals.js';

Vue.prototype.$confirmMe = confirmMe;

/** 本地开发  */
// import locals from '../../../hussar-nocode-develop/src/locals.js';
// window.setLocals(locals);

store.commit('ThemeBaseStore/setCurrentPageType', window.appPageType);
import { saveUserOrOrgan, getUserOrOrgan, delUserOrOrgan, lazyOrganUserTree, searchOrgan, getAllSubOrgan, getUsersByOrganUser, findOrganizationsByIds, searchUser, getUserAndStaffInfo, getAppRoleTree, searchRole, getUsersByOrganUserRole } from './api/userOrOrg.api';

const userOrOrgAPIS = {
  saveUserOrOrgan,
  getUserOrOrgan,
  delUserOrOrgan,
  lazyOrganUserTree,
  searchOrgan,
  getAllSubOrgan,
  getUsersByOrganUser,
  findOrganizationsByIds,
  searchUser,
  getUserAndStaffInfo,
  getAppRoleTree,
  searchRole,
  getUsersByOrganUserRole,
};
store.commit('HussarBaseUIStore/setAPIS', { ...userOrOrgAPIS });
// 加载主题配置信息
store
  .dispatch('HussarThemeConfigStore/loadScheme_server')
  .then((curScheme) => {
    if (curScheme) {
      InitThemeVars(); // 初始化主题样式变量
    } else {
      console.log('主题样式获取异常');
    }
  })
  .catch((err) => {
    console.log(`主题样式获取异常${err}`);
  });

Vue.config.productionTip = false;
Vue.use(HChartRendererPlugin);
Vue.use(HussarBaseUIComponent);
Vue.use(ElementUI, { locale });
Vue.use(VueAwesomeSwiper);
Vue.use(format);
window.drawerStore = store;
const app = new Vue({
  router,
  store: store,
  render: (h) => h(App),
});
app.$mount('#app');
