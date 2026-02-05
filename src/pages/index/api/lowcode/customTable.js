import { hussarRequest } from 'hussar-base';
// 获取自定义列表字段
export function getCustomTableOptions(data) {
  return hussarRequest.get('hussarBase/customTable/queryList', data);
}
// 保存自定义列表字段
export function saveCustomTableOptions(data) {
  return hussarRequest.postJson('hussarBase/customTable/insertOrUpdate', data);
}
// 保存自定义列表筛选字段
export function insertCustomFilterTableOptions(data) {
  return hussarRequest.postJson('hussarBase/queryInfoTable/insert', data);
}
// 更新自定义列表筛选字段
export function updateCustomFilterTableOptions(data) {
  return hussarRequest.postJson('hussarBase/queryInfoTable/update', data);
}
// 获取自定义列表筛选字段
export function getCustomFilterTableOptions(data) {
  return hussarRequest.get('hussarBase/queryInfoTable/getQueryInfo', data);
}
// 删除自定义列表字段
export function deleteCustomFilterTableOptions(data) {
  return hussarRequest.postJson('hussarBase/queryInfoTable/del', data);
}
// 设置默认筛选方案
export function setDefaultFilter(data) {
  return hussarRequest.postJson('hussarBase/queryInfoTable/defaultCondition', data);
}
// 取消默认筛选方案
export function cancelDefaultFilter(data) {
  return hussarRequest.postJson('hussarBase/queryInfoTable/cancel', data);
}

// 获取综合排序
export function getMultiSortOption(data) {
  return hussarRequest.get('hussarBase/sortInfoTable/getSortInfo', data);
}
// 新增综合排序
export function addMultiSortOption(data) {
  return hussarRequest.postJson('hussarBase/sortInfoTable/insert', data);
}
// 更新综合排序
export function updateMultiSortOption(data) {
  return hussarRequest.postJson('hussarBase/sortInfoTable/update', data);
}
