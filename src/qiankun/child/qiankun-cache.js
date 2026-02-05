import { childAppHelper } from 'hussar-qiankun-helper';

export const {
  isTargetMicroApp,
  removeCachePage,
  removeOtherPageCache,
  removeRightPageCache,
  removeAllPageCache,
  refreshSelectPageCache,
  purePath,
  param,
  cleanArray,
  emitMainAppClosePage,
  handleThemeChange
} = childAppHelper.cacheHelper;
