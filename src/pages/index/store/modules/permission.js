import * as _ from 'lodash';
import { hussarAxiosRequestUtils, caching } from 'hussar-base';
import { LoginApi } from '@/api/loginApi';
import { constantRouterMap } from '@/pages/index/router';
import * as HussarRouter from '@/utils/HussarRouter';
import { hussar_t } from 'hussar-i18n';
import {
  importFrame,
  importInnerFrame,
  importModuleViews,
  importPackage,
  importViews
} from '@/pages/index/utils/ImportUtils';

import {
  MENU_TYPE_CONSOLE,
  MENU_TYPE_INDEX,
  MENU_TYPE_APP,
  OPEN_MODE_EXTERNAL,
  OPEN_MODE_INTERNAL,
  STRATEGY_EXTERNAL_LINK,
  STRATEGY_INTERNAL_LINK,
  STRATEGY_INTERNAL_PAGE,
  STRATEGY_MICRO_APP_PAGE,
  STRATEGY_PACKAGED_PAGE,
  STRATEGY_DYNAMIC_RENDER,
  UNDERLINE,
  ATROUTER
} from '@/utils/Constants';
import { getAllMicroAppList, isMicroAppPath } from '@/qiankun/config/microApps';
import { isMainApp } from '@/qiankun/helper';
import index from '@/pages/index/store';

let theRouters = [];
let appId = null;
/**
 * 部分移动平台页面作为静态路由
 */
const publishStaticRouter = [
  {
    path: '/publish/:shortLink',
    name: 'publish', // 上面匹配这里的name
    meta: {
      requireAuth: true,
      title: '移动平台应用链接',
    },
    // eslint-disable-next-line no-undef
    component: async () =>
      await importPackage(
        'HussarMobilePlatform/src/views/releaseService/scanCode'
      ),
    hidden: true,
  },
  // {
  //   path: '/publish/version/:versionID',
  //   name: 'publish',
  //   meta: {
  //     requireAuth: true,
  //     title: '移动平台应用发布',
  //   },
  //   component: async () =>
  //     await importPackage(
  //       'HussarMobilePlatform/src/views/releaseService/scanCode'
  //     ),
  //   hidden: true,
  // },
];
/**
 * 子包中的部分页面作为静态路由
 */
const packageStaticRouter = [
  {
    path: '/index',
    component: () => importViews('layout/layout'),
    hidden: true,
    children: [
      {
        path: '/index',
        name: 'Dashboard',
        component: async () => await importPackage('HussarWorkstationConfig/src/views/index'), // 新工作台首页
        meta: { title: '', icon: 'Dashboard', noCache: true, affix: true }
      },
      {
        path: '/previewPage',
        name: '预览',
        component: async () => await importPackage('HussarWorkstationConfig/src/views/previewPage'), // 自定义工作台预览页面
        meta: { title: '预览', icon: '', noCache: true, affix: false }
      }
    ]
  },
  {
    path: '/workstation',
    component: async () => await importPackage('HussarWorkstationConfig/src/views/workstation'),
    hidden: true,
    meta: {
      title: '工作台'
    }
  },
  {
    path: '/workstationMobile',
    component: async () => await importPackage('HussarWorkstationConfig/src/views/workstationMobile'),
    hidden: true,
    meta: {
      title: '移动工作台'
    }
  },
  ...publishStaticRouter
];

/**
 * permission store 定义，未重构。
 */
