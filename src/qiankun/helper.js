import pkg from '../../package.json';
import { getFirstSegmentPath, isActivePath } from 'hussar-qiankun-helper';
import { tenantUtils } from 'hussar-base';
/**
 * 根据env的配置项判断是否是乾坤主应用
 * @returns {boolean}
 */
const isMainApp = () => {
  const tCode = tenantUtils.getTCodeFromLocalCache();
  const isTenant = !(tCode && tCode !== '0');
  const isMain = process.env.VUE_APP_APP_TYPE === 'main';
  return isTenant && isMain;
};

const isSingleApp = () => {
  return process.env.VUE_APP_APP_TYPE === '' || process.env.VUE_APP_APP_TYPE === undefined;
};

const isChildApp = () => {
  return process.env.VUE_APP_APP_TYPE === 'child';
};

export {
  pkg,
  isMainApp,
  isChildApp,
  isSingleApp,
  isActivePath,
  getFirstSegmentPath
};
