import Vue from 'vue';

import '@/assets/font/console_font/iconfont.css';
import '@/assets/css/svgIcon.css';
/**
 * iconfont图标库
 */
import '@/assets/font/lcdpFont/iconfont.js';
import '@/assets/font/lcdpFont/iconfont.css';
import '@/assets/font/jxdIcon/iconfont.js';
import '@/assets/font/jxdIcon/iconfont.css';
import '@/assets/font/vfgIcon/iconfont.js';
import '@/assets/font/vfgIcon/iconfont.css';
import '@/assets/font/lcdp/iconfont.js';
import '@/assets/font/lcdp/iconfont.css';
import '@/assets/font/NoCodeIcon/iconfont.css';
import '@/assets/font/NoCodeIcon/iconfont.js';
import '@/assets/font/TFPublic/iconfont.css';
import '@/assets/font/TFPublic/iconfont.js';
import '@/assets/font/workstation/iconfont.css';
import '@/assets/font/workstation/iconfont.js';
import { initDefaultSVG } from '@/icons/svg';
import { initIndexCusMenu, initIndexMenu } from '@/icons/index';
import { initColorFulIcon } from '@/icons/colorfulIcon';
import { initCommonIcon } from '@/icons/common';
import { initConsoleCusMenu, initConsoleMenu, initConsoleAppIcon } from '@/icons/console';
import { SvgIcon, } from 'hussar-icon';// svg component;
// register globally
Vue.component('SvgIcon', SvgIcon);
initDefaultSVG();
// 注册门户菜单图标
initIndexMenu();
// 注册用户自定义的菜单图标
initIndexCusMenu();
initColorFulIcon();
initCommonIcon();
initConsoleMenu();
initConsoleCusMenu();
initConsoleAppIcon();
