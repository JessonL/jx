import Vue from 'vue';

// 元素上的Blocked aria-hidden，因为刚刚接收焦点的元素不能对辅助技术用户隐藏。避免在焦点元素或其祖先元素上使用aria-hidden。

Vue.directive('removeAriaHidden', {
  bind(el, binding) {
    // 定义一个函数用于移除 aria-hidden 属性
    const removeAriaHidden = () => {
      const ariaEls = el.querySelectorAll('.el-radio__original');
      ariaEls.forEach(item => {
        item.removeAttribute('aria-hidden');
      });
    };
    // Vue.nextTick(removeAriaHidden);
    setTimeout(() => {
      Vue.nextTick(removeAriaHidden);
    },300);
  }
});
