import { hussarAxiosRequestUtils } from 'hussar-base';

/**
 * 保存用户和机构的范围选择
 * @param data
 * @returns {*}
 */
export function saveUserOrOrgan(data) {
  return hussarAxiosRequestUtils.postAction('formdesign/staff/scope', data, { loading: true });
}

/**
 * 获取人员和机构的范围选择
 * @param data
 * @returns {*}
 */
export function getUserOrOrgan(data) {
  return hussarAxiosRequestUtils.getAction('/hussarApp/formInfo/getStaffScope', data, { loading: true });
}

/**
 * 删除人员和机构的范围选择数据
 * @param data
 * @returns {*}
 */
export function delUserOrOrgan(data) {
  return hussarAxiosRequestUtils.postAction('/formdesign/staff/scope/delete', data);
}

/**
 * 获取机构人员组织树
 * @param data
 * @returns {*}
 */
export const lazyOrganUserTree = (data) => {
  return hussarAxiosRequestUtils.postAction('/hussarApp/frame/lazyOrganUserTree', data);
};
export const searchOrgan = (data) => {
  return hussarAxiosRequestUtils.postAction('/hussarApp/frame/searchOrgan', data);
};
export const searchUser = (data) => {
  return hussarAxiosRequestUtils.postAction('/hussarApp/frame/searchUser', data);
};
export const getUsersByOrganUser = (data) => {
  return hussarAxiosRequestUtils.postAction('/hussarApp/frame/getUsersByOrganUser', data);
};
export const findOrganizationsByIds = (ids) => {
  return hussarAxiosRequestUtils.getAction('/hussarApp/frame/findOrganizationsByIds', ids);
};
export const getAllSubOrgan = (data) => {
  return hussarAxiosRequestUtils.getAction('/hussarApp/frame/getAllSubOrgan', data);
};
export const getUserAndStaffInfo = (data) => {
  return hussarAxiosRequestUtils.getAction('/hussarApp/frame/getUserAndStaffInfo', data);
};
export const getAppRoleTree = (data) => {
  return hussarAxiosRequestUtils.getAction('/hussarApp/frame/getAppRoleTree', data);
};
export const searchRole = (data) => {
  return hussarAxiosRequestUtils.getAction('/hussarApp/frame/searchRole', data);
};
export const getUsersByOrganUserRole = (data) => {
  return hussarAxiosRequestUtils.getAction('/hussarApp/frame/getUsersByOrganUserRole', data);
};
