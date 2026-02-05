/* 请勿直接修改此文件，检查 不重启环境 编译模板 是否需要同步修改
*  增加子包 请到 hussar-front/src/pages/index/utils/BuildInPkgImport.js
*  */
/**
 * 微前端子应用的入口js
 */
import '@/qiankun/child/public-path';
import pkg from '../../../package.json';
import '@/utils/environmentSetup';
import refreshEncryptionSetup from '@/utils/refreshEncryptionSetup';
import Vue from 'vue';
import App from '@/pages/index/MicroApp';
import store from '@/pages/index/store';
// import router from '@/pages/index/router/index';
import Router from 'vue-router';
// Css相关
import '@/assets/css/themeConfig.css';
import '@/styles/element-variables.scss';
// import 'normalize.css/normalize.css' // A modern alternative to CSS resets
import { getCssHref, insertStyle } from '@/pages/index/utils/GetThemeConfigCss';
// 导入内置包样式和组件页面
import '@/pages/index/utils/BuildInPkgImport';

// icon图标引入
import '@/pages/index/utils/iconsImport';

// 其他项导入
import '@/pages/index/utils/vmImport';

// import sessionSync from 'sync-session-storage';
import ElementUI from 'element-ui';
import locale from 'element-ui/lib/locale/lang/zh-CN'; // lang i18n
import { i18n, tokenUtil, caching } from 'hussar-base';
import EchartsBaseUIComponent from 'EchartsBaseUIComponent';

// 路由拦截
// import '@/pages/index/permission'; // permission control
import '@/directives/drag_dialog';
import '@/directives/click_outside';
import vClickOutside from 'v-click-outside';

import VXETable from 'vxe-table';
import 'vxe-table/lib/index.css';

import internetBaseUiComponent from 'InternetBaseUIComponent';
import 'InternetBaseUIComponent/dist/theme/index.css';

import HussarBaseUIComponent from 'HussarBaseUIComponent';
import 'HussarBaseUIComponent/dist/theme/index.css';
import { handleResourceToRoute, handleResourceToExternalRoute } from '@/qiankun/child/handleResourceToRoute';
// 公共样式（必须放在依赖包之后）-
import '@/styles/index.scss';
import { redirectPopup } from '@/qiankun/child/redirectPopup';
import {
  handleThemeChange,
  isTargetMicroApp, purePath,
  refreshSelectPageCache, removeAllPageCache,
  removeCachePage,
  removeOtherPageCache
} from '@/qiankun/child/qiankun-cache';
import { getFirstSegmentPath } from 'hussar-qiankun-helper';
import * as _ from 'lodash';
import { hussar_t } from 'hussar-i18n';

Vue.use(vClickOutside);
Vue.use(Router);
Vue.use(internetBaseUiComponent);
Vue.use(HussarBaseUIComponent);
Vue.use(VXETable); // global css
Vue.use(EchartsBaseUIComponent);
// 给 vue 实例挂载全局窗口对象，属性名称随意定义，例如：$XModal
Vue.prototype.$modal = VXETable.modal;
Vue.use(ElementUI, { locale });
Vue.config.productionTip = false;
tokenUtil.checkLoginState();

let routes = [];

// 子应用的vue实例
let instance = null;
// 子应用的激活前缀
let activeRule = '';
// 子应用的router对象
let router = null;
const pkgName = pkg.name;

