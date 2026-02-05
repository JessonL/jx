/**
 * portal路由拦截器------------
 *
 *
 */

import router, { resetRouter } from '@/pages/index/router';
import { isMainApp } from '@/qiankun/helper';
import index from '@/pages/index/store';
import { tenantUtils, tokenUtil, caching, hussarAxiosRequestUtils, getConfigInfo } from 'hussar-base'; // getToken from cookie
import * as login from '@/api/login/login';
import { getMicroApps, isMicroAppPath } from '@/qiankun/config/microApps';
import { urlParse } from '@hussar/toolbox';
import { loadDeps } from './utils/dependenciesImport/loadDeps';
import { updataI18nMessageByCache, setLocale, i18nAutoUpdateAsync } from 'hussar-i18n';
import { getRedirectUrl } from './utils/routerRedirect';

const formIdMatchReg = /\/(form|dashboard|custom)\/(\d+)/;

const checkRouterMatch = async (to, next) => {
  const urlParsed = urlParse(location.href);
  if (urlParsed.searchObject.appId) {
    const formIdMatch = to.path.match(formIdMatchReg);
    if (formIdMatch?.[1]) {
      const obj = router.match(to.path);
      if (obj.path !== '/404') {
        next({
          path: to.path,
          replace: true,
          query: to.query
        });
      } else {
        next({ path: '/404' });
      }
    } else {
      // 路由中不含表单id，根据菜单获取第一个页面，跳转第一个（判断菜单是否存在，不存在则继续跳转当前路径，显示空应用）
      const route = getRedirectUrl(to);
      next(route);
    }
  } else { // 非应用框架
    const obj = router.match(to.path);
    // 如果路由中存在当前路径，则跳转到对应页面
    if (obj.path !== '/404') {
      next({
        path: to.path,
        replace: true,
        query: to.query
      });
      // hack方法 确保addRoutes已完成 ,set the replace: true so the navigation will not leave a history record
    } else {
      next({ path: '/' });
    }
  }
};

const loadMenuAndResources = async (to, from, next) => {
  console.log('loadMenuAndResources===================');
  getConfigInfo();
  // 更新i18n语言包缓存
  i18nAutoUpdateAsync();
  const urlParsed = urlParse(location.href); // 判断是否是应用
  const thisPromise = async () => {
    // 判断是否是应用
    if (urlParsed.searchObject.appId) {
      await index.dispatch('getAppInfo', { appId: urlParsed.searchObject.appId, noFrame: urlParsed.searchObject.noFrame, locale: urlParsed.searchObject.locale });
    } else {
      // 首先执行 getMicroApps, 从后端获取微应用并初始化
      await getMicroApps();
    }
  };
  thisPromise().then(() => {
    // 执行 LoginUserInfo (获取基本信息) 和 GenerateRoutes (根据roles权限生成可访问的路由表)
    return Promise.all([
      index.dispatch('LoginUserInfo'), // 获取基本信息
      index.dispatch('GenerateRoutes') // 根据roles权限生成可访问的路由表
    ]);
  }).then(() => {
    // 动态添加可访问路由表
    const allPageRoutes = index.getters.theRouters;
    for (const route of allPageRoutes) {
      router.addRoute(route);
    }
    // 生成菜单
    index.dispatch('GenerateMenu').then(() => {
      // 校验路由是否存在, 应用框架需要根据菜单判断跳转第一个页面
      checkRouterMatch(to, next);
    });
  }).catch(error => {
    console.error(error);
  });
};

/**
 * 查询角色页面资源权限并缓存
 */
