import { hussarAxiosRequestUtils } from 'hussar-base';
/* 获取表单基础信息 */
export const getFormInfo = function getFormInfo(formId, loading = true) {
  return hussarAxiosRequestUtils.getAction('/formdesign/form/info', { formId }).then((response) => response);
};

export const getFormInfo2 = function getFormInfo(formId) {
  return hussarAxiosRequestUtils.getAction('/formdesign/form/info', { formId }, { loading: true }).then((response) => response);
};

export const deleteHistory = function deleteHistory(formId) {
  return hussarAxiosRequestUtils.getAction(`formdesign/staff/scope/delete_history`, { formId }, { loading: true }).then((response) => response);
};
// 获取表单分组
export const getFormGroupList = function deleteHistory(appId) {
  return hussarAxiosRequestUtils.getAction(`/hussarNoCode/form/group/manage/list`, { appId }).then((response) => response);
};
// 获取表单列表
export const getFormList = function deleteHistory(listQuery) {
  return hussarAxiosRequestUtils.getAction(`/hussarNoCode/form/manage/list`, listQuery).then((response) => response);
};

// 编辑表单列表
export const saveForm = function deleteHistory(params) {
  return hussarAxiosRequestUtils.postAction(`/hussarNoCode/form/edit`, params).then((response) => response);
};

// 获取表单信息
export const getDetailById = function deleteHistory(formId) {
  return hussarAxiosRequestUtils.getAction(`/hussarNoCode/form/getDetailById`, { formId }).then((response) => response);
};

// 新增表单分组列表
export const addFormGroup = function deleteHistory(params) {
  return hussarAxiosRequestUtils.postAction(`/hussarNoCode/form/group/add`, params).then((response) => response);
};

// 获取密级配置项是否开启
export const getSecretLevelConfig = function getSecretLevelConfig() {
  return hussarAxiosRequestUtils.getAction('/public_release/hussarNoCode/sysConfiguration/configList', { sysBaseConfigId: '1141' }).then((response) => response);
};

// 获取表单设计器数据
export const getFormSchema = function getFormSchema(formId, loading = true) {
  return hussarAxiosRequestUtils.getAction('/formdesign/form/canvas/get', { formId: formId }, { loading }).then((response) => response);
};
/**
 * 获取自定义组件列表
 * @returns
 */
export const getDevelopWidgets = () => hussarAxiosRequestUtils.getAction('/hussarNoCode/property/widget/allWidgets');
