/**
 * iconfont图标库，主应用，子应用，不重启均需引入的
 */
import '@/assets/font/console_font/iconfont.css';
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
import '@/assets/font/jxdCommonIcon/iconfont.js';
import '@/assets/font/jxdCommonIcon/iconfont.css';
import '@/assets/font/TFPublic/iconfont.css';
import '@/assets/font/TFPublic/iconfont.js';

/**
 * SVG图标库引入,主应用，子应用，不重启均需引入的
 */
import { initDefaultSVG } from '@/icons/svg';
import { initColorFulIcon } from '@/icons/colorfulIcon';
import { initCommonIcon } from '@/icons/common';

import {
  initIndexMenu,
  initIndexCusMenu,
  initIndexAppIcon,
  initIndexCustomWorkstation,
  initIndexListIcon
} from '@/icons/index';
console.time('iconfont引入耗时');
initDefaultSVG();

initColorFulIcon();
initCommonIcon();
console.timeEnd('iconfont引入耗时');
// 门户应用管理图标
// initIndexAppIcon();
// 列表按钮图标
initIndexListIcon();
