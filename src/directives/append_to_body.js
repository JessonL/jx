import Vue from 'vue';

// v-append-to-body：将元素插入至body元素中
Vue.directive('appendToBody', {
  // 被绑定元素插入到父节点时
  inserted(el) {
    document.body.appendChild(el);
  },
  // 指令与元素解除绑定时
  unbind(el) {
    document.body.removeChild(el);
  }
});
