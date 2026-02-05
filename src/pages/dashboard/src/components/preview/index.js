import Vue from 'vue';
import Vuex from 'vuex';
import { HussarBaseUIStore } from 'HussarBaseUIComponent';
import { HussarThemeConfigStore } from 'hussar-theme-config';
import { ThemeBaseStore } from 'ThemeBase';
import BoardPreview from './BoardPreview.vue';

Vue.use(Vuex);

const store = new Vuex.Store({
  modules: {
    HussarThemeConfigStore,
    HussarBaseUIStore,
    ThemeBaseStore,
  },
});
const boardPreview = function () {
  return {
    instance: null,
    show(props) {
      const PreviewConstructor = Vue.extend(BoardPreview);
      this.instance = new PreviewConstructor({
        store,
        propsData: {
          ...props,
          onClose: () => {
            this.close();
            if (props.onClose) {
              props.onClose();
            }
          },
        },
      });
      this.instance.$mount();
      document.body.appendChild(this.instance.$el);
      this.instance.show();
    },
    close() {
      if (this.instance) {
        const parentNode = this.instance.$el.parentNode;
        if (parentNode) {
          parentNode.removeChild(this.instance.$el);
        }
        this.instance.$destroy();
      }
    },
  };
};

export { boardPreview, BoardPreview };
