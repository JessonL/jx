/**
 * console路由拦截器------------
 *
 *
 */

import router, { resetRouter } from '@/pages/console/router';
import index from '@/pages/console/store';
import NProgress from 'nprogress'; // progress bar
// import 'nprogress/nprogress.css'// progress bar style
import { caching, tenantUtils, tokenUtil, hussarAxiosRequestUtils, getConfigInfo } from 'hussar-base';import { urlParse } from '@hussar/toolbox';
import { hussar_t } from 'hussar-i18n';
import * as login from '@/api/login/login';
NProgress.configure({ showSpinner: false });// NProgress configuration
let fristLogin = true;

const loadconsole = async (to, from, next) => {
  // index.dispatch('getBaseDataEncryption');
  // await index.dispatch('GenerateMenu'); // 生成菜单
  getConfigInfo();
  await index.dispatch('LoginUserInfo');
  await index.dispatch('GenerateRoutes', null).then(async () => {
    // 根据roles权限生成可访问的路由表
    // 解决流程管理-版本管理因vue-router加载在i18n语言包之前，tagsView没有国际化翻译的问题
    const rIndex = router.options.routes.findIndex(
      (item) => item.path === '/model'
    );
    if (rIndex !== -1) {
      const cIndex = router.options.routes[rIndex].children.findIndex(
        (item) => item.path === '/version'
      );
      if (cIndex !== -1) {
        router.options.routes[rIndex].children[cIndex].meta.title = hussar_t({
          key: 'systemRouter.version',
          fallbackStr: '版本管理',
        });
      }
    }

    // router.addRoutes(index.getters.theRouters); // 动态添加可访问路由表
    const allPageRoutes = index.getters.theRouters;
    await index.dispatch('GenerateMenu'); // 生成菜单
    for (const route of allPageRoutes) {
      router.addRoute(route);
    }
    const obj = router.match(to.path);
    // 如果路由中存在当前路径，则跳转到对应页面
    if (obj.path !== '/404') {
      next({ path: to.path, query: to.query, replace: true });
      // hack方法 确保addRoutes已完成 ,set the replace: true so the navigation will not leave a history record
    } else {
      next({ path: '/' });
    }
  });
  // await index.dispatch("GenerateMenu"); // 生成菜单
};
/**
 * 查询角色页面资源权限并缓存
 */
// 不需要查询页面元素资源
const noCachelist = ['/index', '/login', '/console', '/forgetPwd', '/toDoList', '/doneList', '/urgeList', '/ccList', '/entrustList', '/entrustTodoList', '/entrustDoneList'];
const loadPermission = async (to) => {
  // 查询角色权限
  // const path = to.path;
  // if (noCachelist.includes(path) || path.indexOf('/redirect/') === 0) {
  //   return;
  // }
  // 判断缓存中是否已存在相应角色的权限信息，没有则请求接口获取
  // const has = index.getters.elRolePermission.some(item => item?.pageRoleKey === path);
  // if (!has) {
  //   const options = {
  //     pagePath: path
  //   };
  //   await index.dispatch('getElRolePermission', options);
  // }
  // 查询流程权限
  // const processKey = to.query.processDefinitionKey;
  // if (processKey && index.getters.modifyConfigurationOnline) {
  //   const taskDefinitionKey = to.query.taskDefinitionKey;
  //   const formType = to.query.doneListIdentification ? to.query.doneListIdentification : '2';
  //   // 判断缓存中是否有当前跳转页面的元素权限控制信息，没有则请求接口获取
  //   const hasFlow = index.getters.elFlowPermission.some(item => item.processKey === processKey && item.taskDefinitionKey === taskDefinitionKey && item.formType === formType);
  //   if (!hasFlow) {
  //     const options = {
  //       processKey: processKey,
  //       formType: formType,
  //       taskDefinitionKey: taskDefinitionKey
  //     };
  //     await index.dispatch('getElFlowPermission', options);
  //   }
  // }
};
const whiteList = ['/login', '/console', '/forgetPwd'];// no redirect whitelist
router.beforeEach(async (to, from, next) => {
  NProgress.start(); // start progress bar
  if (tokenUtil.getToken()) {
    // determine if there has token
    /* has token*/
    if (to.path === '/login') {
      next({ path: '/' });
      NProgress.done(); // if current page is dashboard will not trigger afterEach hook, so manually handle it
    } else {
      if (index.getters.theRouters.length === 0) {
        // 判断当前用户是否已拉取完user_info信息
        if (to.query.tcode) {
          // 租户登录到首页后url不再显示tcode
          delete to.query.tcode;
        }
        loadconsole(to, from, next);
      } else {
        getCurrentParentName(to);
        // await loadPermission(to);
        if (to.meta.keepAlive) {
          index.dispatch('tagsView/addCachedView', to).then(() => {
            // 缓存时整个页面刷新
            if (to.query.notCached) {
              delete to.query.notCached;
              index
                .dispatch('tagsView/delCachedView', {
                  view: to,
                  freshAll: true,
                })
                .then(() => {
                  next();
                });
            } else {
              next();
            }
          });
        }
        /**
         * 当第一次登录页面时，且是应用设计页面，需要跳转到应用管理页面
         */
        if (from.path === '/login' && fristLogin && to.path === '/appForm') {
          const toAppManage = {
            fullPath: '/noCodeAppManage?tablePageTitle=%E5%BA%94%E7%94%A8%E7%AE%A1%E7%90%86&systemParams=%7B%22openType%22%3A0,%22tabName%22%3A%22%2FnoCodeAppManage%22%7D',
            hash: '',
            matched: '',
            meta: {
              keepAlive: true,
              title: '应用管理'
            },
            name: 'noCodeAppManage',
            params: {},
            path: '/noCodeAppManage',
            query: { tablePageTitle: '应用管理', systemParams: '{"openType":0,"tabName":"/noCodeAppManage"}' }
          };
          fristLogin = false;
          next({ path: toAppManage.path, query: toAppManage.query });
        } else {
          next();
        }
      }
    }
  } else {
    // 非登录状态
    toLoginPage(to, from, next);
  }
  // 使请求头语言为中文，临时方案
  caching.local.set('langActive', 'zh-CN');
});

