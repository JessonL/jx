import { baseDialog, DIALOG_SIZE } from './components/JXDBaseDialog';
import customPage from './components/customPage.vue';

/**
 * @name 打开弹窗
 * @description 打开内嵌自定义页面的弹窗
 */
export function openDialog() {
  baseDialog().show({
    title: '职员信息弹窗',
    size: DIALOG_SIZE.LARGE,
    component: customPage,
    showClose: true,
  });
}
