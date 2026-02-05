import { setLocals } from '@hussar/app-core-share';
import consoleLocals from './src/pages/console/noCodeExtend/locals';

/** 本地开发放开注释，设置locals导出文件路径 */
import indexLocals from './src/pages/index/noCodeExtend/locals';

if (process.env.VUE_APP_ENVIRONMENT_TYPE === 'PaaS') {
  let indexLocalsOrDefault = []
  try {
    indexLocalsOrDefault = indexLocals || [];
  } catch (e) {
    indexLocalsOrDefault = [];
  }
  const locals = [...consoleLocals, ...indexLocalsOrDefault];
  setLocals(locals);
}
