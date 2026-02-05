import { hussarRequest } from 'hussar-base';
// 获取自定义配置
export function getCustomConfigList(data) {
  return hussarRequest.get('hussar/query/config/list', data);
}
// 保存自定义配置
export function addOrUpdateCustomConfig(data) {
  return hussarRequest.postJson('hussar/query/config/addOrUpdate', data);
}
// 自定义配置排序
export function sortCustomConfigList(data) {
  return hussarRequest.postJson('hussar/query/config/sort', data);
}
// 删除自定义配置
export function delCustomConfig(data) {
  return hussarRequest.get('hussar/query/config/del', data);
}
// 自定义配置设为默认
export function setDefaultCustomConfig(data) {
  return hussarRequest.get('hussar/query/config/setDefault', data);
}