const permission = {
  state: {
    routers: [...constantRouterMap, ...packageStaticRouter], // 菜单的路由数据，主要供 SideBar 使用
    addRouters: [], // 菜单转的路由
    theRouters: [], // 前端路由的路由表，主要供 vue-router 路由守卫使用，资源转的
    fromPaths: {},
    resources: [] // 原始的资源信息
  },
  mutations: {
    RESET_PERMISSION_STATE: (state) => {
      Object.assign(state, getDefaultState());
    },
    SET_ROUTERS: (state, routers) => {
      state.addRouters = routers;
      // 不变的常量路由 + 后端返回的路由
      state.routers = state.routers.concat(routers);
    },
    SET_ROUTERS_FOR_APP: (state, routers) => {
      state.addRouters = routers;
      // 不变的常量路由 + 后端返回的路由
      state.routers = routers;
    },
    SET_ROUTES_NEW: (state, routers) => {
      state.theRouters = routers;
      theRouters = routers;
    },
    SET_RESOURCES: (state, resource) => {
      state.resources = resource;
    },
    ADD_FROM_PATH: (state, { from, self }) => {
      state.fromPaths[self] = from.replace('&refresh=true', '').replace('?refresh=true', '?');
    },
    ADD_CURRENT_PAGE: (state, { from, self }) => {
      state.fromPaths[self] = [from, from];
    },
    ADD_RETURN_PAGE: (state, { from, self }) => {
      let route = null;
      const fromRoute = state.fromPaths[HussarRouter.getFullPath(from, true)];
      if (fromRoute && fromRoute.length === 2) {
        route = fromRoute[1];
      }
      state.fromPaths[HussarRouter.getFullPath(self, true)] = [from, route];
    },
    DEL_RETURN_PAGE: (state, { tabName }) => {
      Object.keys(state.fromPaths).forEach((key) => {
        const index = key.lastIndexOf('tabName=');
        if (key.substring(index + 8, key.length) === tabName) {
          delete state.fromPaths[key];
        }
      });
    }
  },
  actions: {
    // 生成菜单数据
    async GenerateMenu({ commit, getters }, payload = {}) {
      const param = {
        type: MENU_TYPE_INDEX
      };
      if (getters.appId || payload.appId) {
        param.type = MENU_TYPE_APP; // 应用菜单
        param.appId = getters.appId ? getters.appId : payload.appId;
      }
      const getMenuResponse = await hussarAxiosRequestUtils.getAction(LoginApi.getMenu, param);
      if (getMenuResponse.code !== 10000) {
        console.error(hussar_t({ key: 'pageIndex.requestMenuFailed', fallbackStr: '请求菜单数据失败' }));
        return;
      }

      const menus = filterMenu(getMenuResponse.data, false);
      const routes = convertMenuToRoutes(menus);
      if (payload.appId || payload.backHome) {
        // 用于在门户端切换app或者回到门户首页
        commit('SET_ROUTERS_FOR_APP', routes);
      } else {
        commit('SET_ROUTERS', routes);
      }
    },
    // 生成路由数据
    async GenerateRoutes({ commit, getters }) {
      const param = {
        type: MENU_TYPE_INDEX
      };
      if (getters.appId) {
        param.type = MENU_TYPE_APP; // 应用资源
        appId = getters.appId;
      } else {
        appId = null;
      }
      const getResourceResponse = await hussarAxiosRequestUtils.getAction(LoginApi.getResource, param);
      if (getResourceResponse.code !== 10000) {
        console.error(hussar_t({ key: 'pageIndex.requestRouteFailed', fallbackStr: '请求路由数据失败' }));
        return;
      }
      // const getMasterResourcesResponse = await hussarAxiosRequestUtils.getAction(LoginApi.LoginApi.getMasterResources, {type: '1'});

      const resources = filterResources(getResourceResponse.data);
      // 筛选出所有的子应用以及子应用对应的路由
      filterMicroAppResources(resources);
      const routes = convertResourcesToRoutes(resources);
      commit('SET_ROUTES_NEW', routes);
      commit('SET_RESOURCES', resources);
    },
    async AddPublishStaticRoutes({ commit }) {
      const routesAdd = constantRouterMap.concat(publishStaticRouter);
      commit('SET_ROUTES_NEW', routesAdd);
    },
    AddFromPath({ commit }, { from, self }) {
      commit('ADD_FROM_PATH', { from, self });
    },
    AddCurrentPath({ commit }, { from, self }) {
      commit('ADD_CURRENT_PAGE', { from, self });
    },
    AddReturnPath({ commit }, { from, self }) {
      commit('ADD_RETURN_PAGE', { from, self });
    },
    DelReturnPath({ commit }, { tabName }) {
      commit('DEL_RETURN_PAGE', { tabName });
    }
  }
};
export default permission;

function getDefaultState() {
  return {
    routers: [...constantRouterMap, ...packageStaticRouter],
    addRouters: [],
    theRouters: [],
    arrHead: []
  };
}

/**
 * 过滤原始的菜单数据。
 */
function filterMenu(menu, console) {
  const filtered = [];
  for (let node of menu) {
    // 先过滤子级菜单
    if (!isEmpty(node.childMenus)) {
      node = _.clone(node);
      node.childMenus = filterMenu(node.childMenus, console);
    }

    // 再过滤当前节点
    const wantType = console ? MENU_TYPE_CONSOLE : MENU_TYPE_INDEX;
    if (!(isEmpty(node.childMenus) && node.menuType !== wantType && node.menuType !== '2')) {
      filtered.push(node);
    }
  }
  return filtered;
}

/**
 * 过滤出微应用的资源
 * @param resources
 */
function filterMicroAppResources(resources) {
  const microAppList = getAllMicroAppList();
  for (const microApp of microAppList) {
    // eslint-disable-next-line array-callback-return
    const microAppResources = resources.filter((res) => {
      const path = joinPath('/', res.serviceName, res.path);
      if (isMicroAppPath(path) && microApp.name === res.serviceName) {
        return true;
      }
    });
    // 将该子应用的资源放到子应用配置中
    microApp.microAppResources = microAppResources;
  }
}

