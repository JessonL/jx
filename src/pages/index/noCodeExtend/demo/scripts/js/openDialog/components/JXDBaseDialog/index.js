import Vue from "vue";
import JXDBaseDialog from "./JXDBaseDialog.vue";
import { i18n } from "hussar-base";

const baseDialog = () => {
  return {
    instance: null,
    show(props = {}) {
      const DialogContructor = Vue.extend(JXDBaseDialog);
      this.instance = new DialogContructor({
        i18n,
        store: window.VueStore,
        router: window.VueRouter,
        propsData: {
          ...props,
          closeFn: (action) => {
            this.hide();
            props.closeFn && props.closeFn(action);
          },
          completeFn: (res) => {
            props.completeFn && props.completeFn(res);
          },
        },
      });
      this.instance.$mount();
    },
    hide() {
      if (this.instance) {
        this.instance.$destroy();
      }
    },
  };
};
const DIALOG_SIZE = {
  SMALL: "small",
  MIDDLE: "middle",
  LARGE: "large",
};

const CLOSE_ACTION = {
  CONFIRM: 'confirm', // 确认关闭
  CANCEL: 'cancel', // 自定义取消
  CLOSE: 'close', // 右上角按钮关闭
};

export { baseDialog, DIALOG_SIZE, CLOSE_ACTION };
