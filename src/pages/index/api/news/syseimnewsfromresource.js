import { hussarRequest } from 'hussar-base';
import { PREFIX } from './prefixCommon';
/**
 * 查询
 */
export function hussarQueryPage(data) {
  return hussarRequest.postJson(`${PREFIX.name}/news/sysEimNewsFromresource/hussarQueryPage`, data);
}
/**
 * 查询
 */
export function hussarQueryPage_order_custom(data) {
  return hussarRequest.postJson(`${PREFIX.name}/news/sysEimNewsFromresource/hussarQueryPage_order_custom`, data);
}
/**
 * 表单查询
 */
export function formQuery(data) {
  return hussarRequest.get(`${PREFIX.name}/news/sysEimNewsFromresource/formQuery`, data);
}
/**
 * 查询
 */
export function hussarQuerysysEimNewsFromresourceCondition_1Page(data) {
  return hussarRequest.postJson(`${PREFIX.name}/news/sysEimNewsFromresource/hussarQuerysysEimNewsFromresourceCondition_1Page`, data);
}
/**
 * 查询
 */
export function hussarQuerysysEimNewsFromresourceCondition_1Page_order_custom(data) {
  return hussarRequest.postJson(`${PREFIX.name}/news/sysEimNewsFromresource/hussarQuerysysEimNewsFromresourceCondition_1Page_order_custom`, data);
}
/**
 * 查询
 */
export function hussarQuerysysEimNewsFromresourceCondition_1sysEimNewsFromresourceSort_1Page(data) {
  return hussarRequest.postJson(`${PREFIX.name}/news/sysEimNewsFromresource/hussarQuerysysEimNewsFromresourceCondition_1sysEimNewsFromresourceSort_1Page`, data);
}
/**
 * 查询
 */
export function hussarQuerysysEimNewsFromresourceCondition_1sysEimNewsFromresourceSort_1Page_order_custom(data) {
  return hussarRequest.postJson(`${PREFIX.name}/news/sysEimNewsFromresource/hussarQuerysysEimNewsFromresourceCondition_1sysEimNewsFromresourceSort_1Page_order_custom`, data);
}
/**
 * 新增或修改
 */
export function insertOrUpdate(data) {
  return hussarRequest.postJson(`${PREFIX.name}/news/sysEimNewsFromresource/insertOrUpdate`, data);
}
/**
 * 删除
 */
export function flagDelete(data) {
  return hussarRequest.postForm(`${PREFIX.name}/news/sysEimNewsFromresource/flagDelete`, data);
}
/**
 * 查询
 */
export function hussarQuery(data) {
  return hussarRequest.postJson(`${PREFIX.name}/news/sysEimNewsFromresource/hussarQuery`, data);
}
/**
 * 查询
 */
export function hussarQuerysysEimNewsFromresourceSort_2(data) {
  return hussarRequest.postJson(`${PREFIX.name}/news/sysEimNewsFromresource/hussarQuerysysEimNewsFromresourceSort_2`, data);
}
