import { hussarAxiosRequestUtils } from 'hussar-base';

/**
 * 从数据库查询签名
 * @param data
 * @returns {*}
 */
export function getLatestSignature(data) {
  return hussarAxiosRequestUtils.postAction('/hussarBase/authorization/permit/signature/getSignature', data);
}

/**
 * 获取系统时间
 * @param data
 * @returns {*}
 */
export function getSystemTime(data) {
  return hussarAxiosRequestUtils.getAction('/hussarBase/authorization/permit/signature/getSystemTime', data);
}

/**
 * 保存签名到数据库
 * @param data
 * @returns {*}
 */
export function saveOrUpdateSignature(data) {
  return hussarAxiosRequestUtils.postAction('/hussarBase/authorization/permit/signature/saveOrUpdateSignature', data,);
}