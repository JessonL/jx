import { hussarAxiosRequestUtils } from 'hussar-base';

/* 获取标题数据摘要 */
export const getTitleSummary = function getTitleSummary(formId) {
  return hussarAxiosRequestUtils.getAction(`/formdesign/form/setting/titleSummary?formId=${formId}`, { loading: true }).then((response) => response);
};

/* 保存标题和摘要配置信息 */
export const saveTitleSetting = function saveTitleSetting(formId, data) {
  return hussarAxiosRequestUtils.postAction(`/formdesign/form/setting/titleSummary?formId=${formId}`, data, { loading: true }).then((response) => response);
};

/**
 * 修改打印模板
 * @param {Object} data
 * @param {string} data.id 模板 ID
 * @param {string} [data.name] 模板名称
 * @param {Object} [data.object] 模板内容
 */
export const updatePrintTemplate = (data) => {
  return hussarAxiosRequestUtils.postAction('/hussarNoCode/print/update', data).then((response) => response);
};

/**
 * 获取打印模板详情
 * @param {string} id 模板 ID
 */
export const getPrintTemplateDetail = (id) => {
  return hussarAxiosRequestUtils.getAction('/hussarNoCode/print/detail', { id }).then((response) => response);
};
