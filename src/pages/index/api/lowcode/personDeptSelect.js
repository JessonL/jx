import { hussarAxiosRequestUtils, hussarRequest } from 'hussar-base';
// 查询常用数据
export function getOrganUserCommonData(data) {
  return hussarRequest.get('/hussar/select/unit/common/get', data);
}
// 添加常用数据
export function addOrganUserCommonData(data) {
  return hussarRequest.post('/hussar/select/unit/common/add', data);
}
// 查询组织或用户信息
export function getLazyOrganUserTree(data) {
  return hussarRequest.get('/hussar/select/unit/lazyOrganUserTree', data);
}
// 根据关键字搜索组织或用户信息
export function organUserSearch(data) {
  return hussarRequest.post('/hussar/select/unit/search', data);
}
