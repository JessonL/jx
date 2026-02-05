
import Vue from 'vue';
import MessageBox from './messageBox.vue';
import { Message } from 'element-ui';
const MessageDivCom = Vue.extend(MessageBox);
let instance = null;

export const CreateMessageBox = {
  // const instance = new MessageDivCom().$mount();
  initMessageBox: () => {
    if (!instance) {
      instance = new MessageDivCom({
        el: document.createElement('div')
      });
      document.body.appendChild(instance.$el);
    }
    instance.open();
  },
  getInstance: () => {
    return instance;
  }
};
export const CreatMessage = {
  success: (msg) => {
    return Message({
      customClass: 'check-message-custom',
      type: 'success',
      message: msg
    });
  },
  fail: (msg) => {
    return Message({
      customClass: 'check-message-custom',
      type: 'error',
      message: msg
    });
  },
  info: (msg) => {
    return Message({
      customClass: 'check-message-custom',
      type: 'info',
      message: msg
    });
  },
  waring: (msg) => {
    return Message({
      customClass: 'check-message-custom',
      type: 'warning',
      message: msg
    });
  }
};
