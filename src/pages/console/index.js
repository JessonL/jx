import '@/utils/brandSetup';
import "@webcomponents/custom-elements"
import '@/utils/environmentSetup';
import './utils/dyDependencie';
import './utils/messageImports';
import { CreateImagePrevew } from '@/components/imagePrevew/index';

import './utils/i18n';

import refreshEncryptionSetup from '@/utils/refreshEncryptionSetup';
import Vue from 'vue';
import App from '@/pages/console/App';
import store from '@/pages/console/store';
import router from '@/pages/console/router/index';
// Css相关
import '@/assets/css/reset.css';
import '@/styles/console/var.scss';
import '@/assets/css/themeConfigLoginConfig.css';
import '@/styles/element-variables.scss';
import '@/assets/font/axeIcons/iconfont.css';
// import 'normalize.css/normalize.css' // A modern alternative to CSS resets

import XEUtils from 'xe-utils';
import VXETable from 'vxe-table';
import 'vxe-table/lib/index.css';

// 导入内置包样式和组件页面
import '@/pages/console/utils/BuildInPkgImport';

// 公共样式（必须放在依赖包之后）
import '@/styles/consoleIndex.scss'; // global css
// icon图标引入
import '@/pages/console/utils/iconsImport';
// 其他项导入
import '@/pages/console/utils/vmImport';

import sessionSync from 'sync-session-storage';
import ElementUI from 'element-ui';
import locale from 'element-ui/lib/locale/lang/zh-CN'; // lang i18n
import ElementLocale from 'element-ui/lib/locale';
// 路由拦截
import '@/pages/console/utils/elRolePermission';
import '@/pages/console/permission'; // permission control
import '@/directives/drag_dialog';
import '@/directives/remove_aria_hidden';
import message from '@/utils/message';
import { tokenUtil, caching } from 'hussar-base';

import { i18n, JI18nPlugin } from 'hussar-i18n';
import '../../../setLocals.js';
// 应用类型支持注册
import './registerApp';
window.VueRouter = router;
Vue.prototype.$utils = XEUtils;
Vue.prototype.$cookie = XEUtils.cookie;
Vue.prototype.$myMessage = message;
Vue.prototype.$previreImage = CreateImagePrevew.initImagePrevew;
ElementLocale.i18n((key, value) => i18n.t(key, value));
Vue.use(ElementUI, { locale });
// Vue.use(hussarI18nPlugin);
Vue.use(JI18nPlugin);

Vue.use(VXETable);
Vue.config.productionTip = false;
// 给 vue 实例挂载全局窗口对象，属性名称随意定义，例如：$XModal
Vue.prototype.$modal = VXETable.modal;
store.dispatch('getBaseDataEncryption').then(() => {
  init();
});
Vue.prototype.dyImportFormRender = function () {
  return () => import('hussar-form-render');
};
Vue.prototype.dyEcharts5 = function () {
  return import('echarts5');
};
function init() {
  const app = new Vue({
    i18n,
    router,
    store,
    render: (h) => h(App),
  });
  window.VueRouter = router;
  window.VueStore = store;
  refreshEncryptionSetup(app);
  app.$mount('#app');
  window.vm = new Vue({ i18n });
  // 登录后在多个标签页同步sessionStorage
  sessionSync.init({ flag: 'hussar' });
  // 同步之后加载页面样式
  sessionSync.afterSync(function () {
    window.document.documentElement.setAttribute(
      'data-theme',
      caching.session.get('HussarTheme')
    );
  });
  sessionSync.trigger();
}
