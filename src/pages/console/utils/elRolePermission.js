/**
 * 主应用控制权限，子应用不需要此文件,不重启需要引入
 */

import Vue from 'vue';
import { HussarRouter } from 'hussar-base';
import { getHussarStore } from '../store/HussarStore';

/**
 * 根据权限标识返回elId元素是否有显示权限
 * @param elId 元素标识
 * @param _this
 * @returns {boolean}
 */
export function hasRolePermission(elId) {
  let resRoleKey = '';
  const _this = this;
  if (_this.$data.resRoleKey) {
    resRoleKey = _this.resRoleKey;
  }
  const permissions = getComponentPermission(resRoleKey, _this);
  if (permissions && permissions.permission) {
    const permission = ',' + permissions.permission + ',';
    return (permission.indexOf(',' + elId + ',') >= 0) && !getPageAllELStatesOption(elId, _this, 'Hidden');
  }
  return false;
}

/**
 * 根据流程权限判断元素是否有显示权限
 * @param elId 元素id
 * @returns {boolean}
 */
export function hasFlowShowPermission(elId) {
  const _this = this;
  const auth = getFlowPermission(_this);
  // 获取隐藏组件
  if (auth && auth.insHidden) {
    const insHidden = JSON.parse(auth.insHidden);
    if (insHidden && insHidden.length > 0) {
      return !insHidden.includes(elId) && !getPageAllELStatesOption(elId, _this, 'Hidden');
    }
  }
  return !getPageAllELStatesOption(elId, _this, 'Hidden');
}

/**
 * 根据流程权限判断组件是否有操作权限
 * @param elId
 * @returns {boolean}
 */
export function hasFlowOperatePermission(elId) {
  const _this = this;
  const auth = getFlowPermission(_this);
  // 获取禁用元素
  if (auth && auth.insDisabled) {
    const insDisabled = JSON.parse(auth.insDisabled);
    if (insDisabled && insDisabled.length > 0) {
      return !insDisabled.includes(elId) && !getPageAllELStatesOption(elId, _this, 'Disabled');
    }
  }
  return !getPageAllELStatesOption(elId, _this, 'Disabled');
}

function getFlowPermission(_this) {
  const processKey = HussarRouter.query(_this, 'processDefinitionKey');
  const formName = _this.$options.name;
  const modifyConfigurationOnline = getHussarStore('modifyConfigurationOnline');
  if (processKey && formName && modifyConfigurationOnline) {
    const taskDefinitionKey = HussarRouter.query(_this, 'taskDefinitionKey') ? HussarRouter.query(_this, 'taskDefinitionKey') : '';
    const formType = HussarRouter.query(_this, 'doneListIdentification') ? HussarRouter.query(_this, 'doneListIdentification') : '2';
    let auth = getHussarStore('elFlowPermission');
    auth = auth.find(
      item => item.processKey === processKey &&
        item.taskDefinitionKey === taskDefinitionKey &&
        item.formType === formType &&
        item.formName === formName
    );
    return auth;
  }
}

function getPageAllELStatesOption(elId, _this, keyword) {
  if (_this.$data.pageAllElStates !== undefined) {
    const attr = elId + keyword;
    if (_this.pageAllElStates[attr] === undefined) {
      // hidden、disabled 默认为false，即不隐藏、不禁用
      _this.$set(_this.pageAllElStates, attr, false);
    }
    return _this.pageAllElStates[attr];
  }
  return false;
}

/**
 * 根据传入的组件标识（页面）查询组件内部权限
 * @param pageRoleKey
 * @param _this
 * @returns {any|T}
 */
export function getComponentPermission(pageRoleKey, _this) {
  if (!_this) {
    return;
  }
  const path = HussarRouter.path(_this);
  let permissions = getHussarStore('elRolePermission');
  if (!permissions) {
    return;
  }
  permissions = permissions.find((item) => item.pageRoleKey === path);
  if (!pageRoleKey || !permissions || !permissions.children || permissions.children.length === 0) {
    return permissions;
  }
  const roleKeyArray = pageRoleKey.split('@');
  let targetComponent = permissions;
  roleKeyArray.forEach((item) => {
    if (targetComponent && targetComponent.children && targetComponent.children.length > 0) {
      targetComponent = targetComponent.children;
      targetComponent = targetComponent.find(el => el.pageRoleKey === item);
    }
  });
  return targetComponent;
}

Vue.prototype.$hasRolePermission = hasRolePermission;
Vue.prototype.$hasFlowShowPermission = hasFlowShowPermission;
Vue.prototype.$hasFlowOperatePermission = hasFlowOperatePermission;
export default class elRolePermission {
}
