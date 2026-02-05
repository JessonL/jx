/**
 * 仅在框架(主应用)引入，子应用和不重启不需要引入的图标库
 */

import {
  initIndexMenu,
  initIndexCusMenu,
  initIndexAppIcon,
  initIndexCustomWorkstation,
  initIndexListIcon
} from '@/icons/index';

console.time('iconMain引入耗时');
// 注册门户菜单图标
initIndexMenu();
// 注册用户自定义的菜单图标
initIndexCusMenu();
// 门户应用管理图标
initIndexAppIcon();
// 工作台图标
initIndexCustomWorkstation();
// // 列表按钮图标
// initIndexListIcon();
console.timeEnd('iconMain引入耗时');
