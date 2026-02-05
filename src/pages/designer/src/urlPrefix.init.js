import { getCacheData, getTokenName } from '@hussar/plugin-config-brand';

getCacheData().then((data) => {
  window.tokenName = data?.tokenName || window.tokenName;
});
/**
 * 从请求中获取参数
 */
function getParamByUrl(paramName) {
  const reg = new RegExp(`(^|&)${paramName}=([^&]*)(&|$)`);
  const r = window.location.search.substr(1).match(reg);
  if (r != null) {
    return decodeURIComponent(r[2]);
  }
  return null;
}
if (!window.serviceName) {
  // 微服务名称
  window.serviceName = getParamByUrl('serviceName') || ''; // process.env.VUE_APP_URL_PREFIX;
}
if (!window.basePrefix) {
  // 天斧默认前缀
  window.basePrefix = process.env.VUE_APP_URL_PREFIX;
}
// 天斧后台请求url默认前缀
window.baseUrl = window.basePrefix;
if (window.serviceName) {
  window.baseUrl += `/${window.serviceName}`;
}
window.tokenName = getTokenName() || process.env.VUE_APP_TOKEN_NAME;
window.nodeENV = process.env.NODE_ENV;
window.tenantid = process.env.VUE_APP_URL_TENANTID;
window.fontsUrl = '/privateFonts/fonts.json';
window.customIconUrl = '/fonts/iconClasses.json';
if (process.env.NODE_ENV === 'production') {
  // 添加静态资源前缀
  window.customIconUrl = process.env.VUE_APP_STATIC_RESOURCES_PREFIX.concat(window.customIconUrl);
  window.fontsUrl = process.env.VUE_APP_STATIC_RESOURCES_PREFIX.concat(window.fontsUrl);
}
