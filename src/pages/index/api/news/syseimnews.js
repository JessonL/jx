import { hussarRequest } from 'hussar-base';
import { PREFIX } from './prefixCommon';
/**
 * 查询
 */
export function hussarQueryPage(data) {
  return hussarRequest.postJson(`${PREFIX.name}/news/sysEimNews/hussarQueryPage`, data);
}
/**
 * 查询
 */
export function hussarQueryPage_order_custom(data) {
  return hussarRequest.postJson(`${PREFIX.name}/news/sysEimNews/hussarQueryPage_order_custom`, data);
}
/**
 * 查询
 */
export function hussarQuerysysEimNewsCondition_1Page(data) {
  return hussarRequest.postJson(`${PREFIX.name}/news/sysEimNews/hussarQuerysysEimNewsCondition_1Page`, data);
}
/**
 * 查询
 */
export function hussarQuerysysEimNewsCondition_1Page_order_custom(data) {
  return hussarRequest.postJson(`${PREFIX.name}/news/sysEimNews/hussarQuerysysEimNewsCondition_1Page_order_custom`, data);
}
/**
 * 查询
 */
export function hussarQuerysysEimNewsCondition_1sysEimNewsSort_1Page(data) {
  return hussarRequest.postJson(`${PREFIX.name}/news/sysEimNews/hussarQuerysysEimNewsCondition_1sysEimNewsSort_1Page`, data);
}
/**
 * 查询
 */
export function hussarQuerysysEimNewsCondition_1sysEimNewsSort_1Page_order_custom(data) {
  return hussarRequest.postJson(`${PREFIX.name}/news/sysEimNews/hussarQuerysysEimNewsCondition_1sysEimNewsSort_1Page_order_custom`, data);
}
/**
 * 删除
 */
export function flagDelete(data) {
  return hussarRequest.postForm(`${PREFIX.name}/news/sysEimNews/flagDelete`, data);
}
/**
 * 表单查询
 */
export function formQuery(data) {
  return hussarRequest.get(`${PREFIX.name}/news/sysEimNews/formQuery`, data);
}
/**
 * 新增或修改
 */
export function insertOrUpdate(data) {
  return hussarRequest.postJson(`${PREFIX.name}/news/sysEimNews/insertOrUpdate`, data);
}

/**
 * 发布
 */
export function publish(data) {
  return hussarRequest.postJson(`${PREFIX.name}/news/sysEimNews/publish`, data);
}

/**
 * 发布列表
 */
export function getHomeNewsList(data) {
  return hussarRequest.postJson(`${PREFIX.name}/news/sysEimNews/getHomeNewsList`, data);
}
