import Vue from 'vue';
import ProductSelectDialog from './ProductSelectDialog.vue';

const productSelectDialog = () => {
  return {
    instance: null,
    show(props = {}) {
      const DialogContructor = Vue.extend(ProductSelectDialog);
      this.instance = new DialogContructor({
        propsData: {
          ...props,
          closeFn: () => {
            this.hide();
            setTimeout(() => {
              props.closeFn && props.closeFn();
            }, 300);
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

export default productSelectDialog;