/**
 * 转换原始的菜单数据为前端所需的菜单数据。
 *
 */
function convertMenuToRoutes(menus) {
  const routes = [];
  for (const menu of menus) {
    const route = { meta: {} };
    const resource = theRouters[0].children.find(obj => obj.id === menu.resourceId);
    if (resource) {
      menu.path = resource.path;
      menu.component = resource.component;
      menu.strategy = resource.strategy;
      menu.meta = resource.meta;
      menu.meta.menuId = menu.menuId; // 无限菜单使用
    }

    if (menu.text) route.meta.title = menu.text;
    route.meta.icon = menu.icons;
    if (menu.redirect) route.redirect = menu.redirect;
    if (menu.openMode) route.openMode = menu.openMode;
    if (menu.strategy) route.strategy = menu.strategy;
    if (menu.menuId) route.menuId = menu.menuId;

    if (menu.path) {
      route.path = joinPath('/', menu.serviceName, menu.path);
    } else {
      // workaround SideBarItem.resolvePath
      route.path = menu.menuId;
    }

    if (menu.strategy === STRATEGY_EXTERNAL_LINK && menu.meta?.externalLinks) {
      route.meta.externalLinks = menu.meta.externalLinks;
      // if (menu.openMode === OPEN_MODE_INTERNAL) {
      //   route.component = () => importInnerFrame();
      // } else {
      //   // route.path = '';
      // }
    }

    route.hidden = menu.hidden || false;
    if (!isEmpty(menu.childMenus)) {
      route.children = convertMenuToRoutes(menu.childMenus);
      route.hidden = route.children.every(child => !isEmpty(child.hidden));
    } else if (menu.openMode === '0') {
      // 一级菜单就是末级菜单
      route.hidden = !route.path;
    }

    routes.push(route);
  }
  return routes;
}

/**
 * 过滤原始的资源数据。
 */
function filterResources(resources) {
  // 只处理页面资源
  return resources.filter(resource =>
    !isEmpty(resource.path) && !isEmpty(resource.component));
}

/**
 * 转换原始的资源数据为路由数据。
 */
function convertResourcesToRoutes(resources) {
  const { internalRoutes, externalRoutes } = convertResourcesAndClassifyByOpenMode(resources);
  return composeRoutes(internalRoutes, externalRoutes);
}

/**
 * 转换原始的资源数据，并根据打开模式分类。
 */
function convertResourcesAndClassifyByOpenMode(resources) {
  const internalRoutes = [];
  const externalRoutes = [];
  const locale = caching.local.get('langActiveIndex') || 'zh-CN';

  for (const resource of resources) {
    let route = { meta: {} };
    let addRouter = { meta: {} };
    let detailRouter = { meta: {} };

    try {
      if (appId) { // 访问应用框架
        if (resource.strategy === STRATEGY_DYNAMIC_RENDER) {
          handleResourceConversion(resource, route);
          handleResourceAppRoutes(resource, route, internalRoutes);
          route = {}; // 置空，访问应用时原资源route不需要放到internalRoutes中,handleResourceAppRoutes中已处理
        }
      } else {
        handleResourceConversion(resource, route);
        addRouter = _.cloneDeep(route);
        detailRouter = _.cloneDeep(route);
        handleDynamicChildrenRender(resource, addRouter, '/add', locale);
        handleDynamicChildrenRender(resource, detailRouter, '/detail', locale);
      }
    } catch (e) {
      console.error(`(${hussar_t({ key: 'pageIndex.routeTranslationException', fallbackStr: '路由转换异常' }) + e.message}): ${JSON.stringify(resource)}`);
      continue;
    }

    // 处理不同打开方式
    // if (!isEmpty(resource.openMode) && resource.openMode === OPEN_MODE_EXTERNAL) {
    //   externalRoutes.push(route);
    // } else {
    //   internalRoutes.push(route);
    // }
    if (route.path) {
      internalRoutes.push(route);
    }
    if (addRouter.path !== route.path) {
      internalRoutes.push(addRouter);
      internalRoutes.push(detailRouter);
    }
  }

  return { internalRoutes, externalRoutes };
}

