import { PayLoad } from 'hussar-qiankun-helper';
import Vue from 'vue';

export const needLoadBaseComponent = (data) => {
  const { activeRule } = Vue.prototype.$currentMicroApp;
  const payload = new PayLoad({
    from: activeRule,
    message: 'needLoadBaseComponent',
    data
  });
  Vue.prototype.$pager.next(payload);
};
