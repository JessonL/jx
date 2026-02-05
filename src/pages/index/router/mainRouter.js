/**
 * 主应用需要注册的实例方法，子应用不需要引此文件
 */

import Vue from 'vue';
import router from './index';

Vue.prototype.$Crouter = router;

Vue.prototype.$jump2Login = (tcode) => {
  let path = '/login';
  setTimeout(() => {
    if (router.currentRoute.path !== path) {
      if (tcode) {
        path = path + '?tcode=' + tcode;
      }
      router.push(path);
      location.reload();
    }
  }, 700);
};
Vue.prototype.$jumpToForbidden = () => {
  router.push('/Forbidden');
};
Vue.prototype.$jumpToEmpower = () => {
  router.push('/empower');
};
Vue.prototype.$jumpToLicense = () => {
  router.push('/license');
};
