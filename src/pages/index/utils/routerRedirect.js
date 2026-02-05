import * as _ from 'lodash';
import store from '../store';
import router from '../router';

// url中的path,是否在路由里面
function getIsFormId(data) {
  for (const item of data) {
    if (router.currentRoute.path === item.path) {
      return true;
    }
  }
}
// 路径没有表单时，跳转第一个表单
export const getFilteredMenus = (menuList) =>
  menuList
    .map((menu) => {
      if (menu.hidden) {
        return false;
      }
      if (menu.children?.length) {
        const children = getFilteredMenus(menu.children);
        return children.length ? { ...menu, children } : false;
      }
      const formIdMatch = menu.path.match(/\/(form|dashboard|custom)\/(\d+)/);
      return formIdMatch ? menu : false;
    })
    .filter((item) => item);

export const getRedirectUrl = (to) => {
  // router.matcher.getRoutes() 存在 '/form' ,getIsFormId()方法会返回true,但是'/form'的path，需要访问第一个表单
  let isFormId = null;
  if (['/', '/index', '/form', '/dashboard', '/custom'].includes(to.path)) {
    isFormId = false;
  } else {
    isFormId = getIsFormId(router.matcher.getRoutes());
  }
  const filteredMenus = getFilteredMenus(_.cloneDeep(store.getters.permission_routers));
  if (filteredMenus.length !== 0 && !isFormId && ['/', '/index', '/form', '/dashboard', '/custom'].includes(to.path)) {
    // 没有指定跳转的表单
    if (filteredMenus[0].children?.length) {
      // 菜单第一个是分组
      return {
        path: filteredMenus[0].children[0].path,
        replace: true,
        query: to.query
      };
    } else {
      // 菜单第一个是表单
      return { path: filteredMenus[0].path, replace: true, query: to.query };
    }
  } else {
    return to;
  }
};