function renderApp(props) {
  const {
    container,
    app
  } = props;
  activeRule = app.activeRule;
  // 标记为子应用
  Vue.prototype.$isChildApp = true;
  Vue.prototype.$currentMicroApp = app;
  // 主子应用及子应用之间通信的呼吸机
  Vue.prototype.$pager = props.pager;
  // 重写子应用的document.body.appendChild ,否则工作流的弹窗样式有问题
  redirectPopup(props);

  const mainVue = props.mainVue;
  if (mainVue) {
    Vue.prototype.$hasRolePermission = mainVue.$hasRolePermission;
    Vue.prototype.$hasFlowShowPermission = mainVue.$hasFlowShowPermission;
    Vue.prototype.$hasFlowOperatePermission = mainVue.$hasFlowOperatePermission;
    Vue.prototype.$mainRouter = mainVue.$router;
    Vue.prototype.$mainStore = mainVue.$store;
    Vue.prototype.$permission = mainVue.$permission;
    Vue.prototype.$myMessage = mainVue.$myMessage;
    Vue.prototype.$jumpToLogin = mainVue.$jumpToLogin;
    Vue.prototype.$jump2Login = mainVue.$jumpToLogin;
    Vue.prototype.$jumpToForbidden = mainVue.$jumpToForbidden;
    Vue.prototype.$jumpToEmpower = mainVue.$jumpToEmpower;
    Vue.prototype.$jumpToLicense = mainVue.$jumpToLicense;
    Vue.prototype.$Crouter = mainVue.$router;
    Vue.prototype.$xss = mainVue.$xss;
  }

  // 接收主应用传递过来的页面资源转为路由
  const microAppResources = props.microAppResources;
  routes = [
    // 修复可视化设计器点预览无法打开预览页bug,修改画布页面后重新发布再次点击无法跳转
    {
      path: '/redirect',
      component: App,
      hidden: true,
      children: [
        {
          path: '/redirect/:path*',
          component: () => import('@/pages/index/views/redirect/index')
        }
      ]
    }
  ];
  for (const microAppResource of microAppResources) {
    const route = handleResourceToRoute(microAppResource);
    routes.push(route);
    const externalRoute = _.clone(microAppResource);
    const ex = handleResourceToExternalRoute(externalRoute);
    routes.push(ex);
  }

  router = new Router({
    // mode: 'history',
    routes: routes
  });

  instance = new Vue({
    i18n,
    router,
    store: store,
    render: h => h(App)
  });

  const cssHref = getCssHref();
  // 使用 fetch 或其他方法获取样式文本
  fetch(cssHref)
    .then(response => response.text())
    .then(async cssText => {
      // 调用 insertStyle 函数插入样式文本
      const id = 'getThemeConfigCss' + new Date();
      await insertStyle(cssText, id, pkgName);

      instance.$mount(container
        ? container.querySelector(`#app`)
        : '#app');

      window.proxy.childVue = instance;
    })
    .catch(error => {
      app.$message.error(hussar_t({ key: 'pageIndex.themeLoadFailed', fallbackStr: '主题样式加载失败,请刷新重试!' }));
      console.error('Failed to fetch or insert styles:', error);
    });

  // F12 vue-dev-tool 支持显示子应用的vue实例
  // if (process.env.NODE_ENV === 'development') {
  //   const subDiv = document.createElement('div');
  //   subDiv.__vue__ = instance;
  //   document.body.appendChild(subDiv);
  // }

  // 子应用的路由拦截
  router.beforeEach((to, from, next) => {
    mainVue.$store.dispatch('changeLoading', true);
    // 注意 需要先判断，如果不是当前子应用，直接放行.因为多实例时，地址栏一变化，所有子应用都会监听到。
    const firstSegmentPath = '/' + getFirstSegmentPath(to.path);
    // 如果右键刷新,由主应用redirect即可，子应用放行
    if (firstSegmentPath === '/redirect') next();
    if (firstSegmentPath !== activeRule) next();
    if (purePath(to.fullPath) === purePath(from.fullPath)) return;
    next();
  });
  router.afterEach((to, from) => {
    mainVue.$store.dispatch('changeLoading', false);
  });

  // 解决刷新报错 Uncaught (in promise) Error: Navigation cancelled from
  // Vue路由导航报错：NavigationDuplicated: Avoided redundant navigation to current location解决方法
  const originalPush = Router.prototype.push;
  const originalReplace = Router.prototype.replace;
  // push
  Router.prototype.push = function push(location, onResolve, onReject) {
    if (onResolve || onReject) return originalPush.call(this, location, onResolve, onReject);
    return originalPush.call(this, location).catch(err => err);
  };
  // replace
  Router.prototype.replace = function push(location, onResolve, onReject) {
    if (onResolve || onReject) return originalReplace.call(this, location, onResolve, onReject);
    return originalReplace.call(this, location).catch(err => err);
  };

  refreshEncryptionSetup(instance);
}

function renderPatch(props) {
  console.log(`[${pkgName}] props from main framework`, props);
}

// 独立运行时
if (!window.__POWERED_BY_QIANKUN__) {
  renderApp();
}

export async function bootstrap() {
  console.log(`[${pkgName}] vue app bootstraped`);
}

export async function mount(props) {
  console.log(`[${pkgName}] props from main framework`, props);
  renderApp(props);
  // todo （三方）子应用第一次加载时，执行子应用的切换主题的方法 props.mainVue.$store
  if (props.pager) {
    props.pager.subscribe((payload) => {
      // 发送给当前应用的消息事件
      if (isTargetMicroApp(payload, activeRule)) {
        removeCachePage(payload);
        removeOtherPageCache(payload);
        refreshSelectPageCache(payload);
      }

      // 发送给所有应用的事件
      removeAllPageCache(payload);
      handleThemeChange(payload);
    });
  }
}

export async function unmount() {
  console.log(`[${pkgName}] vue child app unmount`);
  instance.$destroy();
  instance.$el.innerHTML = '';
  instance = null;
  router = null;
  routes = null;
}

// 增加 update 钩子以便主应用手动更新微应用
export async function update(props) {
  renderPatch(props);
}

window.vm = new Vue({ i18n: i18n });
// 登录后在多个标签页同步sessionStorage
// sessionSync.init({ flag: 'hussar' });
// sessionSync.trigger();

