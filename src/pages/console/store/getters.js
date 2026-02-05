import { caching } from 'hussar-base';

const getters = {
  i18nData: state => state.app.i18nData,
  locale: state => state.app.locale,
  internationalization: state => state.app.internationalization,
  sidebar: state => state.app.sidebar,
  device: state => state.app.device,
  visitedViews: state => state.tagsView.visitedViews,
  cachedViews: state => state.tagsView.cachedViews,
  token: () => caching.local.get(window.tokenName),
  avatar: state => state.user.avatar,
  name: () => caching.session.get(window.username),
  userId: state => state.user.userId,
  deptId: state => state.user.deptId,
  deptName: state => state.user.deptName,
  deptCode: state => state.user.deptCode,
  tenantEnable: state => state.user.tenantEnable,
  roles: () => caching.session.get(window.appRole),
  permission_routers: state => state.permission.routers,
  arrHead: state => state.permission.arrHead,
  addRouters: state => state.permission.addRouters,
  theRouters: state => state.permission.theRouters,
  permissions: () => caching.session.get(window.appPermission),
  tenantName: () => caching.session.get('tenantName'),
  layoutLogo: state => state.config.layoutLogo,
  layoutSysname: state => state.config.layoutSysname,
  layoutType: state => state.config.layoutType,
  isAccountSwitching:state => state.user.isAccountSwitching,
  elRolePermission: state => state.elPermission.elRolePermission,
  elFlowPermission: state => state.elPermission.elFlowPermission
};
export default getters;
