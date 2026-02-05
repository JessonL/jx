// 登录
export const LoginApi = {
  login: '/hussarAuth/oauth2/token', // saas用户登录接口
  baseLogin: '/frontLogin/login', // 平台用户登录接口
  getTotpKapcha: '/frontLogin/getTotpKapcha',
  getKaptchaUrl: '/kaptcha',
  getMenu: '/frontMenu/getMenu',
  getMasterMenu: '/frontMenu/getMasterMenu', //
  getResource: '/resourceFront/getResources', //
  getMasterResources: '/resourceFront/getMasterResources', //
  baseLogout: '/frontLogin/logout', // 平台用户退出接口
  logout: '/hussarAuth/oauth2/logout', // saas用户退出接口
  addLoginLog: '/auth/addLoginLog', //
  getInitEncryptInfo: '/vue/baseData/getBaseData', // 获取加解密信息
  getPublicKey: '/authClientModel/getPublicKey', //
  kaptchaFront: '/kaptchaFront', //
  validateLogin: '/frontLogin/validateLogin', //
  validateLogout: '/frontLogin/validateLogout', //
  casLogin: '/casFrontLogin/login', //
  getInformation: '/frontLogin/getLoginUserInfo',
  getThemeColor: '/themeConfig/getThemeColor', // 获取主题色
  unifyLogin: '/unify/cas/login', // 统一认证登录接口
  unifyLogout: '/unify/cas/logout', // 统一认证登出接口
  getLoginType: '/frontLogin/getLoginType', // 获取登录类型
  getTenantConfig: '/hussarBase/general/getTenantConfig', // 获取租户类型
  getRoleElPermission: '/hussarBase/authorization/permit/resource/elementResources',
  getTenantMsg: '/groupingmodel/tenant/switch/getDefaultTenant', // 获取登录用户租户类型
  getSwitchTenant: '/groupingmodel/tenant/switch/getSwitchTenant',//获取切换租户列表
  toSwitchTenant:'/groupingmodel/tenant/switch' ,//切换租户
};
