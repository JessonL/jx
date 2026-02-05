/* 请勿直接修改此文件，检查 不重启环境 编译模板 是否需要同步修改
*  增加子包 请到 hussar-front/src/pages/index/utils/BuildInPkgImport.js
*  */
import './utils/initEnvironment.js';
import '@/utils/brandSetup';
import '@webcomponents/custom-elements';
import './utils/dyDependencie';
import './utils/messageImports';
import './utils/ResizeObserver';
import './utils/i18n';
import '../../../setLocals.js';
import { CreateImagePrevew } from '@/components/imagePrevew/index';

import refreshEncryptionSetup from '@/utils/refreshEncryptionSetup';

import Vue from 'vue';
import App from '@/pages/index/App';
import store from '@/pages/index/store';
import router from '@/pages/index/router/index';
// Css相关
import '@/assets/css/themeConfig.css';
import '@/styles/element-variables.scss';
// import 'normalize.css/normalize.css' // A modern alternative to CSS resets

// 导入内置包样式和组件页面
import '@/pages/index/utils/BuildInPkgImport';
import permissionStore from '@/pages/index/store/modules/permission';

// icon图标引入
import '@/pages/index/utils/iconsImport';
import '@/pages/index/utils/iconsImportMainApp';
import '@/pages/index/utils/vmImportMainApp';
import '@/pages/index/router/mainRouter';
// 其他项导入
import '@/pages/index/utils/vmImport';

import sessionSync from 'sync-session-storage';
import ElementUI from 'element-ui';
import locale from 'element-ui/lib/locale/lang/zh-CN'; // lang i18n
import ElementLocale from 'element-ui/lib/locale';
import { tokenUtil, print } from 'hussar-base';
import { i18n, JI18nPlugin, hussar_t } from 'hussar-i18n';
// import hussarI18nPlugin from '@hussar/plugin-i18n';

// 路由拦截
import '@/pages/index/permission'; // permission control
import '@/directives/append_to_body';
import '@/directives/remove_aria_hidden.js';
import '@/directives/drag_dialog.js';
import '@/pages/index/utils/elRolePermission';
import '@/directives/remove_aria_hidden';
// import VXETable from 'vxe-table';
// import 'vxe-table/lib/index.css';

// 公共样式（必须放在依赖包之后）-
import '@/styles/index.scss';
import { insertStyle, getCss, getScheme, getIsGreyScreen } from '@/pages/index/utils/GetThemeConfigCss';
import '../../../setLocals.js';

// 挂载动人的导入函数
// Vue.use(VXETable); // global css
// 给 vue 实例挂载全局窗口对象，属性名称随意定义，例如：$XModal
// Vue.prototype.$modal = VXETable.modal;
Vue.prototype.$print = print;
ElementLocale.i18n((key, value) => i18n.t(key, value));
Vue.use(ElementUI, { locale });
Vue.prototype.$previreImage = CreateImagePrevew.initImagePrevew;
Vue.use(JI18nPlugin);
// Vue.use(hussarI18nPlugin);

Vue.config.productionTip = false;

// 解决页面懒加载问题
store.registerModule('permission', permissionStore);
// 设置页面类型，移动端需要设置成MobilePage
store.commit('ThemeBaseStore/setCurrentPageType', window.appPageType);
console.info('bdfore render==============');
store.dispatch('getBaseDataEncryption').then(() => {
  init();
});
// 用于表格滚动加载
Vue.directive('loadmore', {
  bind(el, binding) {
    const selectWrap = el.querySelector('.el-table__body-wrapper');
    selectWrap.addEventListener('scroll', function() {
      const sign = 0;
      const scrollDistance = this.scrollHeight - this.scrollTop - this.clientHeight;
      if (scrollDistance <= sign) {
        binding.value();
      }
    });
  }
});
function init() {
  const app = new Vue({
    i18n,
    router,
    store,
    render: h => h(App)
  });
  console.info('before getTheme==============');

  const loadCss = getCss(); // 加载css
  const loadScheme = getScheme(); // 加载主题
  const loadGreyScreen = getIsGreyScreen(); // 加载是否灰屏
  Promise.all([loadCss, loadScheme, loadGreyScreen])
    .then(res => res[0] || '')
    .then(async cssText => {
      // 调用 insertStyle 函数插入样式文本
      const id = 'getThemeConfigCss' + new Date();
      await insertStyle(cssText, id);

      app.$mount('#app');
      window.mainVue = app;
      refreshEncryptionSetup(app);
    })
    .catch(error => {
      app.$message.error(hussar_t({ key: 'pageIndex.themeLoadFailed', fallbackStr: '主题样式加载失败,请刷新重试!' }));
      console.error('Failed to fetch or insert styles:', error);
    });
  window.vm = new Vue({ i18n });
  window.VueRouter = router;
  window.VueStore = store;
  // 登录后在多个标签页同步sessionStorage
  sessionSync.init({ flag: 'hussar' });
  sessionSync.trigger();
}

