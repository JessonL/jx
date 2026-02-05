import store from '../store/index';
import { HussarRouter } from 'hussar-base';

/**
 * 根据关键词获取store中的缓存数据，兼容天斧重启模式、不重启模式
 * @param storeKey store中getter的key值，参见同级目录中getters.js
 */
export const getHussarStore = function (storeKey) {
  if (HussarRouter.getRuntimeStrategy()) {
    // 不重启模式
    return top.hussarStore.getters[storeKey];
  } else {
    return store.getters[storeKey];
  }
};
