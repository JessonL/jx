
import Vue from 'vue';
import ImagePrevew from './imagePrevew.vue';

const ImagePrevewCom = Vue.extend(ImagePrevew);
let instance = null;

export const CreateImagePrevew = {
  initImagePrevew: (imageList, file = null, options = {}) => {
    if (!instance) {
      instance = new ImagePrevewCom({
        el: document.createElement('div')
      });
      document.body.appendChild(instance.$el);
    }

    instance.open(imageList, file, options);
  },
  getInstance: () => {
    return instance;
  }
};
