import { childAppHelper } from 'hussar-qiankun-helper';

const { redirectPopupHelper } = childAppHelper;

/**
 * 处理子应用的弹出层等，定位问题
 * @param container
 * @param name
 */
export function redirectPopup({ container, name }) {
  // todo
  // 子应用中需要挂载到主应用的弹窗的className，用作标记
  // const addPopup = 'el-select-dropdown el-popper';
  const editPopup = 'el-dialog__wrapper jxd_ins_elDialog default lcdp_axe';
  const workflowPopup = 'el-dialog__wrapper lcdp-dialog jxd_additional lcdp_axe';
  const vModal = 'v-modal v-modal-enter';
  const whiteList = [
    // addPopup,
    editPopup,
    vModal,
    workflowPopup
  ];
  redirectPopupHelper(container, name, whiteList);
}