// 不需要查询页面元素资源
const noCachelist = ['/index', '/login', '/console', '/forgetPwd', '/toDoList', '/doneList', '/urgeList', '/ccList', '/entrustList', '/entrustTodoList', '/entrustDoneList'];
const loadPermission = async (to) => {
  // 查询角色权限
  const path = to.path;
  if (noCachelist.includes(path) || path.indexOf('/redirect/') === 0) {
    return;
  }
  // 判断缓存中是否已存在相应角色的权限信息，没有则请求接口获取
  const has = index.getters.elRolePermission.some(item => item?.pageRoleKey === path);
  if (!has) {
    const options = {
      pagePath: path
    };
    await index.dispatch('getElRolePermission', options);
  }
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
const list = ['/index', '/login', '/ssoLogin', '/form'];
router.beforeEach(async (to, from, next) => {
  const systemParams = to.query?.systemParams;
  if (!list.includes(to.path)) {
    if (systemParams) {
      const params = JSON.parse(systemParams);
      if (!params.replace) {
        index.dispatch('changeLoading', true);
        await loadDeps();
      }
    } else {
      index.dispatch('changeLoading', true);
      await loadDeps();
    }
  }
  // console.count('before');
  // if (!list.includes(to.path)) {
  //   index.dispatch('changeLoading', true);
  //   await loadDeps();
  // }
  // getConfigInfo();
  if (tokenUtil.getToken()) {
    // determine if there has token
    /* has token*/
    if (to.path === '/login') {
      // 这个地方需要 重定向一下
      if (to.query.redirect) {
        next({ path: to.query.redirect });
      } else {
        next({ path: '/' });
      }
    } else {
      if (
        from.path &&
        to.path &&
        from.path.indexOf('/external/') >= 0 &&
        to.path.indexOf('/external/') === -1
      ) {
        next({
          path: '/external' + to.path,
          query: to.query,
        });
      }
      if (index.getters.theRouters.length === 0) {
        // 判断当前用户是否已拉取完user_info信息
        if (to.query.tcode) {
          // 租户登录到首页后url不再显示tcode
          delete to.query.tcode;
        }
        loadMenuAndResources(to, from, next);
      } else if (
        to.query.isResetRouter &&
        to.path === '/404' &&
        to.redirectedFrom &&
        to.redirectedFrom.indexOf('?')
      ) {
        index.dispatch('GenerateRoutes', null).then(() => {
          // 根据roles权限生成可访问的路由表
          resetRouter(); // 重置动态路由表
          // 动态添加可访问路由表
          const allPageRoutes = index.getters.theRouters;
          for (const route of allPageRoutes) {
            router.addRoute(route);
          }
          let newPath = to.redirectedFrom;
          const endIndex = newPath.indexOf('?');
          newPath = newPath.substring(0, endIndex);
          if (to.meta.keepAlive) {
            index.dispatch('tagsView/addCachedView', to).then(() => {
              next({ path: newPath }); // 重置完动态路由表后重定向
            });
          } else {
            next({ path: newPath }); // 重置完动态路由表后重定向
          }
        });
      } else {
        getCurrentParentName(to);
        if (isMainApp()) {
          if (to.path === '/404') {
            if (isMicroAppPath(from.path)) {
              await index.dispatch('microAppStore/unmountChildApp', from);
            }
          }
        }
        const systemParams = to.query?.systemParams;
        if (systemParams) {
          const params = JSON.parse(systemParams);
          if (!params.replace) {
            index.dispatch('changeLoading', true);
          }
        } else {
          index.dispatch('changeLoading', true);
        }
        if (!(to.query && to.query.isResetRouter)) {
          await loadPermission(to);
        }
        if (to.query && to.query.isResetRouter) {
          // 更新i18n语言包缓存
          i18nAutoUpdateAsync();
          // 从天斧发布预览，需要先清除缓存
          index
            .dispatch('tagsView/delCachedView', {
              view: to,
              freshAll: true,
            })
            .then(() => {
              next({
                path: '/redirect' + to.path,
                query: {
                  systemParams: JSON.stringify({
                    tablePageTitle: '',
                    tabName: to.path,
                    refresh: 0,
                    openType: 0,
                  }),
                },
                replace: true,
              });
            });
        } else if (to.meta.keepAlive) {
          index
            .dispatch('tagsView/addCachedView', to)
            .then(() => {
              // 缓存时整个页面刷新
              if (to.query.notCached) {
                delete to.query.notCached;
                index
                  .dispatch('tagsView/delCachedView', {
                    view: to,
                    freshAll: true,
                  })
                  .then(() => {
                    next({
                      path: to.path,
                      query: to.query,
                      replace: true,
                    });
                  });
              } else {
                next();
              }
            })
            .catch((err) => {
              console.error(err);
            });
        } else {
          if (isMainApp()) {
            if (to.path === '/404' && isMicroAppPath(from.path)) {
              await index.dispatch('microAppStore/unmountChildApp', to);
            }
          }
          next();
        }
      }
    }
  } else if (to.path.includes('/publish')) {
    const routersMap = router.getRoutes();
    let hasPublishRouter = false;
    for (const route of routersMap) {
      if (route.path && route.path.includes('/publish')) {
        hasPublishRouter = true;
        break;
      }
    }
    if (hasPublishRouter) {
      next();
    } else {
      index.dispatch('AddPublishStaticRoutes', null).then(() => {
        // router.addRoutes(index.getters.theRouters);
        // 动态添加可访问路由表
        const allPageRoutes = index.getters.theRouters;
        for (const route of allPageRoutes) {
          router.addRoute(route);
        }
        next({ path: to.path });
      });
    }
  } else {
    // 非登录状态
    toLoginPage(to, from, next);
  }

  // 根据缓存更新i18n内的语言包
  updataI18nMessageByCache();

  // 重新设置缓存激活语言，临时方案
  const activeLang = caching.local.get('langActiveIndex') || 'zh-CN';
  caching.local.set('langActive', activeLang);
  setTimeout(() => {
    setLocale(activeLang);
  }, 100);
});

router.afterEach((to, from) => {
  setTimeout(() => { // 设置骨架屏最低300ms延时消失，以避免消失太快出现页面晃动问题
    index.dispatch('changeLoading', false);
  }, 300);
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
  // 获取登录类型
  // 获取登录类型
  // const loginType = await getLoginType(to, from);
  let loginType = 'default';

  const query = urlParse(window.location.href);

  const searchObject = query.searchObject;
  if (searchObject.accessToken) {
    loginType = 'thirdSso';
  } else {
    loginType = await getLoginType(to, from);
  }
  // 单点登录模式下删除/login路由白名单
  if (loginType !== 'default') {
    copyWhiteList.splice(copyWhiteList.indexOf('/login'), 1);
  }
  /* has no token*/
  if (copyWhiteList.indexOf(to.path) !== -1 && to.path !== '/toWelcome') {
    // 在免登录白名单，直接进入  to.path !== '/toWelcome' 该判断是为了在欢迎页直接跳到登录
    next();
  } else {
    // 是否是单点登录模式
    if (loginType !== 'default') {
      login.toLogin(loginType, to, from, next);
    } else {
      let tcode = '';
      if (tenantUtils.getTCodeFromLocalCache()) {
        tcode = '&tcode=' + tenantUtils.getTCodeFromLocalCache();
      }
      // 租户异常退出
      if (caching.cookies.getItem('tcode') && !to.query.tcode) {
        tcode = '&tcode=' + caching.cookies.getItem('tcode');
      }
      next(`/login?redirect=${to.fullPath}${tcode}`); // 否则全部重定向到登录页
    }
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
