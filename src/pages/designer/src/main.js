import 'core-js/stable';
import 'regenerator-runtime/runtime';
import './urlPrefix.init';
import Vue from 'vue';
import './brand-setup';
import './i18n-setup.js';
import 'xe-utils';
import VXETable from 'vxe-table';
import 'hussar-prototype-format-utils';
import 'vxe-table/lib/index.css';
import ElementUI from 'element-ui';
import 'element-ui/lib/theme-chalk/index.css';
import './directive/drag_dialog';
import HussarBaseUIComponent from 'HussarBaseUIComponent';
// import 'HussarBaseUIComponent/packages/theme/index.scss'; // 跑源码时用这行，注释掉下一行，但这个改动不要提交到 git
import 'HussarBaseUIComponent/dist/theme/index.css';
import { getRegionInfoByLevel, getChildrenRegionInfoById, getRegionInfoByIds } from './api/address.api';
import { insertStyle, getCss } from './utils/getThemeConfigCss.js';
import refreshEncryptionSetup from './utils/refreshEncryptionSetup';
import {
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
  getUserAndStaffInfoList,
  getOrganPathByIds,
} from './api/userOrOrg.api';
import { getLatestSignature, saveOrUpdateSignature, getSystemTime } from './api/sign.api.js';
import './utils/cacheSetup';
import './utils/checkLoginSetup';
import './utils/environmentSetup';
import './utils/initAxiosConfig';
import './utils/themeSetup.js';
import './utils/messageImports';
import message from './utils/message';
import { JI18nPlugin } from 'hussar-i18n';
import { InitThemeVars } from 'ThemeBase';
import 'hussar-i18n/dist/hussar-i18n.css';
import './utils/i18n';

// CodeMirror相关依赖引入
import 'hussar-codemirror/lib/codemirror.css';
import 'hussar-codemirror/addon/hint/show-hint.css';
import 'hussar-codemirror/addon/lint/lint.css';
import 'hussar-codemirror/addon/hint/show-hint';
import 'hussar-codemirror/addon/lint/lint';
import 'hussar-codemirror/addon/edit/matchbrackets';
import 'hussar-codemirror/addon/edit/closebrackets';
import 'hussar-codemirror/addon/edit/jxd';
import 'hussar-codemirror/addon/hint/jxd-hint';
import 'hussar-codemirror/addon/lint/jxd-lint';
import 'hussar-codemirror/addon/edit/formula';
import 'hussar-codemirror/addon/hint/formula-hint';
import 'hussar-codemirror/addon/lint/formula-lint';
import Tippy from '@hussar/components/lib/components/tippy/index';

import './initAppId';

import App from './App.vue';
import router from './router';
import store from './store';
// svg
import './icons'; // icon
import { reload } from './reload';

/* 全局样式 */
import './assets/css/var.scss';
import './assets/css/base.css';
import './assets/css/common.scss';
import './assets/css/contextmenu.scss';
import './assets/css/form-designer.scss';
import './assets/css/dialog.scss';
import './assets/css/frame.scss';
import './assets/css/index.css';
import './assets/css/index-media.css';

import 'ComponentEditorCore/dist/ComponentEditorCore.css';
import 'FormulaCore/dist/FormulaCore.css';

import confirmMe from './confirmMe';
/** 本地开发  */
import '../../../../setLocals.js';

// 帮助中心跳转
import { getAddress } from './hussarHelp/hussarHelp';

Vue.prototype.$getAddress = getAddress;
Vue.prototype.$confirmMe = confirmMe;
Vue.prototype.$confirmMe = confirmMe;
Vue.prototype.$myMessage = message;
window.$message = ElementUI.Message;
Vue.prototype.$getAddress = getAddress;
Vue.use(JI18nPlugin);
Vue.config.productionTip = false;

Vue.use(Tippy);
Vue.use(VXETable);
Vue.use(ElementUI);
Vue.use(HussarBaseUIComponent);

// 判断表单类型
reload(router);

// 加载主题配置信息
store.dispatch('SchemeStore/loadScheme_server').then((scheme) => {
  if (scheme) {
    // 初始化主题样式变量, 插入root
    InitThemeVars({ isInsertRoot: true });
  }
}).catch((err) => {
  console.error(err);
});

// 获取智能推荐表单组件权限
store.dispatch('getEnabledAI').catch((err) => {
  console.warn(err);
});
// 获取密级配置项状态
store.dispatch('getEnabledSecrecy').catch((err) => {
  console.warn(err);
});

// 获取密级系统字典值
store.dispatch('getSecretLevelDict').catch((err) => {
  console.warn(err);
});

const formId = sessionStorage.getItem('formId');
// 获取表单密级配置状态
store.dispatch('getEnabledFormSecrecy', {formId}).catch((err) => {
  console.warn(err);
});
// 获取表单基础信息
store.dispatch('getFormBaseInfo', { formId }).catch((err) => {
  console.warn(err);
});
// 签名组件所需 API 请求
const signAPIS = {
  getLatestSignature,
  saveOrUpdateSignature,
  getSystemTime,
};
// 地址组件所需 API 请求
const addrAPIS = {
  getRegionInfoByLevel,
  getChildrenRegionInfoById,
  getRegionInfoByIds,
};
// 人员机构组件所需 API 请求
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
  getUserAndStaffInfoList,
  getOrganPathByIds,
};
store.commit('HussarBaseUIStore/setAPIS', { ...signAPIS, ...addrAPIS, ...userOrOrgAPIS });

router.beforeEach((to, from, next) => {
  if (to.path.startsWith('/editor/')) {
    if (!to.params.editorId || !store.state[to.params.editorId]) {
      next({ path: '/' });
    } else {
      next();
    }
  } else {
    next();
  }
});

const vueIns = new Vue({
  router,
  store,
  render: (h) => h(App),
});
const loadCss = getCss(); // 加载css
Promise.all([loadCss])
  .then(res => res[0] || '')
  .then(async cssText => {
    // 调用 insertStyle 函数插入样式文本
    const id = 'getThemeConfigCss' + new Date();
    await insertStyle(cssText, id);

    vueIns.$mount('#app');
    window.mainVue = vueIns;
    refreshEncryptionSetup(vueIns);
  })
  .catch(error => {
    vueIns.$message.error(hussar_t({ key: 'pageIndex.themeLoadFailed', fallbackStr: '主题样式加载失败,请刷新重试!' }));
    console.error('Failed to fetch or insert styles:', error);
  });
window.VueRouter = router;
