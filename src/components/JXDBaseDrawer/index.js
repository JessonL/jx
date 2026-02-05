import Vue from "vue";
import JXDNBaseDrawer from "./JXDBaseDrawer.vue";
import { i18n } from "hussar-base";
const baseDrawer = () => {
  return {
    instance: null,
    show(props = {}) {
      const DialogContructor = Vue.extend(JXDNBaseDrawer);
      this.instance = new DialogContructor({
        i18n,
        store: window.VueStore,
        propsData: {
          ...props,
          closeFn: () => {
            this.hide();
            props.closeFn && props.closeFn();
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

export { baseDrawer, DIALOG_SIZE };
