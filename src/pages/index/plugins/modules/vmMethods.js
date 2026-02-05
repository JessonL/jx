/**
 * 主应用，子应用，不重启环境都需要引的，挂载到vue实例上的方法
 */
import { $xss } from '@/utils/xssUtils';
import Vue from 'vue';

Vue.prototype.$xss = $xss;
