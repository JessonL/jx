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
  return hussarAxiosRequestUtils.getAction('/formdesign/staff/scope', data, { loading: true });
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
  return hussarAxiosRequestUtils.postAction('/formdesign/authorization/user/remote/lazyOrganUserTree', data);
};
export const searchOrgan = (data) => {
  return hussarAxiosRequestUtils.postAction('/formdesign/authorization/organ/searchOrgan', data);
};
export const searchUser = (data) => {
  return hussarAxiosRequestUtils.postAction('/formdesign/authorization/permit/user/searchUser', data);
};
export const getUsersByOrganUser = (data) => {
  return hussarAxiosRequestUtils.postAction('/formdesign/authorization/user/remote/getUsersByOrganUser', data);
};
export const findOrganizationsByIds = (ids) => {
  return hussarAxiosRequestUtils.getAction('/formdesign/authorization/user/remote/findOrganizationsByIds', ids);
};
export const getAllSubOrgan = (data) => {
  return hussarAxiosRequestUtils.getAction('/formdesign/authorization/organ/remote/getAllSubOrgan', data);
};
export const getUserAndStaffInfo = (data) => {
  return hussarAxiosRequestUtils.getAction('/formdesign/authorization/user/remote/getUserAndStaffInfo', data);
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
/** 根据用户id获取用户人员信息 */
export const getUserAndStaffInfoList = (userIds) => {
  return hussarAxiosRequestUtils.postAction(`/hussarApp/frame/getUserAndStaffInfoList`, userIds);
};
// 获取组织具体信息
export const getOrganPathByIds = (ids) => {
  return hussarAxiosRequestUtils.postAction('/hussarApp/frame/getAllPathOrgan', ids);
};
