/* eslint-disable import/prefer-default-export */

import { hussarAxiosRequestUtils as request } from 'hussar-base';

/**
 * 修改规则名称
 * @param {String} ruleId
 * @param {String} ruleName
 * @returns {Promise}
 */
export const editRuleName = (ruleId, ruleName) => {
  return request.postAction('/hussarNoCode/rule/ruleInfo/editRuleName', { ruleId, ruleName }, { loading: true });
};

/**
 * 规则详情
 * @param {String} ruleId
 * @returns {Promise}
 */
export const getDetail = (ruleId) => {
  return request.getAction('/hussarNoCode/rule/ruleInfo/detail', { ruleId }, { loading: true });
};
