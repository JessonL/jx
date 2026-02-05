import { hussarAxiosRequestUtils } from 'hussar-base';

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
