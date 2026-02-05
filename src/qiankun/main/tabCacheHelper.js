import { mainAppHelper } from 'hussar-qiankun-helper';

export const {
  emitDelPageCache,
  emitAddPageCache,
  emitDelOtherPageCache,
  emitDelRightPageCache,
  emitDelAllPageCache,
  emitRefreshSelectTag
} = mainAppHelper.tabCacheHelper;
