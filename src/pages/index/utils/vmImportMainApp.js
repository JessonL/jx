import Vue from 'vue';
import permission from '@/pages/index/store/permission';
import { pager } from 'hussar-qiankun-helper';
import { isChildApp } from '@/qiankun/helper';
import { handlerNeedLoadBaseComponent } from '@/qiankun/main/handlerNeedLoadBaseComponent';

/**
 * 主应用和不重启的入口文件需要引入的，但是子应用不需要引入的
 */

Vue.prototype.$permission = permission;
Vue.prototype.$pager = pager;

Vue.prototype.$pager.subscribe((payload) => {
  if (!isChildApp()) {
    handlerNeedLoadBaseComponent(payload);
  }
});