// 添加表单新增、详情路由
function handleDynamicChildrenRender(resource, typeRouter, type, locale) {
  if ((resource.strategy && resource.strategy === STRATEGY_DYNAMIC_RENDER) || (STRATEGY_INTERNAL_PAGE && STRATEGY_INTERNAL_PAGE === STRATEGY_DYNAMIC_RENDER)) {
    const path = resource.path;
    const formIdMatch = path.match(/\/(form|dashboard|custom)\/(\d+)/);
    if (formIdMatch?.[1] === 'form') {
      const newPath = `${path}${type}`;
      // 设置路由的标题、路径、keep-alive
      if (resource) {
        if (resource.path) {
          typeRouter.path = joinPath('/', resource.serviceName, newPath);
        }
      }
      if (resource.resourceName) typeRouter.meta.title = resource.resourceName;
      const res = resource.serviceName;

      // 从 path 转驼峰生成 vue 组件名称，用于 <keep-alive> 识别缓存
      // FIXME 微服务下或者子应用时，是否应拼上服务标识
      typeRouter.name = (newPath || '')
        .split(/\//g)
        .filter(Boolean)
        .map((segment) => segment[0].toUpperCase() + segment.slice(1))
        .join('');

      // name 前缀加上服务标识
      if (res) {
        // 去掉斜杆并将开头的下划线替换成“underline” (处理组件名不符合html5规范问题)
        let name = res.split('/').join('');
        if (name.startsWith('_')) {
          name = UNDERLINE + name.slice(1);
        }
        // 去掉横杠并将首字母大写
        const _res = name
          .split('-')
          .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
          .join('');
        /**
     初始带上服务标识是因为在微服务下，不同服务可能存在同名组件，导致vue-route警告
     拼上ATROUTER是因为流程里有取router.name的并拼上服务标识的，导致重复了，所以在这里拼上一串标识，
     以便在hussar-front\src\api\bpm\flowAuth.js文件中的getAllAuthConfigs方法截取掉服务标识
    */
        typeRouter.name = _res + ATROUTER + typeRouter.name;
      }

      if (isMainApp()) {
        const path = joinPath('/', resource.serviceName, resource.path);
        if (isMicroAppPath(path)) {
          typeRouter.meta.subPage = resource.path; // 路由全路径
        }
      }
      if (type === '/add') {
        typeRouter.meta.menu.name = `${typeRouter.meta.menu.name}-${locale === 'zh-CN' ? '新增' : 'add'}`;
        typeRouter.meta.title = `${typeRouter.meta.title}-${locale === 'zh-CN' ? '新增' : 'add'}`;
      }
      typeRouter.meta.isAllowNewTab = true;
      typeRouter.meta.menu.path = typeRouter.path;
      typeRouter.component = async () => {
        return import('hussar-app-view').then((res) => {
          return res.DetailViewLayout;
        });
      };
    }
  }
}

/**
 * 处理单条资源路由数据转换。
 */
function handleResourceConversion(resource, route) {
  // 设置路由的标题、路径、keep-alive
  if (resource) {
    if (resource.path) {
      route.path = joinPath('/', resource.serviceName, resource.path);
    }
  }
  if (resource.resourceName) route.meta.title = resource.resourceName;
  route.meta.keepAlive = (resource.keepAlive === '1');
  route.id = resource.id;
  const res = resource.serviceName;

  // 从 path 转驼峰生成 vue 组件名称，用于 <keep-alive> 识别缓存
  // FIXME 微服务下或者子应用时，是否应拼上服务标识
  route.name = (resource.path || '').split(/\//g)
    .filter(Boolean)
    .map(segment => segment[0].toUpperCase() + segment.slice(1))
    .join('');

  // name 前缀加上服务标识
  if (res) {
    // 去掉斜杆并将开头的下划线替换成“underline” (处理组件名不符合html5规范问题)
    let name = res.split('/').join('');
    if (name.startsWith('_')) {
      name = UNDERLINE + name.slice(1);
    }
    // 去掉横杠并将首字母大写
    const _res = name.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join('');
    /**
     初始带上服务标识是因为在微服务下，不同服务可能存在同名组件，导致vue-route警告
     拼上ATROUTER是因为流程里有取router.name的并拼上服务标识的，导致重复了，所以在这里拼上一串标识，
     以便在hussar-front\src\api\bpm\flowAuth.js文件中的getAllAuthConfigs方法截取掉服务标识
    */
    route.name = _res + ATROUTER + route.name;
  }

  if (isMainApp()) {
    const path = joinPath('/', resource.serviceName, resource.path);
    if (isMicroAppPath(path)) {
      route.meta.appName = resource.serviceName; // 微应用标识
      route.meta.activeRule = '/' + resource.serviceName; // 微应用激活前缀
      route.meta.subPage = resource.path; // 路由全路径
      route.meta.isMicroApp = true; // 是否是微应用
      // resource.strategy = STRATEGY_MICRO_APP_PAGE;
    }
  }

  // 处理不同策略的特殊逻辑
  switch (resource.strategy || STRATEGY_INTERNAL_PAGE) {
    case STRATEGY_INTERNAL_PAGE:
      handleInternalPageOrLink(resource, route);
      break;
    case STRATEGY_PACKAGED_PAGE:
      handlePackagedPage(resource, route);
      break;
    case STRATEGY_INTERNAL_LINK:
      handleInternalPageOrLink(resource, route);
      break;
    case STRATEGY_EXTERNAL_LINK:
      handleExternalLink(resource, route);
      break;
    case STRATEGY_MICRO_APP_PAGE:
      handleMicroAppRoute(resource, route);
      break;
    case STRATEGY_DYNAMIC_RENDER:
      handleDynamicRender(resource, route);
      break;
    default:
      throw new Error(`${hussar_t({ key: 'pageIndex.unsupportedPolicyType', fallbackStr: '不支持的策略类型' }) + resource.strategy}`);
  }
}
const KEY_FORM_TYPE = {
  NORMAL: '0',
  BOARD: '2',
  CUSTOM: '3'
};
function handleDynamicRender(resource, route) {
  const path = resource.path;
  const appIdMatch = path.match(/\/appId\/(\d+)/);
  const formIdMatch = path.match(/\/(form|dashboard|custom)\/(\d+)/);
  let formType = KEY_FORM_TYPE.NORMAL;
  if (formIdMatch?.[1] === 'dashboard') {
    formType = KEY_FORM_TYPE.BOARD;
  } else if (formIdMatch?.[1] === 'custom') {
    formType = KEY_FORM_TYPE.CUSTOM;
  }
  const meta = {
    formType,
    appId: appIdMatch ? appIdMatch[1] : null,
    formId: formIdMatch ? formIdMatch[2] : null,
    menu: {
      ...resource,
      id: formIdMatch ? formIdMatch[2] : resource.id,
      name: route.meta.title || ''
    }
  };
  if (formIdMatch?.[1] === 'form') route.meta.isAllowNewTab = true;
  route.meta = { ...route.meta, ...meta };
  route.component = async () => {
    return import('hussar-app-view').then((res) => {
      return res.AppViewLayout;
    });
  };
}

const addFormRoutes = (route, appRoutes) => {
  const type = 'form';
  const route1 = {
    ..._.cloneDeep(route),
    name: `${type}_${route.meta.formId}`,
    path: `/${type}/${route.meta.formId}`
  };
  appRoutes.push(route1);
  // 单页-新增路由
  const route2 = {
    ..._.cloneDeep(route),
    id: `${type}_add_${route.meta.formId}`,
    name: `${type}_add_${route.meta.formId}`,
    path: `/${type}-add/${route.meta.formId}`,
    meta: {
      ..._.cloneDeep(route.meta),
      action: 'add',
      noMenu: true
    },
    component: async () => {
      return import('hussar-app-view').then((res) => {
        // 门户中渲染应用详情布局
        return res.DetailViewLayout;
      });
    }
  };
  appRoutes.push(route2);
  // 单页-编辑详情路由
  const route3 = {
    ..._.cloneDeep(route),
    id: `${type}_detail_${route.meta.formId}`,
    name: `${type}_detail_${route.meta.formId}`,
    path: `/${type}-detail/${route.meta.formId}`,
    meta: {
      ..._.cloneDeep(route.meta),
      action: 'info',
      noMenu: true
    },
    component: async () => {
      return import('hussar-app-view').then((res) => {
        // 门户中渲染应用详情布局
        return res.DetailViewLayout;
      });
    }
  };
  appRoutes.push(route3);
};

const addDashboardRoutes = (route, appRoutes) => {
  const type = 'dashboard';
  const route1 = {
    ..._.cloneDeep(route),
    name: `${type}_${route.meta.formId}`,
    path: `/${type}/${route.meta.formId}`
  };
  appRoutes.push(route1);
  // 单页-编辑详情路由
  const route2 = {
    ..._.cloneDeep(route),
    id: `${type}_single_${route.meta.formId}`,
    name: `${type}_single_${route.meta.formId}`,
    path: `/${type}-single/${route.meta.formId}`,
    meta: {
      ..._.cloneDeep(route.meta),
      noMenu: true
    },
    component: async () => {
      return import('hussar-app-view').then((res) => {
        // 门户中渲染应用详情布局
        return res.DetailViewLayout;
      });
    }
  };
  appRoutes.push(route2);
};

const addCustomRoutes = (route, appRoutes) => {
  const type = 'custom';
  const route1 = {
    ..._.cloneDeep(route),
    name: `${type}_${route.meta.formId}`,
    path: `/${type}/${route.meta.formId}`
  };
  appRoutes.push(route1);
  // 单页-编辑详情路由
  const route2 = {
    ..._.cloneDeep(route),
    id: `${type}_single_${route.meta.formId}`,
    name: `${type}_single_${route.meta.formId}`,
    path: `/${type}-single/${route.meta.formId}`,
    meta: {
      ..._.cloneDeep(route.meta),
      noMenu: true
    },
    component: async () => {
      return import('hussar-app-view').then((res) => {
        // 门户中渲染应用详情布局
        return res.DetailViewLayout;
      });
    }
  };
  appRoutes.push(route2);
};

function handleResourceAppRoutes(resource, route, appRoutes) {
  if (resource.strategy === STRATEGY_DYNAMIC_RENDER && route.meta.formType) {
    const type = route.meta.formType;
    if (type === KEY_FORM_TYPE.BOARD) {
      addDashboardRoutes(route, appRoutes);
    } else if (type === KEY_FORM_TYPE.CUSTOM) {
      addCustomRoutes(route, appRoutes);
    } else {
      addFormRoutes(route, appRoutes);
    }
  }
}

// const KEY_FORM_TYPE = {
//  NORMAL: '0',
//  BOARD: '2',
//  CUSTOM: '3'
// };
// function handleDynamicRender(resource, route) {
//  const path = resource.path;
//  const appIdMatch = path.match(/\/appId\/(\d+)/);
//  const formIdMatch = path.match(/\/(form|dashboard|custom)\/(\d+)/);
//  let formType = KEY_FORM_TYPE.NORMAL;
//  if (formIdMatch?.[1] === 'dashboard') {
//    formType = KEY_FORM_TYPE.BOARD;
//  } else if (formIdMatch?.[1] === 'custom') {
//    formType = KEY_FORM_TYPE.CUSTOM;
//  }
//  const meta = {
//    formType,
//    appId: appIdMatch ? appIdMatch[1] : null,
//    formId: formIdMatch ? formIdMatch[2] : null,
//    menu: {
//      ...resource,
//      id: formIdMatch ? formIdMatch[2] : resource.id,
//      name: route.meta.title || ''
//    }
//  };
//  route.meta = { ...route.meta, ...meta };
//  route.component = async () => {
//    import('hussar-app-view/dist/hussar-app-view.css');
//    return import('hussar-app-view').then((res) => {
//      return res.AppViewLayout;
//    });
//  };
// }

function handleMicroAppRoute(resource, route) {
  // 改写路由 meta 信息
  route.meta.strategy = false;
  // route.component = Vue.extend({ ...MicroAppLayout, name: route.name });
  route.component = async () => {
    console.log(`enter micro app route ${route.name} -- ${route.path}`);
  };
}

/**
 * 处理策略 0: 内部页面，2: 不重启页面
 */
function handleInternalPageOrLink(resource, route) {
  const strategy = resource.strategy || STRATEGY_INTERNAL_PAGE;

  const path = resource.component;
  const module = resource.serviceName;
  assert(path, `${hussar_t({ key: 'pageIndex.illegalPath', fallbackStr: '非法 component 路径' })} < ${resource.component} >`);

  route.component = async () => {
    try {
      let mod;
      // todo qiankun主应用的时候判断如果是乾坤子应用则return即可
      try {
        // 先尝试重启
        mod = module
          ? await importModuleViews(module, path)
          : await importViews(path);
        if (strategy !== STRATEGY_INTERNAL_PAGE) {
          console.warn(`${hussar_t({ key: 'pageIndex.exist', fallbackStr: '存在' })}< ${path} >${hussar_t({ key: 'pageIndex.componentCode', fallbackStr: '的组件代码，覆盖不重启策略...' })}`);
        }

        // 改写路由 meta 信息
        route.meta.strategy = false;

        // component.name 需要和 route.name 保持一致，保证 <keep-alive> 正常生效
        if (mod.default.name !== route.name) {
          console.info(`${hussar_t({ key: 'pageIndex.rewriteEle', fallbackStr: '改写组件' })} name ${mod.default.name} => ${route.name}`);
        }
        mod.default.name = route.name;
      } catch (e) {
        // 若这个路由资源不是子应用的，才提示报错
        if (!route?.meta?.isMicroApp) {
          console.warn(`${hussar_t({ key: 'pageIndex.restartPage', fallbackStr: '重启页面' })}< ${path} > ${hussar_t({ key: 'pageIndex.loadException', fallbackStr: '加载异常' })}: `, e);
          console.warn('handleInternalPageOrLink', e);
        }
        // 不重启环境再去尝试不重启环境加载策略
        const unRestart = process.env.VUE_APP_LOCAL_UNRESTART === 'yes';
        console.warn(unRestart ? hussar_t({ key: 'pageIndex.unRestartEnvironment', fallbackStr: '当前为不重启环境' }) : hussar_t({ key: 'pageIndex.restartEnvironment', fallbackStr: '当前为重启环境' }));
        if (unRestart || route?.meta?.isMicroApp) {
          // 再尝试不重启
          mod = await importFrame();
          if (strategy !== STRATEGY_INTERNAL_LINK) {
            console.warn(`${hussar_t({ key: 'pageIndex.notFoundPolicy', fallbackStr: '重启策略下找不到' })}< ${path} >${hussar_t({ key: 'pageIndex.componentCodeDowngraded', fallbackStr: '的组件代码，降级为不重启策略...' })}`);
          }

          // 改写路由 meta 信息
          route.meta.strategy = true;
          route.meta.url = joinPath('/', module, `${path}.html`);
        }
        // component.name 需要和 route.name 保持一致，保证 <keep-alive> 正常生效
        if (mod.default.name !== route.name) {
          console.info(`${hussar_t({ key: 'pageIndex.rewriteEle', fallbackStr: '改写组件' })} name ${mod.default.name} => ${route.name}`);
        }
        mod.default.name = route.name;
      }
      return mod;
    } catch (e) {
      console.error(`${hussar_t({ key: 'pageIndex.notFound', fallbackStr: '找不到' })}< ${path} >${hussar_t({ key: 'pageIndex.correspondingComponent', fallbackStr: '对应的组件' })}`, e);
    }
  };
}

/**
 * 处理策略 1: 已打包页面或 BPM 页面
 */
function handlePackagedPage(resource, route) {
  const component = resource.component;
  route.component = async () => {
    let mod;
    try {
      mod = await importPackage(component);
      // component.name 需要和 route.name 保持一致，保证 <keep-alive> 正常生效
      if (mod.default.name !== route.name) {
        console.info(`${hussar_t({ key: 'pageIndex.rewriteEle', fallbackStr: '改写组件' })} name ${mod.default.name} => ${route.name}`);
      }
      mod.default.name = route.name;
      return mod;
    } catch (e) {
      console.group(`%c >>>>>> ${hussar_t({ key: 'pageIndex.errorMessage', fallbackStr: '错误信息' })} [${e.message}]>>>>>>'`, 'color:red');
      console.group(`%c${hussar_t({ key: 'pageIndex.situation1', fallbackStr: '可能原因1：找不到' })}< ${component} >${hussar_t({ key: 'pageIndex.pageRresource', fallbackStr: '对应的组件,要打开的页面资源为' })}：[${resource}]`, 'color:red');
      console.error(`${hussar_t({ key: 'pageIndex.modIs', fallbackStr: 'mod为' })}${mod}`);
      console.groupEnd();
      console.error(`${hussar_t({ key: 'pageIndex.inspect', fallbackStr: '请检查【开发者中心-功能资源-资源管理】中的对应页面资源的组件引入路径component:' })}[${component}]，${hussar_t({ key: 'pageIndex.isConsistent', fallbackStr: '与平台内置子包中的是否一致' })}`);
      console.warn(hussar_t({ key: 'pageIndex.vmAllViews', fallbackStr: '平台内置子包中的页面，开发环境下在浏览器控制台使用vm.$allViews打印查看' }));
      console.warn(hussar_t({ key: 'pageIndex.sqlConsistent', fallbackStr: '若二者一致，则请确保前端环境与后端数据库SQL版本保持一致！！！' }));
      console.group(hussar_t({ key: 'pageIndex.situation2', fallbackStr: '可能原因2：目标页面组件内需要的组件未引用' }), 'color:red');
      console.groupEnd();
      console.groupEnd();
      setTimeout(() => { // 设置骨架屏最低300ms延时消失，以避免消失太快出现页面晃动问题
        index.dispatch('changeLoading', false);
      }, 300);
    }
  };
}

/**
 * 处理策略 3: 外部链接
 */
function handleExternalLink(resource, route) {
  if (resource.openMode === OPEN_MODE_INTERNAL) {
    route.meta.externalLinks = resource.component.replace('/pages/index', '');
    // route.component = () => importInnerFrame();
    route.name = resource.resourceName;
  } else {
    route.meta.externalLinks = resource.component.replace('/pages/index', '');
    route.path = resource.path;
    route.strategy = resource.strategy;
  }
}

/**
 * 组合路由数据。
 */
function composeRoutes(internalRoutes, externalRoutes) {
  if (appId) { // 应用框架路由
    return [
      // 厂字形框架内打开页面时的路由
      {
        path: '/',
        component: () => importViews('layout/appLayout'),
        meta: {
          title: 'appLayout',
          icon: 'appLayout'
        },
        children: [
          {
            path: '/form',
            name: 'AppEmpty',
            meta: {},
            component: async () => {
              return import('hussar-app-view').then((res) => {
                return res.AppEmpty;
              });
            }
          },
          ...internalRoutes
        ]
      },
      {
        path: '/index',
        component: () => importViews('layout/appLayout'),
        redirect: '/form',
        hidden: true
      },
      {
        path: '/debug',
        component: () => importViews('layout/appLayout'),
        hidden: true,
        name: 'Debug',
        children: [
          {
            name: 'debug_page',
            path: 'page/:name',
            component: async () => {
              return import('hussar-app-view').then((res) => {
                return res.CustomDebugView;
              });
            },
            meta: {},
          }
        ],
      },
      // 404 路由
      {
        path: '*',
        redirect: '/404',
        hidden: true
      }
    ];
  }
  return [
    // 厂字形框架内打开页面时的路由
    {
      path: '/index',
      component: () => importViews('layout/layout'),
      meta: {
        title: 'layout',
        icon: 'layout'
      },
      children: [
        {
          path: '/index',
          name: 'Dashboard',
          component: async () => await importPackage('HussarWorkstationConfig/src/views/index'), // 新工作台首页
          meta: { title: '', icon: 'Dashboard', noCache: true, affix: true }
        },
        ...internalRoutes
      ]
    },
    // 子包中作为静态路由的部分
    ...packageStaticRouter,
    // 外部链接路由
    ...externalRoutes,
    // 外部打开内部页面时去除厂字形框架，添加 /external 前缀
    ...externalizeRoutes(internalRoutes),
    {
      path: '/external',
      component: () => importViews('layout/External'),
      children: [
        ...externalizeRoutesMicro(internalRoutes)
      ]
    },
    // 404 路由
    {
      path: '*',
      redirect: '/404',
      hidden: true
    }
  ];
}

/**
 * 转换为外部打开的路由列表。
 */
function externalizeRoutes(internalRoutes) {
  return internalRoutes.map(route => {
    // 不可以直接深拷贝，重启不重启混用时会动态改写 meta 对象
    route = _.clone(route);
    if (route.path) {
      route.path = '/external' + route.path;
      // 外部框架外打开的标识
      route.meta.isOutsideLayout = true;
    }
    // if (route.path) route.path = '/external' + route.path;
    if (route.name) route.name = 'External' + route.name;
    return route;
  });
}

function externalizeRoutesMicro(internalRoutes) {
  return internalRoutes.map(route => {
    // 不可以直接深拷贝，重启不重启混用时会动态改写 meta 对象
    route = _.clone(route);
    if (route.path) {
      route.path = '/external' + route.path;
      // 外部框架外打开的标识
      route.meta.isOutsideLayout = true;
    }
    // if (route.path) route.path = '/external' + route.path;
    if (route.name) route.name = 'External' + 'micro' + route.name;
    return route;
  });
}

/**
 * 判断值是否 falsy，或者容器是否为空。
 *
 * @param {any} value
 * @return {boolean}
 */
function isEmpty(value) {
  if (value == null) {
    return true;
  }
  if (typeof value !== 'object') {
    return !value;
  }
  if (Array.isArray(value)) {
    return !value.length;
  }
  // 暂时不需要处理 ArrayBuffer/TypedArray 数组，以及 Map/Set/WeakMap/WeakSet 容器类型。
  return Object.getPrototypeOf(value) === Object.prototype && !Object.getOwnPropertyNames(value);
}

/**
 * 断言条件为真。
 *
 * @param {any} condition 断言条件
 * @param {?(string | (() => string))} message 报错信息
 * @return {any}
 */
function assert(condition, message) {
  if (!condition) {
    throw new Error((message.call ? message() : message) || 'assertion failed');
  }
  return condition;
}

/**
 * 合并并规范化路由路径
 *
 * @param {string} segments
 * @returns {string}
 */
function joinPath() {
  const segments = Array.prototype.slice.call(arguments);
  const absolute = /^[\\/]/.test(segments[0] || '');
  const directory = /[\\/]$/.test(segments[segments.length - 1] || '');
  const processed = segments
    .filter(Boolean)
    .map(function (segment) {
      return segment.split(/[\\/]/g).filter(Boolean);
    })
    .reduce(function (a, b) {
      return a.concat(b);
    }, [])
    .join('/');
  return (absolute ? '/' : '') + processed + (directory ? '/' : '');
}
