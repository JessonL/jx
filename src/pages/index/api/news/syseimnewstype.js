import { hussarRequest } from 'hussar-base';
import { PREFIX } from './prefixCommon';
/**
 * 查询
 */
export function hussarQueryPage(data) {
  return hussarRequest.postJson(`${PREFIX.name}/news/sysEimNewsType/hussarQueryPage`, data);
}
/**
 * 查询
 */
export function hussarQueryPage_order_custom(data) {
  return hussarRequest.postJson(`${PREFIX.name}/news/sysEimNewsType/hussarQueryPage_order_custom`, data);
}
/**
 * 查询
 */
export function hussarQuerysysEimNewsTypeCondition_1Page(data) {
  return hussarRequest.postJson(`${PREFIX.name}/news/sysEimNewsType/hussarQuerysysEimNewsTypeCondition_1Page`, data);
}
/**
 * 查询
 */
export function hussarQuerysysEimNewsTypeCondition_1Page_order_custom(data) {
  return hussarRequest.postJson(`${PREFIX.name}/news/sysEimNewsType/hussarQuerysysEimNewsTypeCondition_1Page_order_custom`, data);
}
/**
 * 查询
 */
export function hussarQuerysysEimNewsTypeCondition_1sysEimNewsTypeSort_1Page(data) {
  return hussarRequest.postJson(`${PREFIX.name}/news/sysEimNewsType/hussarQuerysysEimNewsTypeCondition_1sysEimNewsTypeSort_1Page`, data);
}
/**
 * 查询
 */
export function hussarQuerysysEimNewsTypeCondition_1sysEimNewsTypeSort_1Page_order_custom(data) {
  return hussarRequest.postJson(`${PREFIX.name}/news/sysEimNewsType/hussarQuerysysEimNewsTypeCondition_1sysEimNewsTypeSort_1Page_order_custom`, data);
}
/**
 * 新增或修改
 */
export function insertOrUpdate(data) {
  return hussarRequest.postJson(`${PREFIX.name}/news/sysEimNewsType/insertOrUpdate`, data);
}
/**
 * 表单查询
 */
export function formQuery(data) {
  return hussarRequest.get(`${PREFIX.name}/news/sysEimNewsType/formQuery`, data);
}
/**
 * 删除
 */
export function flagDelete(data) {
  return hussarRequest.postForm(`${PREFIX.name}/news/sysEimNewsType/flagDelete`, data);
}
/**
 * 查询
 */
export function hussarQuery(data) {
  return hussarRequest.postJson(`${PREFIX.name}/news/sysEimNewsType/hussarQuery`, data);
}
/**
 * 查询
 */
export function hussarQuerysysEimNewsTypeSort_2(data) {
  return hussarRequest.postJson(`${PREFIX.name}/news/sysEimNewsType/hussarQuerysysEimNewsTypeSort_2`, data);
}
/**
 * 数据展示
 */
export function typeIdnewsType(data) {
  return hussarRequest.postForm(`${PREFIX.name}/news/sysEimNewsType/typeIdnewsType`, data);
}
/**
 * 数据展示
 */
export function typeIdnewsTypeId(data) {
  return hussarRequest.postForm(`${PREFIX.name}/news/sysEimNewsType/typeIdnewsTypeId`, data);
}