router.afterEach((to, from) => {
  NProgress.done(); // finish progress bar
  errUrlLogSave(to, from);
});
function getCurrentParentName(to) {
  let flag = false;
  const path = to.path;
  // 获取路由列表
  const routers = index.getters.theRouters;
  // 遍历路由列表
  for (let i = 0; i < routers.length; i++) {
    if (routers[i].children !== undefined && routers[i].children.length !== 0) {
      if (matchPath(routers[i].children, path)) {
        flag = true;
        index.commit('SET_META', routers[i].meta);
      }
    }
  }
  if (!flag) {
    index.commit('SET_META', {});
  }
}
function matchPath(routes, path) {
  for (let i = 0; i < routes.length; i++) {
    if (routes[i].path === path) {
      return true;
    }
    if (routes[i].children !== undefined && routes[i].children.length !== 0) {
      if (matchPath(routes[i].children, path)) return true;
    }
  }
  return false;
}
async function toLoginPage(to, from, next) {
  const copyWhiteList = getWhiteList();
  let loginType = 'default';

  const query = urlParse(window.location.href);

  const searchObject = query.searchObject;
  if (searchObject.accessToken) {
    loginType = 'thirdSso';
  } else {
    loginType = await getLoginType(to, from);
  }
  // 获取登录类型
  // 单点登录模式下删除/login路由白名单
  if (loginType !== 'default') {
    copyWhiteList.splice(copyWhiteList.indexOf('/login'), 1);
  }
  /* has no token*/
  if (copyWhiteList.indexOf(to.path) !== -1 && to.path !== '/toWelcome') { // 在免登录白名单，直接进入  to.path !== '/toWelcome' 该判断是为了在欢迎页直接跳到登录
    next();
  } else {
    // 是否是单点登录模式
    if (loginType !== 'default') {
      login.toLogin(loginType, to, from, next);
    } else {
      if (tenantUtils.getTCodeFromLocalCache()) {
        to.query.tcode = tenantUtils.getTCodeFromLocalCache();
      }
      // 租户异常退出
      if (caching.cookies.getItem('tcode') && !to.query.tcode) {
        to.query.tcode = caching.cookies.getItem('tcode');
        // caching.cookies.removeItem('tcode');
      }
      next({ path: '/login', query: { ...to.query, toPath: to.path }}); // 否则全部重定向到登录页
    }
    NProgress.done();
  }
}
function getWhiteList() {
  const copyWhiteList = [];
  // 获取登录页面白名单
  const loginWhiteList = login.getLoginWhiteList();
  for (let i = 0; i < whiteList.length; i++) {
    copyWhiteList.push(whiteList[i]);
  }
  for (let i = 0; i < loginWhiteList.length; i++) {
    copyWhiteList.push(loginWhiteList[i]);
  }
  return copyWhiteList;
}
async function getLoginType(to, from) {
  // 获有效的登录类型
  const loginTypeList = login.getLoginTypeList();
  // 获取当前登录类型
  const loginType = await login.getLoginType(to, from);
  // 判断当前登录类型是否有效
  if (loginTypeList.length > 0 && loginTypeList.indexOf(loginType) > -1) {
    return loginType;
  }
  return 'default';
}
// 页面404方法调用
function errUrlLogSave(to, from) {
  if (to.path === '/404') {
    hussarAxiosRequestUtils.postAction('errUrlLog/errUrlLogSave').then(res => { });
  }
}
